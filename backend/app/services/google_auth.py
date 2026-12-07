"""구글 로그인. 화면이 받은 구글 ID 토큰을 구글 공개키로 확인한다."""
import asyncio
from dataclasses import dataclass
from datetime import datetime, timezone

import jwt
from pymongo.errors import DuplicateKeyError

from app.config import get_settings
from app.errors import AppError

GOOGLE_CERTS_URL = "https://www.googleapis.com/oauth2/v3/certs"
GOOGLE_ISSUERS = ("accounts.google.com", "https://accounts.google.com")
# 공개키는 몇 시간에 한 번 바뀌므로 받아 둔 것을 쓴다.
_jwks = jwt.PyJWKClient(GOOGLE_CERTS_URL, cache_keys=True, lifespan=3600, timeout=5)


@dataclass(frozen=True)
class GoogleAccount:
    sub: str
    email: str
    email_verified: bool
    name: str


def client_id() -> str | None:
    return get_settings().google_client_id or None


def require_google_configured() -> str:
    configured = client_id()
    if not configured:
        raise AppError(503, "GOOGLE_NOT_CONFIGURED", "구글 로그인이 설정되어 있지 않습니다.")
    return configured


def _signing_key(token: str):
    return _jwks.get_signing_key_from_jwt(token).key


def _invalid() -> AppError:
    return AppError(401, "GOOGLE_TOKEN_INVALID", "구글 로그인 정보를 확인하지 못했습니다. 다시 시도해 주세요.")


async def verify_credential(credential: str) -> GoogleAccount:
    audience = require_google_configured()
    try:
        key = await asyncio.to_thread(_signing_key, credential)
        claims = jwt.decode(
            credential,
            key,
            algorithms=["RS256"],
            audience=audience,
            issuer=GOOGLE_ISSUERS,
            options={"require": ["exp", "iat", "iss", "aud", "sub"]},
        )
    except (jwt.PyJWTError, ValueError, TypeError):
        raise _invalid() from None
    email = claims.get("email")
    if not isinstance(email, str) or "@" not in email:
        raise _invalid()
    return GoogleAccount(
        sub=str(claims["sub"]),
        email=email.strip().lower(),
        email_verified=claims.get("email_verified") is True,
        name=str(claims.get("name") or ""),
    )


CREATOR_NAME_MAX = 50  # schemas.common.CreatorName max_length


def _creator_name(account: GoogleAccount) -> str:
    name = account.name.strip() or account.email.split("@")[0]
    return name[:CREATOR_NAME_MAX]


def _email_taken() -> AppError:
    return AppError(409, "EMAIL_TAKEN", "이미 이 이메일로 가입한 계정이 있어요. 이메일과 비밀번호로 로그인해 주세요.")


async def find_or_create_user(db, account: GoogleAccount) -> dict:
    """구글 계정 번호(sub)로 찾고, 없으면 새로 만든다."""
    user = await db.users.find_one({"google_sub": account.sub})
    if user:
        return user
    # 구글이 확인하지 않은 이메일로는 연결하지도 만들지도 않는다(남의 계정 가로채기 방지).
    if not account.email_verified:
        raise AppError(401, "GOOGLE_EMAIL_UNVERIFIED", "구글에서 확인된 이메일만 로그인할 수 있습니다.")
    # 같은 이메일로 이미 가입한 계정에는 자동으로 연결하지 않는다. 이메일 인증이 없어
    # 남의 이메일로 먼저 가입해 둔 비밀번호 계정이 구글 주인의 계정이 되는 일을 막는다.
    if await db.users.find_one({"email": account.email}, {"_id": 1}):
        raise _email_taken()
    now = datetime.now(timezone.utc)
    user = {
        "email": account.email,
        "google_sub": account.sub,
        "creator_name": _creator_name(account),
        "created_at": now,
        "updated_at": now,
    }
    try:
        await db.users.insert_one(user)
    except DuplicateKeyError:
        # 같은 사람이 동시에 두 번 눌렀으면 먼저 만든 계정을 쓴다.
        again = await db.users.find_one({"google_sub": account.sub})
        if again:
            return again
        raise _email_taken() from None
    return user
