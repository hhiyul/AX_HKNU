import re

from bson import ObjectId
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import DuplicateKeyError

from app.errors import AppError
from app.schemas.projects import ProjectCreate, ProjectUpdate
from app.services import ai_runs
from app.services.store import (
    conflict,
    get_owned_brand,
    get_owned_project,
    not_found,
    owned_ids,
    recent_push,
    remove_jobs,
    save_revision,
    utcnow,
)
from app.storage import delete_file

# 프로젝트에 딸린 자료. 프로젝트를 완전히 지우면 함께 지운다.
CHILD_COLLECTIONS = [
    "items", "cost_sheets", "messages", "conversations", "ai_runs", "structured_docs", "doc_sections", "tasks", "ledger_entries",
    "products", "contacts", "task_registrations", "stock_records", "sns_posts",
]
STAGE_LABELS = {"planning": "기획", "prototype": "시제품", "ready": "판매 준비", "selling": "판매 중"}
NO_BRAND = "none"
# 브랜드 공통 작업(프로젝트 없이 브랜드에 두는 문서·일정·정산·대화)을 담는 숨은 프로젝트
COMMON_NAME = "브랜드 공통 작업"
COMMON_LOCKED = AppError(409, "COMMON_PROJECT", "브랜드 공통 작업 공간은 이름을 바꾸거나 지울 수 없어요.")


def status_of(project: dict) -> str:
    if project.get("deleted_at"):
        return "trash"
    return "archived" if project.get("archived_at") else "active"


def view(project: dict) -> dict:
    return {**project, "status": status_of(project), "common": bool(project.get("common"))}


def _new_project(user_id: ObjectId, fields: dict, brand_id: ObjectId | None) -> dict:
    now = utcnow()
    return {
        **fields,
        "user_id": user_id,
        "brand_id": brand_id,
        "archived_at": None,
        "deleted_at": None,
        "note": None,
        "next_action": None,
        "recent": recent_push("프로젝트 생성")["recent"]["$each"],
        "search_enabled": False,
        "file_refs": [],
        "chip_refs": [],
        "message_count": 0,
        "revision": 1,
        "created_at": now,
        "updated_at": now,
    }


async def common_project(db: AsyncDatabase, user_id: ObjectId, brand_id: str) -> dict:
    """브랜드마다 하나인 공통 작업 공간. 없으면 만든다(동시에 불러도 하나만 남는다)."""
    brand = await get_owned_brand(db, user_id, brand_id)
    ident = {"user_id": user_id, "brand_id": brand["_id"], "common": True}
    found = await db.projects.find_one(ident)
    if found:
        return view(found)
    fields = {"name": COMMON_NAME, "description": None, "current_step": "overview", "stage": "planning",
              "purposes": [], "goal": None, "target_date": None, "deliverables": [], "common": True}
    try:
        await db.projects.insert_one(_new_project(user_id, fields, brand["_id"]))
    except DuplicateKeyError:
        pass
    return view(await db.projects.find_one(ident))


async def create_project(db: AsyncDatabase, user_id: ObjectId, body: ProjectCreate) -> dict:
    brand = await get_owned_brand(db, user_id, body.brand_id) if body.brand_id else None
    fields = {
        **body.model_dump(exclude={"target_date", "brand_id"}),
        # MongoDB는 시간 없는 날짜를 저장하지 못해 YYYY-MM-DD 문자열로 둔다.
        "target_date": body.target_date.isoformat() if body.target_date else None,
        "goal": body.goal or None,
        "common": False,
    }
    project = _new_project(user_id, fields, brand["_id"] if brand else None)
    await db.projects.insert_one(project)
    return view(project)


async def list_projects(
    db: AsyncDatabase, user_id: ObjectId, brand_id: str | None, status: str, q: str | None, page,
    include_common: bool = False,
) -> list[dict]:
    query: dict = {"user_id": user_id}
    if not include_common:
        query["common"] = {"$ne": True}
    if brand_id == NO_BRAND:
        query["brand_id"] = None
    elif brand_id is not None:
        query["brand_id"] = (await get_owned_brand(db, user_id, brand_id))["_id"]
    if status == "trash":
        query["deleted_at"] = {"$ne": None}
    else:
        query["deleted_at"] = None
        query["archived_at"] = {"$ne": None} if status == "archived" else None
    if q and q.strip():
        query["name"] = {"$regex": re.escape(q.strip()), "$options": "i"}
    # 최근에 작업한 프로젝트가 먼저 나온다.
    cursor = db.projects.find(query).sort("updated_at", -1)
    return [view(project) for project in await cursor.skip(page.skip).limit(page.limit).to_list()]


def _status_changes(project: dict, status: str) -> tuple[dict, str | None]:
    current = status_of(project)
    if status == current:
        return {}, None
    now = utcnow()
    if status == "trash":
        return {"deleted_at": now}, "휴지통으로 이동"
    if status == "archived":
        return {"archived_at": now, "deleted_at": None}, "프로젝트 보관"
    log = "휴지통에서 복원" if current == "trash" else "프로젝트 보관 해제"
    return {"archived_at": None, "deleted_at": None}, log


async def update_project(db: AsyncDatabase, user_id: ObjectId, project_id: str, body: ProjectUpdate) -> dict:
    project = await get_owned_project(db, user_id, project_id)
    if project.get("purging"):
        raise AppError(409, "PROJECT_IN_USE", "완전히 삭제하고 있는 프로젝트예요.")
    changes = body.model_dump(exclude_unset=True)
    if project.get("common") and {"name", "brand_id", "status"} & changes.keys():
        raise COMMON_LOCKED
    revision = changes.pop("revision")
    log = None
    if changes.get("brand_id") is not None:
        changes["brand_id"] = (await get_owned_brand(db, user_id, changes["brand_id"]))["_id"]
    if "file_refs" in changes:
        changes["file_refs"] = await owned_ids(db, "assets", user_id, changes["file_refs"])
    if "chip_refs" in changes:
        changes["chip_refs"] = await owned_ids(db, "projects", user_id, changes["chip_refs"])
        # 자기 자신은 참고 프로젝트로 걸 수 없다.
        if project["_id"] in changes["chip_refs"]:
            raise not_found()
    if changes.get("target_date") is not None:
        changes["target_date"] = changes["target_date"].isoformat()
    if changes.get("goal") == "":
        changes["goal"] = None
    if {"name", "brand_id", "description", "purposes", "goal", "target_date", "deliverables"} & changes.keys():
        log = "프로젝트 설정 변경"
    if "note" in changes:
        log = "나만의 메모 수정"
    old_stage = project.get("stage", "planning")
    if changes.get("stage", old_stage) != old_stage:
        log = f"진행 단계 변경 · {STAGE_LABELS[old_stage]} → {STAGE_LABELS[changes['stage']]}"
    if "status" in changes:
        status_changes, status_log = _status_changes(project, changes.pop("status"))
        changes.update(status_changes)
        log = status_log or log
    if not changes:
        if revision != project.get("revision", 1):
            raise conflict()
        return view(project)
    return view(await save_revision(db.projects, project, changes, revision, log))


async def delete_project(db: AsyncDatabase, user_id: ObjectId, project_id: str, permanent: bool) -> None:
    """휴지통으로 옮긴다. permanent면 휴지통에 있는 프로젝트를 딸린 자료까지 완전히 지운다."""
    project = await get_owned_project(db, user_id, project_id)
    if project.get("common"):
        raise COMMON_LOCKED
    if not permanent:
        if not project.get("deleted_at"):
            now = utcnow()
            await db.projects.update_one(
                {"_id": project["_id"]},
                {"$set": {"deleted_at": now, "updated_at": now}, "$inc": {"revision": 1}},
            )
        return
    if not project.get("deleted_at"):
        raise AppError(409, "NOT_IN_TRASH", "휴지통에 있는 프로젝트만 완전히 삭제할 수 있습니다.")
    ident = {"project_id": project["_id"]}
    in_use = AppError(409, "PROJECT_IN_USE", "프로젝트에 진행 중인 작업이 있습니다.")
    # 먼저 '지우는 중'으로 잡는다. revision을 올려 그사이 들어온 복원(PATCH)은 충돌로 막히고,
    # 프로젝트가 휴지통에 남아 있으니 새 AI 실행도 잠금을 얻지 못한다.
    claimed = await db.projects.find_one_and_update(
        {"_id": project["_id"], "deleted_at": {"$ne": None}}, {"$set": {"purging": True}, "$inc": {"revision": 1}}
    )
    if claimed is None:
        raise AppError(409, "NOT_IN_TRASH", "휴지통에 있는 프로젝트만 완전히 삭제할 수 있습니다.")
    try:
        # 서버가 꺼지며 남은 실행이 완전 삭제를 계속 막지 않게 먼저 정리한다.
        await ai_runs.reap_stale(db, project["_id"])
        if await db.ai_runs.find_one({**ident, "status": "running"}):
            raise in_use
        await remove_jobs(db, ident, in_use)
    except AppError:
        await db.projects.update_one({"_id": project["_id"]}, {"$unset": {"purging": ""}})
        raise
    # 브랜드에도 속한 파일은 남기고 연결만 푼다. 프로젝트에만 속한 파일은 지운다.
    await db.assets.update_many({**ident, "brand_id": {"$ne": None}}, {"$set": {"project_id": None}})
    removed = [asset["_id"] async for asset in db.assets.find(ident, {"_id": 1})]
    if removed:
        await db.assets.delete_many({"_id": {"$in": removed}})
        for asset_id in removed:
            await delete_file(asset_id)
        # 다른 프로젝트가 이 파일들을 참고 파일로 걸어 둔 경우(한 번에 뺀다)
        await db.projects.update_many({"file_refs": {"$in": removed}}, {"$pull": {"file_refs": {"$in": removed}}})
    for name in CHILD_COLLECTIONS:
        await db[name].delete_many(ident)
    await db.ai_suggestions.delete_many(ident)
    # 다른 프로젝트가 이 프로젝트를 참고 자료로 걸어 둔 경우
    await db.projects.update_many({"chip_refs": project["_id"]}, {"$pull": {"chip_refs": project["_id"]}})
    await db.projects.delete_one({"_id": project["_id"]})
