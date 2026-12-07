async def test_ui_meta_save_list_delete(client, login):
    assert (await client.get("/ui-meta")).status_code == 401
    await login(client)
    assert (await client.get("/ui-meta")).json() == []

    res = await client.put("/ui-meta/tasks/abc", json={"data": {"item": {"color": "#6e0000"}}})
    assert res.status_code == 200 and res.json()["data"]["item"]["color"] == "#6e0000"
    # 같은 키는 덮어쓴다
    await client.put("/ui-meta/tasks/abc", json={"data": {"item": {"color": "#000000"}}})
    rows = (await client.get("/ui-meta")).json()
    assert len(rows) == 1 and rows[0]["data"]["item"]["color"] == "#000000"

    assert (await client.delete("/ui-meta/tasks/abc")).status_code == 204
    assert (await client.get("/ui-meta")).json() == []


async def test_ui_meta_rejects_bad_keys_and_is_per_user(client, login):
    await login(client)
    assert (await client.put("/ui-meta/tasks/a b", json={"data": {}})).status_code == 422
    assert (await client.put("/ui-meta/tasks/abc", json={"data": {}, "extra": 1})).status_code == 422
    await client.put("/ui-meta/memos/m1", json={"data": {"item": {"text": "메모"}}})
    await client.post("/auth/logout")
    await login(client, email="other@example.com")
    assert (await client.get("/ui-meta")).json() == []
