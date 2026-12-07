from datetime import datetime, timezone

from fastapi import APIRouter, Depends, Request, Response, status
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import DuplicateKeyError

from app.db import get_db
from app.deps import current_user
from app.errors import AppError
from app.schemas.auth import GoogleConfigOut, GoogleLoginRequest, LoginRequest, PasswordCodeCheck, PasswordReset, SignupCodeRequest, SignupRequest, UserOut
from app.schemas.common import to_api
from app.services import email_codes, google_auth, rate_limit
from app.services.auth import (
    clear_auth_cookie,
    hash_password,
    require_auth_configured,
    set_auth_cookie,
    verify_password,
)

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/signup/code", status_code=status.HTTP_204_NO_CONTENT)
async def signup_code(body: SignupCodeRequest, request: Request, db: AsyncDatabase = Depends(get_db)):
    # 가입 전에 이메일로 인증번호를 보낸다. 같은 주소(IP)에서 너무 많이 보내지 못하게 로그인 실패와 같이 센다.
    require_auth_configured()
    address = rate_limit.client_address(request)
    rate_limit.check_address(address)
    if await db.users.find_one({"email": body.email}, {"_id": 1}):
        raise AppError(409, "EMAIL_TAKEN", "이미 가입된 이메일입니다.")
    await email_codes.send_code(db, body.email)
    rate_limit.addresses.fail(address)


@router.post("/signup", response_model=UserOut, status_code=status.HTTP_201_CREATED)
async def signup(body: SignupRequest, response: Response, db: AsyncDatabase = Depends(get_db)):
    # 계정만 만들어지고 로그인이 실패하는 일이 없도록 먼저 확인
    require_auth_configured()
    await email_codes.check_code(db, body.email, body.code)
    now = datetime.now(timezone.utc)
    user = {
        "email": body.email,
        "password_hash": await hash_password(body.password),
        "creator_name": body.creator_name,
        "created_at": now,
        "updated_at": now,
    }
    try:
        await db.users.insert_one(user)
    except DuplicateKeyError:
        raise AppError(409, "EMAIL_TAKEN", "이미 가입된 이메일입니다.") from None
    await email_codes.consume(db, body.email)
    set_auth_cookie(response, user["_id"])
    return to_api(user)


@router.post("/password/code", status_code=status.HTTP_204_NO_CONTENT)
async def password_code(body: SignupCodeRequest, request: Request, db: AsyncDatabase = Depends(get_db)):
    # 비밀번호 재설정 인증번호. 가입 여부를 알려 주지 않도록 없는 이메일에도 같은 응답을 준다(메일은 안 보냄).
    address = rate_limit.client_address(request)
    rate_limit.check_address(address)
    if await db.users.find_one({"email": body.email}, {"_id": 1}):
        await email_codes.send_code(db, body.email, "reset")
    rate_limit.addresses.fail(address)


@router.post("/password/verify", status_code=status.HTTP_204_NO_CONTENT)
async def password_verify(body: PasswordCodeCheck, db: AsyncDatabase = Depends(get_db)):
    # 새 비밀번호 화면으로 넘어가기 전에 번호만 확인한다(지우지 않음). 틀리면 남은 시도가 준다.
    await email_codes.check_code(db, body.email, body.code, "reset")


@router.post("/password/reset", status_code=status.HTTP_204_NO_CONTENT)
async def password_reset(body: PasswordReset, db: AsyncDatabase = Depends(get_db)):
    await email_codes.check_code(db, body.email, body.code, "reset")
    result = await db.users.update_one(
        {"email": body.email},
        {"$set": {"password_hash": await hash_password(body.password), "updated_at": datetime.now(timezone.utc)}},
    )
    await email_codes.consume(db, body.email, "reset")
    if not result.matched_count:
        raise AppError(400, "CODE_EXPIRED", "인증번호가 만료되었습니다. 새 번호를 받아 주세요.")
    # 그동안 쌓인 로그인 실패 기록도 지운다.
    rate_limit.login_succeeded(body.email)


@router.post("/login", response_model=UserOut)
async def login(body: LoginRequest, request: Request, response: Response, db: AsyncDatabase = Depends(get_db)):
    require_auth_configured()
    address = rate_limit.client_address(request)
    rate_limit.check_login(body.email, address)
    user = await db.users.find_one({"email": body.email})
    # 구글로만 가입한 계정은 비밀번호가 없다.
    if not await verify_password(body.password, user.get("password_hash") if user else None):
        rate_limit.login_failed(body.email, address)
        raise AppError(401, "INVALID_CREDENTIALS", "이메일 또는 비밀번호가 올바르지 않습니다.")
    rate_limit.login_succeeded(body.email)
    set_auth_cookie(response, user["_id"])
    return to_api(user)


@router.get("/google/config", response_model=GoogleConfigOut)
async def google_config():
    # 화면이 구글 버튼을 그릴지 정한다. 클라이언트 ID는 공개 값이다.
    return {"client_id": google_auth.client_id()}


@router.post("/google", response_model=UserOut)
async def google_login(
    body: GoogleLoginRequest, request: Request, response: Response, db: AsyncDatabase = Depends(get_db)
):
    require_auth_configured()
    address = rate_limit.client_address(request)
    rate_limit.check_address(address)
    try:
        account = await google_auth.verify_credential(body.credential)
    except AppError as err:
        if err.status == 401:
            rate_limit.addresses.fail(address)
        raise
    user = await google_auth.find_or_create_user(db, account)
    set_auth_cookie(response, user["_id"])
    return to_api(user)


@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
async def logout(response: Response):
    clear_auth_cookie(response)


@router.get("/me", response_model=UserOut)
async def me(user: dict = Depends(current_user)):
    return to_api(user)
