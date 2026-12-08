"""전체 작업 백업(내려받기)과 되살리기.

백업은 zip 한 개다: data.json(계정의 모든 자료, MongoDB 확장 JSON)과 files/(올린 파일·프로필 사진).
되살리기는 백업에 있고 지금 DB에 없는 문서만 다시 넣는다. 이미 있는 문서는 절대 덮어쓰지 않는다.
그래서 같은 백업을 여러 번 올려도 결과가 같고, 지금 작업한 내용이 백업 시점으로 돌아가지 않는다.
"""
import asyncio
import io
import json
import tempfile
import zipfile
from datetime import datetime, timezone

from bson import ObjectId, json_util
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import BulkWriteError

from app.errors import AppError
from app.storage import file_path, save_file

FORMAT = "ax-studio-backup"
VERSION = 1
# 계정(user_id)에 딸린 자료. 실행 기록·사용량·중복 요청 기록처럼 다시 만들 필요 없는 것은 넣지 않는다.
COLLECTIONS = (
    "brands", "projects", "products", "contacts", "stock_records", "ledger_entries", "tasks",
    "structured_docs", "doc_sections", "sns_posts", "conversations", "messages", "items", "assets", "ui_meta",
)
USER_FIELDS = ("email", "creator_name", "theme", "onboarding", "created_at")
MAX_RESTORE_BYTES = 200 * 1024 * 1024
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


def _load(raw: bytes) -> tuple[dict, dict[str, bytes]]:
    try:
        archive = zipfile.ZipFile(io.BytesIO(raw))
        with archive:
            payload = json_util.loads(archive.read("data.json").decode("utf-8"))
            files = {n.removeprefix("files/"): archive.read(n) for n in archive.namelist()
                     if n.startswith("files/") and not n.endswith("/") and "/" not in n.removeprefix("files/")}
    except (zipfile.BadZipFile, KeyError, UnicodeDecodeError, ValueError):
        raise _invalid() from None
    if not isinstance(payload, dict) or payload.get("format") != FORMAT:
        raise _invalid()
    if payload.get("version") != VERSION:
        raise _invalid("이 백업은 지금 버전에서 되살릴 수 없어요.")
    if not isinstance(payload.get("collections"), dict):
        raise _invalid()
    return payload, files


async def restore(db: AsyncDatabase, user: dict, raw: bytes) -> dict:
    if len(raw) > MAX_RESTORE_BYTES:
        raise AppError(413, "BACKUP_TOO_LARGE", "백업 파일이 너무 커요(200MB까지).")
    payload, files = await asyncio.to_thread(_load, raw)
    added, skipped = {}, {}
    for name in COLLECTIONS:
        docs = payload["collections"].get(name) or []
        if not isinstance(docs, list):
            raise _invalid()
        ids = [d.get("_id") for d in docs if isinstance(d, dict) and isinstance(d.get("_id"), ObjectId)]
        existing = {d["_id"] async for d in db[name].find({"_id": {"$in": ids}}, {"_id": 1})}
        fresh = [{**d, "user_id": user["_id"]} for d in docs
                 if isinstance(d, dict) and isinstance(d.get("_id"), ObjectId) and d["_id"] not in existing]
        if name == "ui_meta":
            # 화면 보조 정보는 (계정, 모음, 키)가 같으면 이미 있는 것으로 본다.
            keep = []
            for d in fresh:
                if not await db.ui_meta.find_one({"user_id": user["_id"], "coll": d.get("coll"), "key": d.get("key")}, {"_id": 1}):
                    keep.append(d)
            fresh = keep
        failed = set()
        if fresh:
            try:
                await db[name].insert_many(fresh, ordered=False)
            except BulkWriteError as exc:
                # 고유 인덱스가 겹치는 것(같은 키로 새로 만든 자료)은 건너뛴다.
                failed = {e["index"] for e in exc.details.get("writeErrors", [])}
        fresh = [d for i, d in enumerate(fresh) if i not in failed]
        added[name] = len(fresh)
        skipped[name] = len(docs) - len(fresh)
        if name == "assets":
            for d in fresh:
                content = files.get(str(d["_id"]))
                if content is not None:
                    await save_file(d["_id"], content)
    return {"added": added, "skipped": skipped, "total_added": sum(added.values())}


def summary_header(counts: dict) -> str:
    return json.dumps(counts, separators=(",", ":"))
