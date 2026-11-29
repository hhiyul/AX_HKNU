"""프로젝트 작업실 기능 테스트 (프로토타입 기준)."""
import pytest
from bson import ObjectId

from app.services import chat



@pytest.fixture
async def url(client, login):
    await login(client)
    res = await client.post("/projects", json={"name": "칠보 팔찌"})
    assert res.status_code == 201, res.text
    return f"/projects/{res.json()['id']}"


async def save(client, url, key, content, revision, kind="record", **extra):
    return await client.put(f"{url}/items/{kind}/{key}", json={"content": content, "revision": revision, **extra})


async def create(client, url, kind, **body):
    res = await client.post(f"{url}/items/{kind}", json=body)
    assert res.status_code == 201, res.text
    return res.json()


async def assistant_says(db, url, content, doc=None):
    project = await db.projects.find_one({"_id": ObjectId(url.rsplit("/", 1)[-1])})
    message = await chat.add_message(db, project["user_id"], project["_id"], "ASSISTANT", content, doc=doc)
    return str(message["_id"])


async def recent(client, url):
    return [entry["text"] for entry in (await client.get(url)).json()["recent"]]


# ---------- 저장 요청 한 번만 처리 ----------


async def test_idempotency_key_applies_once(client, url):
    record = await create(client, url, "record", title="정리", content="처음")
    headers = {"Idempotency-Key": "save-1"}
    body = {"content": "칠보 팔찌", "revision": 1}
    first = await client.put(f"{url}/items/record/{record['key']}", json=body, headers=headers)
    again = await client.put(f"{url}/items/record/{record['key']}", json=body, headers=headers)
    assert first.status_code == again.status_code == 200
    assert again.json()["revision"] == 2
    result = (await client.get("/requests/save-1")).json()
    assert result["state"] == "APPLIED"
    assert (await client.get("/requests/unknown")).status_code == 404


async def test_rejected_request_is_remembered(client, url):
    record = await create(client, url, "record", title="정리", content="처음")
    headers = {"Idempotency-Key": "save-2"}
    body = {"content": "늦은 저장", "revision": 5}
    first = await client.put(f"{url}/items/record/{record['key']}", json=body, headers=headers)
    again = await client.put(f"{url}/items/record/{record['key']}", json=body, headers=headers)
    assert first.status_code == again.status_code == 409
    assert (await client.get("/requests/save-2")).json()["state"] == "NOT_APPLIED"


# ---------- AI 채팅과 답변 저장 ----------


async def test_messages_are_numbered_per_project(client, url):
    first = await client.post(f"{url}/messages", json={"content": "안녕"})
    assert first.status_code == 201, first.text
    second = (await client.post(f"{url}/messages", json={"content": "가격을 정해 줘"})).json()
    assert (first.json()["ordinal"], second["ordinal"]) == (1, 2)
    assert first.json()["role"] == "USER"
    assert (first.json()["doc"], first.json()["record_key"], first.json()["doc_key"]) == (None, None, None)
    assert [m["content"] for m in (await client.get(f"{url}/messages")).json()] == ["안녕", "가격을 정해 줘"]
    assert (await client.post(f"{url}/messages", json={"content": ""})).status_code == 422
    assert (await client.post(f"{url}/messages", json={"content": "x", "role": "ASSISTANT"})).status_code == 422
    project = (await client.get(url)).json()
    assert project["message_count"] == 2 and project["revision"] == 1
    assert project["recent"][0]["text"] == "AI 채팅 · 대화 추가"


async def test_chat_settings_live_on_the_project(client, url):
    other = (await client.post("/projects", json={"name": "참고 프로젝트"})).json()
    res = await client.patch(url, json={"search_enabled": True, "chip_refs": [other["id"]], "revision": 1})
    assert res.status_code == 200, res.text
    assert res.json()["search_enabled"] is True and res.json()["chip_refs"] == [other["id"]]
    own_id = url.rsplit("/", 1)[-1]
    assert (await client.patch(url, json={"chip_refs": [own_id], "revision": 2})).status_code == 404
    assert (await client.patch(url, json={"file_refs": [str(ObjectId())], "revision": 2})).status_code == 404


async def test_review_answer_saves_a_record(client, url, db):
    message_id = await assistant_says(db, url, "고객은 30대 직장인입니다.")
    record = await create(
        client, url, "record", title="고객 정리", content="고객은 30대 직장인", message_id=message_id
    )
    assert (record["title"], record["content"], record["message_id"]) == ("고객 정리", "고객은 30대 직장인", message_id)
    message = (await client.get(f"{url}/messages")).json()[0]
    assert message["record_key"] == record["key"]
    assert (await recent(client, url))[0] == "AI 답변 검수·확정 → 상품기획에 저장"
    # 같은 답변을 다시 검수하면 새로 만들지 않고 고친다.
    again = await create(client, url, "record", title="고객", content="고친 내용", message_id=message_id)
    assert again["key"] == record["key"] and again["content"] == "고친 내용"
    assert len((await client.get(f"{url}/items/record")).json()) == 1

    edited = await save(client, url, record["key"], "직접 고침", again["revision"], kind="record")
    assert edited.json()["content"] == "직접 고침" and edited.json()["title"] == "고객"
    assert (await save(client, url, record["key"], " ", edited.json()["revision"], kind="record")).status_code == 422
    # 지우면 답변의 저장 표시도 풀린다.
    gone = await client.delete(f"{url}/items/record/{record['key']}", params={"revision": edited.json()["revision"]})
    assert gone.status_code == 204
    assert (await client.get(f"{url}/messages")).json()[0]["record_key"] is None


async def test_record_needs_title_content_and_my_message(client, url, db):
    assert (await client.post(f"{url}/items/record", json={"content": "내용"})).status_code == 422
    assert (await client.post(f"{url}/items/record", json={"title": "제목"})).status_code == 422
    missing = {"title": "제목", "content": "내용", "message_id": str(ObjectId())}
    assert (await client.post(f"{url}/items/record", json=missing)).status_code == 404
    # 사용자 메시지는 검수 대상이 아니다.
    mine = (await client.post(f"{url}/messages", json={"content": "질문"})).json()
    body = {"title": "제목", "content": "내용", "message_id": mine["id"]}
    assert (await client.post(f"{url}/items/record", json=body)).status_code == 404


# ---------- 산출물 ----------


async def test_save_document_from_answer(client, url, db):
    doc = {"title": "칠보 팔찌 상품기획서", "content": "1. 상품선정\n칠보 팔찌"}
    message_id = await assistant_says(db, url, "문서 초안으로 정리했어요.", doc=doc)
    assert (await client.get(f"{url}/messages")).json()[0]["doc"] == doc

    saved = await create(client, url, "document", message_id=message_id)
    assert (saved["title"], saved["content"], saved["draft"]) == (doc["title"], doc["content"], None)
    assert (await client.get(f"{url}/messages")).json()[0]["doc_key"] == saved["key"]
    assert (await recent(client, url))[0] == f"산출물 저장 · {doc['title']}"
    # 이미 저장한 답변이면 같은 문서를 돌려준다.
    assert (await create(client, url, "document", message_id=message_id))["key"] == saved["key"]
    assert len((await client.get(f"{url}/items/document")).json()) == 1

    gone = await client.delete(f"{url}/items/document/{saved['key']}", params={"revision": saved["revision"]})
    assert gone.status_code == 204
    assert (await client.get(f"{url}/messages")).json()[0]["doc_key"] is None
    assert (await client.get(f"{url}/items/document/{saved['key']}")).status_code == 404


async def test_document_editor_draft_and_rename(client, url):
    document = await create(client, url, "document", title="기획서", content="본문")
    path = f"{url}/items/document/{document['key']}"
    # 편집 중인 내용은 임시 저장으로만 남고 저장된 문서는 그대로다.
    drafted = (await client.put(path, json={"title": "새 제목", "content": "고치는 중", "as_draft": True, "revision": 1})).json()
    assert (drafted["title"], drafted["content"]) == ("기획서", "본문")
    assert (drafted["draft"]["title"], drafted["draft"]["content"]) == ("새 제목", "고치는 중")
    reverted = await client.delete(f"{path}/draft", params={"revision": drafted["revision"]})
    assert reverted.status_code == 200 and reverted.json()["draft"] is None
    assert (await client.delete(f"{path}/draft", params={"revision": 3})).json()["code"] == "NO_DRAFT"

    await client.put(path, json={"content": "고치는 중", "as_draft": True, "revision": 3})
    saved = (await client.put(path, json={"title": "새 제목", "content": "완성", "revision": 4})).json()
    assert (saved["title"], saved["content"], saved["draft"]) == ("새 제목", "완성", None)
    # 이름만 바꿀 수도 있다.
    renamed = (await client.put(path, json={"title": "최종본", "revision": 5})).json()
    assert (renamed["title"], renamed["content"]) == ("최종본", "완성")
    assert (await client.put(path, json={"title": " ", "revision": 6})).status_code == 422
    assert (await client.put(path, json={"content": "", "revision": 6})).status_code == 422
    # 임시 저장은 산출물에만 있다.
    record = await create(client, url, "record", title="정리", content="처음")
    res = await client.put(f"{url}/items/record/{record['key']}", json={"content": "x", "as_draft": True, "revision": 1})
    assert res.status_code == 422


# ---------- 개요 · 맥락 ----------


async def test_overview_collects_project_state(client, url, db):
    message_id = await assistant_says(db, url, "정리했어요.")
    await create(client, url, "record", title="정리", content="내용", message_id=message_id)
    await create(client, url, "document", title="기획서", content="본문")
    await client.patch(url, json={"note": "체인 단가 확인", "revision": 1})

    overview = (await client.get(f"{url}/overview")).json()
    assert overview["project"]["note"] == "체인 단가 확인"
    assert overview["project"]["next_action"] is None
    assert overview["project"]["recent"][0]["text"] == "나만의 메모 수정"
    assert overview["brand"] is None
    assert overview["products"] == {"total": 0, "registered": 0}
    assert overview["counts"] == {"records": 1, "documents": 1, "messages": 1, "assets": 0}
    assert overview["active_jobs"] == 0


async def test_recent_keeps_latest_twenty(client, url):
    record = await create(client, url, "record", title="정리", content="처음")
    for revision in range(25):
        await save(client, url, record["key"], f"내용 {revision}", revision + 1, kind="record")
    entries = (await client.get(url)).json()["recent"]
    assert len(entries) == 20
    assert entries[0]["at"] >= entries[-1]["at"]


async def test_chip_refs_limited_to_five(client, url):
    others = [(await client.post("/projects", json={"name": f"참고 {n}"})).json()["id"] for n in range(6)]
    res = await client.patch(url, json={"chip_refs": others, "revision": 1})
    assert res.status_code == 422 and res.json()["code"] == "VALIDATION_ERROR"
    assert (await client.patch(url, json={"chip_refs": others[:5], "revision": 1})).status_code == 200
