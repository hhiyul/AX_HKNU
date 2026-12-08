"""전체 작업 백업(내려받기)과 되살리기.

백업은 zip 한 개다: data.json(계정의 모든 자료, MongoDB 확장 JSON)과 files/(올린 파일·프로필 사진).
되살리기는 백업에 있고 지금 DB에 없는 문서만 다시 넣는다. 이미 있는 문서는 절대 덮어쓰지 않는다.
그래서 같은 백업을 여러 번 올려도 결과가 같고, 지금 작업한 내용이 백업 시점으로 돌아가지 않는다.
"""
import asyncio
import json
import tempfile
import zipfile
from datetime import datetime, timezone
from typing import IO

from bson import ObjectId, json_util
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import BulkWriteError

from app.errors import AppError
from app.services import assets as asset_rules
from app.services.assets import MAX_FILE_SIZE, detect_mime_type
from app.storage import file_path, save_file

FORMAT = "ax-studio-backup"
VERSION = 1
# 계정(user_id)에 딸린 자료. 실행 기록·사용량·중복 요청 기록처럼 다시 만들 필요 없는 것은 넣지 않는다.
COLLECTIONS = (
    "brands", "projects", "products", "contacts", "stock_records", "ledger_entries", "tasks",
    "structured_docs", "doc_sections", "sns_posts", "conversations", "messages", "items", "assets", "ui_meta", "hf_state",
)
USER_FIELDS = ("email", "creator_name", "theme", "onboarding", "created_at")
MAX_RESTORE_BYTES = 200 * 1024 * 1024
# 풀었을 때 크기·항목 수 한도(압축 폭탄 방지). data.json은 따로 100MB까지.
MAX_UNPACKED_BYTES = 600 * 1024 * 1024
MAX_DATA_BYTES = 100 * 1024 * 1024
MAX_ENTRIES = 5000
MAX_PROJECT_ASSETS = asset_rules.MAX_PROJECT_ASSETS
README = (
    "AX STUDIO 전체 작업 백업\n\n"
    "data.json  계정의 브랜드·프로젝트·제품·기록·정산·일정·문서·대화·화면 보조 정보\n"
    "files/     올린 파일과 프로필 사진(파일 이름은 자료 번호)\n\n"
    "설정 > 데이터 관리 > '백업에서 되살리기'에 이 zip을 그대로 올리면, 지금 없는 자료만 다시 넣어요.\n"
    "이미 있는 자료는 덮어쓰지 않아요.\n"
)


def _read(path) -> bytes | None:
    try:
        return path.read_bytes()
    except FileNotFoundError:
        return None


async def build(db: AsyncDatabase, user: dict) -> tuple[tempfile.SpooledTemporaryFile, dict]:
    """백업 zip(임시 파일, 맨 앞으로 되감음)과 모음별 개수."""
    data, counts = {}, {}
    for name in COLLECTIONS:
        docs = await db[name].find({"user_id": user["_id"]}).to_list(None)
        data[name] = docs
        counts[name] = len(docs)
    payload = {
        "format": FORMAT,
        "version": VERSION,
        "exported_at": datetime.now(timezone.utc),
        "user": {key: user.get(key) for key in USER_FIELDS if user.get(key) is not None},
        "collections": data,
    }
    out = tempfile.SpooledTemporaryFile(max_size=32 * 1024 * 1024)
    files = [(str(a["_id"]), file_path(a["_id"])) for a in data["assets"]]
    if user.get("photo_id"):
        files.append((f"profile-{user['photo_id']}", file_path(user["photo_id"])))

    def write() -> int:
        missing = 0
        with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as archive:
            archive.writestr("README.txt", README)
            archive.writestr("data.json", json_util.dumps(payload, json_options=json_util.CANONICAL_JSON_OPTIONS, ensure_ascii=False))
            for name, path in files:
                content = _read(path)
                if content is None:
                    missing += 1
                    continue
                archive.writestr(f"files/{name}", content)
        out.seek(0)
        return missing

    counts["files_missing"] = await asyncio.to_thread(write)
    counts["files"] = len(files) - counts["files_missing"]
    return out, counts


def _invalid(message="AX STUDIO에서 내려받은 백업 파일(zip)만 올릴 수 있어요.") -> AppError:
    return AppError(422, "INVALID_BACKUP", message)


def _too_large() -> AppError:
    return AppError(413, "BACKUP_TOO_LARGE", "백업이 너무 커요(파일 200MB, 풀었을 때 600MB까지).")


def _read_entry(archive: zipfile.ZipFile, info: zipfile.ZipInfo, limit: int) -> bytes | None:
    """머리에 적힌 크기를 믿지 않고 limit+1 바이트까지만 푼다. 넘으면 None."""
    with archive.open(info) as entry:
        data = entry.read(limit + 1)
    return None if len(data) > limit else data


def _load(source: IO[bytes]) -> tuple[dict, zipfile.ZipFile, dict[str, zipfile.ZipInfo]]:
    """data.json과 files/ 목록. 파일 내용은 되살릴 때 하나씩 푼다(압축 폭탄 방지)."""
    try:
        archive = zipfile.ZipFile(source)
        infos = archive.infolist()
        if len(infos) > MAX_ENTRIES:
            raise _invalid("백업 안의 파일이 너무 많아요.")
        if sum(i.file_size for i in infos) > MAX_UNPACKED_BYTES:
            raise _too_large()
        data_info = archive.getinfo("data.json")
        raw = _read_entry(archive, data_info, MAX_DATA_BYTES)
        if raw is None:
            raise _too_large()
        payload = json_util.loads(raw.decode("utf-8"))
        files = {i.filename.removeprefix("files/"): i for i in infos
                 if i.filename.startswith("files/") and not i.is_dir() and "/" not in i.filename.removeprefix("files/")}
    except AppError:
        raise
    except (zipfile.BadZipFile, KeyError, UnicodeDecodeError, ValueError, EOFError, NotImplementedError, RuntimeError):
        raise _invalid() from None
    if not isinstance(payload, dict) or payload.get("format") != FORMAT:
        raise _invalid()
    if payload.get("version") != VERSION:
        raise _invalid("이 백업은 지금 버전에서 되살릴 수 없어요.")
    if not isinstance(payload.get("collections"), dict):
        raise _invalid()
    return payload, archive, files


def _refs(value, top=True) -> set[ObjectId]:
    """문서 안의 모든 ObjectId(맨 위 _id·user_id 제외). 다른 자료를 가리키는 값을 빠짐없이 모은다."""
    found: set[ObjectId] = set()
    if isinstance(value, ObjectId):
        found.add(value)
    elif isinstance(value, dict):
        for key, item in value.items():
            if top and key in ("_id", "user_id"):
                continue
            found |= _refs(item, False)
    elif isinstance(value, list):
        for item in value:
            found |= _refs(item, False)
    return found


async def _foreign_ids(db: AsyncDatabase, user_id: ObjectId, refs: set[ObjectId]) -> set[ObjectId]:
    """refs 가운데 다른 계정의 자료(계정 모음 또는 사용자)를 가리키는 것."""
    if not refs:
        return set()
    ids = list(refs)
    foreign = {u["_id"] async for u in db.users.find({"_id": {"$in": ids, "$ne": user_id}}, {"_id": 1})}
    # 백업에 없는 모음(실행 기록 등)도 본다. 계정이 없는 문서는 남의 것이 아니다.
    for name in await db.list_collection_names():
        if name == "users" or name.startswith("system."):
            continue
        query = {"_id": {"$in": ids}, "user_id": {"$exists": True, "$ne": user_id}}
        foreign |= {d["_id"] async for d in db[name].find(query, {"_id": 1})}
    return foreign


async def _restore_asset(db: AsyncDatabase, doc: dict, archive: zipfile.ZipFile, info: zipfile.ZipInfo | None,
                         project_counts: dict) -> bool:
    """올릴 때와 같은 검사(20MB, 형식, 프로젝트당 개수)를 통과한 파일만 되살린다."""
    if info is None:
        return False
    content = await asyncio.to_thread(_read_entry, archive, info, MAX_FILE_SIZE)
    if not content:
        return False
    mime = detect_mime_type(content, doc.get("mime_type"), doc.get("file_name") or "")
    if mime is None or mime != doc.get("mime_type"):
        return False
    project_id = doc.get("project_id")
    if project_id is not None:
        if project_id not in project_counts:
            project_counts[project_id] = await db.assets.count_documents({"project_id": project_id})
        if project_counts[project_id] >= MAX_PROJECT_ASSETS:
            return False
        project_counts[project_id] += 1
    doc["size"] = len(content)
    doc["_content"] = content
    return True


async def restore(db: AsyncDatabase, user: dict, source: IO[bytes]) -> dict:
    source.seek(0, 2)
    if source.tell() > MAX_RESTORE_BYTES:
        raise _too_large()
    source.seek(0)
    payload, archive, files = await asyncio.to_thread(_load, source)
    with archive:
        return await _restore(db, user, payload, archive, files)


async def _restore(db: AsyncDatabase, user: dict, payload: dict, archive: zipfile.ZipFile,
                   files: dict[str, zipfile.ZipInfo]) -> dict:
    uid = user["_id"]
    candidates: dict[str, list[dict]] = {}
    totals: dict[str, int] = {}
    for name in COLLECTIONS:
        docs = payload["collections"].get(name) or []
        if not isinstance(docs, list):
            raise _invalid()
        totals[name] = len(docs)
        valid = [d for d in docs if isinstance(d, dict) and isinstance(d.get("_id"), ObjectId)]
        ids = [d["_id"] for d in valid]
        existing = {d["_id"] async for d in db[name].find({"_id": {"$in": ids}}, {"_id": 1})}
        candidates[name] = [{**d, "user_id": uid} for d in valid if d["_id"] not in existing]

    # 남의 프로젝트·문서·대화·파일을 가리키는 자료는 넣지 않는다. 그 id가 주소에 보여도 끼어들 수 없게.
    refs: dict[int, set[ObjectId]] = {}
    for docs in candidates.values():
        for d in docs:
            refs[id(d)] = _refs(d)
    foreign = await _foreign_ids(db, uid, set().union(*refs.values()) if refs else set())
    rejected = 0
    for name, docs in candidates.items():
        kept = [d for d in docs if not (refs[id(d)] & foreign)]
        rejected += len(docs) - len(kept)
        candidates[name] = kept

    added, skipped = {}, {}
    project_counts: dict = {}
    for name in COLLECTIONS:
        fresh = candidates[name]
        # 화면 보조 정보는 (계정, 모음, 키)가 같으면 이미 있는 것으로 본다: 고유 인덱스가 겹친 것을 아래에서 건너뛴다.
        if name == "assets":
            fresh = [d for d in fresh if await _restore_asset(db, d, archive, files.get(str(d["_id"])), project_counts)]
        contents = {d["_id"]: d.pop("_content") for d in fresh if "_content" in d}
        failed = set()
        if fresh:
            try:
                await db[name].insert_many(fresh, ordered=False)
            except BulkWriteError as exc:
                # 고유 인덱스가 겹치는 것(같은 키로 새로 만든 자료)은 건너뛴다.
                failed = {e["index"] for e in exc.details.get("writeErrors", [])}
        fresh = [d for i, d in enumerate(fresh) if i not in failed]
        for d in fresh:
            if d["_id"] in contents:
                await save_file(d["_id"], contents[d["_id"]])
        added[name] = len(fresh)
        skipped[name] = totals[name] - len(fresh)
    return {"added": added, "skipped": skipped, "total_added": sum(added.values()), "rejected": rejected}


def summary_header(counts: dict) -> str:
    return json.dumps(counts, separators=(",", ":"))
