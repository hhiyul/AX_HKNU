from datetime import datetime, timedelta, timezone

import jwt
from bson import ObjectId

from app.config import get_settings

CREDENTIALS = {"email": "a@test.com", "password": "password123", "creator_name": "창작자", "code": "123456"}


async def send_code(client, email="a@test.com"):
    res = await client.post("/auth/signup/code", json={"email": email})
    assert res.status_code == 204, res.text


async def test_signup_sets_httponly_cookie_and_hides_hash(client, db):
    await send_code(client)
    res = await client.post("/auth/signup", json=CREDENTIALS)
    assert res.status_code == 201
    cookie = res.headers["set-cookie"].lower()
    assert "access_token=" in cookie and "httponly" in cookie and "samesite=lax" in cookie
    assert "password_hash" not in res.text and "password123" not in res.text
    assert set(res.json()) == {"id", "email", "creator_name", "theme", "photo_url", "onboarding", "created_at", "updated_at"}
    saved = await db.users.find_one({"email": "a@test.com"})
    assert saved["password_hash"].startswith("$argon2id$")


async def test_email_is_normalized_and_duplicate_rejected(client):
    await send_code(client, "A@Test.com")
    assert (await client.post("/auth/signup", json={**CREDENTIALS, "email": "A@Test.com"})).json()["email"] == "a@test.com"
    res = await client.post("/auth/signup/code", json={"email": "a@test.com"})
    assert res.status_code == 409
    assert res.json()["code"] == "EMAIL_TAKEN"


async def test_password_length_rules(client):
    for password in ("x" * 7, "x" * 129):
        res = await client.post("/auth/signup", json={**CREDENTIALS, "password": password})
        assert res.status_code == 422


async def test_blank_creator_name_rejected(client):
    res = await client.post("/auth/signup", json={**CREDENTIALS, "creator_name": "   "})
    assert res.status_code == 422


async def test_login_failure_message_is_same(client, login):
    await login(client)
    client.cookies.clear()
    wrong_password = await client.post("/auth/login", json={"email": "a@test.com", "password": "wrong-password"})
    no_user = await client.post("/auth/login", json={"email": "none@test.com", "password": "wrong-password"})
    assert wrong_password.status_code == no_user.status_code == 401
    assert wrong_password.json()["code"] == "INVALID_CREDENTIALS"
    assert wrong_password.json() == no_user.json()


async def test_login_then_me(client, login):
    await login(client)
    client.cookies.clear()
    assert (await client.get("/auth/me")).status_code == 401
    res = await client.post("/auth/login", json={"email": "A@test.com", "password": "password123"})
    assert res.status_code == 200
    assert (await client.get("/auth/me")).json()["email"] == "a@test.com"


async def test_logout_then_me_is_401(client, login):
    await login(client)
    assert (await client.post("/auth/logout")).status_code == 204
    res = await client.get("/auth/me")
    assert res.status_code == 401
    assert res.json()["code"] == "UNAUTHORIZED"


def make_token(sub, secret=None, expires_in=3600):
    payload = {"sub": sub, "exp": datetime.now(timezone.utc) + timedelta(seconds=expires_in)}
    return jwt.encode(payload, secret or get_settings().jwt_secret, algorithm="HS256")


async def test_tampered_expired_and_deleted_user_tokens_are_401(client, login, db):
    user = await login(client)
    bad_tokens = [
        client.cookies["access_token"] + "x",
        "not-a-token",
        make_token(user["id"], secret="another-secret-at-least-32-bytes-long"),
        make_token(user["id"], expires_in=-10),
        make_token("not-an-object-id"),
        make_token(str(ObjectId())),
    ]
    for token in bad_tokens:
        client.cookies.set("access_token", token)
        assert (await client.get("/auth/me")).status_code == 401, token


async def test_missing_jwt_secret_returns_503(client, monkeypatch):
    monkeypatch.setattr(get_settings(), "jwt_secret", "")
    res = await client.post("/auth/signup", json=CREDENTIALS)
    assert res.status_code == 503
    assert res.json()["code"] == "AUTH_NOT_CONFIGURED"


async def test_missing_mongo_returns_503(client, monkeypatch):
    monkeypatch.setattr(get_settings(), "mongo_details", "")
    res = await client.post("/auth/login", json={"email": "a@test.com", "password": "password123"})
    assert res.status_code == 503
    assert res.json()["code"] == "DB_NOT_CONFIGURED"


async def test_patch_profile_changes_creator_name_only(client, login):
    await login(client)
    res = await client.patch("/profile", json={"creator_name": "  새 이름 "})
    assert res.status_code == 200
    assert res.json()["creator_name"] == "새 이름"
    assert (await client.patch("/profile", json={"email": "b@test.com"})).status_code == 422
    client.cookies.clear()
    assert (await client.patch("/profile", json={"creator_name": "x"})).status_code == 401


async def test_patch_profile_theme(client, login):
    await login(client)
    me = (await client.get("/auth/me")).json()
    assert me["theme"] == "system"
    res = await client.patch("/profile", json={"theme": "dark"})
    assert res.status_code == 200
    assert res.json()["theme"] == "dark"
    assert res.json()["creator_name"] == me["creator_name"]
    assert (await client.patch("/profile", json={"theme": "blue"})).status_code == 422


PNG = b"\x89PNG\r\n\x1a\n" + b"image-data"
JPEG = b"\xff\xd8\xff" + b"jpeg-data"


async def test_profile_photo_upload_replace_delete(client, login, db):
    await login(client)
    assert (await client.get("/profile/photo")).status_code == 404

    res = await client.put("/profile/photo", files={"file": ("me.png", PNG, "image/png")})
    assert res.status_code == 200
    first = res.json()["photo_url"]
    assert first.startswith("/profile/photo?v=")
    assert (await client.get("/auth/me")).json()["photo_url"] == first
    photo = await client.get("/profile/photo")
    assert photo.status_code == 200 and photo.content == PNG and photo.headers["content-type"] == "image/png"

    # 바꾸면 새 주소가 되고 이전 파일은 지워진다.
    old_id = (await db.users.find_one({}))["photo_id"]
    res = await client.put("/profile/photo", files={"file": ("me.jpg", JPEG, "image/jpeg")})
    assert res.json()["photo_url"] != first
    assert (await client.get("/profile/photo")).content == JPEG
    from app.storage import file_path
    assert not file_path(old_id).exists()

    res = await client.delete("/profile/photo")
    assert res.status_code == 200 and res.json()["photo_url"] is None
    assert (await client.get("/profile/photo")).status_code == 404


async def test_profile_photo_rejects_non_image_and_anonymous(client, login):
    assert (await client.put("/profile/photo", files={"file": ("a.png", PNG, "image/png")})).status_code == 401
    await login(client)
    res = await client.put("/profile/photo", files={"file": ("a.txt", b"hello", "text/plain")})
    assert res.status_code == 422
    big = PNG + b"0" * (2 * 1024 * 1024)
    assert (await client.put("/profile/photo", files={"file": ("big.png", big, "image/png")})).status_code == 413


async def test_signup_needs_code_from_email(client, db, sent_codes):
    assert (await client.post("/auth/signup", json=CREDENTIALS)).json()["code"] == "CODE_EXPIRED"
    await send_code(client)
    assert sent_codes == [("a@test.com", "123456")]
    saved = await db.email_codes.find_one({"email": "a@test.com"})
    assert "123456" not in str(saved)
    res = await client.post("/auth/signup", json={**CREDENTIALS, "code": "000000"})
    assert res.status_code == 400 and res.json()["code"] == "CODE_INVALID"
    assert (await client.post("/auth/signup", json=CREDENTIALS)).status_code == 201
    assert await db.email_codes.count_documents({}) == 0


async def test_code_format_checked(client):
    res = await client.post("/auth/signup", json={**CREDENTIALS, "code": "12a456"})
    assert res.status_code == 422


async def test_code_resend_waits_a_minute(client):
    await send_code(client)
    res = await client.post("/auth/signup/code", json={"email": "a@test.com"})
    assert res.status_code == 429 and res.json()["code"] == "CODE_TOO_SOON"


async def test_code_locks_after_five_wrong_tries(client):
    await send_code(client)
    for _ in range(5):
        await client.post("/auth/signup", json={**CREDENTIALS, "code": "000000"})
    res = await client.post("/auth/signup", json=CREDENTIALS)
    assert res.json()["code"] == "CODE_EXPIRED"


async def test_expired_code_rejected(client, db):
    await send_code(client)
    await db.email_codes.update_one({}, {"$set": {"expires_at": datetime.now(timezone.utc) - timedelta(seconds=1)}})
    assert (await client.post("/auth/signup", json=CREDENTIALS)).json()["code"] == "CODE_EXPIRED"


async def test_password_reset_with_code(client, login, sent_codes):
    await login(client)
    sent_codes.clear()
    assert (await client.post("/auth/password/code", json={"email": "a@test.com"})).status_code == 204
    assert sent_codes == [("a@test.com", "123456")]
    check = {"email": "a@test.com", "code": "123456"}
    assert (await client.post("/auth/password/verify", json=check)).status_code == 204
    res = await client.post("/auth/password/reset", json={**check, "password": "newpassword1"})
    assert res.status_code == 204
    assert (await client.post("/auth/login", json={"email": "a@test.com", "password": "password123"})).status_code == 401
    assert (await client.post("/auth/login", json={"email": "a@test.com", "password": "newpassword1"})).status_code == 200
    # 한 번 쓴 번호는 다시 못 쓴다.
    again = await client.post("/auth/password/reset", json={**check, "password": "otherpass12"})
    assert again.json()["code"] == "CODE_EXPIRED"


async def test_password_code_hides_unknown_email(client, db, sent_codes):
    assert (await client.post("/auth/password/code", json={"email": "nobody@test.com"})).status_code == 204
    assert sent_codes == [] and await db.email_codes.count_documents({}) == 0


async def test_password_reset_rejects_wrong_or_signup_code(client, login):
    await login(client)
    await client.post("/auth/password/code", json={"email": "a@test.com"})
    res = await client.post("/auth/password/verify", json={"email": "a@test.com", "code": "000000"})
    assert res.json()["code"] == "CODE_INVALID"
    # 가입용 번호로는 재설정할 수 없다.
    await client.post("/auth/signup/code", json={"email": "b@test.com"})
    res = await client.post("/auth/password/reset", json={"email": "b@test.com", "code": "123456", "password": "newpassword1"})
    assert res.json()["code"] == "CODE_EXPIRED"


async def test_password_reset_checks_length(client):
    res = await client.post("/auth/password/reset", json={"email": "a@test.com", "code": "123456", "password": "short"})
    assert res.status_code == 422
