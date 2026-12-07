"""화면 보조 저장소.

백엔드 모델에 자리가 없는 화면 전용 값(일정 색, 날짜 미정 할 일, 문서 단계 입력값, 메모 보드 등)을
계정별로 보관한다. 화면(front/src/data/sync.js)이 모음(coll)·항목 키(key)마다 JSON 한 덩이를 저장한다.
"""
import json
from datetime import datetime, timezone
from typing import Annotated, Any

from fastapi import APIRouter, Depends, Path, status
from pydantic import Field
from pymongo.asynchronous.database import AsyncDatabase

from app.db import get_db
from app.deps import current_user
from app.errors import AppError
from app.schemas.common import RequestModel

router = APIRouter(prefix="/ui-meta", tags=["ui-meta"])

MAX_BYTES = 4 * 1024 * 1024
MAX_ITEMS = 5000
Name = Annotated[str, Path(min_length=1, max_length=80, pattern=r"^[A-Za-z0-9_:.\-]+$")]


class MetaSave(RequestModel):
    data: dict[str, Any] = Field(default_factory=dict)


def _out(doc: dict) -> dict:
    return {"coll": doc["coll"], "key": doc["key"], "data": doc.get("data") or {}, "updated_at": doc.get("updated_at")}


@router.get("")
async def list_meta(user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    cursor = db.ui_meta.find({"user_id": user["_id"]}).limit(MAX_ITEMS)
    return [_out(d) async for d in cursor]


@router.put("/{coll}/{key}")
async def save_meta(
    coll: Name, key: Name, body: MetaSave, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)
):
    if len(json.dumps(body.data, ensure_ascii=False).encode()) > MAX_BYTES:
        raise AppError(413, "META_TOO_LARGE", "저장할 내용이 너무 커요. 사진을 줄이거나 나눠서 저장해 주세요.")
    found = {"user_id": user["_id"], "coll": coll, "key": key}
    if not await db.ui_meta.find_one(found, {"_id": 1}) and await db.ui_meta.count_documents({"user_id": user["_id"]}) >= MAX_ITEMS:
        raise AppError(409, "META_LIMIT", "저장할 수 있는 화면 정보 개수를 넘었어요.")
    now = datetime.now(timezone.utc)
    await db.ui_meta.update_one(found, {"$set": {"data": body.data, "updated_at": now}}, upsert=True)
    return {"coll": coll, "key": key, "data": body.data, "updated_at": now}


@router.delete("/{coll}/{key}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_meta(coll: Name, key: Name, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    await db.ui_meta.delete_one({"user_id": user["_id"], "coll": coll, "key": key})
