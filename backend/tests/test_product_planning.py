"""상품기획 = 제품 등록. 예전 기획 6단계(ck_01~ck_06)와 원가 계산(economics) 대신 제품 정보를 쓴다."""
import os
from datetime import datetime, timezone

import pytest
from bson import ObjectId
from pymongo import MongoClient

import init_db

PRODUCT = {
    'name': '칠보 팔찌', 'intent': '선물용 소품', 'material': '은·칠보 유약', 'process': '유약을 올려 800도 소성',
    'photo_ids': [], 'cost': 12000, 'sale_price': 39000, 'price_estimated': False, 'quantity_date': '2026-11-26',
    'options': [{'name': '기본', 'size': 'M', 'color': '청색', 'sale_price': 0, 'initial_quantity': 5,
                 'produced_quantity': 3, 'sold_quantity': 2, 'replenishment_threshold': 1}],
    'status': 'registered',
}


@pytest.fixture
async def url(client, login):
    await login(client)
    res = await client.post('/projects', json={'name': '봄 펀딩'})
    assert res.status_code == 201, res.text
    return f"/projects/{res.json()['id']}"


async def add_product(client, url, **changes):
    res = await client.post(f'{url}/products', json={**PRODUCT, **changes})
    assert res.status_code == 201, res.text
    return res.json()


async def test_new_project_has_no_plan_items(client, url, db):
    project_id = ObjectId(url.rsplit('/', 1)[-1])
    assert await db['items'].count_documents({'project_id': project_id, 'kind': 'plan'}) == 0
    project = (await client.get(url)).json()
    assert 'plan_filled' not in project


async def test_plan_items_and_economics_are_gone(client, url):
    assert (await client.get(f'{url}/items/plan')).status_code == 422
    assert (await client.put(f'{url}/items/plan/ck_01', json={'content': 'x', 'revision': 1})).status_code == 422
    assert (await client.get(f'{url}/economics')).status_code == 404
    assert (await client.post('/projects', json={'name': 'x', 'plan': [{'key': 'ck_01', 'content': 'a'}]})).status_code == 422


async def test_projection_reads_products_as_planning(client, url):
    empty = (await client.get(f'{url}/projection')).json()
    assert list(empty['sections']) == ['project_basic', 'linked_brand', 'products']
    assert empty['sections']['products']['items'] == []
    product = await add_product(client, url)
    full = (await client.get(f'{url}/projection')).json()
    planned = full['sections']['products']['items'][0]
    assert planned['id'] == product['id']
    assert (planned['name'], planned['intent'], planned['material'], planned['process']) == (
        '칠보 팔찌', '선물용 소품', '은·칠보 유약', '유약을 올려 800도 소성')
    assert (planned['cost'], planned['sale_price'], planned['status']) == (12000, 39000, 'registered')
    assert full['bundle_revision'] != empty['bundle_revision']
    part = (await client.get(f'{url}/projection', params={'sections': 'products'})).json()
    assert list(part['sections']) == ['products']
    assert (await client.get(f'{url}/projection', params={'sections': 'ck_01'})).status_code == 422


async def test_overview_summarizes_products_not_plan(client, url):
    await add_product(client, url)
    await add_product(client, url, name='초안 반지', status='draft')
    overview = (await client.get(f'{url}/overview')).json()
    assert 'plan' not in overview and 'economics' not in overview
    assert overview['products'] == {'total': 2, 'registered': 1}


async def test_plan_export_is_built_from_products(client, url):
    await add_product(client, url)
    res = await client.get(f'{url}/plan-export/md')
    assert res.status_code == 200
    text = res.text
    assert '칠보 팔찌' in text and '선물용 소품' in text and '39,000원' in text and '12,000원' in text
    assert 'ck_0' not in text and '상품선정' not in text


async def test_doc_assist_reference_can_pick_a_product(client, url):
    product = await add_product(client, url)
    doc = (await client.post(f'{url}/docs', json={'template_id': 'funding', 'product_ids': [product['id']]})).json()
    section = f"{url}/docs/{doc['id']}/sections/F01/assist-context"
    saved = await client.put(section, json={'references': [{'type': 'product', 'id': product['id']}], 'scope': {}, 'revision': 0})
    assert saved.status_code == 200, saved.text
    assert (await client.put(section, json={'references': [{'type': 'plan', 'id': 'ck_01'}], 'scope': {}, 'revision': 1})).status_code == 422


async def test_saved_scope_with_retired_kinds_still_loads(client, url, db):
    conversation = (await client.post(f'{url}/conversations', json={})).json()
    await db.conversations.update_one(
        {'_id': ObjectId(conversation['id'])},
        {'$set': {'reference_scope': {'kinds': ['project', 'plan', 'economics', 'product'], 'excluded': ['ck_01'], 'message_ids': []}}},
    )
    scope = (await client.get(f"{url}/conversations/{conversation['id']}/scope")).json()['scope']
    assert scope['kinds'] == ['project', 'product']
    assert scope['excluded'] == []


def test_migrate_moves_written_plan_items_to_records_and_drops_economics(db):
    now = datetime.now(timezone.utc)
    user_id, project_id = ObjectId(), ObjectId()
    with MongoClient(os.environ['MONGO_DETAILS']) as client:
        sync_db = client.get_default_database()
        # 예전 규칙으로 저장된 문서라 지금 검증 규칙은 건너뛰고 넣는다.
        legacy = {'bypass_document_validation': True}
        sync_db.projects.insert_one({'_id': project_id, 'user_id': user_id, 'name': '예전 프로젝트', 'current_step': 'overview',
                                     'revision': 1, 'plan_filled': 2, 'created_at': now, 'updated_at': now}, **legacy)
        plan = {'user_id': user_id, 'project_id': project_id, 'kind': 'plan', 'revision': 2, 'created_at': now, 'updated_at': now}
        sync_db['items'].insert_many([
            {**plan, 'key': 'ck_02', 'content': '선물 고객', 'amount': None},
            {**plan, 'key': 'ck_05', 'content': '중간 가격', 'amount': 39000},
            {**plan, 'key': 'ck_03', 'content': '', 'amount': None},
        ], **legacy)
        sync_db.cost_sheets.insert_one({'project_id': project_id, 'cost': {'material': 3000}, 'revision': 1}, **legacy)
        init_db.migrate(sync_db)
        init_db.migrate(sync_db)
        records = list(sync_db['items'].find({'project_id': project_id, 'kind': 'record'}).sort('title', 1))
        left = sync_db['items'].count_documents({'kind': 'plan'})
        economics = sync_db.cost_sheets.count_documents({})
        project = sync_db.projects.find_one({'_id': project_id})
    assert [(r['title'], r['content']) for r in records] == [
        ('상품기획 · 가격결정', '중간 가격\n\n판매가격: 39,000원'),
        ('상품기획 · 고객선정', '선물 고객'),
    ]
    assert all(r['user_id'] == user_id and r['revision'] == 1 for r in records)
    assert (left, economics) == (0, 0)
    assert 'plan_filled' not in project


async def test_jobs_accept_product_plan_type(db):
    from pymongo.errors import WriteError
    now = datetime.now(timezone.utc)
    job = {'user_id': ObjectId(), 'input': {}, 'status': 'queued', 'created_at': now, 'updated_at': now}
    await db.ai_jobs.insert_one({**job, 'job_type': 'product_plan'})
    with pytest.raises(WriteError):
        await db.ai_jobs.insert_one({**job, 'job_type': 'ck_01'})
