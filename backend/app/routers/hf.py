"""HF 화면(front)의 작업 공간 API. 자료는 기존 모음(brands·projects·products·tasks…)에 그대로 둔다.

화면은 로그인 뒤 GET /hf/workspace로 전부 불러오고, 바뀐 브랜드·항목만 PUT/DELETE로 보낸다.
화면에서 만든 자료는 화면 id(UUID)를 함께 저장해, 같은 요청을 다시 보내도 한 번만 저장된다.
예전 자료의 화면 id는 Mongo id다.
"""
from typing import Annotated, Any, Literal

from fastapi import APIRouter, Depends, Path, status
from pydantic import BaseModel, Field, StringConstraints
from pymongo.asynchronous.database import AsyncDatabase

from app.db import get_db
from app.deps import current_user
from app.schemas.common import RequestModel, to_api
from app.schemas.projects import ProjectOut
from app.services import hf_store as service

router = APIRouter(prefix="/hf", tags=["hf"])

ClientId = Annotated[str, Path(min_length=1, max_length=80, pattern=r"^[A-Za-z0-9_:.\-]+$")]
RefId = Annotated[str, StringConstraints(min_length=1, max_length=80, pattern=r"^[A-Za-z0-9_:.\-]+$")]
Name = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=300)]
Fields = dict[str, str]


class BrandIn(RequestModel):
    name: Name
    author: Annotated[str, StringConstraints(max_length=300)] = ""
    image: str | None = None
    fields: Fields = Field(default_factory=dict)


class BrandOut(BaseModel):
    id: str
    name: str
    author: str
    image: str | None = None
    fields: Fields


class EntryIn(RequestModel):
    brandId: RefId
    projectId: RefId | None = None
    kind: Literal["project", "product", "document", "schedule", "accounting", "chat", "reference"]
    name: Name
    status: Annotated[str, StringConstraints(max_length=100)] = ""
    fields: Fields = Field(default_factory=dict)
    deleted: bool = False
    created: Annotated[str, StringConstraints(max_length=40)] | None = None
    updated: Annotated[str, StringConstraints(max_length=40)] | None = None


class EntryOut(BaseModel):
    id: str
    brandId: str
    projectId: str | None = None
    kind: str
    name: str
    status: str
    fields: Fields
    deleted: bool | None = None
    created: str
    updated: str | None = None


class StateIn(RequestModel):
    data: dict[str, Any] = Field(default_factory=dict)


class WorkspaceOut(BaseModel):
    brands: list[BrandOut]
    entries: list[EntryOut]
    state: dict[str, Any]


@router.get("/workspace", response_model=WorkspaceOut, response_model_exclude_none=True)
async def get_workspace(user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    return await service.load(db, user["_id"])


@router.put("/brands/{cid}", response_model=BrandOut)
async def put_brand(cid: ClientId, body: BrandIn, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    return await service.save_brand(db, user["_id"], cid, body.model_dump())


@router.delete("/brands/{cid}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_brand(cid: ClientId, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    await service.delete_brand(db, user["_id"], cid)


@router.post("/brands/{cid}/common", response_model=ProjectOut)
async def brand_common(cid: ClientId, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    """AI 대화에 쓰는 브랜드 공통 작업 공간(숨은 프로젝트). 없으면 만든다."""
    return to_api(await service.common_project(db, user["_id"], cid))


class Saved(BaseModel):
    id: str


class ChatTarget(BaseModel):
    project_id: str
    conversation_id: str


@router.put("/entries/{cid}", response_model=Saved)
async def put_entry(cid: ClientId, body: EntryIn, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    return await service.save_entry(db, user["_id"], cid, body.model_dump())


@router.delete("/entries/{cid}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_entry(cid: ClientId, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    await service.delete_entry(db, user["_id"], cid)


class ProjectTargetIn(RequestModel):
    brandId: RefId
    projectId: RefId | None = None


class ProjectTarget(BaseModel):
    project_id: str
    brand_id: str


@router.post("/project-target", response_model=ProjectTarget)
async def project_target(body: ProjectTargetIn, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    """화면의 브랜드·프로젝트 id에 맞는 실제 프로젝트 id. 기존 프로젝트 API(AI 수정안·내보내기·파일 등)에 쓴다."""
    return await service.project_target(db, user["_id"], body.brandId, body.projectId)


class EntryTarget(BaseModel):
    collection: str
    id: str
    project_id: str | None = None


@router.post("/entries/{cid}/target", response_model=EntryTarget)
async def entry_target(cid: ClientId, body: EntryIn, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    """화면 항목에 맞는 실제 자료 id. 기존 API(문서 내보내기·판매 입금 등)를 부를 때 쓴다."""
    return await service.entry_target(db, user["_id"], cid, body.model_dump())


@router.post("/entries/{cid}/chat", response_model=ChatTarget)
async def chat_target(cid: ClientId, body: EntryIn, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    """AI에 물을 서버 프로젝트·대화. 화면 대화 항목이 아직 저장 전이면 지금 저장한다."""
    return await service.chat_target(db, user["_id"], cid, body.model_dump())


@router.put("/state")
async def put_state(body: StateIn, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    return {"data": await service.save_state(db, user["_id"], body.data)}
