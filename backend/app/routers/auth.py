import secrets
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, Request, Response, status
from fastapi.responses import RedirectResponse
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import DuplicateKeyError

from app.config import get_settings
from app.db import get_db
from app.deps import current_user
from app.errors import AppError
from app.schemas.auth import LoginRequest, SignupRequest, UserOut
from app.schemas.common import to_api
from app.services import google_auth, rate_limit
from app.services.auth import (
    clear_auth_cookie,
    hash_password,
    require_auth_configured,
    set_auth_cookie,
    verify_password,
)

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/signup", response_model=UserOut, status_code=status.HTTP_201_CREATED)
async def signup(body: SignupRequest, response: Response, db: AsyncDatabase = Depends(get_db)):
    # 계정만 만들어지고 로그인이 실패하는 일이 없도록 먼저 확인
    require_auth_configured()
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
    set_auth_cookie(response, user["_id"])
    return to_api(user)


@router.post("/login", response_model=UserOut)
async def login(body: LoginRequest, request: Request, response: Response, db: AsyncDatabase = Depends(get_db)):
    require_auth_configured()
    address = rate_limit.client_address(request)
    rate_limit.check_login(body.email, address)
    user = await db.users.find_one({"email": body.email})
    if not await verify_password(body.password, user["password_hash"] if user else None):
        rate_limit.login_failed(body.email, address)
        raise AppError(401, "INVALID_CREDENTIALS", "이메일 또는 비밀번호가 올바르지 않습니다.")
    rate_limit.login_succeeded(body.email)
    set_auth_cookie(response, user["_id"])
    return to_api(user)


@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
async def logout(response: Response):
    clear_auth_cookie(response)


@router.get("/me", response_model=UserOut)
async def me(user: dict = Depends(current_user)):
    return to_api(user)


def _to_screen(path: str) -> RedirectResponse:
    # 화면은 해시 라우터라 같은 주소의 /#/... 로 돌려보낸다.
    return RedirectResponse(f"/#{path}", status_code=status.HTTP_303_SEE_OTHER)


@router.get("/google/config")
async def google_config():
    """화면이 Google 로그인 버튼을 쓸 수 있는지 알려 준다."""
    return {"enabled": google_auth.is_configured()}


@router.get("/google/login")
async def google_login(request: Request):
    """Google 로그인 화면으로 보낸다. 끝나면 /auth/google/callback 으로 돌아온다."""
    if not google_auth.is_configured():
        return _to_screen("/login?error=google_config")
    state = google_auth.new_state()
    response = RedirectResponse(google_auth.authorize_url(request, state), status_code=status.HTTP_302_FOUND)
    response.set_cookie(
        google_auth.STATE_COOKIE, state, max_age=google_auth.STATE_LIFETIME, httponly=True, samesite="lax",
        secure=get_settings().cookie_secure,
    )
    return response


@router.get("/google/callback")
async def google_callback(
    request: Request,
    code: str | None = None,
    state: str | None = None,
    error: str | None = None,
    db: AsyncDatabase = Depends(get_db),
):
    expected = request.cookies.get(google_auth.STATE_COOKIE)
    try:
        if error:
            raise google_auth.GoogleLoginError("google_cancelled")
        if not google_auth.is_configured():
            raise google_auth.GoogleLoginError("google_config")
        if not code or not state or not expected or not secrets.compare_digest(state, expected):
            raise google_auth.GoogleLoginError("google_state")
        require_auth_configured()
        identity = await google_auth.fetch_identity(request, code)
        user, created = await google_auth.find_or_create_user(db, identity)
    except google_auth.GoogleLoginError as exc:
        response = _to_screen(f"/login?error={exc.code}")
    except AppError:
        response = _to_screen("/login?error=google_server")
    else:
        response = _to_screen("/onboarding/1" if created else "/workspace")
        set_auth_cookie(response, user["_id"])
    response.delete_cookie(google_auth.STATE_COOKIE, httponly=True, samesite="lax", secure=get_settings().cookie_secure)
    return response
