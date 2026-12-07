"""Google 로그인(OAuth 2.0 authorization code). 키는 서버 .env의 GOOGLE_CLIENT_ID·GOOGLE_CLIENT_SECRET."""
import secrets
from datetime import datetime, timezone
from urllib.parse import urlencode

import httpx
import jwt
from fastapi import Request
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import DuplicateKeyError

from app.config import get_settings

AUTHORIZE_URL = "https://accounts.google.com/o/oauth2/v2/auth"
TOKEN_URL = "https://oauth2.googleapis.com/token"
ISSUERS = {"accounts.google.com", "https://accounts.google.com"}
STATE_COOKIE = "google_oauth_state"
STATE_LIFETIME = 600
CALLBACK_PATH = "/api/auth/google/callback"


class GoogleLoginError(Exception):
    """화면에 돌려보낼 오류 코드(login?error=...)."""

    def __init__(self, code: str):
        super().__init__(code)
        self.code = code


def is_configured() -> bool:
    settings = get_settings()
    return bool(settings.google_client_id and settings.google_client_secret)


def redirect_uri(request: Request) -> str:
    configured = get_settings().google_redirect_uri
    if configured:
        return configured
    # nginx·vite가 넘겨준 원래 주소로 만든다. 화면과 같은 주소의 /api 아래로 돌아온다.
    host = request.headers.get("x-forwarded-host") or request.headers.get("host") or request.url.netloc
    proto = request.headers.get("x-forwarded-proto") or request.url.scheme
    return f"{proto}://{host.split(',')[0].strip()}{CALLBACK_PATH}"


def new_state() -> str:
    return secrets.token_urlsafe(32)


def authorize_url(request: Request, state: str) -> str:
    params = {
        "client_id": get_settings().google_client_id,
        "redirect_uri": redirect_uri(request),
        "response_type": "code",
        "scope": "openid email profile",
        "state": state,
        "prompt": "select_account",
    }
    return f"{AUTHORIZE_URL}?{urlencode(params)}"


async def fetch_identity(request: Request, code: str, transport: httpx.AsyncBaseTransport | None = None) -> dict:
    """code를 토큰으로 바꾸고 id_token에서 {sub, email, name}을 꺼낸다."""
    settings = get_settings()
    data = {
        "code": code,
        "client_id": settings.google_client_id,
        "client_secret": settings.google_client_secret,
        "redirect_uri": redirect_uri(request),
        "grant_type": "authorization_code",
    }
    try:
        async with httpx.AsyncClient(transport=transport, timeout=15) as client:
            res = await client.post(TOKEN_URL, data=data)
    except httpx.HTTPError:
        raise GoogleLoginError("google_unavailable") from None
    if res.status_code != 200:
        raise GoogleLoginError("google_denied")
    id_token = res.json().get("id_token")
    if not id_token:
        raise GoogleLoginError("google_denied")
    # 서버가 Google에 직접(TLS) 받은 토큰이라 서명 대신 발급자·대상·만료를 확인한다(OpenID Connect 3.1.3.7).
    try:
        claims = jwt.decode(
            id_token,
            # 서명 확인을 끄면 PyJWT는 aud·exp 확인도 끄므로 따로 켠다.
            options={
                "verify_signature": False,
                "verify_aud": True,
                "verify_exp": True,
                "require": ["exp", "sub", "aud", "iss"],
            },
            audience=settings.google_client_id,
        )
    except jwt.PyJWTError:
        raise GoogleLoginError("google_denied") from None
    if claims.get("iss") not in ISSUERS or not claims.get("email") or not claims.get("email_verified"):
        raise GoogleLoginError("google_email")
    return {"sub": str(claims["sub"]), "email": str(claims["email"]).lower(), "name": claims.get("name") or ""}


def _creator_name(identity: dict) -> str:
    name = (identity["name"] or identity["email"].split("@")[0]).strip()
    return name[:50] or "작가"


async def find_or_create_user(db: AsyncDatabase, identity: dict) -> tuple[dict, bool]:
    """Google 계정으로 사용자를 찾는다. 같은 이메일로 가입한 계정이 있으면 연결한다. (user, 새로 만들었는지)"""
    user = await db.users.find_one({"google_sub": identity["sub"]})
    if user:
        return user, False
    user = await db.users.find_one({"email": identity["email"]})
    if user:
        await db.users.update_one({"_id": user["_id"]}, {"$set": {"google_sub": identity["sub"]}})
        return user, False
    now = datetime.now(timezone.utc)
    user = {
        "email": identity["email"],
        # 비밀번호 없이 Google로만 로그인한다. 빈 해시는 어떤 비밀번호와도 맞지 않는다.
        "password_hash": "",
        "creator_name": _creator_name(identity),
        "google_sub": identity["sub"],
        "created_at": now,
        "updated_at": now,
    }
    try:
        await db.users.insert_one(user)
    except DuplicateKeyError:
        # 같은 계정으로 동시에 들어온 경우
        user = await db.users.find_one({"email": identity["email"]})
        return user, False
    return user, True
