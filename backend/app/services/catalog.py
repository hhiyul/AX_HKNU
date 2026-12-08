"""인증된 사용자 관리 API와 에이전트 읽기가 공유하는 Mongo 정본."""
import datetime as dt
from pymongo import ReturnDocument
from app.errors import AppError
from app.services.store import conflict, not_found, parse_object_id, utcnow


def query(project, user_id, kind):
    base = {"user_id": user_id, "deleted_at": None}
    if kind == "contacts" and project.get("brand_id"):
        return {**base, "$or": [{"project_id": project["_id"]}, {"project_id": None, "brand_id": project["brand_id"]}]}
    return {**base, "project_id": project["_id"]}


async def get(db, project, user_id, kind, ident):
    obj = await db[kind].find_one({**query(project, user_id, kind), "_id": parse_object_id(ident)})
    if obj is None:
        raise not_found()
    return obj


def missing(product):
    # 제품 사진은 선택이다. 올리지 않아도 등록할 수 있다.
    required = [k for k in ("name", "intent", "material", "process", "options", "quantity_date") if not product.get(k)]
    if product.get("sale_price") is None:
        required.append("sale_price")
    for i, option in enumerate(product.get("options", [])):
        for key in ("name", "size", "color"):
            if not option.get(key):
                required.append(f"options.{i}.{key}")
        for key in ("initial_quantity", "produced_quantity", "sold_quantity", "replenishment_threshold"):
            if option.get(key) is None:
                required.append(f"options.{i}.{key}")
    return required


def missing_label(field):
    labels = {"name": "제품명", "intent": "기획 의도", "material": "재료", "process": "제작 과정",
              "photo_ids": "제품 사진", "options": "제품 옵션", "quantity_date": "초기 수량 기준일",
              "sale_price": "기본 판매가", "size": "크기", "color": "색상", "initial_quantity": "기존 수량",
              "produced_quantity": "제작 완료 수량", "sold_quantity": "기존 판매 수량", "replenishment_threshold": "재입고 기준 수량"}
    if field.startswith("options."):
        _, index, key = field.split(".")
        return f"옵션 {int(index) + 1} {('옵션명' if key == 'name' else labels[key])}"
    return labels[field]


async def validate_product(db, user_id, body, old=None):
    if body.get("quantity_date"):
        try:
            dt.date.fromisoformat(body["quantity_date"])
        except ValueError:
            raise AppError(422, "INVALID_DATE", "실제 기준일을 입력해 주세요.") from None
    for ident in body["photo_ids"]:
        photo = await db.assets.find_one({"_id": parse_object_id(ident), "user_id": user_id})
        if not photo or photo.get("mime_type") not in ("image/png", "image/jpeg", "image/webp", "image/gif"):
            raise AppError(422, "INVALID_PHOTO", "접근 가능한 제품 사진을 선택해 주세요.")
    for option in body["options"]:
        total = (option.get("initial_quantity") or 0) + (option.get("produced_quantity") or 0)
        if (option.get("sold_quantity") or 0) > total:
            raise AppError(422, "INVALID_QUANTITY", "기존 판매 수량이 초기·제작 수량보다 많습니다.")
    if body["status"] == "registered" and missing(body):
        raise AppError(422, "PRODUCT_INCOMPLETE", "등록에 필요한 정보: " + ", ".join(map(missing_label, missing(body))))
    if old and old.get("quantity_initialized_at"):
        fields = ("initial_quantity", "produced_quantity", "sold_quantity")
        prior = [[o.get(k) for k in fields] for o in old["options"]]
        after = [[o.get(k) for k in fields] for o in body["options"]]
        # 등록 후에는 기존 옵션의 기초 수량을 바꾸지 않는다. 새 옵션은 뒤에 덧붙일 수 있다.
        if old.get("quantity_date") != body.get("quantity_date") or after[:len(prior)] != prior:
            raise AppError(409, "INITIAL_QUANTITY_LOCKED", "최초 등록한 수량과 기준일은 다시 반영하지 않습니다.")
    for option in body["options"]:
        option["inventory"] = inventory_of(option)


# 등록 후 제작·판매·재고 조정 기록(stock_records)이 옵션에 더하는 누적값. 서버만 바꾼다.
RECORDED = ("recorded_produced", "recorded_sold", "adjusted_quantity")


def inventory_of(option: dict) -> int:
    """기초 수량(기존+제작−기존 판매)에 등록 후 기록을 더한 현재 재고."""
    return ((option.get("initial_quantity") or 0) + (option.get("produced_quantity") or 0) - (option.get("sold_quantity") or 0)
            + (option.get("recorded_produced") or 0) - (option.get("recorded_sold") or 0) + (option.get("adjusted_quantity") or 0))


def carry_recorded(old: dict | None, body: dict) -> None:
    """제품을 다시 저장해도 기록으로 쌓인 수량은 유지한다. 옵션은 등록 후 뒤에만 덧붙으므로 순서로 맞춘다."""
    previous = (old or {}).get("options") or []
    for i, option in enumerate(body["options"]):
        for key in RECORDED:
            option[key] = (previous[i].get(key) or 0) if i < len(previous) else 0


async def save(db, project, user_id, kind, body, ident=None):
    old = await get(db, project, user_id, kind, ident) if ident else None
    data = body.model_dump(exclude={"revision"})
    if kind == "products":
        carry_recorded(old, data)
        await validate_product(db, user_id, data, old)
        if data["status"] == "registered":
            data["quantity_initialized_at"] = old.get("quantity_initialized_at") if old and old.get("quantity_initialized_at") else utcnow()
    elif data["scope"] == "brand" and not project.get("brand_id"):
        raise AppError(422, "NO_BRAND", "브랜드 공통 거래처는 연결된 브랜드가 필요합니다.")
    data.update(user_id=user_id, project_id=None if kind == "contacts" and data["scope"] == "brand" else project["_id"],
                brand_id=project.get("brand_id"), updated_at=utcnow())
    if old:
        updated = await db[kind].find_one_and_update({"_id": old["_id"], "revision": body.revision, "deleted_at": None},
                    {"$set": data, "$inc": {"revision": 1}}, return_document=ReturnDocument.AFTER)
        if not updated:
            raise conflict()
        if kind == "products":
            removed = [i for i in old.get("photo_ids") or [] if i not in set(updated.get("photo_ids") or [])]
            if removed:
                from app.services import assets
                await assets.drop_unused_photos(db, user_id, updated["_id"], removed)
        return updated
    data.update(revision=1, created_at=utcnow(), deleted_at=None)
    data["_id"] = (await db[kind].insert_one(data)).inserted_id
    return data


async def snapshot(db, project, user_id, ids):
    result = []
    for ident in dict.fromkeys(ids):
        product = await brand_product(db, project, user_id, ident)
        if product["status"] != "registered" or missing(product):
            raise AppError(422, "PRODUCT_INCOMPLETE", "등록 완료된 제품만 문서에 선택할 수 있습니다.")
        for photo_id in product["photo_ids"]:
            if not await db.assets.find_one({"_id": parse_object_id(photo_id), "user_id": user_id}):
                raise AppError(422, "PRODUCT_PHOTO_UNAVAILABLE", "제품 사진을 다시 확인한 뒤 선택해 주세요.")
        result.append({k: v for k, v in product.items() if k not in ("user_id", "deleted_at")})
    return result


async def brand_product(db, project, user_id, ident):
    """문서 라인업용: 이 프로젝트 제품이거나, 같은 브랜드의 다른 프로젝트 제품."""
    product = await db.products.find_one({"_id": parse_object_id(ident), "user_id": user_id, "deleted_at": None})
    if product is None:
        raise not_found()
    if product["project_id"] != project["_id"] and (not project.get("brand_id") or product.get("brand_id") != project["brand_id"]):
        raise not_found()
    return product


async def account_products(db, user_id, brand_id=None):
    """여러 프로젝트의 등록 완료 제품(문서 라인업 선택). 보관함·휴지통 프로젝트의 제품은 뺀다."""
    project_query = {"user_id": user_id, "deleted_at": None, "archived_at": None}
    if brand_id is not None:
        project_query["brand_id"] = brand_id
    projects = {p["_id"]: p async for p in db.projects.find(project_query, {"name": 1})}
    cursor = db.products.find({"user_id": user_id, "deleted_at": None, "status": "registered",
                               "project_id": {"$in": list(projects)}}).sort("updated_at", -1)
    return [{**product, "project_name": projects[product["project_id"]].get("name")} async for product in cursor]
