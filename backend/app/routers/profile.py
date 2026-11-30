from datetime import datetime, timezone

from fastapi import APIRouter, Depends, Request
from pymongo import ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import DuplicateKeyError

from app.db import get_db
from app.deps import current_user
from app.errors import AppError
from app.schemas.auth import EmailChange, ProfileUpdate, UserOut
from app.services import rate_limit
from app.services.auth import verify_password
from app.schemas.common import to_api

router = APIRouter(prefix="/profile", tags=["profile"])


@router.patch("", response_model=UserOut)
async def update_profile(
    body: ProfileUpdate, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)
):
    changes = body.model_dump(exclude_none=True)
    if not changes:
        return to_api(user)
    updated = await db.users.find_one_and_update(
        {"_id": user["_id"]},
        {"$set": {**changes, "updated_at": datetime.now(timezone.utc)}},
        return_document=ReturnDocument.AFTER,
    )
    return to_api(updated)


@router.patch("/email", response_model=UserOut)
async def change_email(
    body: EmailChange, request: Request, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)
):
    """지금 비밀번호가 맞을 때만 로그인 이메일을 바꾼다. 이미 쓰는 이메일이면 409. 비밀번호 실패는 로그인과 같이 제한한다."""
    address = rate_limit.client_address(request)
    rate_limit.check_login(user["email"], address)
    if not await verify_password(body.password, user.get("password_hash")):
        rate_limit.login_failed(user["email"], address)
        raise AppError(403, "WRONG_PASSWORD", "비밀번호가 맞지 않습니다.")
    rate_limit.login_succeeded(user["email"])
    if body.email == user["email"]:
        return to_api(user)
    if await db.users.find_one({"email": body.email}):
        raise AppError(409, "EMAIL_TAKEN", "이미 사용 중인 이메일입니다.")
    try:
        updated = await db.users.find_one_and_update(
            {"_id": user["_id"]},
            {"$set": {"email": body.email, "updated_at": datetime.now(timezone.utc)}},
            return_document=ReturnDocument.AFTER,
        )
    except DuplicateKeyError:
        raise AppError(409, "EMAIL_TAKEN", "이미 사용 중인 이메일입니다.") from None
    return to_api(updated)
