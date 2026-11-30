"""프로젝트 개요(작업실 홈)와 AI에 넘길 맥락(Projection). 상품기획은 제품 정보(products)다."""
import hashlib

from pymongo.asynchronous.database import AsyncDatabase

from app.services import catalog, projects

SECTIONS = ["project_basic", "linked_brand", "products"]
# AI가 기획으로 읽는 제품 정보. 사진·옵션 세부는 넣지 않고 옵션 수와 재고 합만 요약한다.
PRODUCT_FIELDS = ("name", "status", "intent", "material", "process", "cost", "sale_price", "price_estimated")
MAX_PRODUCTS = 20


async def _products(db: AsyncDatabase, project: dict) -> list[dict]:
    cursor = db.products.find(catalog.query(project, project["user_id"], "products")).sort("updated_at", -1)
    return await cursor.limit(MAX_PRODUCTS).to_list()


def product_plan(product: dict) -> dict:
    """제품 하나의 기획 요약. AI 맥락·문서 참고·기획 내보내기가 같이 쓴다."""
    options = product.get("options") or []
    stock = sum((o.get("initial_quantity") or 0) + (o.get("produced_quantity") or 0) - (o.get("sold_quantity") or 0) for o in options)
    return {
        "id": str(product["_id"]),
        **{key: product.get(key) for key in PRODUCT_FIELDS},
        "options": [o.get("name") for o in options],
        "stock": stock,
        "revision": product.get("revision"),
    }


async def _brand(db: AsyncDatabase, project: dict) -> dict | None:
    if not project.get("brand_id"):
        return None
    return await db.brands.find_one({"_id": project["brand_id"]})


async def get_overview(db: AsyncDatabase, project: dict) -> dict:
    """작업실 홈에 필요한 것을 한 번에 모은다. 메모·최근 작업·다음 할 일은 project 안에 있다."""
    project_id = project["_id"]
    ident = {"project_id": project_id}
    brand = await _brand(db, project)
    products = await db.products.count_documents(catalog.query(project, project["user_id"], "products"))
    registered = await db.products.count_documents({**catalog.query(project, project["user_id"], "products"), "status": "registered"})
    return {
        "project": projects.view(project),
        "brand": {"id": brand["_id"], "name": brand.get("name")} if brand else None,
        "products": {"total": products, "registered": registered},
        "counts": {
            "records": await db.items.count_documents({**ident, "kind": "record"}),
            "documents": await db.items.count_documents({**ident, "kind": "document"}),
            "messages": project.get("message_count", 0),
            "assets": await db.assets.count_documents(ident),
        },
        "active_jobs": await db.ai_jobs.count_documents({**ident, "status": {"$in": ["queued", "running"]}}),
    }


async def get_projection(db: AsyncDatabase, project: dict, wanted: list[str]) -> dict:
    """AI가 읽을 프로젝트 맥락. 요청한 섹션만 담고, 섹션 버전을 묶어 bundle_revision을 만든다."""
    sections: dict[str, dict] = {}
    if "project_basic" in wanted:
        sections["project_basic"] = {
            "revision": project.get("revision", 1),
            "name": project.get("name"),
            "description": project.get("description"),
            "stage": project.get("stage", "planning"),
            "purposes": project.get("purposes", []),
            "goal": project.get("goal"),
            "target_date": project.get("target_date"),
        }
    if "linked_brand" in wanted:
        brand = await _brand(db, project)
        sections["linked_brand"] = {
            # 브랜드에는 revision이 없어 수정 시각으로 대신한다.
            "revision": brand["updated_at"].isoformat() if brand else None,
            "brand": {
                key: brand.get(key) for key in ("name", "description", "target_customer", "keywords", "colors", "value", "tones",
                                                "expression_example", "avoid_expressions")
            }
            if brand
            else None,
        }
    if "products" in wanted:
        planned = [product_plan(product) for product in await _products(db, project)]
        sections["products"] = {
            # 제품마다 revision이 있어 id:revision을 묶어 이 섹션의 버전으로 쓴다.
            "revision": ",".join(f"{p['id']}:{p['revision']}" for p in planned) or "0",
            "label": "상품기획(제품)",
            "items": planned,
        }
    stamp = "|".join(f"{name}:{sections[name]['revision']}" for name in SECTIONS if name in sections)
    return {
        "project_id": project["_id"],
        "bundle_revision": hashlib.sha256(stamp.encode()).hexdigest()[:16],
        "sections": sections,
    }
