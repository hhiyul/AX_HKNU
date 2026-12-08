"""HF 화면 작업 공간 API(/hf) 테스트."""
from tests.conftest import signup

BRAND = "b-1111"


def entry(kind="product", **extra):
    return {"brandId": BRAND, "kind": kind, "name": "칠보 팔찌", "status": "등록 완료",
            "fields": {"기본판매가": "30000"}, "created": "2026-12-01T00:00:00Z", **extra}


async def test_workspace_needs_login(client):
    res = await client.get("/hf/workspace")
    assert res.status_code == 401


async def test_empty_workspace(client):
    await signup(client)
    res = await client.get("/hf/workspace")
    assert res.status_code == 200
    assert res.json() == {"brands": [], "entries": [], "state": {}}


async def test_save_and_load_brand_and_entries(client, db):
    await signup(client)
    res = await client.put(f"/hf/brands/{BRAND}", json={"name": "온결 공방", "author": "김도경", "fields": {"분야": "공예"}})
    assert res.status_code == 200, res.text
    real = await db.brands.find_one({"name": "온결 공방"})
    assert real is not None and real["artist_name"] == "김도경"

    project = await client.put("/hf/entries/p-1", json=entry("project", name="칠보 컬렉션"))
    assert project.status_code == 200, project.text
    product = await client.put("/hf/entries/e-1", json=entry(projectId="p-1"))
    assert product.status_code == 200, product.text
    # 같은 id로 다시 보내면 고쳐진다(새로 늘지 않는다).
    again = await client.put("/hf/entries/e-1", json=entry(projectId="p-1", name="칠보 팔찌 2"))
    assert again.json()["name"] == "칠보 팔찌 2"

    data = (await client.get("/hf/workspace")).json()
    assert [b["name"] for b in data["brands"]] == ["온결 공방"]
    assert {e["id"]: e["name"] for e in data["entries"]} == {"p-1": "칠보 컬렉션", "e-1": "칠보 팔찌 2"}
    saved = next(e for e in data["entries"] if e["id"] == "e-1")
    assert saved["projectId"] == "p-1" and saved["fields"] == {"기본판매가": "30000"}


async def test_entry_needs_own_brand(client):
    await signup(client)
    res = await client.put("/hf/entries/e-1", json=entry())
    assert res.status_code == 404


async def test_accounts_are_isolated(client):
    await signup(client, email="a@test.com")
    await client.put(f"/hf/brands/{BRAND}", json={"name": "A 브랜드"})
    await client.put("/hf/entries/e-1", json=entry())
    await client.post("/auth/logout")
    await signup(client, email="b@test.com")
    assert (await client.get("/hf/workspace")).json()["entries"] == []
    # 다른 계정 브랜드 id로는 저장하지 못한다.
    assert (await client.put("/hf/entries/e-2", json=entry())).status_code == 404


async def test_delete_entry_and_brand(client, db):
    await signup(client)
    await client.put(f"/hf/brands/{BRAND}", json={"name": "온결 공방"})
    await client.put("/hf/entries/e-1", json=entry())
    await client.put("/hf/entries/e-2", json=entry())
    assert (await client.delete("/hf/entries/e-1")).status_code == 204
    assert [e["id"] for e in (await client.get("/hf/workspace")).json()["entries"]] == ["e-2"]
    assert (await client.delete(f"/hf/brands/{BRAND}")).status_code == 204
    data = (await client.get("/hf/workspace")).json()
    assert data["brands"] == [] and data["entries"] == []
    assert await db.brands.count_documents({}) == 0


async def test_state_round_trip(client):
    await signup(client)
    state = {"activeBrandId": BRAND, "drafts": {"new-brand": {"브랜드명": "온결"}}}
    assert (await client.put("/hf/state", json={"data": state})).status_code == 200
    assert (await client.get("/hf/workspace")).json()["state"] == state


async def test_common_project_for_ai(client):
    await signup(client)
    await client.put(f"/hf/brands/{BRAND}", json={"name": "온결 공방"})
    first = await client.post(f"/hf/brands/{BRAND}/common")
    second = await client.post(f"/hf/brands/{BRAND}/common")
    assert first.status_code == 200, first.text
    assert first.json()["id"] == second.json()["id"]


async def test_too_large_entry_is_rejected(client):
    await signup(client)
    await client.put(f"/hf/brands/{BRAND}", json={"name": "온결 공방"})
    big = entry(fields={"image": "x" * (9 * 1024 * 1024)})
    assert (await client.put("/hf/entries/e-1", json=big)).status_code == 413


async def test_change_password_while_logged_in(client):
    await signup(client, email="pw@test.com")
    res = await client.patch("/profile/password", json={"password": "newpassword1"})
    assert res.status_code == 204, res.text
    await client.post("/auth/logout")
    old = await client.post("/auth/login", json={"email": "pw@test.com", "password": "password123"})
    assert old.status_code == 401
    new = await client.post("/auth/login", json={"email": "pw@test.com", "password": "newpassword1"})
    assert new.status_code == 200
