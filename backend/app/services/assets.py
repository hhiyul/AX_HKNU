import asyncio
import io
import re
import zipfile
from datetime import datetime, timezone

from bson import ObjectId, json_util
from fastapi import UploadFile
from pymongo.asynchronous.database import AsyncDatabase

from app.errors import AppError
from app.services.store import get_owned_asset, get_owned_brand, get_owned_project, not_found
from app.storage import delete_file, save_file

MAX_FILE_SIZE = 20 * 1024 * 1024
# 프로젝트 하나에 올릴 수 있는 파일 수(프로토타입과 같음). 브랜드에만 속한 파일은 세지 않는다.
MAX_PROJECT_ASSETS = 20
MAX_NAME_LENGTH = 255
DOCX_TYPE = "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
PDF_TYPE = "application/pdf"
HEIF_TYPE = "image/heic"
# HEIC·HEIF(아이폰 사진)의 ftyp 상표. 브라우저가 못 보여 주므로 올릴 때 JPEG로 바꾼다.
HEIF_BRANDS = {b"heic", b"heix", b"hevc", b"hevx", b"heim", b"heis", b"mif1", b"msf1"}
ACCEPTED = "TXT, MD, DOCX, PDF, PNG, JPEG, WebP, GIF, HEIC"


def _is_docx(data: bytes) -> bool:
    try:
        with zipfile.ZipFile(io.BytesIO(data)) as archive:
            return "word/document.xml" in archive.namelist()
    except zipfile.BadZipFile:
        return False


def detect_mime_type(data: bytes, declared_type: str | None, file_name: str = "") -> str | None:
    """보낸 쪽이 알린 형식을 믿지 않고 파일 내용으로 판별한다."""
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return "image/png"
    if data.startswith(b"\xff\xd8\xff"):
        return "image/jpeg"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "image/webp"
    if data[:6] in (b"GIF87a", b"GIF89a"):
        return "image/gif"
    if data[4:8] == b"ftyp" and data[8:12] in HEIF_BRANDS:
        return HEIF_TYPE
    if data.startswith(b"%PDF-"):
        return PDF_TYPE
    if data.startswith(b"PK\x03\x04"):
        return DOCX_TYPE if _is_docx(data) else None
    # 글자 파일은 내용만으로 구분할 수 없어 보낸 형식이나 확장자가 글자 파일일 때만 받는다.
    extension = file_name.lower().rsplit(".", 1)[-1]
    claims_text = (declared_type or "").startswith("text/") or extension in ("txt", "md")
    if not data or not claims_text or b"\x00" in data:
        return None
    if decode_text(data) is None:
        return None
    return "text/markdown" if extension == "md" else "text/plain"


def decode_text(data: bytes) -> str | None:
    """UTF-8(BOM 포함)을 먼저, 안 되면 한글 윈도 메모장의 CP949로 읽는다. 둘 다 안 되면 None."""
    for encoding in ("utf-8-sig", "cp949"):
        try:
            text = data.decode(encoding)
        except UnicodeDecodeError:
            continue
        if "\x00" not in text:
            return text
    return None


def heif_to_jpeg(data: bytes) -> bytes | None:
    """HEIC·HEIF를 JPEG로. 바꿀 수 없으면 None."""
    try:
        import pillow_heif
        from PIL import Image

        pillow_heif.register_heif_opener()
        with Image.open(io.BytesIO(data)) as image:
            out = io.BytesIO()
            image.convert("RGB").save(out, format="JPEG", quality=90)
            return out.getvalue()
    except Exception:
        return None


def clean_file_name(name: str | None) -> str:
    # 경로를 떼고 제어 문자를 지운다. 표시용으로만 쓰는 값이다.
    base = re.split(r"[/\\]", name or "")[-1]
    return re.sub(r"[\x00-\x1f\x7f]", "", base).strip()[-MAX_NAME_LENGTH:] or "file"


async def create_asset(
    db: AsyncDatabase,
    user_id: ObjectId,
    file: UploadFile,
    brand_id: str | None,
    asset_type: str,
    project_id: str | None,
) -> dict:
    if not brand_id and not project_id:
        raise AppError(422, "ASSET_OWNER_REQUIRED", "brand_id와 project_id 중 하나는 보내야 합니다.")
    brand = await get_owned_brand(db, user_id, brand_id) if brand_id else None
    project = await get_owned_project(db, user_id, project_id) if project_id else None
    if brand and project and project.get("brand_id") != brand["_id"]:
        raise not_found()

    if project and await db.assets.count_documents({"project_id": project["_id"]}) >= MAX_PROJECT_ASSETS:
        raise AppError(409, "ASSET_LIMIT", f"프로젝트에는 파일을 {MAX_PROJECT_ASSETS}개까지 올릴 수 있습니다. 쓰지 않는 파일을 지운 뒤 다시 올려 주세요.")
    data = await file.read(MAX_FILE_SIZE + 1)
    if len(data) > MAX_FILE_SIZE:
        raise AppError(413, "FILE_TOO_LARGE", "파일은 20MB까지 올릴 수 있습니다.")
    file_name = clean_file_name(file.filename)
    mime_type = detect_mime_type(data, file.content_type, file_name)
    if mime_type is None:
        raise AppError(422, "INVALID_ASSET", f"{ACCEPTED} 파일만 올릴 수 있습니다.")
    if mime_type == HEIF_TYPE:
        converted = await asyncio.to_thread(heif_to_jpeg, data)
        if converted is None:
            raise AppError(422, "INVALID_ASSET", "HEIC 사진을 열지 못했습니다. JPEG로 바꿔서 올려 주세요.")
        data, mime_type = converted, "image/jpeg"
        file_name = re.sub(r"\.(heic|heif)$", "", file_name, flags=re.I) + ".jpg"
    if asset_type != "document" and not mime_type.startswith("image/"):
        raise AppError(422, "INVALID_ASSET", "로고·배너·상품 이미지는 PNG, JPEG, WebP, GIF, HEIC 파일만 올릴 수 있습니다.")

    asset_id = ObjectId()
    now = datetime.now(timezone.utc)
    asset = {
        "_id": asset_id,
        "user_id": user_id,
        "brand_id": brand["_id"] if brand else None,
        "project_id": project["_id"] if project else None,
        "ai_job_id": None,
        "asset_type": asset_type,
        "source": "upload",
        "file_url": f"/assets/{asset_id}/file",
        "file_name": file_name,
        "mime_type": mime_type,
        "created_at": now,
        "updated_at": now,
    }
    await save_file(asset_id, data)
    try:
        await db.assets.insert_one(asset)
    except Exception:
        await delete_file(asset_id)
        raise
    return asset


async def list_assets(
    db: AsyncDatabase, user_id: ObjectId, brand_id: str | None, project_id: str | None, page
) -> list[dict]:
    if not brand_id and not project_id:
        raise AppError(422, "VALIDATION_ERROR", "입력값을 확인해 주세요: brand_id 또는 project_id")
    query = {"user_id": user_id}
    if brand_id:
        query["brand_id"] = (await get_owned_brand(db, user_id, brand_id))["_id"]
    if project_id:
        query["project_id"] = (await get_owned_project(db, user_id, project_id))["_id"]
    cursor = db.assets.find(query).sort("created_at", -1)
    return await cursor.skip(page.skip).limit(page.limit).to_list()


async def delete_asset(db: AsyncDatabase, user_id: ObjectId, asset_id: str) -> None:
    asset = await get_owned_asset(db, user_id, asset_id)
    await db.brands.update_many({"logo_asset_id": asset["_id"]}, {"$set": {"logo_asset_id": None}})
    await db.projects.update_many({"file_refs": asset["_id"]}, {"$pull": {"file_refs": asset["_id"]}})
    # 증빙·SNS 게시 이미지·문서 이미지에서도 연결을 푼다.
    await db.ledger_entries.update_many({"evidence_ids": asset["_id"]}, {"$pull": {"evidence_ids": asset["_id"]}})
    await db.sns_posts.update_many({"images.asset_id": asset["_id"]}, {"$pull": {"images": {"asset_id": asset["_id"]}}})
    await db.structured_docs.update_many({"images.asset_id": asset["_id"]}, {"$pull": {"images": {"asset_id": asset["_id"]}}})
    await db.assets.delete_one({"_id": asset["_id"]})
    await delete_file(asset["_id"])


async def _used(db: AsyncDatabase, user_id: ObjectId, ids: list[ObjectId], skip_meta: tuple[str, str] | None) -> set[ObjectId]:
    """ids 가운데 어디선가(제품·문서 사본·대화·참고 파일·로고·증빙·게시 이미지·화면 보조 저장소) 쓰는 파일."""
    texts = [str(i) for i in ids]
    used: set[ObjectId] = set()
    by_text = {str(i): i for i in ids}
    async for p in db.products.find({"user_id": user_id, "photo_ids": {"$in": texts}}, {"photo_ids": 1}):
        used |= {by_text[t] for t in p["photo_ids"] if t in by_text}
    async for d in db.structured_docs.find({"user_id": user_id, "product_snapshots.photo_ids": {"$in": texts}}, {"product_snapshots.photo_ids": 1}):
        used |= {by_text[t] for snap in d.get("product_snapshots") or [] for t in snap.get("photo_ids") or [] if t in by_text}
    checks = [
        ("messages", "asset_ids"), ("messages", "source_ids"), ("projects", "file_refs"), ("brands", "logo_asset_id"),
        ("ledger_entries", "evidence_ids"), ("sns_posts", "images.asset_id"), ("structured_docs", "images.asset_id"),
        ("doc_sections", "material_ids"),
    ]
    for coll, field in checks:
        # 파일 id를 ObjectId로 둔 곳과 글자로 둔 곳이 섞여 있어 둘 다 찾는다.
        for found in await db[coll].distinct(field, {"user_id": user_id, field: {"$in": [*ids, *texts]}}):
            if str(found) in by_text:
                used.add(by_text[str(found)])
    left = [t for t in texts if by_text[t] not in used]
    if left:
        # 화면 보조 저장소에 사진 주소로 남은 것(그 제품 자신의 사본은 뺀다)
        async for meta in db.ui_meta.find({"user_id": user_id}, {"coll": 1, "key": 1, "data": 1}):
            if skip_meta and (meta.get("coll"), meta.get("key")) == skip_meta:
                continue
            blob = json_util.dumps(meta.get("data"))
            used |= {by_text[t] for t in left if t in blob}
    return used


async def drop_unused_photos(db: AsyncDatabase, user_id: ObjectId, product_id: ObjectId, removed: list[str]) -> int:
    """제품에서 뺀 사진 가운데 어디에도 쓰지 않는 것을 지운다(프로젝트 파일 한도를 차지하지 않게)."""
    ids = [ObjectId(t) for t in dict.fromkeys(removed) if ObjectId.is_valid(t)]
    if not ids:
        return 0
    candidates = [a["_id"] async for a in db.assets.find(
        {"_id": {"$in": ids}, "user_id": user_id, "asset_type": "product_image"}, {"_id": 1})]
    if not candidates:
        return 0
    used = await _used(db, user_id, candidates, ("products", str(product_id)))
    gone = [i for i in candidates if i not in used]
    if gone:
        await db.assets.delete_many({"_id": {"$in": gone}, "user_id": user_id})
        for ident in gone:
            await delete_file(ident)
    return len(gone)


async def asset_links(db: AsyncDatabase, user_id: ObjectId, asset_id: str) -> dict:
    """이 파일을 쓰는 곳: 문서(항목 자료·문서 이미지), SNS 글 게시 이미지, 정산 증빙. 휴지통 자료는 뺀다."""
    asset = await get_owned_asset(db, user_id, asset_id)
    ident = asset["_id"]
    doc_ids = {row["doc_id"] async for row in db.doc_sections.find({"user_id": user_id, "material_ids": ident}, {"doc_id": 1})}
    docs = await db.structured_docs.find(
        {"user_id": user_id, "deleted_at": None, "$or": [{"_id": {"$in": list(doc_ids)}}, {"images.asset_id": ident}]},
        {"title": 1, "project_id": 1, "template_id": 1},
    ).sort("updated_at", -1).to_list()
    posts = await db.sns_posts.find(
        {"user_id": user_id, "deleted_at": None, "images.asset_id": ident}, {"title": 1, "project_id": 1}
    ).sort("updated_at", -1).to_list()
    entries = await db.ledger_entries.find(
        {"user_id": user_id, "deleted_at": None, "evidence_ids": ident}, {"title": 1, "project_id": 1, "date": 1, "type": 1}
    ).sort("date", -1).to_list()
    return {"docs": docs, "sns_posts": posts, "ledger_entries": entries}
