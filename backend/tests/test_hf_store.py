"""HF 화면 작업 공간 API(/hf) 테스트. 자료는 기존 모음(brands·projects·products…)에 그대로 저장된다."""
from tests.conftest import signup

BRAND = "b-1111"
PROJECT = "p-1111"


def entry(kind="product", **extra):
    base = {"brandId": BRAND, "kind": kind, "name": "칠보 팔찌", "status": "등록 완료",
            "fields": {"기본판매가": "30000", "initialStock": "10"}, "created": "2026-12-01T00:00:00Z"}
    return {**base, **extra}


async def make_brand(client, name="온결 공방"):
    res = await client.put(f"/hf/brands/{BRAND}", json={"name": name, "author": "김도경", "fields": {"한 줄 소개": "칠보 장신구"}})
    assert res.status_code == 200, res.text
    return res.json()


async def workspace(client):
    res = await client.get("/hf/workspace")
    assert res.status_code == 200, res.text
    return res.json()


async def test_workspace_needs_login(client):
    assert (await client.get("/hf/workspace")).status_code == 401


async def test_empty_workspace(client):
    await signup(client)
    assert await workspace(client) == {"brands": [], "entries": [], "state": {}}


async def test_brand_is_saved_in_brands(client, db):
    await signup(client)
    await make_brand(client)
    real = await db.brands.find_one({"ui_cid": BRAND})
    assert real["name"] == "온결 공방" and real["artist_name"] == "김도경" and real["description"] == "칠보 장신구"
    # 기존 브랜드 API에서도 보인다.
    listed = (await client.get("/brands")).json()
    assert [b["name"] for b in listed] == ["온결 공방"]


async def test_project_and_items_go_to_existing_collections(client, db):
    await signup(client)
    await make_brand(client)
    res = await client.put(f"/hf/entries/{PROJECT}", json=entry("project", name="겨울 컬렉션", fields={"목표": "3종 판매", "목표일": "2026-12-31"}))
    assert res.status_code == 200, res.text
    project = await db.projects.find_one({"ui_cid": PROJECT})
    assert project["goal"] == "3종 판매" and project["target_date"] == "2026-12-31"
    pid = str(project["_id"])

    assert (await client.put("/hf/entries/t-1", json=entry("schedule", name="사진 촬영", projectId=PROJECT, status="완료",
                                                             fields={"날짜": "2026-12-10", "내용": "착용 사진"}))).status_code == 200
    tasks = (await client.get(f"/projects/{pid}/tasks")).json()
    assert [(t["title"], t["date"], t["done"]) for t in tasks] == [("사진 촬영", "2026-12-10", True)]

    assert (await client.put("/hf/entries/a-1", json=entry("accounting", name="팔찌 판매", projectId=PROJECT,
                                                             fields={"유형": "수입", "금액": "60000", "날짜": "2026-12-08"}))).status_code == 200
    ledger = (await client.get(f"/projects/{pid}/ledger")).json()
    assert [e["amount"] for e in ledger["entries"]] == [60000]

    assert (await client.put("/hf/entries/d-1", json=entry("document", name="SNS 소개", projectId=PROJECT,
                                                             fields={"양식": "SNS 글", "본문": "새 팔찌를 소개해요"}))).status_code == 200
    post = await db.sns_posts.find_one({"ui_cid": "d-1"})
    assert post["body"] == "새 팔찌를 소개해요" and post["status"] == "saved"

    data = await workspace(client)
    by_id = {e["id"]: e for e in data["entries"]}
    assert by_id["t-1"]["status"] == "완료" and by_id["t-1"]["projectId"] == PROJECT
    assert by_id["a-1"]["fields"]["금액"] == "60000"


async def test_brand_level_items_use_common_project(client, db):
    await signup(client)
    await make_brand(client)
    assert (await client.put("/hf/entries/t-1", json=entry("schedule", name="브랜드 할 일", fields={"날짜": "2026-12-10"}))).status_code == 200
    task = await db.tasks.find_one({"ui_cid": "t-1"})
    common = await db.projects.find_one({"_id": task["project_id"]})
    assert common["common"] is True
    saved = next(e for e in (await workspace(client))["entries"] if e["id"] == "t-1")
    assert "projectId" not in saved
    # 공통 작업 공간은 프로젝트 목록에 나오지 않는다.
    assert all(e["kind"] != "project" for e in (await workspace(client))["entries"])


async def test_product_quantities_become_stock_records(client, db):
    await signup(client)
    await make_brand(client)
    assert (await client.put("/hf/entries/e-1", json=entry())).status_code == 200
    product = await db.products.find_one({"ui_cid": "e-1"})
    assert product["status"] == "registered" and product["options"][0]["inventory"] == 10

    fields = {"기본판매가": "30000", "initialStock": "10", "produced": "5", "sold": "3"}
    assert (await client.put("/hf/entries/e-1", json=entry(fields=fields))).status_code == 200
    records = await db.stock_records.find({"product_id": product["_id"]}).to_list(None)
    assert sorted((r["type"], r["lines"][0]["quantity"]) for r in records) == [("production", 5), ("sale", 3)]
    saved = next(e for e in (await workspace(client))["entries"] if e["id"] == "e-1")
    assert (saved["fields"]["initialStock"], saved["fields"]["produced"], saved["fields"]["sold"]) == ("10", "5", "3")
    # 같은 내용을 다시 보내도 기록이 늘지 않는다.
    await client.put("/hf/entries/e-1", json=entry(fields=fields))
    assert await db.stock_records.count_documents({"product_id": product["_id"]}) == 2


async def test_selling_more_than_stock_is_rejected(client):
    await signup(client)
    await make_brand(client)
    await client.put("/hf/entries/e-1", json=entry())
    res = await client.put("/hf/entries/e-1", json=entry(fields={"initialStock": "10", "sold": "11"}))
    assert res.status_code == 422


async def test_old_data_shows_in_workspace(client, db):
    """예전 화면·API로 만든 브랜드·프로젝트·일정·정산·제품이 새 화면에 보인다."""
    await signup(client)
    brand = (await client.post("/brands", json={"name": "예전 브랜드", "artist_name": "작가"})).json()
    project = (await client.post("/projects", json={"name": "예전 프로젝트", "brand_id": brand["id"], "goal": "판매"})).json()
    pid = project["id"]
    assert (await client.post(f"/projects/{pid}/tasks", json={"title": "예전 할 일", "date": "2026-12-01"})).status_code == 201
    assert (await client.post(f"/projects/{pid}/ledger", json={"type": "expense", "title": "재료비", "amount": 5000,
                                                               "date": "2026-12-02"})).status_code == 201
    product = {"name": "예전 제품", "intent": "선물", "material": "은", "process": "세공", "sale_price": 20000,
               "options": [{"name": "기본", "size": "S", "color": "은색", "initial_quantity": 4}]}
    assert (await client.post(f"/projects/{pid}/products", json=product)).status_code == 201

    data = await workspace(client)
    assert [b["name"] for b in data["brands"]] == ["예전 브랜드"]
    kinds = {(e["kind"], e["name"]) for e in data["entries"]}
    assert {("project", "예전 프로젝트"), ("schedule", "예전 할 일"), ("accounting", "재료비"), ("product", "예전 제품")} <= kinds
    old_product = next(e for e in data["entries"] if e["kind"] == "product")
    assert old_product["projectId"] == pid and old_product["fields"]["소재"] == "은"
    assert old_product["status"] == "작성 중"
    old_project = next(e for e in data["entries"] if e["kind"] == "project")
    assert old_project["id"] == pid and old_project["fields"]["목표"] == "판매"

    # 예전 자료를 새 화면에서 고치면 같은 문서가 바뀐다.
    task = next(e for e in data["entries"] if e["kind"] == "schedule")
    res = await client.put(f"/hf/entries/{task['id']}", json={**{k: v for k, v in task.items() if k != "id"}, "name": "고친 할 일", "status": "완료"})
    assert res.status_code == 200, res.text
    assert [t["title"] for t in (await client.get(f"/projects/{pid}/tasks")).json()] == ["고친 할 일"]


async def test_brandless_projects_are_adopted(client):
    await signup(client)
    assert (await client.post("/projects", json={"name": "브랜드 없는 프로젝트"})).status_code == 201
    data = await workspace(client)
    assert [b["name"] for b in data["brands"]] == ["내 작업"]
    assert [e["name"] for e in data["entries"] if e["kind"] == "project"] == ["브랜드 없는 프로젝트"]


async def test_entry_needs_own_brand(client):
    await signup(client)
    assert (await client.put("/hf/entries/e-1", json=entry())).status_code == 503


async def test_accounts_are_isolated(client):
    await signup(client, email="a@test.com")
    await make_brand(client, "A 브랜드")
    await client.put("/hf/entries/e-1", json=entry())
    await client.post("/auth/logout")
    await signup(client, email="b@test.com")
    assert (await workspace(client))["entries"] == []
    assert (await client.put("/hf/entries/e-2", json=entry())).status_code == 503


async def test_trash_and_permanent_delete(client, db):
    await signup(client)
    await make_brand(client)
    await client.put("/hf/entries/t-1", json=entry("schedule", name="할 일", fields={"날짜": "2026-12-10"}))
    await client.put("/hf/entries/t-1", json=entry("schedule", name="할 일", deleted=True, fields={"날짜": "2026-12-10"}))
    assert (await db.tasks.find_one({"ui_cid": "t-1"}))["deleted_at"] is not None
    assert next(e for e in (await workspace(client))["entries"] if e["id"] == "t-1")["deleted"] is True
    assert (await client.delete("/hf/entries/t-1")).status_code == 204
    assert await db.tasks.find_one({"ui_cid": "t-1"}) is None


async def test_zero_amount_is_rejected(client):
    await signup(client)
    await make_brand(client)
    res = await client.put("/hf/entries/a-1", json=entry("accounting", name="거래", fields={"유형": "수입", "금액": "0"}))
    assert res.status_code == 422


async def test_state_round_trip(client):
    await signup(client)
    state = {"activeBrandId": BRAND, "drafts": {"new-brand": {"브랜드명": "온결"}}}
    assert (await client.put("/hf/state", json={"data": state})).status_code == 200
    assert (await workspace(client))["state"] == state


async def test_chat_target_creates_conversation(client, db):
    await signup(client)
    await make_brand(client)
    body = entry("chat", name="소개 준비", fields={"messages": "[]"})
    first = await client.post("/hf/entries/c-1/chat", json=body)
    second = await client.post("/hf/entries/c-1/chat", json=body)
    assert first.status_code == 200, first.text
    assert first.json() == second.json()
    conv = await db.conversations.find_one({"ui_cid": "c-1"})
    assert str(conv["_id"]) == first.json()["conversation_id"]


async def test_too_large_entry_is_rejected(client):
    await signup(client)
    await make_brand(client)
    big = entry(fields={"image": "x" * (9 * 1024 * 1024)})
    assert (await client.put("/hf/entries/e-1", json=big)).status_code == 413


async def test_change_password_while_logged_in(client):
    await signup(client, email="pw@test.com")
    assert (await client.patch("/profile/password", json={"password": "newpassword1"})).status_code == 204
    await client.post("/auth/logout")
    assert (await client.post("/auth/login", json={"email": "pw@test.com", "password": "password123"})).status_code == 401
    assert (await client.post("/auth/login", json={"email": "pw@test.com", "password": "newpassword1"})).status_code == 200


async def test_saved_entries_read_back_through_existing_apis(client, db):
    """새 화면에서 저장한 자료를 예전 화면·AI가 쓰는 API가 오류 없이 읽는다."""
    await signup(client)
    await make_brand(client)
    await client.put(f"/hf/entries/{PROJECT}", json=entry("project", name="겨울 컬렉션", fields={"목표": "판매"}))
    pid = str((await db.projects.find_one({"ui_cid": PROJECT}))["_id"])
    saves = [
        ("e-1", entry(projectId=PROJECT, fields={"기본판매가": "30000", "initialStock": "3", "컬러": "빨강, 파랑", "크기": "S"})),
        ("t-1", entry("schedule", name="할 일", projectId=PROJECT, fields={"날짜": ""})),
        ("a-1", entry("accounting", name="재료비", projectId=PROJECT, fields={"유형": "지출", "금액": "1000"})),
        ("d-1", entry("document", name="SNS", projectId=PROJECT, fields={"양식": "SNS 글", "본문": ""})),
        ("d-2", entry("document", name="계획서", projectId=PROJECT, fields={"양식": "사업계획서", "본문": "내용"})),
        ("r-1", entry("reference", name="제작처", projectId=PROJECT, fields={"유형": "거래처"})),
        ("r-2", entry("reference", name="메모", projectId=PROJECT, fields={"유형": "기록", "내용": "메모"})),
        ("c-1", entry("chat", name="대화", projectId=PROJECT, fields={})),
    ]
    for cid, body in saves:
        res = await client.put(f"/hf/entries/{cid}", json=body)
        assert res.status_code == 200, (cid, res.text)
    for path in ["", "/tasks", "/ledger", "/products", "/contacts", "/docs", "/docs/with-sections", "/sns-posts",
                 "/conversations"]:
        res = await client.get(f"/projects/{pid}{path}")
        assert res.status_code == 200, (path, res.text)
    products = (await client.get(f"/projects/{pid}/products")).json()
    assert len(products[0]["options"]) == 2
    data = await workspace(client)
    assert {e["id"] for e in data["entries"]} >= {cid for cid, _ in saves}
