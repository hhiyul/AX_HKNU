"""HF 화면(front)의 작업 공간 저장소. 기존 자료(brands·projects·products·tasks…)를 그대로 읽고 쓴다.

화면은 브랜드와 항목(프로젝트·제품·문서·일정·정산·대화·참고 자료)을 화면 id로 다룬다.
- 화면 id는 화면에서 만든 자료면 ui_cid, 예전 자료면 Mongo id(문자열)다.
- 프로젝트 없이 브랜드에 둔 항목은 브랜드 공통 작업 공간(숨은 프로젝트)에 저장한다.
- 화면 값 전체는 ui에, 화면 상태 문구는 ui_status에 함께 둔다. 기존 필드도 채워 AI·내보내기가 같은 자료를 본다.
변환 규칙은 hf_mapping.py에 있다.
"""
import datetime as dt
import json
from typing import Any

from bson import Int64, ObjectId
from pymongo import ReturnDocument
from pymongo.errors import DuplicateKeyError
from pymongo.asynchronous.database import AsyncDatabase

from app.errors import AppError
from app.services import templates
from app.schemas.stock import PaymentCreate, StockLine, StockRecordCreate
from app.services import brands as brands_service
from app.services import projects as projects_service
from app.services import stock as stock_service
from app.services.hf_mapping import (
    brand_columns, brand_fields, by_fid, contact_fields, doc_kind, fid, is_contact, item_fields, iso,
    ledger_columns, ledger_fields, product_columns, product_fields, product_options, project_columns,
    project_fields, reviewed_steps, sale_fields, section_texts, sns_fields, structured_fields, task_columns, task_fields, task_status, template_of, value_of, number,
    short,
)

# 사진을 data URL로 담는 항목이 있어 넉넉히 두되, Mongo 문서 한도(16MB)보다는 작게.
MAX_ENTRY_BYTES = 8 * 1024 * 1024
MAX_STATE_BYTES = 8 * 1024 * 1024
MAX_BRANDS = 50
KIND_COLLECTIONS = {
    "project": ("projects",), "product": ("products",), "document": ("structured_docs", "sns_posts"),
    "schedule": ("tasks",), "accounting": ("ledger_entries", "stock_records"), "chat": ("conversations",),
    "reference": ("items", "contacts"),
}
REVISIONED = {"projects", "products", "structured_docs", "sns_posts", "tasks", "ledger_entries", "conversations",
              "items", "contacts"}
DEFAULT_STATUS = {"product": "등록 완료", "document": "작성 중", "schedule": "예정", "accounting": "등록 완료",
                  "chat": "등록 완료", "reference": "등록 완료", "project": "등록 완료"}


def _size(value: Any) -> int:
    return len(json.dumps(value, ensure_ascii=False, default=str).encode())


def _too_large() -> AppError:
    return AppError(413, "HF_TOO_LARGE", "저장할 내용이 너무 커요. 사진을 줄이거나 나눠서 저장해 주세요.")


def _now() -> dt.datetime:
    return dt.datetime.now(dt.timezone.utc)


# ── 불러오기 ──
SALE_LOCKED = AppError(409, "SALE_RECORD_LOCKED", "판매 기록은 지울 수 없어요. 제품 화면에서 재고 조정으로 바로잡아 주세요.")


def _entry(doc: dict, kind: str, brand_fid: str, project_fid: str | None, name: str, fields: dict,
           status: str | None = None) -> dict:
    out = {
        "id": fid(doc), "brandId": brand_fid, "kind": kind, "name": name or "이름 없음",
        "status": status or doc.get("ui_status") or DEFAULT_STATUS[kind], "fields": fields,
        "created": iso(doc.get("created_at")),
    }
    if doc.get("updated_at"):
        out["updated"] = iso(doc["updated_at"])
    if project_fid:
        out["projectId"] = project_fid
    if doc.get("deleted_at"):
        out["deleted"] = True
    return out


def brand_view(brand: dict) -> dict:
    return {"id": fid(brand), "name": brand.get("name") or "이름 없는 브랜드", "author": brand.get("artist_name") or "",
            "image": brand.get("ui_image"), "fields": brand_fields(brand)}


async def _adopt_brandless(db: AsyncDatabase, user_id: ObjectId) -> None:
    """브랜드 없이 만든 예전 프로젝트는 화면에서 보이도록 '내 작업' 브랜드에 묶는다."""
    query = {"user_id": user_id, "brand_id": None, "common": {"$ne": True}}
    if not await db.projects.find_one(query, {"_id": 1}):
        return
    now = _now()
    brand = await db.brands.find_one({"user_id": user_id, "ui_adopted": True})
    if brand is None:
        brand = {"user_id": user_id, "brand_type": "existing", "name": "내 작업", "keywords": [], "colors": [],
                 "categories": [], "tones": [], "status": "completed", "ui_adopted": True,
                 "created_at": now, "updated_at": now}
        brand["_id"] = (await db.brands.insert_one(brand)).inserted_id
    await db.projects.update_many(query, {"$set": {"brand_id": brand["_id"]}})
    await db.products.update_many({"user_id": user_id, "brand_id": None}, {"$set": {"brand_id": brand["_id"]}})


async def _grouped(db: AsyncDatabase, name: str, query: dict, key: str) -> dict:
    out: dict = {}
    async for doc in db[name].find(query).sort("_id", 1):
        out.setdefault(doc.get(key), []).append(doc)
    return out


async def load(db: AsyncDatabase, user_id: ObjectId) -> dict:
    await _adopt_brandless(db, user_id)
    brands = await db.brands.find({"user_id": user_id}).sort("created_at", 1).to_list(MAX_BRANDS)
    bfid = {b["_id"]: fid(b) for b in brands}
    projects = await db.projects.find(
        {"user_id": user_id, "brand_id": {"$in": list(bfid)}, "purging": {"$ne": True}}
    ).to_list(None)
    # 프로젝트 id → (브랜드 화면 id, 프로젝트 화면 id(공통이면 없음), 공통 여부)
    where = {p["_id"]: (bfid[p["brand_id"]], None if p.get("common") else fid(p), bool(p.get("common"))) for p in projects}
    entries = [_entry(p, "project", where[p["_id"]][0], None, p.get("name") or "", project_fields(p))
               for p in projects if not p.get("common")]
    owned = {"user_id": user_id, "project_id": {"$in": list(where)}}

    records = await _grouped(db, "stock_records", owned, "product_id")
    async for p in db.products.find(owned):
        b, pf, _ = where[p["project_id"]]
        entries.append(_entry(p, "product", b, pf, p.get("name") or "", product_fields(p, records.get(p["_id"], [])),
                              p.get("ui_status") or ("등록 완료" if p.get("status") == "registered" else "작성 중")))

    docs = await db.structured_docs.find(owned).to_list(None)
    sections = await _grouped(db, "doc_sections", {"doc_id": {"$in": [d["_id"] for d in docs]}}, "doc_id")
    for d in docs:
        b, pf, common = where[d["project_id"]]
        entries.append(_entry(d, "document", b, pf, d.get("title") or "", structured_fields(d, sections.get(d["_id"], []), common)))
    async for s in db.sns_posts.find(owned):
        b, pf, _ = where[s["project_id"]]
        entries.append(_entry(s, "document", b, pf, s.get("title") or "", sns_fields(s),
                              s.get("ui_status") or ("작성 완료" if s.get("status") == "saved" else "작성 중")))
    async for t in db.tasks.find(owned):
        b, pf, _ = where[t["project_id"]]
        entries.append(_entry(t, "schedule", b, pf, t.get("title") or "", task_fields(t), task_status(t)))
    # 판매 입금으로 생긴 수입은 그 판매(아래)의 입금액에 들어 있다.
    ledger = await db.ledger_entries.find({**owned, "sale_id": None}).to_list(None)
    links = await _ledger_links(db, ledger)
    for e in ledger:
        b, pf, _ = where[e["project_id"]]
        entries.append(_entry(e, "accounting", b, pf, e.get("title") or "", {**_without_links(ledger_fields(e)), **links(e)}))
    for rows in records.values():
        for r in rows:
            if r.get("type") == "sale" and (r.get("amount") or 0) > 0:
                b, pf, _ = where[r["project_id"]]
                entries.append(_entry(r, "accounting", b, pf, f"{r.get('product_name') or '제품'} 판매", sale_fields(r),
                                      "등록 완료"))

    convs = await db.conversations.find(owned).to_list(None)
    legacy = [c["_id"] for c in convs if not c.get("ui")]
    messages = await _grouped(db, "messages", {"conversation_id": {"$in": legacy}}, "conversation_id") if legacy else {}
    for c in convs:
        b, pf, _ = where[c["project_id"]]
        fields = dict(c.get("ui") or {})
        if not c.get("ui"):
            rows = sorted(messages.get(c["_id"], []), key=lambda m: m.get("ordinal", 0))
            fields["messages"] = json.dumps([{"role": "user" if m["role"] == "USER" else "assistant", "text": m["content"]}
                                             for m in rows if m.get("content")], ensure_ascii=False)
        fields["serverConversationId"] = str(c["_id"])
        fields["serverProjectId"] = str(c["project_id"])
        entries.append(_entry(c, "chat", b, pf, c.get("title") or "새 대화", fields))

    async for i in db.items.find({**owned, "kind": "record"}):
        b, pf, _ = where[i["project_id"]]
        entries.append(_entry(i, "reference", b, pf, i.get("title") or "기록", item_fields(i)))
    contact_query = {"user_id": user_id, "$or": [{"project_id": {"$in": list(where)}},
                                                {"project_id": None, "brand_id": {"$in": list(bfid)}}]}
    async for c in db.contacts.find(contact_query):
        if c.get("project_id"):
            b, pf, _ = where[c["project_id"]]
        else:
            b, pf = bfid[c["brand_id"]], None
        entries.append(_entry(c, "reference", b, pf, c.get("name") or "", contact_fields(c)))

    entries.sort(key=lambda e: e["created"])
    state = await db.hf_state.find_one({"user_id": user_id}) or {}
    return {"brands": [brand_view(b) for b in brands], "entries": entries, "state": state.get("data") or {}}


# ── 브랜드 ──
async def _brand(db: AsyncDatabase, user_id: ObjectId, cid: str) -> dict:
    brand = await db.brands.find_one(by_fid(user_id, cid))
    if brand is None:
        # 막 만든 브랜드가 아직 저장되지 않았을 수 있다: 화면이 다시 보내게 503.
        raise AppError(503, "BRAND_NOT_READY", "브랜드를 저장하는 중이에요. 잠시 후 다시 시도해 주세요.")
    return brand


async def save_brand(db: AsyncDatabase, user_id: ObjectId, cid: str, body: dict) -> dict:
    if _size(body) > MAX_ENTRY_BYTES:
        raise _too_large()
    now = _now()
    fields = body.get("fields") or {}
    values = {**brand_columns(body["name"], body.get("author") or "", fields), "ui": fields,
              "ui_image": body.get("image"), "status": "completed", "updated_at": now}
    old = await db.brands.find_one(by_fid(user_id, cid))
    if old:
        brand = await db.brands.find_one_and_update({"_id": old["_id"]}, {"$set": values}, return_document=ReturnDocument.AFTER)
        return brand_view(brand)
    if await db.brands.count_documents({"user_id": user_id}) >= MAX_BRANDS:
        raise AppError(409, "HF_LIMIT", f"브랜드는 {MAX_BRANDS}개까지 등록할 수 있어요.")
    brand = {"user_id": user_id, "brand_type": "existing", "keywords": [], "logo_asset_id": None, "ui_cid": cid,
             "created_at": now, **values}
    brand["_id"] = (await db.brands.insert_one(brand)).inserted_id
    return brand_view(brand)


async def delete_brand(db: AsyncDatabase, user_id: ObjectId, cid: str) -> None:
    brand = await db.brands.find_one(by_fid(user_id, cid))
    if brand:
        await brands_service.delete_brand(db, user_id, str(brand["_id"]))


async def common_project(db: AsyncDatabase, user_id: ObjectId, cid: str) -> dict:
    """브랜드 공통 작업 공간(숨은 프로젝트). 없으면 만든다."""
    brand = await _brand(db, user_id, cid)
    await projects_service.common_project(db, user_id, str(brand["_id"]))
    return await db.projects.find_one({"user_id": user_id, "brand_id": brand["_id"], "common": True})


async def _project_for(db: AsyncDatabase, user_id: ObjectId, brand: dict, project_cid: str | None) -> dict:
    if not project_cid:
        return await common_project(db, user_id, fid(brand))
    project = await db.projects.find_one({**by_fid(user_id, project_cid), "brand_id": brand["_id"]})
    if project is None:
        raise AppError(503, "PROJECT_NOT_READY", "프로젝트를 저장하는 중이에요. 잠시 후 다시 시도해 주세요.")
    return project


# ── 항목 저장 ──
async def _find(db: AsyncDatabase, user_id: ObjectId, kind: str, cid: str) -> tuple[str, dict | None]:
    for name in KIND_COLLECTIONS[kind]:
        query = by_fid(user_id, cid)
        if name == "projects":
            query["common"] = {"$ne": True}
        doc = await db[name].find_one(query)
        if doc:
            return name, doc
    return "", None


async def _upsert(db: AsyncDatabase, name: str, old: dict | None, values: dict, insert: dict) -> dict:
    if old:
        update: dict = {"$set": values}
        if name in REVISIONED:
            update["$inc"] = {"revision": 1}
        return await db[name].find_one_and_update({"_id": old["_id"]}, update, return_document=ReturnDocument.AFTER)
    doc = {**insert, **values}
    if name in REVISIONED:
        doc.setdefault("revision", 1)
    try:
        doc["_id"] = (await db[name].insert_one(doc)).inserted_id
    except DuplicateKeyError:
        # 같은 화면 id를 두 요청이 동시에 만들었다: 먼저 만든 것을 고친다.
        found = await db[name].find_one({"user_id": doc["user_id"], "ui_cid": doc.get("ui_cid")})
        if found is None:
            raise
        return await _upsert(db, name, found, values, insert)
    return doc


async def _save_sections(db: AsyncDatabase, user_id: ObjectId, doc: dict, texts: dict[str, str], now,
                         reviewed: set[str] = frozenset()) -> None:
    """화면 입력값을 서버 문서 항목 글로 맞춘다. 바뀐 항목만 고쳐 예전 화면·내보내기·AI가 같은 글을 본다.
    reviewed: 새 화면에서 직접 확인한 항목. 지금 글(revision)을 검토 완료로 기록해 예전 화면과 같이 쓴다."""
    stored = {s["section_id"]: s async for s in db.doc_sections.find({"doc_id": doc["_id"]})}
    # 예전 화면은 양식의 모든 항목이 있다고 본다. 없는 항목은 빈 글로 만든다.
    all_ids = [meta.section_id for meta in templates.get(doc["template_id"], doc.get("template_version") or 1).sections]
    for section_id in all_ids:
        text = texts.get(section_id, "")
        old = stored.get(section_id)
        if old is None:
            revision = 1 if text else 0
            await db.doc_sections.insert_one({
                "user_id": user_id, "project_id": doc["project_id"], "doc_id": doc["_id"], "section_id": section_id,
                "text": text, "draft": None, "draft_revision": 0, "revision": revision,
                "reviewed_revision": revision if revision and section_id in reviewed else None,
                "material_ids": [], "updated_at": now,
            })
            continue
        changes: dict = {}
        revision = old.get("revision") or 0
        if section_id in texts and (old.get("text") or "") != text:
            revision += 1
            changes = {"$set": {"text": text, "updated_at": now}, "$inc": {"revision": 1}}
        has_text = bool((text if section_id in texts else old.get("text") or "").strip())
        if section_id in reviewed and has_text and old.get("reviewed_revision") != revision:
            changes.setdefault("$set", {})["reviewed_revision"] = revision
        if changes:
            await db.doc_sections.update_one({"_id": old["_id"]}, changes)


async def save_entry(db: AsyncDatabase, user_id: ObjectId, cid: str, body: dict) -> dict:
    if _size(body) > MAX_ENTRY_BYTES:
        raise _too_large()
    brand = await _brand(db, user_id, body["brandId"])
    kind, fields, name, status = body["kind"], body.get("fields") or {}, body["name"], body.get("status") or ""
    found_in, old = await _find(db, user_id, kind, cid)
    if found_in == "stock_records":
        await _pay_sale(db, user_id, old, body)
        return {"id": cid}
    now = _now()
    deleted_at = ((old or {}).get("deleted_at") or now) if body.get("deleted") else None
    common = {"ui": fields, "ui_status": status, "updated_at": now, "deleted_at": deleted_at}
    base_insert = {"user_id": user_id, "ui_cid": cid, "created_at": now}

    if kind == "project":
        values = {**project_columns(name, fields), **common, "brand_id": brand["_id"]}
        insert = projects_service._new_project(user_id, {"current_step": "overview", "stage": "planning",
                                                         "deliverables": [], "common": False}, brand["_id"])
        await _upsert(db, "projects", old, values, {**insert, "ui_cid": cid})
        return {"id": cid}

    project = await _project_for(db, user_id, brand, body.get("projectId"))
    owned = {"project_id": project["_id"]}
    if kind == "product":
        await _save_product(db, user_id, cid, project, brand, old, name, status, fields, {**common, **owned}, base_insert)
    elif kind == "document":
        name_ = found_in or doc_kind(fields)
        if name_ == "sns_posts":
            body_text = value_of(fields, "본문", "내용")
            values = {"title": short(name, 200), "body": body_text, "status": "saved" if body_text.strip() else "draft",
                      "hashtags": short(value_of(fields, "해시태그"), 500) or None, **common, **owned}
            await _upsert(db, "sns_posts", old, values, {**base_insert, "images": [], "product_ids": []})
        else:
            values = {"title": short(name, 200), **common, **owned}
            insert = {**base_insert, "template_id": template_of(fields), "template_version": 1, "images": []}
            doc = await _upsert(db, "structured_docs", old, values, insert)
            await _save_sections(db, user_id, doc, section_texts(doc["template_id"], fields), now,
                                 reviewed_steps(doc["template_id"], fields, doc.get("template_version") or 1))
    elif kind == "schedule":
        await _upsert(db, "tasks", old, {**task_columns(name, status, fields), **common, **owned},
                      {**base_insert, **await _series(db, user_id, fields)})
    elif kind == "accounting":
        values = ledger_columns(name, fields)
        if not values["amount"] or values["amount"] < 1:
            raise AppError(422, "AMOUNT_REQUIRED", "금액을 1원 이상 입력해 주세요.")
        values["amount"] = Int64(values["amount"])
        values["evidence_ids"] = await _evidence_ids(db, user_id, fields)
        values["contact_id"] = await _contact_id(db, user_id, fields)
        await _upsert(db, "ledger_entries", old, {**values, **common, **owned}, {**base_insert, "sale_id": None})
    elif kind == "chat":
        await _upsert(db, "conversations", old, {"title": short(name, 200), **common, **owned},
                      {**base_insert, "message_count": 0, "preview": ""})
    elif kind == "reference":
        if (found_in or ("contacts" if is_contact(fields) else "items")) == "contacts":
            scope_brand = bool(project.get("common"))
            values = {"name": short(name, 200), "category": "거래처", "contact": "", "note": short(value_of(fields, "내용")),
                      "scope": "brand" if scope_brand else "project", "brand_id": brand["_id"],
                      "project_id": None if scope_brand else project["_id"], **common}
            await _upsert(db, "contacts", old, values, base_insert)
        else:
            content = "\n".join(x for x in (value_of(fields, "URL"), value_of(fields, "내용")) if x)
            values = {"title": short(name, 200), "content": content, **common, **owned}
            await _upsert(db, "items", old, values, {**base_insert, "kind": "record", "key": f"ui-{cid}"})
    return {"id": cid}


async def _save_product(db, user_id, cid, project, brand, old, name, status, fields, common, base_insert) -> None:
    registered = status != "작성 중"
    locked = bool(old and old.get("quantity_initialized_at"))
    values = {**product_columns(name, fields), **common, "brand_id": brand["_id"],
              "options": product_options(fields, (old or {}).get("options") or [], locked),
              "status": "registered" if registered or locked else "draft",
              "photo_ids": await _photo_ids(db, user_id, fields)}
    if values["status"] == "registered" and not locked:
        values["quantity_initialized_at"] = _now()
    insert = {**base_insert, "quantity_date": dt.date.today().isoformat()}
    product = await _upsert(db, "products", old, values, insert)
    if product["status"] == "registered":
        await _record_quantities(db, user_id, project, product, fields)


# ── 정산 증빙·거래처 ──
# 화면 필드 '증빙'은 [{"id": 파일 id, "name": 파일 이름}] JSON, '거래처'는 참고 자료(거래처)의 화면 id.
def _evidence_list(fields: dict) -> list[dict]:
    try:
        rows = json.loads(fields.get("증빙") or "[]")
    except ValueError:
        return []
    return [r for r in rows if isinstance(r, dict) and isinstance(r.get("id"), str)] if isinstance(rows, list) else []


async def _evidence_ids(db, user_id, fields) -> list[ObjectId]:
    """증빙 파일 중 이 계정의 파일만 남긴다(예전 화면의 증빙 파일과 같은 칸)."""
    wanted = list(dict.fromkeys(ObjectId(r["id"]) for r in _evidence_list(fields) if ObjectId.is_valid(r["id"])))
    mine = {a["_id"] async for a in db.assets.find({"_id": {"$in": wanted}, "user_id": user_id}, {"_id": 1})}
    return [i for i in wanted if i in mine]


async def _contact_id(db, user_id, fields) -> ObjectId | None:
    cid = (fields.get("거래처") or "").strip()
    if not cid:
        return None
    contact = await db.contacts.find_one({**by_fid(user_id, cid), "deleted_at": None}, {"_id": 1})
    return contact["_id"] if contact else None


def _without_links(fields: dict) -> dict:
    """증빙·거래처는 서버 칸이 기준이다(예전 화면에서 빼면 새 화면에서도 빠진다)."""
    return {k: v for k, v in fields.items() if k not in ("증빙", "거래처")}


async def _ledger_links(db, ledger: list[dict]):
    """정산 내역의 증빙 파일·거래처를 화면 필드로. 예전 화면에서 붙인 것도 그대로 보인다."""
    file_ids = list({i for e in ledger for i in e.get("evidence_ids") or []})
    contact_ids = list({e["contact_id"] for e in ledger if e.get("contact_id")})
    files = {a["_id"]: a.get("file_name") or "파일" async for a in db.assets.find({"_id": {"$in": file_ids}}, {"file_name": 1})}
    contacts = {c["_id"]: fid(c) async for c in db.contacts.find({"_id": {"$in": contact_ids}, "deleted_at": None},
                                                                  {"ui_cid": 1})}

    def links(entry: dict) -> dict:
        evidence = [{"id": str(i), "name": files[i]} for i in entry.get("evidence_ids") or [] if i in files]
        out = {"증빙": json.dumps(evidence, ensure_ascii=False) if evidence else "",
               "거래처": contacts.get(entry.get("contact_id"), "")}
        return {k: v for k, v in out.items() if v}
    return links


async def _photo_ids(db, user_id, fields) -> list[str]:
    """화면 사진 칸의 'asset:<id>' 중 이 계정의 이미지 파일만 제품 사진으로 둔다(예전 화면·AI가 같은 사진을 본다)."""
    ids = []
    for key in ("image", "대표이미지", "상세이미지"):
        value = fields.get(key) or ""
        if value.startswith("asset:") and value[6:] not in ids:
            ids.append(value[6:])
    wanted = [ObjectId(i) for i in ids if ObjectId.is_valid(i)]
    images = {str(a["_id"]) async for a in db.assets.find(
        {"_id": {"$in": wanted}, "user_id": user_id, "mime_type": {"$in": ["image/png", "image/jpeg", "image/webp", "image/gif"]}}, {"_id": 1})}
    return [i for i in ids if i in images]


async def _record_quantities(db, user_id, project, product, fields) -> None:
    """화면의 누적 제작·판매·조정 수량이 늘었으면 그만큼 기존 기록(stock_records)을 남긴다."""
    options = product.get("options") or []
    current = {
        "production": sum(o.get("recorded_produced") or 0 for o in options),
        "sale": sum(o.get("recorded_sold") or 0 for o in options),
        "adjust": sum(o.get("adjusted_quantity") or 0 for o in options),
    }
    wanted = {"production": "produced", "sale": "sold", "adjust": "adjustment"}
    for kind, key in wanted.items():
        try:
            target = int(float(fields.get(key) or 0))
        except ValueError:
            continue
        delta = target - current[kind]
        if delta == 0 or (kind != "adjust" and delta < 0):
            continue
        lines = _lines(options, abs(delta), kind == "sale" or delta < 0)
        if kind == "sale":
            # 새 화면은 판매 금액·입금을 정산 내역에 따로 적는다. 여기서 금액을 붙이면 미입금이 두 번 잡힌다.
            lines = [line.model_copy(update={"unit_price": 0}) for line in lines]
        body = StockRecordCreate(
            type=kind, date=dt.date.today(), lines=lines,
            direction=("increase" if delta > 0 else "decrease") if kind == "adjust" else None,
            reason="화면에서 재고 조정" if kind == "adjust" else "",
        )
        await stock_service.create_record(db, project, user_id, str(product["_id"]), body)


def _lines(options: list[dict], quantity: int, taking: bool) -> list[StockLine]:
    """늘리는 기록은 첫 옵션에, 줄이는 기록(판매·감소)은 재고가 있는 옵션부터 나눠 담는다."""
    if not taking:
        return [StockLine(option_index=0, quantity=quantity)]
    lines, left = [], quantity
    for i, option in enumerate(options):
        take = min(max(option.get("inventory") or 0, 0), left)
        if take:
            lines.append(StockLine(option_index=i, quantity=take))
            left -= take
        if not left:
            return lines
    raise AppError(422, "NOT_ENOUGH_STOCK", "현재 재고보다 많이 줄일 수 없어요.")


async def _series(db: AsyncDatabase, user_id: ObjectId, fields: dict) -> dict:
    """화면에서 한 번에 만든 반복 할 일(같은 '반복묶음')을 기존 반복 묶음(series_id)으로 잇는다."""
    repeat = value_of(fields, "반복")
    group = value_of(fields, "반복묶음")
    if repeat not in ("weekly", "monthly") or not group:
        return {"repeat": "none", "series_id": None}
    sibling = await db.tasks.find_one({"user_id": user_id, "ui.반복묶음": group, "series_id": {"$ne": None}},
                                      {"series_id": 1})
    return {"repeat": repeat, "series_id": sibling["series_id"] if sibling else ObjectId()}


async def _pay_sale(db: AsyncDatabase, user_id: ObjectId, sale: dict, body: dict) -> None:
    """예전 판매 기록은 고치거나 지우지 않는다. 정산 화면에서 늘린 입금액만 기존 판매 입금으로 남긴다."""
    if body.get("deleted"):
        raise SALE_LOCKED
    paid = number(value_of(body.get("fields") or {}, "입금액")) or 0
    delta = paid - int(sale.get("paid_total") or 0)
    if delta < 0:
        raise AppError(409, "PAYMENT_LOCKED", "이미 받은 입금은 줄일 수 없어요. 정산에서 지출로 바로잡아 주세요.")
    if delta > 0:
        await stock_service.add_payment(db, sale["project_id"], user_id, str(sale["_id"]),
                                        PaymentCreate(amount=delta, date=dt.date.today()))


async def delete_entry(db: AsyncDatabase, user_id: ObjectId, cid: str) -> None:
    """휴지통에서 완전히 지운 항목. 프로젝트는 기존 완전 삭제 절차(자료 포함)를 따른다."""
    if await db.stock_records.find_one(by_fid(user_id, cid), {"_id": 1}):
        raise SALE_LOCKED
    for kind, names in KIND_COLLECTIONS.items():
        for name in names:
            query = by_fid(user_id, cid)
            if name == "projects":
                query["common"] = {"$ne": True}
                project = await db.projects.find_one(query)
                if project:
                    if not project.get("deleted_at"):
                        await db.projects.update_one({"_id": project["_id"]}, {"$set": {"deleted_at": _now()}})
                    await projects_service.delete_project(db, user_id, str(project["_id"]), True)
                    return
                continue
            doc = await db[name].find_one_and_delete(query)
            if doc:
                if name == "structured_docs":
                    await db.doc_sections.delete_many({"doc_id": doc["_id"]})
                return


async def save_state(db: AsyncDatabase, user_id: ObjectId, data: dict) -> dict:
    if _size(data) > MAX_STATE_BYTES:
        raise _too_large()
    await db.hf_state.update_one({"user_id": user_id}, {"$set": {"data": data, "updated_at": _now()}}, upsert=True)
    return data


async def project_target(db: AsyncDatabase, user_id: ObjectId, brand_cid: str, project_cid: str | None) -> dict:
    """프로젝트가 없으면 브랜드 공통 작업 공간."""
    brand = await _brand(db, user_id, brand_cid)
    project = await _project_for(db, user_id, brand, project_cid)
    return {"project_id": str(project["_id"]), "brand_id": str(brand["_id"])}


async def entry_target(db: AsyncDatabase, user_id: ObjectId, cid: str, body: dict) -> dict:
    """화면 항목의 실제 문서(모음·id·프로젝트 id). 화면에 보이는 내용으로 먼저 저장해 최신 글을 쓰게 한다."""
    await save_entry(db, user_id, cid, body)
    found_in, doc = await _find(db, user_id, body["kind"], cid)
    project_id = doc.get("project_id") if found_in != "projects" else doc["_id"]
    return {"collection": found_in, "id": str(doc["_id"]), "project_id": str(project_id) if project_id else None}


async def chat_target(db: AsyncDatabase, user_id: ObjectId, cid: str, body: dict) -> dict:
    """AI에 물을 대화: 화면 대화 항목에 맞는 프로젝트·대화 id. 없으면 지금 저장한다."""
    _, conv = await _find(db, user_id, "chat", cid)
    if conv is None:
        await save_entry(db, user_id, cid, {**body, "kind": "chat"})
        _, conv = await _find(db, user_id, "chat", cid)
    return {"project_id": str(conv["project_id"]), "conversation_id": str(conv["_id"])}
