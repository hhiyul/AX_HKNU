"""채팅에서 "~날에 ~ 일정 등록해줘"라고 하면 AI가 register_tasks로 실제 일정을 만든다."""
import asyncio
import datetime as dt
import json

import pytest
from bson import ObjectId

from ai_fakes import COMPLETED, FakeProvider, answer, tool_call
from app.ai.events import RunEvents
from app.ai.runtime import Runtime, set_runtime
from app.services import home
from app.services.task_commands import is_task_registration_request


@pytest.fixture
async def workspace(client, login):
    await login(client)
    project = (await client.post('/projects', json={'name': '일정 등록'})).json()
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


def day(offset: int) -> str:
    return (home.korean_today() + dt.timedelta(days=offset)).isoformat()


async def send(workspace, runtime, text):
    client, base, _, cid = workspace
    response = await client.post(base + '/runs', json={'text': text, 'conversation_id': cid})
    assert response.status_code == 202, response.text
    rid = response.json()['run_id']
    await asyncio.wait_for(runtime.tasks[rid], 10)
    result = (await client.get(base + '/runs/' + rid)).json()
    assert result['status'] == 'completed', result
    return rid


def tool_names(call: dict) -> set[str]:
    return {tool['name'] for tool in call['tools']}


def tool_output(call: dict, name: str) -> dict:
    ids = {item['call_id'] for item in call['input'] if item.get('type') == 'function_call' and item['name'] == name}
    outputs = [item for item in call['input'] if item.get('type') == 'function_call_output' and item['call_id'] in ids]
    return json.loads(outputs[-1]['output'])


@pytest.mark.parametrize('text', [
    '12월 3일에 원단 발주 일정 등록해줘',
    '내일 오후에 택배 발송 일정 추가해 줘',
    '다음 주 금요일 공방 미팅 잡아줘',
    '캘린더에 2026-12-10 펀딩 오픈 넣어줘',
    '모레 시제품 촬영 할 일로 등록해줘',
])
def test_registration_intent_detected(text):
    assert is_task_registration_request(text)


@pytest.mark.parametrize('text', [
    '가격을 어떻게 정하면 좋을까?',
    '일정 등록은 하지 말고 할 일만 알려줘',
    '등록된 일정 보여줘',
    '펀딩 일정이 보통 얼마나 걸려?',
])
def test_registration_intent_not_detected(text):
    assert not is_task_registration_request(text)


async def test_chat_registers_task_on_calendar(workspace, model, db):
    client, base, pid, cid = workspace
    target = day(7)
    provider, runtime = model([
        [tool_call('register_tasks', {'tasks': [{'title': '원단 발주', 'date': target, 'note': '샘플 확인'}]}), COMPLETED],
        answer(f'{target}에 원단 발주 일정을 등록했어요.'),
    ])
    await send(workspace, runtime, f'{target}에 원단 발주 일정 등록해줘')

    assert 'register_tasks' in tool_names(provider.calls[0])
    assert 'suggest_tasks' not in tool_names(provider.calls[0])
    output = tool_output(provider.calls[1], 'register_tasks')
    assert output['status'] == 'registered'
    assert [t['title'] for t in output['registered']] == ['원단 발주']

    listed = (await client.get(base + '/tasks')).json()
    assert [(t['title'], t['date'], t['note'], t['done']) for t in listed] == [('원단 발주', target, '샘플 확인', False)]
    assert listed[0]['source_conversation_id'] == cid
    calendar = (await client.get('/tasks', params={'from': target, 'to': target})).json()
    assert [t['title'] for t in calendar] == ['원단 발주']

    messages = (await client.get(base + '/messages', params={'conversation_id': cid})).json()
    reply = [m for m in messages if m['role'] == 'ASSISTANT'][-1]
    assert [(t['title'], t['date']) for t in reply['registered_tasks']] == [('원단 발주', target)]
    assert reply['registered_tasks'][0]['id'] == listed[0]['id']


async def test_register_tool_not_offered_for_plain_question(workspace, model, db):
    provider, runtime = model([answer('답변')])
    await send(workspace, runtime, '가격을 어떻게 정하면 좋을까?')
    assert 'register_tasks' not in tool_names(provider.calls[0])
    assert await db.tasks.count_documents({}) == 0


async def test_past_or_invalid_date_is_not_registered(workspace, model, db):
    provider, runtime = model([
        [tool_call('register_tasks', {'tasks': [
            {'title': '지난 일', 'date': day(-1), 'note': ''},
            {'title': '이상한 날짜', 'date': '12월 3일', 'note': ''},
            {'title': '정상', 'date': day(1), 'note': ''},
        ]}), COMPLETED],
        answer('하나만 등록했어요.'),
    ])
    await send(workspace, runtime, '내일 정상 일정 등록해줘')
    output = tool_output(provider.calls[1], 'register_tasks')
    assert [t['title'] for t in output['registered']] == ['정상']
    assert {f['title']: f['reason'] for f in output['failed']} == {'지난 일': 'PAST_DATE', '이상한 날짜': 'INVALID_DATE'}
    assert [t['title'] async for t in db.tasks.find({})] == ['정상']


async def test_same_task_twice_in_one_run_creates_one(workspace, model, db):
    target = day(3)
    item = {'title': '촬영', 'date': target, 'note': ''}
    provider, runtime = model([
        [tool_call('register_tasks', {'tasks': [item]}, 'c1'), COMPLETED],
        [tool_call('register_tasks', {'tasks': [item]}, 'c2'), COMPLETED],
        answer('등록했어요.'),
    ])
    await send(workspace, runtime, f'{target} 촬영 일정 등록해줘')
    assert await db.tasks.count_documents({}) == 1
    assert tool_output(provider.calls[2], 'register_tasks')['registered'][0]['existing'] is True


async def test_registered_task_belongs_to_current_user_and_project(workspace, model, db):
    _, _, pid, _ = workspace
    provider, runtime = model([
        [tool_call('register_tasks', {'tasks': [{'title': '정산', 'date': day(2), 'note': ''}]}), COMPLETED],
        answer('등록했어요.'),
    ])
    await send(workspace, runtime, '모레 정산 일정 등록해줘')
    task = await db.tasks.find_one({})
    assert task['project_id'] == ObjectId(pid)
    assert task['revision'] == 1 and task['deleted_at'] is None
