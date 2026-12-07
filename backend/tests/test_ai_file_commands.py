"""채팅에서 "PDF로 만들어줘"라고 하면 AI가 make_file로 내려받을 수 있는 파일을 만든다."""
import asyncio
import json

import pytest
from bson import ObjectId

from ai_fakes import COMPLETED, FakeProvider, answer, tool_call
from app.ai.events import RunEvents
from app.ai.export import ExportError
from app.ai.runtime import Runtime, set_runtime
from app.services import file_commands
from app.services.file_commands import is_file_request

BODY = '# 판매 계획\n\n- 1차 펀딩: 12월\n- 목표: 300개'


@pytest.fixture
async def workspace(client, login):
    await login(client)
    project = (await client.post('/projects', json={'name': '파일 만들기'})).json()
    base = f"/projects/{project['id']}"
    conversation = (await client.post(base + '/conversations', json={})).json()
    return client, base, project['id'], conversation['id']


@pytest.fixture
def model():
    def install(turns):
        provider = FakeProvider(turns)
        runtime = Runtime(provider, RunEvents(), {}, 'gpt-6-luna')
        set_runtime(runtime)
        return provider, runtime
    yield install
    set_runtime(None)


async def send(workspace, runtime, text):
    client, base, _, cid = workspace
    response = await client.post(base + '/runs', json={'text': text, 'conversation_id': cid})
    assert response.status_code == 202, response.text
    rid = response.json()['run_id']
    await asyncio.wait_for(runtime.tasks[rid], 60)
    result = (await client.get(base + '/runs/' + rid)).json()
    assert result['status'] == 'completed', result
    return rid


async def last_reply(workspace):
    client, base, _, cid = workspace
    messages = (await client.get(base + '/messages', params={'conversation_id': cid})).json()
    return [m for m in messages if m['role'] == 'ASSISTANT'][-1]


def tool_names(call: dict) -> set[str]:
    return {tool['name'] for tool in call['tools']}


def tool_output(call: dict, name: str) -> dict:
    ids = {item['call_id'] for item in call['input'] if item.get('type') == 'function_call' and item['name'] == name}
    outputs = [item for item in call['input'] if item.get('type') == 'function_call_output' and item['call_id'] in ids]
    return json.loads(outputs[-1]['output'])


@pytest.mark.parametrize('text', [
    '위 내용 PDF로 만들어줘',
    '이거 pdf로 뱉어줘',
    '방금 정리한 거 워드 파일로 줘',
    '판매 계획을 docx로 내보내 줘',
    '이 내용 마크다운 파일로 저장해줘',
    '텍스트 파일로 뽑아줄래?',
])
def test_file_request_detected(text):
    assert is_file_request(text)


@pytest.mark.parametrize('text', [
    'PDF 파일은 어떻게 만드는 거야?',
    '가격을 어떻게 정하면 좋을까?',
    'PDF로 만들지 말고 그냥 답해줘',
    '워드랑 한글 중에 뭐가 나아?',
])
def test_file_request_not_detected(text):
    assert not is_file_request(text)


async def test_chat_makes_downloadable_markdown_file(workspace, model, db):
    client, _, pid, _ = workspace
    provider, runtime = model([
        [tool_call('make_file', {'format': 'md', 'title': '판매 계획', 'content': BODY}), COMPLETED],
        answer('판매 계획을 파일로 만들었어요.'),
    ])
    await send(workspace, runtime, '판매 계획 마크다운 파일로 만들어줘')

    assert 'make_file' in tool_names(provider.calls[0])
    output = tool_output(provider.calls[1], 'make_file')
    assert output['status'] == 'created'

    reply = await last_reply(workspace)
    assert len(reply['files']) == 1
    made = reply['files'][0]
    assert made['file_name'] == '판매 계획.md'
    assert made['format'] == 'md'

    asset = await db.assets.find_one({'_id': ObjectId(made['id'])})
    assert asset['project_id'] == ObjectId(pid)
    assert asset['source'] == 'ai' and asset['asset_type'] == 'document'

    download = await client.get(f"/assets/{made['id']}/file")
    assert download.status_code == 200
    assert download.content.decode('utf-8') == BODY
    assert 'attachment' in download.headers['content-disposition']


async def test_chat_makes_docx_file(workspace, model, db):
    client, *_ = workspace
    provider, runtime = model([
        [tool_call('make_file', {'format': 'docx', 'title': '판매 계획', 'content': BODY}), COMPLETED],
        answer('워드 파일을 만들었어요.'),
    ])
    await send(workspace, runtime, '판매 계획 워드 파일로 만들어줘')
    made = (await last_reply(workspace))['files'][0]
    assert made['file_name'] == '판매 계획.docx'
    download = await client.get(f"/assets/{made['id']}/file")
    assert download.status_code == 200
    assert download.content[:2] == b'PK'  # docx는 zip이다


async def test_file_tool_not_offered_for_plain_question(workspace, model, db):
    provider, runtime = model([answer('답변')])
    await send(workspace, runtime, '가격을 어떻게 정하면 좋을까?')
    assert 'make_file' not in tool_names(provider.calls[0])
    assert (await last_reply(workspace))['files'] == []


async def test_conversion_failure_is_reported_to_ai_without_saving(workspace, model, db, monkeypatch):
    def broken(body, fmt):
        raise ExportError('SOFFICE_UNAVAILABLE')
    monkeypatch.setattr(file_commands, 'export', broken)
    provider, runtime = model([
        [tool_call('make_file', {'format': 'pdf', 'title': '판매 계획', 'content': BODY}), COMPLETED],
        answer('PDF를 만들지 못했어요.'),
    ])
    await send(workspace, runtime, '판매 계획 PDF로 만들어줘')
    output = tool_output(provider.calls[1], 'make_file')
    assert output['status'] == 'failed' and output['reason'] == 'SOFFICE_UNAVAILABLE'
    assert await db.assets.count_documents({}) == 0
    assert (await last_reply(workspace))['files'] == []


async def test_invalid_format_or_empty_content_is_rejected(workspace, model, db):
    provider, runtime = model([
        [tool_call('make_file', {'format': 'md', 'title': '빈 파일', 'content': '   '}), COMPLETED],
        answer('내용이 없어 만들지 못했어요.'),
    ])
    await send(workspace, runtime, '이 내용 마크다운 파일로 만들어줘')
    output = tool_output(provider.calls[1], 'make_file')
    assert output['status'] == 'failed' and output['reason'] == 'EMPTY_CONTENT'
    assert await db.assets.count_documents({}) == 0


async def test_file_name_is_cleaned(workspace, model, db):
    provider, runtime = model([
        [tool_call('make_file', {'format': 'txt', 'title': '../../etc/판매:계획', 'content': BODY}), COMPLETED],
        answer('만들었어요.'),
    ])
    await send(workspace, runtime, '텍스트 파일로 뽑아줘')
    name = (await last_reply(workspace))['files'][0]['file_name']
    assert '/' not in name and '\\' not in name and '..' not in name
    assert name.endswith('.txt')
