"""정산 수입·지출 내역(ledger_entries). 실제로 들어오고 나간 돈을 프로젝트별로 적는다.

원가·판매가격 비교(cost_sheets)와는 따로다. 내역을 적어도 판매가나 비용 입력은 바뀌지 않는다.
지우면 휴지통으로 가고 복원할 수 있다. 합계는 휴지통에 없는 내역만 더한다.
증빙 파일(evidence_ids)과 거래처(contact_id)를 연결할 수 있다. 판매 입금으로 생긴 수입은 sale_id로 판매 기록에 이어진다.
"""
from bson import Int64, ObjectId
from pymongo import ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase

from app.errors import AppError
from app.services import catalog
from app.services.store import conflict, not_found, owned_ids, parse_object_id, recent_push, utcnow

TYPE_LABELS = {"income": "수입", "expense": "지출"}


def view(entry: dict, files: dict | None = None, contacts: dict | None = None) -> dict:
    files, contacts = files or {}, contacts or {}
    evidence = [{"id": ident, "file_name": files[ident]} for ident in entry.get("evidence_ids") or [] if ident in files]
    contact = contacts.get(entry.get("contact_id"))
    return {
        **{key: value for key, value in entry.items() if key != "user_id"},
        "amount": int(entry["amount"]),
        "status": "trash" if entry.get("deleted_at") else "active",
        "evidence": evidence,
        "contact": {"id": entry["contact_id"], "name": contact} if contact is not None else None,
    }


async def _views(db: AsyncDatabase, entries: list[dict]) -> list[dict]:
    """증빙 파일 이름과 거래처 이름을 함께 붙인다. 지워진 파일·거래처는 빼고 보여준다."""
    file_ids = list({i for e in entries for i in e.get("evidence_ids") or []})
    contact_ids = list({e["contact_id"] for e in entries if e.get("contact_id")})
    files = {a["_id"]: a["file_name"] async for a in db.assets.find({"_id": {"$in": file_ids}}, {"file_name": 1})} if file_ids else {}
    contacts = {c["_id"]: c["name"] async for c in db.contacts.find({"_id": {"$in": contact_ids}, "deleted_at": None}, {"name": 1})} if contact_ids else {}
    return [view(entry, files, contacts) for entry in entries]


async def _links(db: AsyncDatabase, user_id: ObjectId, project: dict, changes: dict) -> dict:
    """요청의 증빙·거래처 id를 내 자료인지 확인해 ObjectId로 바꾼다."""
    if changes.get("evidence_ids") is not None:
        changes["evidence_ids"] = await owned_ids(db, "assets", user_id, changes["evidence_ids"])
    if "contact_id" in changes:
        contact_id = changes["contact_id"]
        changes["contact_id"] = (await catalog.get(db, project, user_id, "contacts", contact_id))["_id"] if contact_id else None
    return changes


async def _log(db: AsyncDatabase, project_id: ObjectId, text: str) -> None:
    await db.projects.update_one({"_id": project_id}, {"$push": recent_push(text), "$set": {"updated_at": utcnow()}})


async def list_entries(db: AsyncDatabase, project_id: ObjectId, status: str) -> dict:
    query = {"project_id": project_id, "deleted_at": {"$ne": None} if status == "trash" else None}
    cursor = db.ledger_entries.find(query).sort([("date", -1), ("created_at", -1)])
    entries = await _views(db, await cursor.to_list())
    totals = {"income": 0, "expense": 0}
    async for row in await db.ledger_entries.aggregate([
        {"$match": {"project_id": project_id, "deleted_at": None}},
        {"$group": {"_id": "$type", "total": {"$sum": "$amount"}}},
    ]):
        totals[row["_id"]] = int(row["total"])
    return {**totals, "entries": entries}


async def insert_entry(db: AsyncDatabase, user_id: ObjectId, project_id: ObjectId, fields: dict) -> dict:
    """확인을 마친 값으로 내역 하나를 적는다(판매 입금도 여기로 들어온다)."""
    now = utcnow()
    entry = {
        "user_id": user_id, "project_id": project_id, "type": fields["type"], "title": fields["title"],
        "amount": Int64(fields["amount"]), "date": fields["date"].isoformat(), "note": fields.get("note") or "",
        "evidence_ids": fields.get("evidence_ids") or [], "contact_id": fields.get("contact_id"),
        "sale_id": fields.get("sale_id"),
        "deleted_at": None, "revision": 1, "created_at": now, "updated_at": now,
    }
    entry["_id"] = (await db.ledger_entries.insert_one(entry)).inserted_id
    await _log(db, project_id, f"정산 내역 추가 · {TYPE_LABELS[entry['type']]} {fields['amount']:,}원")
    return (await _views(db, [entry]))[0]


async def create_entry(db: AsyncDatabase, user_id: ObjectId, project: dict, body) -> dict:
    fields = await _links(db, user_id, project, body.model_dump())
    return await insert_entry(db, user_id, project["_id"], fields)


async def _get(db: AsyncDatabase, project_id: ObjectId, entry_id: str) -> dict:
    entry = await db.ledger_entries.find_one({"_id": parse_object_id(entry_id), "project_id": project_id})
    if entry is None:
        raise not_found()
    return entry


async def update_entry(db: AsyncDatabase, user_id: ObjectId, project: dict, entry_id: str, changes: dict, revision: int) -> dict:
    entry = await _get(db, project["_id"], entry_id)
    if entry.get("sale_id"):
        # 판매 입금은 판매 기록의 거래처를 따른다. 휴지통에 있는 입금은 복원한 뒤 고친다.
        changes.pop("contact_id", None)
        if entry.get("deleted_at"):
            raise AppError(409, "SALE_PAYMENT_LOCKED", "휴지통에 있는 판매 입금은 고칠 수 없습니다. 먼저 복원해 주세요.")
        if (changes.get("type", entry["type"]) != entry["type"]
                or changes.get("amount", int(entry["amount"])) != int(entry["amount"])):
            raise AppError(409, "SALE_PAYMENT_LOCKED", "판매 입금 내역은 금액·구분을 바꿀 수 없습니다. 삭제한 뒤 다시 입금을 기록해 주세요.")
    changes = await _links(db, user_id, project, changes)
    if "date" in changes:
        changes["date"] = changes["date"].isoformat()
    if "amount" in changes:
        changes["amount"] = Int64(changes["amount"])
    updated = await db.ledger_entries.find_one_and_update(
        {"_id": entry["_id"], "revision": revision},
        {"$set": {**changes, "updated_at": utcnow()}, "$inc": {"revision": 1}},
        return_document=ReturnDocument.AFTER,
    )
    if updated is None:
        raise conflict()
    return (await _views(db, [updated]))[0]


async def reserve_payment(db: AsyncDatabase, sale_id: ObjectId, amount: int) -> None:
    """판매 기록의 누적 입금(paid_total)을 판매 금액 안에서만 늘린다. 동시에 들어온 입금·복원이 판매 금액을 넘지 못하게 한다."""
    sale = await db.stock_records.find_one({"_id": sale_id}, {"amount": 1})
    if sale is None:
        raise not_found()
    limit = int(sale.get("amount") or 0) - amount
    claimed = await db.stock_records.update_one(
        {"_id": sale_id, "$or": [{"paid_total": {"$lte": limit}}, {"paid_total": {"$exists": False}, "amount": {"$gte": amount}}]},
        {"$inc": {"paid_total": amount}},
    )
    if not claimed.modified_count:
        raise AppError(422, "OVERPAID", "입금액이 미입금액보다 많습니다.")


async def release_payment(db: AsyncDatabase, sale_id: ObjectId, amount: int) -> None:
    await db.stock_records.update_one({"_id": sale_id}, {"$inc": {"paid_total": -amount}})


async def set_trashed(db: AsyncDatabase, project_id: ObjectId, entry_id: str, trashed: bool) -> dict:
    entry = await _get(db, project_id, entry_id)
    now = utcnow()
    sale_id, amount = entry.get("sale_id"), int(entry["amount"])
    # 판매 입금을 휴지통에 넣고 빼면 판매 기록의 누적 입금도 함께 바뀐다(복원은 미입금액 안에서만).
    changing = bool(entry.get("deleted_at")) != trashed
    if sale_id and changing and not trashed:
        await reserve_payment(db, sale_id, amount)
    updated = await db.ledger_entries.find_one_and_update(
        {"_id": entry["_id"], "deleted_at": entry.get("deleted_at")},
        {"$set": {"deleted_at": now if trashed else None, "updated_at": now}, "$inc": {"revision": 1}},
        return_document=ReturnDocument.AFTER,
    )
    if updated is None:
        if sale_id and changing and not trashed:
            await release_payment(db, sale_id, amount)
        raise conflict()
    if sale_id and changing and trashed:
        await release_payment(db, sale_id, amount)
    if trashed:
        await _log(db, project_id, f"정산 내역 삭제 · {entry['title']}")
    return (await _views(db, [updated]))[0]
