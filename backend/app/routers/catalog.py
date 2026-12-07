from fastapi import APIRouter, Depends
from pymongo.asynchronous.database import AsyncDatabase
from app.db import get_db
from app.deps import Workspace, Once, current_user
from app.services.store import get_owned_brand
from app.schemas import catalog as schema
from app.schemas.common import to_api
from app.services import catalog

router = APIRouter(prefix="/projects/{project_id}", tags=["catalog"])
account_router = APIRouter(prefix="/products", tags=["catalog"])


@account_router.get("")
async def account_products(brand_id: str | None = None, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    """여러 프로젝트의 등록 완료 제품(문서 라인업). brand_id를 주면 그 브랜드의 프로젝트만. 각 제품에 project_name이 붙는다."""
    brand = (await get_owned_brand(db, user["_id"], brand_id))["_id"] if brand_id else None
    return to_api(await catalog.account_products(db, user["_id"], brand))


@router.get("/products")
async def products(ws: Workspace = Depends()):
    return to_api(await ws.db.products.find(catalog.query(ws.project, ws.user_id, "products")).sort("updated_at", -1).to_list())


@router.post("/products", status_code=201)
async def create_product(body: schema.Product, once: Once = Depends(), ws: Workspace = Depends()):
    return to_api(await once.run(lambda: catalog.save(ws.db, ws.project, ws.user_id, "products", body)))


@router.get("/products/{ident}")
async def product(ident: str, ws: Workspace = Depends()):
    return to_api(await catalog.get(ws.db, ws.project, ws.user_id, "products", ident))


@router.put("/products/{ident}")
async def update_product(ident: str, body: schema.ProductEdit, ws: Workspace = Depends()):
    return to_api(await catalog.save(ws.db, ws.project, ws.user_id, "products", body, ident))


@router.get("/contacts")
async def contacts(ws: Workspace = Depends()):
    return to_api(await ws.db.contacts.find(catalog.query(ws.project, ws.user_id, "contacts")).sort("updated_at", -1).to_list())


@router.post("/contacts", status_code=201)
async def create_contact(body: schema.Contact, once: Once = Depends(), ws: Workspace = Depends()):
    return to_api(await once.run(lambda: catalog.save(ws.db, ws.project, ws.user_id, "contacts", body)))


@router.put("/contacts/{ident}")
async def update_contact(ident: str, body: schema.ContactEdit, ws: Workspace = Depends()):
    return to_api(await catalog.save(ws.db, ws.project, ws.user_id, "contacts", body, ident))
