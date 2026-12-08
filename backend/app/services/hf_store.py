"""HF 화면(front, hf-web)의 작업 공간 저장소.

화면은 브랜드·항목(프로젝트·제품·문서·일정·정산·대화·참고 자료)을 화면에서 만든 id(UUID)로 다룬다.
여기서는 그 id 그대로 계정별로 저장한다. 항목의 세부 값은 화면 라벨을 키로 한 fields(문자열 사전)에 둔다.

브랜드는 실제 brands 문서도 함께 만들어(brand_ref) AI 실행이 쓰는 브랜드 공통 작업 공간을 열 수 있게 한다.
"""
import json
from datetime import datetime, timezone
from typing import Any

from bson import ObjectId
from pymongo import ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase

from app.errors import AppError
from app.services import projects as projects_service

KINDS = ("project", "product", "document", "schedule", "accounting", "chat", "reference")
# 사진을 data URL로 담는 항목이 있어 넉넉히 두되, Mongo 문서 한도(16MB)보다는 작게.
MAX_ENTRY_BYTES = 8 * 1024 * 1024
MAX_STATE_BYTES = 8 * 1024 * 1024
MAX_BRANDS = 50
MAX_ENTRIES = 20000
NAME_LIMIT = 100


def _size(value: Any) -> int:
    return len(json.dumps(value, ensure_ascii=False, default=str).encode())


def _too_large() -> AppError:
    return AppError(413, "HF_TOO_LARGE", "저장할 내용이 너무 커요. 사진을 줄이거나 나눠서 저장해 주세요.")


def _now() -> datetime:
    return datetime.now(timezone.utc)


def brand_view(doc: dict) -> dict:
    return {
        "id": doc["cid"],
        "name": doc.get("name") or "",
        "author": doc.get("author") or "",
        "image": doc.get("image"),
        "fields": doc.get("fields") or {},
    }


def entry_view(doc: dict) -> dict:
    out = {
        "id": doc["cid"],
        "brandId": doc["brand_cid"],
        "kind": doc["kind"],
        "name": doc.get("name") or "",
        "status": doc.get("status") or "",
        "fields": doc.get("fields") or {},
        "created": doc.get("created") or "",
    }
    if doc.get("project_cid"):
        out["projectId"] = doc["project_cid"]
    if doc.get("deleted"):
        out["deleted"] = True
    if doc.get("updated"):
        out["updated"] = doc["updated"]
    return out


async def load(db: AsyncDatabase, user_id: ObjectId) -> dict:
    brands = await db.hf_brands.find({"user_id": user_id}).sort("created_at", 1).to_list(MAX_BRANDS)
    entries = await db.hf_entries.find({"user_id": user_id}).sort("created_at", 1).to_list(MAX_ENTRIES)
    state = await db.hf_state.find_one({"user_id": user_id}) or {}
    return {
        "brands": [brand_view(b) for b in brands],
        "entries": [entry_view(e) for e in entries],
        "state": state.get("data") or {},
    }


async def _sync_real_brand(db: AsyncDatabase, user_id: ObjectId, doc: dict | None, name: str, author: str) -> ObjectId:
    """AI 실행용 실제 brands 문서를 만들거나 이름을 맞춘다."""
    now = _now()
    values = {"name": name[:NAME_LIMIT] or None, "artist_name": author[:NAME_LIMIT] or None}
    ref = (doc or {}).get("brand_ref")
    if ref and await db.brands.find_one_and_update(
        {"_id": ref, "user_id": user_id}, {"$set": {**values, "updated_at": now}}, return_document=ReturnDocument.AFTER
    ):
        return ref
    real = {
        "user_id": user_id, "brand_type": "existing", "keywords": [], "colors": [], "categories": [], "tones": [],
        "description": None, "target_customer": None, "value": None, "expression_example": None,
        "avoid_expressions": None, "sns_url": None, "website": None, "contact": None, "logo_asset_id": None,
        "status": "completed" if values["name"] else "draft", "created_at": now, "updated_at": now, **values,
    }
    result = await db.brands.insert_one(real)
    return result.inserted_id


async def save_brand(db: AsyncDatabase, user_id: ObjectId, cid: str, body: dict) -> dict:
    if _size(body) > MAX_ENTRY_BYTES:
        raise _too_large()
    found = {"user_id": user_id, "cid": cid}
    old = await db.hf_brands.find_one(found)
    if old is None and await db.hf_brands.count_documents({"user_id": user_id}) >= MAX_BRANDS:
        raise AppError(409, "HF_LIMIT", f"브랜드는 {MAX_BRANDS}개까지 등록할 수 있어요.")
    ref = await _sync_real_brand(db, user_id, old, body["name"], body.get("author") or "")
    now = _now()
    values = {
        "name": body["name"], "author": body.get("author") or "", "image": body.get("image"),
        "fields": body.get("fields") or {}, "brand_ref": ref, "updated_at": now,
    }
    doc = await db.hf_brands.find_one_and_update(
        found, {"$set": values, "$setOnInsert": {"created_at": now}}, upsert=True, return_document=ReturnDocument.AFTER
    )
    return brand_view(doc)


async def delete_brand(db: AsyncDatabase, user_id: ObjectId, cid: str) -> None:
    doc = await db.hf_brands.find_one_and_delete({"user_id": user_id, "cid": cid})
    await db.hf_entries.delete_many({"user_id": user_id, "brand_cid": cid})
    if doc and doc.get("brand_ref"):
        # AI 실행용으로 만든 실제 브랜드는 숨은 공통 작업 공간과 함께 지운다.
        await db.projects.delete_many({"user_id": user_id, "brand_id": doc["brand_ref"], "common": True})
        await db.brands.delete_one({"_id": doc["brand_ref"], "user_id": user_id})


async def _owned_brand(db: AsyncDatabase, user_id: ObjectId, cid: str) -> dict:
    brand = await db.hf_brands.find_one({"user_id": user_id, "cid": cid})
    if brand is None:
        raise AppError(404, "NOT_FOUND", "브랜드를 찾을 수 없어요. 새로고침 후 다시 시도해 주세요.")
    return brand


async def save_entry(db: AsyncDatabase, user_id: ObjectId, cid: str, body: dict) -> dict:
    if _size(body) > MAX_ENTRY_BYTES:
        raise _too_large()
    await _owned_brand(db, user_id, body["brandId"])
    found = {"user_id": user_id, "cid": cid}
    old = await db.hf_entries.find_one(found, {"brand_cid": 1, "kind": 1})
    if old is None and await db.hf_entries.count_documents({"user_id": user_id}) >= MAX_ENTRIES:
        raise AppError(409, "HF_LIMIT", "저장할 수 있는 항목 수를 넘었어요. 휴지통을 비워 주세요.")
    if old and old["brand_cid"] != body["brandId"]:
        raise AppError(409, "HF_BRAND_MISMATCH", "다른 브랜드의 항목은 바꿀 수 없어요.")
    now = _now()
    values = {
        "brand_cid": body["brandId"], "project_cid": body.get("projectId") or None, "kind": body["kind"],
        "name": body["name"], "status": body.get("status") or "", "fields": body.get("fields") or {},
        "deleted": bool(body.get("deleted")), "created": body.get("created") or now.isoformat(),
        "updated": body.get("updated"), "updated_at": now,
    }
    doc = await db.hf_entries.find_one_and_update(
        found, {"$set": values, "$setOnInsert": {"created_at": now}}, upsert=True, return_document=ReturnDocument.AFTER
    )
    return entry_view(doc)


async def delete_entry(db: AsyncDatabase, user_id: ObjectId, cid: str) -> None:
    await db.hf_entries.delete_one({"user_id": user_id, "cid": cid})


async def save_state(db: AsyncDatabase, user_id: ObjectId, data: dict) -> dict:
    if _size(data) > MAX_STATE_BYTES:
        raise _too_large()
    await db.hf_state.update_one(
        {"user_id": user_id}, {"$set": {"data": data, "updated_at": _now()}}, upsert=True
    )
    return data


async def common_project(db: AsyncDatabase, user_id: ObjectId, cid: str) -> dict:
    """브랜드의 AI 대화용 공통 작업 공간(숨은 프로젝트)."""
    brand = await _owned_brand(db, user_id, cid)
    if not brand.get("brand_ref"):
        brand["brand_ref"] = await _sync_real_brand(db, user_id, None, brand.get("name") or "", brand.get("author") or "")
        await db.hf_brands.update_one({"_id": brand["_id"]}, {"$set": {"brand_ref": brand["brand_ref"]}})
    return await projects_service.common_project(db, user_id, str(brand["brand_ref"]))
