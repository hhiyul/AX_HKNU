"""README '아직 없는 것'을 채운 기능: AI 수정안, 온보딩 저장, 옵션별 원가, 새 파일 형식, 전체 백업, 실행 사건 공유."""
import io
import zipfile

import pytest
from bson import ObjectId

from app.ai.events import RunEvents, subscribe_stored
from app.services import ai_context
from app.services.assets import heif_to_jpeg

PNG = b"\x89PNG\r\n\x1a\n" + b"image-data"
GIF = b"GIF89a" + b"\x01\x00\x01\x00" + b"image-data"


def make_pdf(text: str) -> bytes:
    """글자 한 줄이 들어 있는 가장 작은 PDF."""
    stream = f"BT /F1 12 Tf 72 720 Td ({text}) Tj ET".encode()
    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
        b"<< /Length %d >>\nstream\n" % len(stream) + stream + b"\nendstream",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    ]
    out = io.BytesIO()
    out.write(b"%PDF-1.4\n")
    offsets = []
    for number, body in enumerate(objects, 1):
        offsets.append(out.tell())
        out.write(b"%d 0 obj\n" % number + body + b"\nendobj\n")
    xref = out.tell()
    out.write(b"xref\n0 %d\n0000000000 65535 f \n" % (len(objects) + 1))
    for offset in offsets:
        out.write(b"%010d 00000 n \n" % offset)
    out.write(b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (len(objects) + 1, xref))
    return out.getvalue()


async def make_project(client):
    res = await client.post("/projects", json={"name": "칠보 팔찌"})
    assert res.status_code == 201, res.text
    return res.json()


async def upload(client, project_id, content, name, mime):
    return await client.post(
        "/assets",
        data={"project_id": project_id, "asset_type": "document"},
        files={"file": (name, content, mime)},
    )


async def test_ai_suggest_returns_text_without_saving_body(client, login, db):
    await login(client)
    project = await make_project(client)
    url = f"/projects/{project['id']}/ai/suggest"
    res = await client.post(url, json={"kind": "accounting", "field": "항목 이름", "text": "은 재료 구입했어요."})
    assert res.status_code == 200, res.text
    assert res.json()["demo"] is True and res.json()["text"]
    assert len(res.json()["text"]) <= 24
    res = await client.post(url, json={"kind": "schedule", "field": "메모", "text": "포장 준비, 사진 촬영"})
    assert res.json()["text"].splitlines() == ["- 포장 준비", "- 사진 촬영"]
    logged = await db.ai_suggestions.find().to_list(None)
    assert len(logged) == 2 and all("text" not in row for row in logged)
    assert (await client.post(url, json={"kind": "nope", "field": "x"})).status_code == 422

    await login(client, email="b@test.com")
    assert (await client.post(url, json={"kind": "doc", "field": "소개", "text": "x"})).status_code == 404


async def test_ai_suggest_rate_limit(client, login, db, monkeypatch):
    from app.services import ai_suggest

    monkeypatch.setattr(ai_suggest, "MAX_PER_WINDOW", 2)
    await login(client)
    project = await make_project(client)
    url = f"/projects/{project['id']}/ai/suggest"
    body = {"kind": "doc", "field": "소개", "text": "안녕하세요"}
    assert (await client.post(url, json=body)).status_code == 200
    assert (await client.post(url, json=body)).status_code == 200
    res = await client.post(url, json=body)
    assert res.status_code == 429 and res.json()["code"] == "SUGGEST_RATE_LIMITED"


async def test_onboarding_saved_on_account(client, login):
    await login(client)
    res = await client.patch("/profile", json={"onboarding": {"field": "공예", "status": "준비 중", "goal": "첫 제품 등록"}})
    assert res.status_code == 200, res.text
    me = (await client.get("/auth/me")).json()
    assert me["onboarding"] == {"field": "공예", "status": "준비 중", "goal": "첫 제품 등록"}
    assert (await client.patch("/profile", json={"onboarding": {"field": "x" * 41}})).status_code == 422


async def test_option_cost_round_trip(client, login):
    await login(client)
    project = await make_project(client)
    url = f"/projects/{project['id']}/products"
    product = {"name": "칠보 팔찌", "cost": 12000, "sale_price": 35000, "status": "draft",
               "options": [{"name": "청색", "cost": 15000}, {"name": "적색"}]}
    res = await client.post(url, json=product)
    assert res.status_code == 201, res.text
    saved = (await client.get(f"{url}/{res.json()['id']}")).json()
    assert [o.get("cost") for o in saved["options"]] == [15000, None]


async def test_gif_and_pdf_upload_and_pdf_text(client, login, db):
    await login(client)
    project = await make_project(client)
    gif = await upload(client, project["id"], GIF, "움짤.gif", "image/gif")
    assert gif.status_code == 201, gif.text
    assert gif.json()["mime_type"] == "image/gif"
    pdf = await upload(client, project["id"], make_pdf("Silver chain 2800 won"), "quote.pdf", "application/pdf")
    assert pdf.status_code == 201, pdf.text
    assert pdf.json()["mime_type"] == "application/pdf"
    asset = await db.assets.find_one({"_id": ObjectId(pdf.json()["id"])})
    assert "Silver chain 2800 won" in ai_context._read_file(asset)
    assert ai_context._pdf_text(b"%PDF-1.4 broken") is None


def test_heic_converts_to_jpeg():
    pillow_heif = pytest.importorskip("pillow_heif")
    from PIL import Image

    pillow_heif.register_heif_opener()
    out = io.BytesIO()
    try:
        Image.new("RGB", (8, 8), "red").save(out, format="HEIF")
    except Exception:
        pytest.skip("HEIF encoder unavailable")
    jpeg = heif_to_jpeg(out.getvalue())
    assert jpeg is not None and jpeg.startswith(b"\xff\xd8\xff")
    assert heif_to_jpeg(b"not an image") is None


async def test_backup_download_and_restore_adds_only_missing(client, login, db):
    await login(client)
    project = await make_project(client)
    uploaded = await upload(client, project["id"], PNG, "logo.png", "image/png")
    assert uploaded.status_code == 201
    res = await client.get("/backup")
    assert res.status_code == 200 and res.headers["content-type"] == "application/zip"
    raw = res.content
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        names = archive.namelist()
        assert "data.json" in names and f"files/{uploaded.json()['id']}" in names
        assert "password_hash" not in archive.read("data.json").decode()

    # 아무것도 지우지 않았으면 되살릴 것이 없다.
    again = await client.post("/backup/restore", files={"file": ("b.zip", raw, "application/zip")})
    assert again.status_code == 200, again.text
    assert again.json()["total_added"] == 0

    # 프로젝트 이름을 바꾸고 파일 자료를 지우면, 지운 것만 돌아오고 바꾼 이름은 그대로다.
    await db.projects.update_one({"_id": ObjectId(project["id"])}, {"$set": {"name": "바꾼 이름"}})
    await db.assets.delete_many({})
    restored = await client.post("/backup/restore", files={"file": ("b.zip", raw, "application/zip")})
    assert restored.json()["added"]["assets"] == 1 and restored.json()["added"]["projects"] == 0
    assert (await db.projects.find_one({"_id": ObjectId(project["id"])}))["name"] == "바꾼 이름"
    assert (await client.get(f"/assets/{uploaded.json()['id']}/file")).content == PNG

    bad = await client.post("/backup/restore", files={"file": ("b.zip", b"not zip", "application/zip")})
    assert bad.status_code == 422 and bad.json()["code"] == "INVALID_BACKUP"

    # 다른 계정이 같은 백업을 올려도 남의 자료가 그 계정으로 옮겨 가지 않는다(이미 있는 id는 건너뜀).
    await login(client, email="b@test.com")
    other = await client.post("/backup/restore", files={"file": ("b.zip", raw, "application/zip")})
    assert other.json()["total_added"] == 0


def _rezip(raw: bytes, edit=None, files=None, extra=None) -> bytes:
    """내려받은 백업의 data.json·파일을 고쳐 다시 묶는다."""
    from bson import json_util

    out = io.BytesIO()
    with zipfile.ZipFile(io.BytesIO(raw)) as src, zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as dst:
        payload = json_util.loads(src.read("data.json"))
        if edit:
            edit(payload["collections"])
        dst.writestr("data.json", json_util.dumps(payload))
        for name in src.namelist():
            if name.startswith("files/") and (files is None or name.removeprefix("files/") not in files):
                dst.writestr(name, src.read(name))
        for name, content in (files or {}).items():
            if content is not None:
                dst.writestr(f"files/{name}", content)
        if extra:
            extra(dst)
    return out.getvalue()


async def _restore(client, raw):
    return await client.post("/backup/restore", files={"file": ("b.zip", raw, "application/zip")})


async def test_restore_rejects_references_to_other_accounts(client, login, db):
    await login(client)
    victim = await make_project(client)
    victim_id = ObjectId(victim["id"])

    await login(client, email="b@test.com")
    mine = await make_project(client)
    raw = (await client.get("/backup")).content
    await db.projects.delete_many({"_id": ObjectId(mine["id"])})

    def edit(collections):
        own = collections["projects"][0]
        sneaky = {**own, "_id": ObjectId(), "brand_id": None, "note_ref": victim_id}
        nested = {**own, "_id": ObjectId(), "extra": {"refs": [victim_id]}}
        collections["projects"] = [own, sneaky, nested]

    res = await _restore(client, _rezip(raw, edit))
    assert res.status_code == 200, res.text
    assert res.json()["rejected"] == 2 and res.json()["added"]["projects"] == 1
    me = await db.users.find_one({"email": "b@test.com"})
    assert await db.projects.count_documents({"user_id": me["_id"]}) == 1
    assert await db.projects.count_documents({"note_ref": victim_id}) == 0


async def test_restore_limits_unpacked_size_and_files(client, login, db, monkeypatch):
    from app.services import backup

    await login(client)
    project = await make_project(client)
    first = (await upload(client, project["id"], PNG, "a.png", "image/png")).json()["id"]
    second = (await upload(client, project["id"], PNG, "b.png", "image/png")).json()["id"]
    third = (await upload(client, project["id"], PNG, "c.png", "image/png")).json()["id"]
    raw = (await client.get("/backup")).content
    await db.assets.delete_many({})

    # 머리에 적힌 크기를 믿지 않고 풀어 보며 막는다.
    monkeypatch.setattr(backup, "MAX_DATA_BYTES", 100)
    res = await _restore(client, raw)
    assert res.status_code == 413 and res.json()["code"] == "BACKUP_TOO_LARGE"
    monkeypatch.undo()
    monkeypatch.setattr(backup, "MAX_UNPACKED_BYTES", 50_000)
    res = await _restore(client, _rezip(raw, extra=lambda a: a.writestr("files/bomb", b"\0" * 100_000)))
    assert res.status_code == 413
    monkeypatch.undo()

    # 형식이 다른 파일·없는 파일은 되살리지 않고, 프로젝트당 개수 한도를 지킨다.
    monkeypatch.setattr(backup, "MAX_PROJECT_ASSETS", 1)
    res = await _restore(client, _rezip(raw, files={second: b"MZ-not-image", third: None}))
    assert res.status_code == 200, res.text
    assert res.json()["added"]["assets"] == 1
    assert [a["_id"] async for a in db.assets.find({}, {"_id": 1})] == [ObjectId(first)]
    assert (await client.get(f"/assets/{first}/file")).content == PNG


class _Cursor:
    def __init__(self, rows):
        self.rows = rows

    def sort(self, *_):
        return self

    async def to_list(self, _):
        return self.rows


class _FakeDb:
    def __init__(self, rows, status):
        self.rows, self.status = rows, status
        outer = self

        class Events:
            def find(self, query):
                after = query["seq"]["$gt"]
                return _Cursor(sorted((r for r in outer.rows if r["seq"] > after), key=lambda r: r["seq"]))

        class Runs:
            async def find_one(self, *_args, **_kw):
                return {"status": outer.status}

        self.run_events, self.ai_runs = Events(), Runs()


async def test_stored_events_stream_in_order_and_stop_after_finish():
    rows = [{"seq": 1, "kind": "delta", "content": "안"}, {"seq": 2, "kind": "delta", "content": "녕"},
            {"seq": 3, "kind": "done", "content": {}}]
    db = _FakeDb(rows, "done")
    got = [e async for e in subscribe_stored(db, ObjectId(), 0, poll=0.01, grace=0.02)]
    assert [e["seq"] for e in got] == [1, 2, 3]
    resumed = [e async for e in subscribe_stored(db, ObjectId(), 2, poll=0.01, grace=0.02)]
    assert [e["seq"] for e in resumed] == [3]


async def test_run_events_batches_to_sink():
    stored = []

    async def sink(batch):
        stored.extend(batch)

    events = RunEvents(sink=sink)
    run_id = str(ObjectId())
    for part in "abc":
        events.publish(run_id, "delta", part)
    assert stored == []
    await events.drain()
    assert [(r, e["seq"], e["content"]) for r, e in stored] == [(run_id, 1, "a"), (run_id, 2, "b"), (run_id, 3, "c")]
    assert events.knows(run_id) and not events.knows(str(ObjectId()))


async def test_same_key_creates_once_for_tasks_ledger_brands_conversations(client, login, db):
    await login(client)
    project = await make_project(client)
    base = f"/projects/{project['id']}"
    cases = [
        (f"{base}/tasks", {"title": "포장", "date": "2026-12-09", "repeat": "none"}, "tasks"),
        (f"{base}/ledger", {"type": "expense", "title": "은사", "amount": 3000, "date": "2026-12-08"}, "ledger_entries"),
        ("/brands", {"name": "달빛공방"}, "brands"),
        (f"{base}/conversations", {"title": "새 대화"}, "conversations"),
    ]
    for url, body, coll in cases:
        before = await db[coll].count_documents({})
        headers = {"Idempotency-Key": f"ax:test:{coll}"}
        first = await client.post(url, json=body, headers=headers)
        assert first.status_code in (200, 201), (url, first.text)
        again = await client.post(url, json=body, headers=headers)
        assert again.json()["id"] == first.json()["id"], url
        assert await db[coll].count_documents({}) == before + 1, url


async def test_docs_with_sections_matches_detail(client, login):
    await login(client)
    project = await make_project(client)
    base = f"/projects/{project['id']}/docs"
    created = await client.post(base, json={"template_id": "funding", "title": "펀딩"})
    assert created.status_code == 201, created.text
    listed = (await client.get(f"{base}/with-sections")).json()
    detail = (await client.get(f"{base}/{created.json()['id']}")).json()
    assert len(listed) == 1 and listed[0]["sections"] == detail["sections"]
    assert listed[0]["progress"] == detail["progress"]


async def test_removed_product_photos_are_deleted_only_when_unused(client, login, db):
    from tests.test_product_planning import PRODUCT

    await login(client)
    project = await make_project(client)
    pid = project["id"]

    async def photo(name):
        res = await client.post("/assets", data={"project_id": pid, "asset_type": "product_image"},
                                files={"file": (name, PNG, "image/png")})
        assert res.status_code == 201, res.text
        return res.json()["id"]

    a, b, c = await photo("a.png"), await photo("b.png"), await photo("c.png")
    made = await client.post(f"/projects/{pid}/products", json={**PRODUCT, "photo_ids": [a, b, c]})
    assert made.status_code == 201, made.text
    product = made.json()
    # c는 다른 화면(보조 저장소)에서 사진 주소로 쓰고 있다
    me = await db.users.find_one({})
    await db.ui_meta.insert_one({"user_id": me["_id"], "coll": "docs", "key": "d1", "data": {"img": f"/api/assets/{c}/file"}})
    res = await client.put(f"/projects/{pid}/products/{product['id']}",
                           json={**PRODUCT, "photo_ids": [a], "revision": product["revision"]})
    assert res.status_code == 200, res.text
    assert await db.assets.find_one({"_id": ObjectId(b)}) is None
    assert await db.assets.find_one({"_id": ObjectId(c)}) is not None
    assert await db.assets.find_one({"_id": ObjectId(a)}) is not None


async def test_permanent_delete_claims_project_before_cleanup(client, login, db):
    await login(client)
    project = await make_project(client)
    url = f"/projects/{project['id']}"
    trashed = await client.delete(url)
    assert trashed.status_code == 204, trashed.text
    rev = (await db.projects.find_one({"_id": ObjectId(project["id"])}))["revision"]

    # 진행 중인 실행이 있으면 막고, '지우는 중' 표시를 풀어 다시 복원할 수 있게 둔다
    import datetime as _dt
    now = _dt.datetime.now(_dt.timezone.utc)
    me = await db.users.find_one({})
    await db.ai_runs.insert_one({"user_id": me["_id"], "project_id": ObjectId(project["id"]), "status": "running",
                                 "heartbeat_at": now, "created_at": now, "updated_at": now})
    blocked = await client.delete(url, params={"permanent": "true"})
    assert blocked.status_code == 409 and blocked.json()["code"] == "PROJECT_IN_USE"
    left = await db.projects.find_one({"_id": ObjectId(project["id"])})
    assert "purging" not in left and left["revision"] == rev + 1

    # 지우는 중인 프로젝트는 복원할 수 없다
    await db.projects.update_one({"_id": left["_id"]}, {"$set": {"purging": True}})
    restore = await client.patch(url, json={"status": "active", "revision": left["revision"]})
    assert restore.status_code == 409
    # 이전 revision으로 온 복원은 충돌
    await db.projects.update_one({"_id": left["_id"]}, {"$unset": {"purging": ""}})
    stale = await client.patch(url, json={"status": "active", "revision": rev})
    assert stale.status_code == 409


async def test_removed_product_photo_kept_when_attached_to_chat(client, login, db):
    from tests.test_product_planning import PRODUCT

    await login(client)
    pid = (await make_project(client))["id"]
    res = await client.post("/assets", data={"project_id": pid, "asset_type": "product_image"},
                            files={"file": ("a.png", PNG, "image/png")})
    a = res.json()["id"]
    product = (await client.post(f"/projects/{pid}/products", json={**PRODUCT, "photo_ids": [a]})).json()
    me = await db.users.find_one({})
    import datetime as _dt
    await db.messages.insert_one({"user_id": me["_id"], "project_id": ObjectId(pid), "role": "USER", "content": "사진", "ordinal": 0, "completion": "COMPLETE",
                                  "asset_ids": [ObjectId(a)], "created_at": _dt.datetime.now(_dt.timezone.utc)})
    res = await client.put(f"/projects/{pid}/products/{product['id']}",
                           json={**PRODUCT, "photo_ids": [], "revision": product["revision"]})
    assert res.status_code == 200, res.text
    assert await db.assets.find_one({"_id": ObjectId(a)}) is not None
