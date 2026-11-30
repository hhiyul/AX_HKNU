"""등록한 제품의 제작·판매·재고 조정 기록(stock_records)과 판매 입금.

- 기록은 고치거나 지우지 않는다. 잘못 남긴 기록은 반대 방향의 재고 조정으로 정정한다.
- 기록을 남기면 제품 옵션의 누적값(recorded_produced·recorded_sold·adjusted_quantity)과 재고가 함께 바뀐다.
- 판매 입금은 정산 수입 내역(ledger_entries, sale_id)으로 남긴다. 입금액은 휴지통에 없는 그 내역들의 합이다.
"""
import datetime as dt

from bson import Int64, ObjectId
from pymongo import ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase

from app.errors import AppError
from app.services import catalog, ledger
from app.services.store import not_found, parse_object_id, recent_push, utcnow

TYPE_LABELS = {"production": "제작", "sale": "판매", "adjust": "재고 조정"}
# 기록 종류별로 옵션에서 늘어나는 누적값
COUNTER = {"production": "recorded_produced", "sale": "recorded_sold", "adjust": "adjusted_quantity"}


def _stock_changed() -> AppError:
    return AppError(409, "STOCK_CHANGED", "그 사이 재고가 바뀌었습니다. 최신 수량을 확인한 뒤 다시 기록해 주세요.")


def _sign(body) -> int:
    if body.type == "sale" or (body.type == "adjust" and body.direction == "decrease"):
        return -1
    return 1


async def _contact(db: AsyncDatabase, project: dict, user_id: ObjectId, contact_id: str | None) -> dict | None:
    if not contact_id:
        return None
    return await catalog.get(db, project, user_id, "contacts", contact_id)


def _lines(product: dict, body, sign: int) -> list[dict]:
    """요청 줄마다 옵션 이름·단가·금액·반영 후 재고를 채운다. 재고가 모자라면 422."""
    options = product.get("options") or []
    lines = []
    for line in body.lines:
        if line.option_index >= len(options):
            raise not_found()
        option = options[line.option_index]
        after = catalog.inventory_of(option) + sign * line.quantity
        if after < 0:
            raise AppError(422, "NOT_ENOUGH_STOCK", f"{option.get('name') or '옵션'}의 현재 재고보다 많이 줄일 수 없습니다.")
        row = {"option_index": line.option_index, "option_name": option.get("name") or "", "quantity": line.quantity,
               "stock_after": after}
        if body.type == "sale":
            price = line.unit_price
            if price is None:
                price = option.get("sale_price") if option.get("sale_price") is not None else product.get("sale_price") or 0
            row.update(unit_price=price, amount=price * line.quantity)
        lines.append(row)
    return lines


async def _apply_to_product(db: AsyncDatabase, product: dict, kind: str, lines: list[dict], sign: int) -> dict:
    """옵션 누적값과 재고를 한 번에 바꾼다. 읽은 뒤 제품이 바뀌었으면 409."""
    inc: dict = {"revision": 1}
    for line in lines:
        prefix = f"options.{line['option_index']}."
        inc[prefix + COUNTER[kind]] = sign * line["quantity"] if kind == "adjust" else line["quantity"]
        inc[prefix + "inventory"] = sign * line["quantity"]
    updated = await db.products.find_one_and_update(
        {"_id": product["_id"], "revision": product["revision"], "deleted_at": None},
        {"$inc": inc, "$set": {"updated_at": utcnow()}},
        return_document=ReturnDocument.AFTER,
    )
    if updated is None:
        raise _stock_changed()
    return updated


async def paid_amounts(db: AsyncDatabase, sale_ids: list[ObjectId]) -> dict[ObjectId, int]:
    """판매 기록별 입금액(휴지통에 없는 정산 수입 내역의 합)."""
    if not sale_ids:
        return {}
    rows = await db.ledger_entries.aggregate([
        {"$match": {"sale_id": {"$in": sale_ids}, "deleted_at": None}},
        {"$group": {"_id": "$sale_id", "total": {"$sum": "$amount"}}},
    ])
    return {row["_id"]: int(row["total"]) async for row in rows}


def view(record: dict, paid: dict[ObjectId, int]) -> dict:
    result = {key: value for key, value in record.items() if key != "user_id"}
    if record["type"] == "sale":
        amount = int(record.get("amount") or 0)
        result["paid_amount"] = paid.get(record["_id"], 0)
        result["unpaid_amount"] = max(amount - result["paid_amount"], 0)
        result["amount"] = amount
    return result


async def _views(db: AsyncDatabase, records: list[dict]) -> list[dict]:
    paid = await paid_amounts(db, [r["_id"] for r in records if r["type"] == "sale"])
    return [view(record, paid) for record in records]


async def _income(db: AsyncDatabase, user_id: ObjectId, project_id: ObjectId, record: dict, amount: int,
                  day: dt.date, note: str = "") -> dict:
    """미입금액 안에서 누적 입금을 먼저 잡고 수입 내역을 적는다. 적지 못하면 잡은 금액을 되돌린다."""
    await ledger.reserve_payment(db, record["_id"], amount)
    title = f"{record['product_name']} 판매 입금"[:100]
    try:
        return await ledger.insert_entry(db, user_id, project_id, {
            "type": "income", "title": title, "amount": amount, "date": day, "note": note[:200],
            "sale_id": record["_id"], "contact_id": record.get("contact_id"),
        })
    except BaseException:
        await ledger.release_payment(db, record["_id"], amount)
        raise


async def _undo_product(db: AsyncDatabase, product_id: ObjectId, kind: str, lines: list[dict], sign: int) -> None:
    """기록을 남기지 못했을 때 먼저 바꾼 재고를 되돌린다(기록 없는 재고 변화가 남지 않게)."""
    inc: dict = {"revision": 1}
    for line in lines:
        prefix = f"options.{line['option_index']}."
        inc[prefix + COUNTER[kind]] = -(sign * line["quantity"] if kind == "adjust" else line["quantity"])
        inc[prefix + "inventory"] = -sign * line["quantity"]
    await db.products.update_one({"_id": product_id}, {"$inc": inc, "$set": {"updated_at": utcnow()}})


async def create_record(db: AsyncDatabase, project: dict, user_id: ObjectId, product_id: str, body) -> dict:
    product = await catalog.get(db, project, user_id, "products", product_id)
    if product.get("status") != "registered":
        raise AppError(409, "PRODUCT_NOT_REGISTERED", "등록을 마친 제품만 수량을 기록할 수 있습니다.")
    contact = await _contact(db, project, user_id, body.contact_id) if body.type == "sale" else None
    sign = _sign(body)
    lines = _lines(product, body, sign)
    amount = sum(line.get("amount", 0) for line in lines)
    if body.paid_amount > amount:
        raise AppError(422, "OVERPAID", "입금액이 판매 금액보다 많습니다.")
    updated = await _apply_to_product(db, product, body.type, lines, sign)
    now = utcnow()
    record = {
        "user_id": user_id, "project_id": project["_id"], "product_id": product["_id"],
        "product_name": product.get("name") or "이름 없는 제품", "type": body.type, "date": body.date.isoformat(),
        "lines": lines, "note": body.note, "direction": body.direction if body.type == "adjust" else None,
        "reason": body.reason if body.type == "adjust" else "",
        "contact_id": contact["_id"] if contact else None,
        "contact_name": (contact["name"] if contact else body.contact_name) if body.type == "sale" else "",
        "amount": Int64(amount) if body.type == "sale" else None,
        "paid_total": 0 if body.type == "sale" else None,
        "created_at": now,
    }
    try:
        record["_id"] = (await db.stock_records.insert_one(record)).inserted_id
        if body.paid_amount:
            await _income(db, user_id, project["_id"], record, body.paid_amount, body.paid_date, body.note)
    except BaseException:
        # 재고만 바뀌고 근거 기록이 없는 상태를 남기지 않는다.
        if record.get("_id") is not None:
            await db.stock_records.delete_one({"_id": record["_id"]})
        await _undo_product(db, product["_id"], body.type, lines, sign)
        raise
    count = sum(line["quantity"] for line in lines)
    await db.projects.update_one({"_id": project["_id"]}, {
        "$push": recent_push(f"{TYPE_LABELS[body.type]} 기록 · {record['product_name']} {count}개"),
        "$set": {"updated_at": now},
    })
    return {"record": (await _views(db, [record]))[0], "product": updated}


async def list_records(db: AsyncDatabase, project_id: ObjectId, product_id: str | None, kind: str | None) -> list[dict]:
    query: dict = {"project_id": project_id}
    if product_id:
        query["product_id"] = parse_object_id(product_id)
    if kind:
        query["type"] = kind
    records = await db.stock_records.find(query).sort([("date", -1), ("created_at", -1)]).to_list()
    return await _views(db, records)


async def list_sales(db: AsyncDatabase, project_id: ObjectId, unpaid_only: bool) -> dict:
    sales = await list_records(db, project_id, None, "sale")
    total_unpaid = sum(sale["unpaid_amount"] for sale in sales)
    shown = [sale for sale in sales if sale["unpaid_amount"] > 0] if unpaid_only else sales
    return {"unpaid": total_unpaid, "sales": shown}


async def add_payment(db: AsyncDatabase, project_id: ObjectId, user_id: ObjectId, record_id: str, body) -> dict:
    record = await db.stock_records.find_one({"_id": parse_object_id(record_id), "project_id": project_id, "type": "sale"})
    if record is None:
        raise not_found()
    # 미입금액 확인은 _income이 판매 기록의 누적 입금으로 한 번에 한다(동시 입금도 넘지 못함).
    await _income(db, user_id, project_id, record, body.amount, body.date, body.note)
    return (await _views(db, [record]))[0]


async def unpaid_total(db: AsyncDatabase, project_id: ObjectId) -> int:
    return (await list_sales(db, project_id, True))["unpaid"]
