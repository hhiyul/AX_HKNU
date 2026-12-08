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


# ── 예전 기능 연결(AI 수정안·내보내기·사진·판매 입금·반복·백업) ──
PNG = b"\x89PNG\r\n\x1a\n" + b"image-data"


async def save_project(client, db):
    await make_brand(client)
    await client.put(f"/hf/entries/{PROJECT}", json=entry("project", name="겨울 컬렉션", fields={"목표": "판매"}))
    return str((await db.projects.find_one({"ui_cid": PROJECT}))["_id"])


async def test_project_target_gives_real_ids_for_existing_apis(client, db):
    await signup(client)
    pid = await save_project(client, db)
    res = await client.post("/hf/project-target", json={"brandId": BRAND, "projectId": PROJECT})
    assert res.status_code == 200, res.text
    assert res.json()["project_id"] == pid
    brand = await db.brands.find_one({"ui_cid": BRAND})
    assert res.json()["brand_id"] == str(brand["_id"])
    common = (await client.post("/hf/project-target", json={"brandId": BRAND})).json()
    assert (await db.projects.find_one({"_id": __import__("bson").ObjectId(common["project_id"])}))["common"] is True
    # AI 수정안은 기존 API를 그대로 쓴다.
    res = await client.post(f"/projects/{pid}/ai/suggest", json={"kind": "product", "field": "제작 의도", "text": "칠보 팔찌"})
    assert res.status_code == 200, res.text


async def test_document_fields_become_sections_and_export(client, db):
    await signup(client)
    pid = await save_project(client, db)
    fields = {"양식": "펀딩 상세페이지", "제품한줄소개": "남색 칠보 팔찌", "소재·규격": "은 · 18cm", "컬러·구성": "남색"}
    assert (await client.put("/hf/entries/d-1", json=entry("document", name="팔찌 펀딩", projectId=PROJECT,
                                                             fields=fields))).status_code == 200
    target = (await client.post("/hf/entries/d-1/target", json=entry("document", name="팔찌 펀딩", projectId=PROJECT,
                                                                       fields=fields))).json()
    assert target["collection"] == "structured_docs" and target["project_id"] == pid
    doc = (await client.get(f"/projects/{pid}/docs/{target['id']}")).json()
    texts = {s["section_id"]: s["text"] for s in doc["sections"]}
    assert texts["F01"] == "[제품 한 줄 소개]\n남색 칠보 팔찌"
    assert texts["F04"] == "[소재·규격]\n은 · 18cm\n\n[컬러·구성]\n남색"
    res = await client.get(f"/projects/{pid}/docs/{target['id']}/export/md")
    assert res.status_code == 200 and "남색 칠보 팔찌" in res.text
    # 예전 화면에서 항목 글을 고치면 새 화면 입력칸에도 보인다.
    section = next(s for s in doc["sections"] if s["section_id"] == "F06")
    await db.doc_sections.update_one({"doc_id": __import__("bson").ObjectId(target["id"]), "section_id": "F06"},
                                     {"$set": {"text": "주문 후 2주 안에 보내요."}})
    saved = next(e for e in (await workspace(client))["entries"] if e["id"] == "d-1")
    assert saved["fields"]["제작·배송조건"] == "주문 후 2주 안에 보내요." and section


async def test_document_review_state_is_shared_with_old_screens(client, db):
    await signup(client)
    pid = await save_project(client, db)
    fields = {"양식": "펀딩 상세페이지", "제품한줄소개": "남색 칠보 팔찌", "소재·규격": "은 · 18cm", "section:1": "saved"}
    body = entry("document", name="팔찌 펀딩", projectId=PROJECT, fields=fields)
    target = (await client.post("/hf/entries/d-2/target", json=body)).json()
    url = f"/projects/{pid}/docs/{target['id']}"
    sections = {s["section_id"]: s for s in (await client.get(url)).json()["sections"]}
    # 새 화면에서 직접 확인한 단계는 예전 화면에서도 검토 완료다.
    assert sections["F01"]["state"] == "REVIEWED"
    assert sections["F04"]["state"] != "REVIEWED"
    # 예전 화면에서 검토하면 새 화면의 직접 확인 수에 들어간다.
    res = await client.post(f"{url}/sections/F04/review", json={"revision": sections["F04"]["revision"]})
    assert res.status_code == 200, res.text
    loaded = next(e for e in (await workspace(client))["entries"] if e["id"] == "d-2")["fields"]
    assert loaded["section:1"] == "saved" and loaded["section:4"] == "saved"
    # 확인한 뒤 예전 화면에서 글을 고치면 다시 확인해야 한다.
    res = await client.put(f"{url}/sections/F01", json={"text": "새 소개", "revision": sections["F01"]["revision"]})
    assert res.status_code == 200, res.text
    loaded = next(e for e in (await workspace(client))["entries"] if e["id"] == "d-2")["fields"]
    assert "section:1" not in loaded and loaded["section:4"] == "saved"


async def test_ledger_evidence_and_contact_are_shared(client, db):
    await signup(client)
    pid = await save_project(client, db)
    await client.put("/hf/entries/c-1", json=entry("reference", name="한빛 소재상", projectId=PROJECT,
                                                   fields={"유형": "거래처", "내용": "은 재료"}))
    contact = await db.contacts.find_one({"ui_cid": "c-1"})
    me = await db.users.find_one({})
    from bson import ObjectId
    import datetime as dt
    now = dt.datetime.now(dt.UTC)

    def asset(owner, name):
        return {"user_id": owner, "asset_type": "document", "source": "upload", "file_url": f"/files/{name}",
                "file_name": name, "mime_type": "application/pdf", "created_at": now, "updated_at": now}
    mine = (await db.assets.insert_one(asset(me["_id"], "영수증.pdf"))).inserted_id
    other = (await db.assets.insert_one(asset(ObjectId(), "남의것.pdf"))).inserted_id
    evidence = f'[{{"id": "{mine}", "name": "영수증.pdf"}}, {{"id": "{other}", "name": "남의것.pdf"}}]'
    fields = {"유형": "지출", "금액": "12000", "날짜": "2026-12-01", "거래처": "c-1", "증빙": evidence}
    res = await client.put("/hf/entries/l-1", json=entry("accounting", name="은 재료", projectId=PROJECT, fields=fields))
    assert res.status_code == 200, res.text
    saved = await db.ledger_entries.find_one({"ui_cid": "l-1"})
    # 남의 파일은 빼고, 예전 정산 화면의 증빙·거래처 칸에 들어간다.
    assert saved["evidence_ids"] == [mine] and saved["contact_id"] == contact["_id"]
    rows = (await client.get(f"/projects/{pid}/ledger")).json()
    row = next(r for r in rows["entries"] if r["id"] == str(saved["_id"]))
    assert row["contact"]["name"] == "한빛 소재상" and row["evidence"][0]["file_name"] == "영수증.pdf"
    # 예전 화면에서 증빙을 빼면 새 화면에서도 빠진다.
    await db.ledger_entries.update_one({"_id": saved["_id"]}, {"$set": {"evidence_ids": []}})
    loaded = next(e for e in (await workspace(client))["entries"] if e["id"] == "l-1")["fields"]
    assert "증빙" not in loaded and loaded["거래처"] == "c-1"


async def test_old_sale_shows_in_accounting_and_takes_payments(client, db):
    await signup(client)
    pid = await save_project(client, db)
    await client.put("/hf/entries/e-1", json=entry(projectId=PROJECT))
    product = await db.products.find_one({"ui_cid": "e-1"})
    res = await client.post(f"/projects/{pid}/products/{product['_id']}/records", json={
        "type": "sale", "date": "2026-12-08", "lines": [{"option_index": 0, "quantity": 2, "unit_price": 30000}],
        "paid_amount": 10000, "paid_date": "2026-12-08"})
    assert res.status_code == 201, res.text
    sale_id = res.json()["record"]["id"]
    data = await workspace(client)
    money = [e for e in data["entries"] if e["kind"] == "accounting"]
    assert [(e["id"], e["fields"]["금액"], e["fields"]["입금액"]) for e in money] == [(sale_id, "60000", "10000")]
    sale = money[0]
    paid = {**{k: v for k, v in sale.items() if k != "id"}, "fields": {**sale["fields"], "입금액": "60000"}}
    assert (await client.put(f"/hf/entries/{sale_id}", json=paid)).status_code == 200
    assert (await client.get(f"/projects/{pid}/ledger")).json()["unpaid"] == 0
    assert (await client.put(f"/hf/entries/{sale_id}", json={**paid, "deleted": True})).status_code == 409
    assert (await client.delete(f"/hf/entries/{sale_id}")).status_code == 409


async def test_sales_from_new_screens_have_no_unpaid_amount(client, db):
    await signup(client)
    pid = await save_project(client, db)
    await client.put("/hf/entries/e-1", json=entry(projectId=PROJECT))
    await client.put("/hf/entries/e-1", json=entry(projectId=PROJECT, fields={"기본판매가": "30000", "initialStock": "10", "sold": "2"}))
    assert (await client.get(f"/projects/{pid}/ledger")).json()["unpaid"] == 0
    assert all(e["kind"] != "accounting" for e in (await workspace(client))["entries"])


async def test_product_image_asset_becomes_product_photo(client, db):
    await signup(client)
    await make_brand(client)
    brand = await db.brands.find_one({"ui_cid": BRAND})
    res = await client.post("/assets", data={"brand_id": str(brand["_id"]), "asset_type": "product_image"},
                            files={"file": ("photo.png", PNG, "image/png")})
    assert res.status_code == 201, res.text
    asset = res.json()["id"]
    await client.put("/hf/entries/e-1", json=entry(fields={"기본판매가": "30000", "initialStock": "1", "image": f"asset:{asset}"}))
    assert (await db.products.find_one({"ui_cid": "e-1"}))["photo_ids"] == [asset]
    saved = next(e for e in (await workspace(client))["entries"] if e["id"] == "e-1")
    assert saved["fields"]["image"] == f"asset:{asset}"
    # 남의 것·없는 파일은 제품 사진으로 두지 않는다.
    await client.put("/hf/entries/e-1", json=entry(fields={"initialStock": "1", "image": "asset:" + "0" * 24}))
    assert (await db.products.find_one({"ui_cid": "e-1"}))["photo_ids"] == []


async def test_repeat_tasks_share_one_series(client, db):
    await signup(client)
    await make_brand(client)
    for i, day in enumerate(["2026-12-10", "2026-12-17"]):
        body = entry("schedule", name="재료 주문", fields={"날짜": day, "반복": "weekly", "반복묶음": "g-1"})
        assert (await client.put(f"/hf/entries/t-{i}", json=body)).status_code == 200
    tasks = await db.tasks.find({"ui.반복묶음": "g-1"}).to_list(None)
    assert {t["repeat"] for t in tasks} == {"weekly"}
    assert len({t["series_id"] for t in tasks}) == 1 and tasks[0]["series_id"] is not None


async def test_backup_keeps_screen_state(client):
    await signup(client)
    await client.put("/hf/state", json={"data": {"activeBrandId": BRAND}})
    res = await client.get("/backup")
    assert res.status_code == 200
    import io, json, zipfile
    payload = json.loads(zipfile.ZipFile(io.BytesIO(res.content)).read("data.json"))
    assert len(payload["collections"]["hf_state"]) == 1


def test_document_tables_round_trip_through_section_text():
    """문서 입력 표는 항목 글에 '칸 | 칸' 줄로 적히고, 불러올 때 같은 표로 돌아온다."""
    import json

    from app.services.hf_mapping import FUNDING_SECTIONS, PLAN_SECTIONS, _fields_from_section, section_texts

    rows = [["머그컵 · 흰색", "12000", "2"]]
    fields = {"리워드명": "기본 세트", "리워드구성품": json.dumps(rows), "제작·배송조건": "주문 후 7일",
              "제작·배송일정": json.dumps([["제작", "작가", "2026-12-20", "확정"]])}
    texts = section_texts("funding", fields)
    assert "머그컵 · 흰색 | 12000 | 2" in texts["F05"]
    back = _fields_from_section(FUNDING_SECTIONS["F05"], texts["F05"])
    assert json.loads(back["리워드구성품"]) == rows and back["리워드명"] == "기본 세트"
    back = _fields_from_section(FUNDING_SECTIONS["F06"], texts["F06"])
    assert back["제작·배송조건"] == "주문 후 7일"
    assert json.loads(back["제작·배송일정"]) == [["제작", "작가", "2026-12-20", "확정"]]
    # '[라벨]' 머리가 없는 예전 글은 표가 아닌 입력칸으로 들어간다.
    assert _fields_from_section(PLAN_SECTIONS["B05"], "예전 근거 글") == {"원가·비용근거": "예전 근거 글"}
