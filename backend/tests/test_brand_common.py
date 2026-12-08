"""브랜드 공통 작업: 프로젝트 없이 브랜드에 두는 문서·일정·정산·대화는 브랜드마다 하나인 숨은 '공통' 프로젝트에 저장한다."""
from bson import ObjectId


async def create_brand(client, name="온결 도자"):
    res = await client.post("/brands", json={"name": name})
    assert res.status_code == 201, res.text
    return res.json()


async def common_of(client, brand_id):
    res = await client.post(f"/brands/{brand_id}/common")
    assert res.status_code == 200, res.text
    return res.json()


async def test_common_project_is_one_per_brand(client, login):
    await login(client)
    brand = await create_brand(client)
    first = await common_of(client, brand["id"])
    again = await common_of(client, brand["id"])
    assert first["id"] == again["id"]
    assert first["common"] is True and first["brand_id"] == brand["id"]
    other = await common_of(client, (await create_brand(client, "모란 실버"))["id"])
    assert other["id"] != first["id"]


async def test_common_project_hidden_from_project_list(client, login):
    await login(client)
    brand = await create_brand(client)
    common = await common_of(client, brand["id"])
    normal = (await client.post("/projects", json={"name": "아침의 그릇", "brand_id": brand["id"]})).json()
    listed = [p["id"] for p in (await client.get("/projects")).json()]
    assert normal["id"] in listed and common["id"] not in listed
    with_common = (await client.get("/projects", params={"include_common": "true"})).json()
    assert common["id"] in [p["id"] for p in with_common]
    assert normal["common"] is False


async def test_common_project_holds_brand_tasks(client, login):
    await login(client)
    brand = await create_brand(client)
    common = await common_of(client, brand["id"])
    res = await client.post(f"/projects/{common['id']}/tasks", json={"title": "브랜드 촬영", "date": "2026-12-20"})
    assert res.status_code == 201, res.text
    assert [t["title"] for t in (await client.get(f"/projects/{common['id']}/tasks")).json()] == ["브랜드 촬영"]


async def test_common_project_cannot_be_renamed_or_trashed(client, login):
    await login(client)
    common = await common_of(client, (await create_brand(client))["id"])
    url = f"/projects/{common['id']}"
    assert (await client.patch(url, json={"name": "x", "revision": common["revision"]})).status_code == 409
    assert (await client.patch(url, json={"status": "trash", "revision": common["revision"]})).status_code == 409
    assert (await client.delete(url)).status_code == 409
    assert (await client.patch(url, json={"brand_id": str(ObjectId()), "revision": common["revision"]})).status_code == 409


async def test_common_project_is_owner_only(client, login):
    await login(client)
    brand = await create_brand(client)
    await login(client, email="b@test.com")
    assert (await client.post(f"/brands/{brand['id']}/common")).status_code == 404


async def test_deleting_brand_keeps_common_work_as_normal_project(client, login):
    await login(client)
    brand = await create_brand(client)
    common = await common_of(client, brand["id"])
    await client.post(f"/projects/{common['id']}/tasks", json={"title": "남길 일", "date": "2026-12-20"})
    assert (await client.delete(f"/brands/{brand['id']}")).status_code == 204
    kept = (await client.get(f"/projects/{common['id']}")).json()
    assert kept["common"] is False and kept["brand_id"] is None
    assert kept["name"] == "온결 도자 공통 작업"
    assert common["id"] in [p["id"] for p in (await client.get("/projects")).json()]
