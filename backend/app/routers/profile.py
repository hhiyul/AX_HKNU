from datetime import datetime, timezone

from bson import ObjectId
from fastapi import APIRouter, Depends, File, Request, UploadFile, status
from fastapi.responses import FileResponse
from pymongo import ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import DuplicateKeyError

from app.db import get_db
from app.deps import current_user
from app.errors import AppError
from app.schemas.auth import EmailChange, PasswordChange, ProfileUpdate, UserOut
from app.services import rate_limit
from app.services.assets import detect_mime_type
from app.services.auth import hash_password, verify_password
from app.schemas.common import to_api
from app.storage import delete_file, file_path, save_file

# 프로필 사진은 작게 보이므로 올린 파일 한도(20MB)보다 작게 둔다.
PHOTO_MAX_SIZE = 2 * 1024 * 1024

router = APIRouter(prefix="/profile", tags=["profile"])
PHOTO_TYPES = {"image/png", "image/jpeg", "image/webp"}


async def _set_photo(db: AsyncDatabase, user: dict, photo_id: ObjectId | None, mime: str | None) -> dict:
    """사진 정보를 바꾸고 이전 사진 파일은 지운다. photo_url의 v는 브라우저 캐시를 피하려고 붙인다."""
    url = f"/profile/photo?v={photo_id}" if photo_id else None
    updated = await db.users.find_one_and_update(
        {"_id": user["_id"]},
        {"$set": {"photo_id": photo_id, "photo_mime": mime, "photo_url": url, "updated_at": datetime.now(timezone.utc)}},
        return_document=ReturnDocument.AFTER,
    )
    if user.get("photo_id"):
        await delete_file(user["photo_id"])
    return updated


@router.put("/photo", response_model=UserOut)
async def upload_photo(file: UploadFile = File(), user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    """프로필 사진 올리기(바꾸기). 브랜드·프로젝트에 속하지 않아 /assets와 따로 둔다."""
    data = await file.read(PHOTO_MAX_SIZE + 1)
    if len(data) > PHOTO_MAX_SIZE:
        raise AppError(413, "FILE_TOO_LARGE", "파일은 2MB까지 올릴 수 있습니다.")
    mime = detect_mime_type(data, file.content_type, file.filename or "")
    if mime not in PHOTO_TYPES:
        raise AppError(422, "INVALID_PHOTO", "프로필 사진은 PNG, JPEG, WebP 파일만 올릴 수 있습니다.")
    photo_id = ObjectId()
    await save_file(photo_id, data)
    try:
        updated = await _set_photo(db, user, photo_id, mime)
    except Exception:
        await delete_file(photo_id)
        raise
    return to_api(updated)


@router.delete("/photo", response_model=UserOut)
async def delete_photo(user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    """기본 이미지로 되돌린다."""
    if not user.get("photo_id"):
        return to_api(user)
    return to_api(await _set_photo(db, user, None, None))


@router.get("/photo", status_code=status.HTTP_200_OK)
async def get_photo(user: dict = Depends(current_user)):
    path = file_path(user["photo_id"]) if user.get("photo_id") else None
    if not path or not path.is_file():
        raise AppError(404, "FILE_MISSING", "저장된 프로필 사진이 없습니다.")
    return FileResponse(path, media_type=user.get("photo_mime") or "image/png", headers={"X-Content-Type-Options": "nosniff"})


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


@router.patch("/password", status_code=status.HTTP_204_NO_CONTENT)
async def change_password(body: PasswordChange, user: dict = Depends(current_user), db: AsyncDatabase = Depends(get_db)):
    """로그인한 계정의 비밀번호를 새로 정한다. 구글로만 가입한 계정은 이메일 로그인용 비밀번호가 생긴다."""
    await db.users.update_one(
        {"_id": user["_id"]},
        {"$set": {"password_hash": await hash_password(body.password), "updated_at": datetime.now(timezone.utc)}},
    )
