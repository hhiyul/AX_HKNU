from fastapi import APIRouter, Depends, status
from pymongo.asynchronous.database import AsyncDatabase

from app.db import get_db
from app.deps import Once, Page, current_user
from app.schemas.brands import BrandCreate, BrandOut, BrandUpdate
from app.schemas.common import to_api
from app.schemas.projects import ProjectOut
from app.services import projects as projects_service
from app.services import brands as service
from app.services.store import get_owned_brand

router = APIRouter(prefix="/brands", tags=["brands"])


@router.get("", response_model=list[BrandOut])
async def list_brands(
    page: Page = Depends(), user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)
):
    return to_api(await service.list_brands(db, user["_id"], page))


@router.post("", response_model=BrandOut, status_code=status.HTTP_201_CREATED)
async def create_brand(
    body: BrandCreate, once: Once = Depends(), user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)
):
    return to_api(await once.run(lambda: service.create_brand(db, user["_id"], body)))


@router.get("/{brand_id}", response_model=BrandOut)
async def get_brand(brand_id: str, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    return to_api(await get_owned_brand(db, user["_id"], brand_id))


@router.patch("/{brand_id}", response_model=BrandOut)
async def update_brand(
    brand_id: str,
    body: BrandUpdate,
    user: dict = Depends(current_user),
    db: AsyncDatabase = Depends(get_db),
):
    return to_api(await service.update_brand(db, user["_id"], brand_id, body))


@router.delete("/{brand_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_brand(brand_id: str, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    await service.delete_brand(db, user["_id"], brand_id)


@router.post("/{brand_id}/common", response_model=ProjectOut)
async def brand_common(brand_id: str, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    """브랜드 공통 작업 공간(숨은 프로젝트)을 돌려준다. 없으면 만든다.
    프로젝트 없이 브랜드에 두는 문서·일정·정산·대화는 이 프로젝트의 API로 저장한다."""
    return to_api(await projects_service.common_project(db, user["_id"], brand_id))
