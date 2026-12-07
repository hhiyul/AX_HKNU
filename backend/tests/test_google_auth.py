import time
from urllib.parse import parse_qs, urlparse

import httpx
import jwt
import pytest

from app.config import get_settings
from app.services import google_auth


@pytest.fixture
def google_on(monkeypatch):
    settings = get_settings()
    monkeypatch.setattr(settings, "google_client_id", "client-id.apps.googleusercontent.com")
    monkeypatch.setattr(settings, "google_client_secret", "client-secret")
    monkeypatch.setattr(settings, "google_redirect_uri", "")


def fake_identity(monkeypatch, sub="g-1", email="g@test.com", name="구글 작가"):
    async def fetch(request, code):
        assert code == "the-code"
        return {"sub": sub, "email": email, "name": name}

    monkeypatch.setattr(google_auth, "fetch_identity", fetch)


async def start(client):
    res = await client.get("/auth/google/login", headers={"x-forwarded-host": "ax.example.com", "x-forwarded-proto": "https"})
    assert res.status_code == 302
    query = parse_qs(urlparse(res.headers["location"]).query)
    return res, query


async def test_config_reports_disabled_without_keys(client):
    res = await client.get("/auth/google/config")
    assert res.json() == {"enabled": False}
    res = await client.get("/auth/google/login")
    assert res.status_code == 303
    assert res.headers["location"] == "/#/login?error=google_config"


async def test_login_redirects_to_google_with_state_cookie(client, google_on):
    assert (await client.get("/auth/google/config")).json() == {"enabled": True}
    res, query = await start(client)
    assert res.headers["location"].startswith(google_auth.AUTHORIZE_URL)
    assert query["client_id"] == ["client-id.apps.googleusercontent.com"]
    assert query["redirect_uri"] == ["https://ax.example.com/api/auth/google/callback"]
    assert query["scope"] == ["openid email profile"]
    assert "httponly" in res.headers["set-cookie"].lower()
    assert client.cookies.get(google_auth.STATE_COOKIE) == query["state"][0]


async def test_callback_rejects_wrong_state(client, google_on, monkeypatch):
    fake_identity(monkeypatch)
    await start(client)
    res = await client.get("/auth/google/callback", params={"code": "the-code", "state": "other"})
    assert res.headers["location"] == "/#/login?error=google_state"
    assert "access_token" not in client.cookies


async def test_callback_cancelled(client, google_on):
    _, query = await start(client)
    res = await client.get("/auth/google/callback", params={"error": "access_denied", "state": query["state"][0]})
    assert res.headers["location"] == "/#/login?error=google_cancelled"


async def test_new_user_goes_to_onboarding_then_workspace(client, db, google_on, monkeypatch):
    fake_identity(monkeypatch)
    _, query = await start(client)
    res = await client.get("/auth/google/callback", params={"code": "the-code", "state": query["state"][0]})
    assert res.status_code == 303
    assert res.headers["location"] == "/#/onboarding/1"
    me = await client.get("/auth/me")
    assert me.status_code == 200
    assert me.json()["email"] == "g@test.com" and me.json()["creator_name"] == "구글 작가"

    client.cookies.clear()
    _, query = await start(client)
    res = await client.get("/auth/google/callback", params={"code": "the-code", "state": query["state"][0]})
    assert res.headers["location"] == "/#/workspace"
    assert await db.users.count_documents({}) == 1


async def test_existing_email_account_is_linked(client, db, login, google_on, monkeypatch):
    await login(client, email="g@test.com")
    client.cookies.clear()
    fake_identity(monkeypatch)
    _, query = await start(client)
    res = await client.get("/auth/google/callback", params={"code": "the-code", "state": query["state"][0]})
    assert res.headers["location"] == "/#/workspace"
    saved = await db.users.find_one({"email": "g@test.com"})
    assert saved["google_sub"] == "g-1"
    # 원래 비밀번호도 그대로 쓴다
    client.cookies.clear()
    res = await client.post("/auth/login", json={"email": "g@test.com", "password": "password123"})
    assert res.status_code == 200


async def test_google_only_account_cannot_password_login(client, google_on, monkeypatch):
    fake_identity(monkeypatch)
    _, query = await start(client)
    await client.get("/auth/google/callback", params={"code": "the-code", "state": query["state"][0]})
    client.cookies.clear()
    for password in ["", "dummy-password", "password123"]:
        res = await client.post("/auth/login", json={"email": "g@test.com", "password": password})
        assert res.status_code == 401


def token_transport(claims, status=200):
    def handler(request):
        assert request.url == google_auth.TOKEN_URL
        if status != 200:
            return httpx.Response(status, json={"error": "invalid_grant"})
        return httpx.Response(200, json={"id_token": jwt.encode(claims, "unused-signing-key-for-tests-32-bytes!", algorithm="HS256")})

    return httpx.MockTransport(handler)


def claims(**over):
    base = {
        "iss": "https://accounts.google.com",
        "aud": "client-id.apps.googleusercontent.com",
        "sub": "123",
        "email": "Person@Test.com",
        "email_verified": True,
        "name": "사람",
        "exp": int(time.time()) + 600,
    }
    return {**base, **over}


class FakeRequest:
    headers = {"host": "localhost:5173"}

    class url:
        netloc = "localhost:5173"
        scheme = "http"


async def test_fetch_identity_reads_id_token(google_on):
    identity = await google_auth.fetch_identity(FakeRequest(), "c", transport=token_transport(claims()))
    assert identity == {"sub": "123", "email": "person@test.com", "name": "사람"}


@pytest.mark.parametrize(
    "bad, code",
    [
        ({"aud": "someone-else"}, "google_denied"),
        ({"exp": int(time.time()) - 10}, "google_denied"),
        ({"iss": "evil.example.com"}, "google_email"),
        ({"email_verified": False}, "google_email"),
    ],
)
async def test_fetch_identity_rejects_bad_tokens(google_on, bad, code):
    with pytest.raises(google_auth.GoogleLoginError) as err:
        await google_auth.fetch_identity(FakeRequest(), "c", transport=token_transport(claims(**bad)))
    assert err.value.code == code


async def test_fetch_identity_token_error(google_on):
    with pytest.raises(google_auth.GoogleLoginError) as err:
        await google_auth.fetch_identity(FakeRequest(), "c", transport=token_transport({}, status=400))
    assert err.value.code == "google_denied"
