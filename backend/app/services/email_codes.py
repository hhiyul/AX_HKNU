"""이메일 인증번호. 회원가입(signup)과 비밀번호 재설정(reset)에 쓴다.

- 6자리 숫자, 10분 동안 유효. 다시 받으려면 60초 기다린다.
- 번호는 해시만 email_codes 컬렉션에 둔다(이메일·용도마다 하나). 5번 틀리면 새 번호를 받아야 한다.
- 메일은 Gmail SMTP로 보낸다. SMTP_USER가 비어 있으면(로컬 개발) 보내지 않고 서버 로그에 번호를 남긴다.
"""
import asyncio
import hashlib
import hmac
import logging
import secrets
import smtplib
from datetime import datetime, timedelta, timezone
from email.message import EmailMessage

from pymongo.asynchronous.database import AsyncDatabase

from app.config import get_settings
from app.errors import AppError

logger = logging.getLogger(__name__)

CODE_LIFETIME = timedelta(minutes=10)
RESEND_AFTER = timedelta(seconds=60)
MAX_ATTEMPTS = 5

PURPOSES = {"signup": "가입", "reset": "비밀번호 재설정"}


def new_code() -> str:
    return f"{secrets.randbelow(1_000_000):06d}"


def _hash(email: str, code: str, purpose: str) -> str:
    key = (get_settings().jwt_secret or "dev").encode()
    return hmac.new(key, f"{purpose}:{email}:{code}".encode(), hashlib.sha256).hexdigest()


def _utc(value: datetime) -> datetime:
    return value if value.tzinfo else value.replace(tzinfo=timezone.utc)


def send_mail(to: str, code: str, purpose: str = "signup") -> None:
    settings = get_settings()
    if not settings.smtp_user:
        logger.warning("SMTP_USER가 없어 메일을 보내지 않았습니다. %s 인증번호: %s", to, code)
        return
    msg = EmailMessage()
    msg["Subject"] = f"[AX STUDIO] 인증번호 {code}"
    msg["From"] = settings.smtp_from or settings.smtp_user
    msg["To"] = to
    msg.set_content(
        f"AX STUDIO {PURPOSES[purpose]} 인증번호는 {code} 입니다.\n"
        f"{int(CODE_LIFETIME.total_seconds() // 60)}분 안에 {PURPOSES[purpose]} 화면에 입력해 주세요.\n\n"
        "직접 요청하지 않았다면 이 메일은 무시해 주세요."
    )
    with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=15) as smtp:
        smtp.starttls()
        smtp.login(settings.smtp_user, settings.smtp_password)
        smtp.send_message(msg)


async def send_code(db: AsyncDatabase, email: str, purpose: str = "signup") -> None:
    now = datetime.now(timezone.utc)
    key = {"email": email, "purpose": purpose}
    current = await db.email_codes.find_one(key)
    if current:
        wait = RESEND_AFTER - (now - _utc(current["sent_at"]))
        if wait > timedelta(0):
            raise AppError(429, "CODE_TOO_SOON", f"{int(wait.total_seconds()) + 1}초 뒤에 다시 받을 수 있습니다.")
    code = new_code()
    try:
        await asyncio.to_thread(send_mail, email, code, purpose)
    except (smtplib.SMTPException, OSError):
        logger.exception("인증 메일을 보내지 못했습니다.")
        raise AppError(502, "MAIL_FAILED", "인증 메일을 보내지 못했습니다. 잠시 뒤 다시 시도해 주세요.") from None
    await db.email_codes.replace_one(
        key,
        {**key, "code_hash": _hash(email, code, purpose), "sent_at": now, "expires_at": now + CODE_LIFETIME, "attempts": 0},
        upsert=True,
    )


async def check_code(db: AsyncDatabase, email: str, code: str, purpose: str = "signup") -> None:
    """맞으면 그대로 돌아가고, 틀리면 AppError. 쓰고 나면 consume으로 지운다."""
    current = await db.email_codes.find_one({"email": email, "purpose": purpose})
    now = datetime.now(timezone.utc)
    if not current or _utc(current["expires_at"]) <= now or current["attempts"] >= MAX_ATTEMPTS:
        raise AppError(400, "CODE_EXPIRED", "인증번호가 만료되었습니다. 새 번호를 받아 주세요.")
    if not hmac.compare_digest(current["code_hash"], _hash(email, code, purpose)):
        await db.email_codes.update_one({"_id": current["_id"]}, {"$inc": {"attempts": 1}})
        raise AppError(400, "CODE_INVALID", "인증번호가 올바르지 않습니다.")


async def consume(db: AsyncDatabase, email: str, purpose: str = "signup") -> None:
    await db.email_codes.delete_one({"email": email, "purpose": purpose})
