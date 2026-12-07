from datetime import datetime, timedelta, timezone

import jwt
import pytest
from cryptography.hazmat.primitives.asymmetric import rsa

from app.config import get_settings
from app.services import google_auth

CLIENT_ID = "test-client.apps.googleusercontent.com"
_KEY = rsa.generate_private_key(public_exponent=65537, key_size=2048)
_OTHER_KEY = rsa.generate_private_key(public_exponent=65537, key_size=2048)


@pytest.fixture(autouse=True)
def google_configured(monkeypatch):
    monkeypatch.setattr(get_settings(), "google_client_id", CLIENT_ID)
    # 구글 공개키를 받아 오는 대신 테스트 키로 확인한다.
    monkeypatch.setattr(google_auth, "_signing_key", lambda token: _KEY.public_key())


def google_token(key=_KEY, expires_in=600, **claims):
    now = datetime.now(timezone.utc)
    payload = {
        "iss": "https://accounts.google.com",
        "aud": CLIENT_ID,
        "sub": "google-user-1",
        "email": "G@Test.com",
        "email_verified": True,
        "name": "구글 창작자",
        "iat": now,
        "exp": now + timedelta(seconds=expires_in),
        **claims,
    }
    return jwt.encode(payload, key, algorithm="RS256")


async def google_login(client, **claims):
    return await client.post("/auth/google", json={"credential": google_token(**claims)})


async def test_config_returns_client_id(client):
    assert (await client.get("/auth/google/config")).json() == {"client_id": CLIENT_ID}


async def test_config_is_empty_when_not_configured(client, monkeypatch):
    monkeypatch.setattr(get_settings(), "google_client_id", "")
    assert (await client.get("/auth/google/config")).json() == {"client_id": None}


async def test_first_google_login_creates_user_without_password(client, db):
    res = await google_login(client)
    assert res.status_code == 200
    assert "access_token=" in res.headers["set-cookie"]
    body = res.json()
    assert body["email"] == "g@test.com" and body["creator_name"] == "구글 창작자"
    saved = await db.users.find_one({"email": "g@test.com"})
    assert saved["google_sub"] == "google-user-1"
    assert "password_hash" not in saved
    assert (await client.get("/auth/me")).json()["id"] == body["id"]


async def test_second_google_login_finds_same_user(client, db):
    first = (await google_login(client)).json()
    client.cookies.clear()
    # 구글 계정 이메일이 바뀌어도 같은 사람으로 본다.
    second = (await google_login(client, email="new@test.com")).json()
    assert second["id"] == first["id"]
    assert await db.users.count_documents({}) == 1


async def test_existing_password_account_is_not_linked(client, login, db):
    await login(client, email="g@test.com")
    client.cookies.clear()
    res = await google_login(client)
    assert res.status_code == 409 and res.json()["code"] == "EMAIL_TAKEN"
    assert "set-cookie" not in res.headers
    saved = await db.users.find_one({"email": "g@test.com"})
    assert "google_sub" not in saved
    assert await db.users.count_documents({}) == 1


async def test_unverified_email_is_rejected(client, login, db):
    await login(client, email="g@test.com")
    client.cookies.clear()
    res = await google_login(client, email_verified=False)
    assert res.status_code == 401 and res.json()["code"] == "GOOGLE_EMAIL_UNVERIFIED"
    saved = await db.users.find_one({"email": "g@test.com"})
    assert "google_sub" not in saved


async def test_email_owned_by_other_google_account_is_conflict(client):
    await google_login(client)
    client.cookies.clear()
    res = await google_login(client, sub="google-user-2")
    assert res.status_code == 409 and res.json()["code"] == "EMAIL_TAKEN"


@pytest.mark.parametrize("claims", [
    {"aud": "other-client.apps.googleusercontent.com"},
    {"iss": "https://evil.example.com"},
    {"expires_in": -10},
    {"key": _OTHER_KEY},
])
async def test_invalid_tokens_are_401(client, db, claims):
    res = await google_login(client, **claims)
    assert res.status_code == 401 and res.json()["code"] == "GOOGLE_TOKEN_INVALID"
    assert "set-cookie" not in res.headers
    assert await db.users.count_documents({}) == 0


async def test_garbage_credential_is_401(client):
    res = await client.post("/auth/google", json={"credential": "not-a-token"})
    assert res.status_code == 401 and res.json()["code"] == "GOOGLE_TOKEN_INVALID"


async def test_hs256_token_signed_with_client_id_is_rejected(client):
    token = jwt.encode({"iss": "accounts.google.com", "aud": CLIENT_ID, "sub": "x", "email": "x@test.com",
                        "email_verified": True, "exp": datetime.now(timezone.utc) + timedelta(minutes=5)},
                       CLIENT_ID, algorithm="HS256")
    res = await client.post("/auth/google", json={"credential": token})
    assert res.status_code == 401


async def test_not_configured_is_503(client, monkeypatch):
    monkeypatch.setattr(get_settings(), "google_client_id", "")
    res = await google_login(client)
    assert res.status_code == 503 and res.json()["code"] == "GOOGLE_NOT_CONFIGURED"


async def test_name_falls_back_to_email_and_is_trimmed(client):
    res = await google_login(client, name="  ")
    assert res.json()["creator_name"] == "g"
    client.cookies.clear()
    res = await google_login(client, sub="google-user-3", email="long@test.com", name="가" * 80)
    assert res.json()["creator_name"] == "가" * 50


async def test_google_only_user_cannot_password_login(client):
    await google_login(client)
    client.cookies.clear()
    for password in ("", "dummy-password", "password123"):
        res = await client.post("/auth/login", json={"email": "g@test.com", "password": password})
        assert res.status_code == 401
