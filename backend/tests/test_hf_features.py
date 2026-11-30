"""HF 화면에서 저장되지 않던 기능: 브랜드·프로젝트 선택 정보, 반복 일정, 재고 기록·판매 입금,
정산 증빙·거래처, 등록 후 옵션 추가, 다른 프로젝트 제품 라인업, SNS 글, 문서 이미지, 파일 연결, 이메일 변경."""
import pytest

from ai_fakes import FakeProvider, answer
from app.ai.events import RunEvents
from app.ai.responses import Delivery, ProviderError
from app.ai.runtime import Runtime, set_runtime
from test_assets import PNG


@pytest.fixture
async def ws(client, login):
    await login(client)
    brand = (await client.post('/brands', json={'name': '온결공방'})).json()
    project = (await client.post('/projects', json={'name': '칠보 팔찌', 'brand_id': brand['id']})).json()
    return client, f"/projects/{project['id']}", project['id'], brand['id']


@pytest.fixture
def model():
    def install(turns, error=None):
        provider = FakeProvider(turns, error=error)
        set_runtime(Runtime(provider, RunEvents(), {}, 'gpt-6-luna'))
        return provider
    yield install
    set_runtime(None)


async def photo(client, pid):
    res = await client.post('/assets', data={'project_id': pid, 'asset_type': 'product_image'},
                            files={'file': ('photo.png', PNG, 'image/png')})
    assert res.status_code == 201, res.text
    return res.json()


def product_body(photo_id, **extra):
    return {
        'name': '칠보 팔찌', 'intent': '선물용', 'material': '은', 'process': '칠보', 'photo_ids': [photo_id],
        'cost': 12000, 'sale_price': 30000, 'price_estimated': False, 'quantity_date': '2026-11-20',
        'options': [
            {'name': '레드 S', 'size': 'S', 'color': '레드', 'sale_price': None, 'initial_quantity': 5,
             'produced_quantity': 0, 'sold_quantity': 1, 'replenishment_threshold': 1},
            {'name': '블루 M', 'size': 'M', 'color': '블루', 'sale_price': 32000, 'initial_quantity': 2,
             'produced_quantity': 0, 'sold_quantity': 0, 'replenishment_threshold': 1},
        ],
        'status': 'registered', **extra,
    }


async def registered(client, base, pid):
    picture = await photo(client, pid)
    res = await client.post(base + '/products', json=product_body(picture['id']))
    assert res.status_code == 201, res.text
    return res.json(), picture


# ---------- 브랜드·프로젝트 선택 정보 ----------

async def test_brand_optional_fields_are_saved(ws):
    client, _, _, brand_id = ws
    res = await client.patch(f'/brands/{brand_id}', json={
        'value': '직접 색을 입히는 칠보', 'tones': ['담백한', '따뜻한'], 'expression_example': '작은 색 하나',
        'avoid_expressions': '최고, 완벽', 'sns_url': 'https://instagram.com/x', 'website': 'https://x.kr', 'contact': 'a@x.kr'})
    assert res.status_code == 200, res.text
    brand = (await client.get(f'/brands/{brand_id}')).json()
    assert brand['tones'] == ['담백한', '따뜻한'] and brand['value'] == '직접 색을 입히는 칠보'
    assert (brand['sns_url'], brand['website'], brand['contact']) == ('https://instagram.com/x', 'https://x.kr', 'a@x.kr')
    assert (await client.patch(f'/brands/{brand_id}', json={'tones': None})).status_code == 422


async def test_project_purposes_and_target_date(ws):
    client, _, _, brand_id = ws
    project = (await client.post('/projects', json={'name': '새 프로젝트', 'brand_id': brand_id,
                                                    'purposes': ['펀딩', 'SNS 홍보'], 'target_date': '2026-12-31'})).json()
    assert project['purposes'] == ['펀딩', 'SNS 홍보'] and project['target_date'] == '2026-12-31'
    res = await client.patch(f"/projects/{project['id']}", json={'target_date': None, 'purposes': ['전시'], 'revision': project['revision']})
    assert res.status_code == 200 and res.json()['target_date'] is None and res.json()['purposes'] == ['전시']
    bad = await client.patch(f"/projects/{project['id']}", json={'target_date': '12/31', 'revision': res.json()['revision']})
    assert bad.status_code == 422


# ---------- 반복 일정 ----------

async def test_weekly_and_monthly_repeat_create_occurrences(ws):
    client, base, _, _ = ws
    first = await client.post(base + '/tasks', json={'title': '재고 확인', 'date': '2026-12-01', 'repeat': 'weekly',
                                                    'repeat_until': '2026-12-22'})
    assert first.status_code == 201, first.text
    assert first.json()['repeat'] == 'weekly' and first.json()['series_id']
    monthly = await client.post(base + '/tasks', json={'title': '정산', 'date': '2026-01-31', 'repeat': 'monthly'})
    tasks = (await client.get(base + '/tasks')).json()
    weekly_dates = [t['date'] for t in tasks if t['title'] == '재고 확인']
    assert weekly_dates == ['2026-12-01', '2026-12-08', '2026-12-15', '2026-12-22']
    monthly_dates = [t['date'] for t in tasks if t['title'] == '정산']
    assert monthly_dates[:3] == ['2026-01-31', '2026-02-28', '2026-03-31'] and len(monthly_dates) == 6
    assert len({t['series_id'] for t in tasks if t['title'] == '정산'}) == 1 and monthly.status_code == 201
    # 회차별로 완료를 따로 관리한다.
    one = next(t for t in tasks if t['date'] == '2026-12-08')
    await client.patch(base + f"/tasks/{one['id']}", json={'done': True, 'revision': one['revision']})
    done = [t['done'] for t in (await client.get(base + '/tasks')).json() if t['title'] == '재고 확인']
    assert done == [False, True, False, False]


async def test_repeat_rejects_bad_ranges(ws):
    client, base, _, _ = ws
    before = await client.post(base + '/tasks', json={'title': 'x', 'date': '2026-12-10', 'repeat': 'weekly', 'repeat_until': '2026-12-01'})
    assert before.status_code == 422
    huge = await client.post(base + '/tasks', json={'title': 'x', 'date': '2026-01-01', 'repeat': 'weekly', 'repeat_until': '2028-01-01'})
    assert huge.status_code == 422 and huge.json()['code'] == 'TOO_MANY_OCCURRENCES'


# ---------- 재고 기록·판매 입금 ----------

async def test_production_sale_adjust_update_stock_and_history(ws):
    client, base, pid, _ = ws
    product, _ = await registered(client, base, pid)
    assert [o['inventory'] for o in product['options']] == [4, 2]
    url = base + f"/products/{product['id']}/records"
    made = await client.post(url, json={'type': 'production', 'date': '2026-11-27', 'lines': [{'option_index': 0, 'quantity': 3}], 'note': '공방 제작'})
    assert made.status_code == 201, made.text
    assert made.json()['product']['options'][0]['inventory'] == 7
    assert made.json()['record']['lines'][0]['stock_after'] == 7
    sale = await client.post(url, json={'type': 'sale', 'date': '2026-11-28', 'contact_name': '직접 판매',
                                        'lines': [{'option_index': 0, 'quantity': 2}, {'option_index': 1, 'quantity': 1, 'unit_price': 31000}],
                                        'paid_amount': 40000, 'paid_date': '2026-11-28'})
    assert sale.status_code == 201, sale.text
    record = sale.json()['record']
    # 레드는 기본 판매가 30000, 블루는 실제 단가 31000
    assert (record['amount'], record['paid_amount'], record['unpaid_amount']) == (91000, 40000, 51000)
    assert [o['inventory'] for o in sale.json()['product']['options']] == [5, 1]
    adjust = await client.post(url, json={'type': 'adjust', 'date': '2026-11-29', 'direction': 'decrease', 'reason': '불량',
                                          'lines': [{'option_index': 1, 'quantity': 1}]})
    assert adjust.status_code == 201 and adjust.json()['product']['options'][1]['inventory'] == 0
    history = (await client.get(base + '/stock-records', params={'product_id': product['id']})).json()
    assert [h['type'] for h in history] == ['adjust', 'sale', 'production']
    assert len((await client.get(base + '/stock-records', params={'type': 'sale'})).json()) == 1
    # 제품 정보를 다시 저장해도 기록으로 바뀐 재고는 유지된다.
    saved = (await client.get(base + '/products')).json()[0]
    body = {k: saved[k] for k in ('name', 'intent', 'material', 'process', 'photo_ids', 'cost', 'sale_price',
                                  'price_estimated', 'quantity_date', 'status')}
    body['options'] = [{k: o[k] for k in ('name', 'size', 'color', 'sale_price', 'initial_quantity', 'produced_quantity',
                                          'sold_quantity', 'replenishment_threshold')} for o in saved['options']]
    resaved = await client.put(base + f"/products/{product['id']}", json={**body, 'cost': 13000, 'revision': saved['revision']})
    assert resaved.status_code == 200, resaved.text
    assert [o['inventory'] for o in resaved.json()['options']] == [5, 0]


async def test_stock_cannot_go_negative_and_rules_are_checked(ws):
    client, base, pid, _ = ws
    product, _ = await registered(client, base, pid)
    url = base + f"/products/{product['id']}/records"
    over = await client.post(url, json={'type': 'sale', 'date': '2026-11-28', 'lines': [{'option_index': 1, 'quantity': 3}]})
    assert over.status_code == 422 and over.json()['code'] == 'NOT_ENOUGH_STOCK'
    missing_reason = await client.post(url, json={'type': 'adjust', 'date': '2026-11-28', 'direction': 'increase', 'lines': [{'option_index': 0, 'quantity': 1}]})
    assert missing_reason.status_code == 422
    overpaid = await client.post(url, json={'type': 'sale', 'date': '2026-11-28', 'lines': [{'option_index': 0, 'quantity': 1}],
                                            'paid_amount': 30001, 'paid_date': '2026-11-28'})
    assert overpaid.status_code == 422
    no_option = await client.post(url, json={'type': 'production', 'date': '2026-11-28', 'lines': [{'option_index': 5, 'quantity': 1}]})
    assert no_option.status_code == 404
    draft = (await client.post(base + '/products', json={'name': '초안'})).json()
    not_registered = await client.post(base + f"/products/{draft['id']}/records", json={'type': 'production', 'date': '2026-11-28', 'lines': [{'option_index': 0, 'quantity': 1}]})
    assert not_registered.status_code == 409


async def test_payments_go_to_ledger_and_unpaid_total(ws):
    client, base, pid, _ = ws
    product, _ = await registered(client, base, pid)
    sale = (await client.post(base + f"/products/{product['id']}/records",
                              json={'type': 'sale', 'date': '2026-11-25', 'lines': [{'option_index': 0, 'quantity': 3}]})).json()['record']
    assert sale['unpaid_amount'] == 90000
    ledger = (await client.get(base + '/ledger')).json()
    assert (ledger['income'], ledger['unpaid']) == (0, 90000)
    unpaid = (await client.get(base + '/sales', params={'status': 'unpaid'})).json()
    assert unpaid['unpaid'] == 90000 and [s['id'] for s in unpaid['sales']] == [sale['id']]
    too_much = await client.post(base + f"/sales/{sale['id']}/payments", json={'amount': 90001, 'date': '2026-11-26'})
    assert too_much.status_code == 422
    paid = await client.post(base + f"/sales/{sale['id']}/payments", json={'amount': 90000, 'date': '2026-11-26'})
    assert paid.status_code == 201 and paid.json()['unpaid_amount'] == 0
    ledger = (await client.get(base + '/ledger')).json()
    entry = ledger['entries'][0]
    assert (ledger['income'], ledger['unpaid'], entry['sale_id']) == (90000, 0, sale['id'])
    # 판매 입금 내역의 금액은 바꿀 수 없고, 지우면 다시 미입금이 된다.
    locked = await client.patch(base + f"/ledger/{entry['id']}", json={'amount': 1, 'revision': entry['revision']})
    assert locked.status_code == 409
    await client.delete(base + f"/ledger/{entry['id']}")
    assert (await client.get(base + '/sales')).json()['unpaid'] == 90000


# ---------- 정산 증빙·거래처 ----------

async def test_ledger_evidence_and_contact(ws):
    client, base, pid, _ = ws
    receipt = (await client.post('/assets', data={'project_id': pid, 'asset_type': 'document'},
                                 files={'file': ('영수증.txt', b'receipt', 'text/plain')})).json()
    contact = (await client.post(base + '/contacts', json={'name': '은재료상'})).json()
    entry = (await client.post(base + '/ledger', json={'type': 'expense', 'title': '은 체인', 'amount': 28000, 'date': '2026-11-22',
                                                      'evidence_ids': [receipt['id']], 'contact_id': contact['id']})).json()
    assert entry['evidence'] == [{'id': receipt['id'], 'file_name': '영수증.txt'}]
    assert entry['contact'] == {'id': contact['id'], 'name': '은재료상'}
    unlinked = await client.patch(base + f"/ledger/{entry['id']}", json={'contact_id': None, 'revision': entry['revision']})
    assert unlinked.status_code == 200 and unlinked.json()['contact'] is None
    links = (await client.get(f"/assets/{receipt['id']}/links")).json()
    assert [e['title'] for e in links['ledger_entries']] == ['은 체인']
    other = await client.post(base + '/ledger', json={'type': 'expense', 'title': 'x', 'amount': 1, 'date': '2026-11-22',
                                                     'evidence_ids': ['0' * 24]})
    assert other.status_code == 404
    # 파일을 지우면 증빙 연결도 풀린다.
    await client.delete(f"/assets/{receipt['id']}")
    assert (await client.get(base + '/ledger')).json()['entries'][0]['evidence'] == []


# ---------- 등록 후 옵션 추가 ----------

async def test_options_can_be_appended_after_registration(ws):
    client, base, pid, _ = ws
    product, picture = await registered(client, base, pid)
    body = product_body(picture['id'])
    added = {'name': '그린 S', 'size': 'S', 'color': '그린', 'sale_price': None, 'initial_quantity': 4,
             'produced_quantity': 0, 'sold_quantity': 0, 'replenishment_threshold': 1}
    res = await client.put(base + f"/products/{product['id']}", json={**body, 'options': [*body['options'], added], 'revision': product['revision']})
    assert res.status_code == 200, res.text
    assert [o['inventory'] for o in res.json()['options']] == [4, 2, 4]
    dropped = await client.put(base + f"/products/{product['id']}", json={**body, 'revision': res.json()['revision']})
    assert dropped.status_code == 409


# ---------- 다른 프로젝트 제품 라인업 ----------

async def test_lineup_can_use_other_projects_of_same_brand(ws):
    client, base, pid, brand_id = ws
    product, _ = await registered(client, base, pid)
    other = (await client.post('/projects', json={'name': '전시', 'brand_id': brand_id})).json()
    listing = (await client.get('/products', params={'brand_id': brand_id})).json()
    assert [(p['id'], p['project_name']) for p in listing] == [(product['id'], '칠보 팔찌')]
    doc = await client.post(f"/projects/{other['id']}/docs", json={'template_id': 'business_plan', 'product_ids': [product['id']]})
    assert doc.status_code == 201, doc.text
    stranger = (await client.post('/projects', json={'name': '브랜드 없음'})).json()
    refused = await client.post(f"/projects/{stranger['id']}/docs", json={'template_id': 'business_plan', 'product_ids': [product['id']]})
    assert refused.status_code == 404


# ---------- SNS 글 ----------

async def test_sns_post_draft_save_and_posting_task(ws, model):
    client, base, pid, _ = ws
    product, picture = await registered(client, base, pid)
    provider = model([answer('작은 색 하나를 더해보세요.\n', 'HASHTAGS: #칠보팔찌 #핸드메이드')])
    res = await client.post(base + '/sns-posts', json={'product_ids': [product['id']], 'purpose': '제품 소개', 'tone': '담백하게'})
    assert res.status_code == 201, res.text
    post = res.json()
    assert post['body'] == '작은 색 하나를 더해보세요.' and post['hashtags'] == '#칠보팔찌 #핸드메이드'
    assert [i['asset_id'] for i in post['images']] == [picture['id']] and post['status'] == 'draft'
    assert '은' in provider.calls[0]['input'][1]['content']
    # 이미지가 없으면 저장할 수 없다.
    empty = await client.put(base + f"/sns-posts/{post['id']}", json={'images': [], 'status': 'saved', 'revision': post['revision']})
    assert empty.status_code == 422
    early = await client.post(base + f"/sns-posts/{post['id']}/task", json={'title': '게시', 'date': '2026-11-28'})
    assert early.status_code == 409
    saved = await client.put(base + f"/sns-posts/{post['id']}", json={
        'body': '고친 본문', 'images': [{'asset_id': picture['id'], 'memo': '대표 컷'}], 'status': 'saved', 'revision': post['revision']})
    assert saved.status_code == 200 and saved.json()['status'] == 'saved' and saved.json()['images'][0]['memo'] == '대표 컷'
    linked = await client.post(base + f"/sns-posts/{post['id']}/task", json={'title': 'SNS 소개글 직접 게시', 'date': '2026-11-28'})
    assert linked.status_code == 201 and linked.json()['task']['source_sns_id'] == post['id']
    again = (await client.post(base + f"/sns-posts/{post['id']}/task", json={'title': '다른 제목', 'date': '2026-12-01'})).json()
    assert again['task']['id'] == linked.json()['task']['id'] and again['task']['existing']
    detail = (await client.get(base + f"/sns-posts/{post['id']}")).json()
    assert detail['task']['title'] == 'SNS 소개글 직접 게시' and detail['task']['done'] is False
    assert [p['id'] for p in (await client.get(base + '/sns-posts')).json()] == [post['id']]
    links = (await client.get(f"/assets/{picture['id']}/links")).json()
    assert [p['id'] for p in links['sns_posts']] == [post['id']]


async def test_sns_post_survives_ai_failure(ws, model):
    client, base, pid, _ = ws
    product, _ = await registered(client, base, pid)
    model([], error=ProviderError('RATE_LIMITED', Delivery.RESPONDED))
    res = await client.post(base + '/sns-posts', json={'product_ids': [product['id']]})
    assert res.status_code == 201 and res.json()['body'] == '' and res.json()['draft_error']


# ---------- 문서 이미지 ----------

async def test_doc_images_keep_original_and_store_edits(ws):
    client, base, pid, _ = ws
    picture = await photo(client, pid)
    doc = (await client.post(base + '/docs', json={'template_id': 'funding'})).json()
    res = await client.put(base + f"/docs/{doc['id']}/images", json={'revision': doc['revision'], 'images': [
        {'asset_id': picture['id'], 'edit': {'preset': '흑백', 'values': {'채도': -100}, 'rotate': -90, 'crop': True, 'ratio': '1:1'}}]})
    assert res.status_code == 200, res.text
    image = res.json()['images'][0]
    assert image['asset_id'] == picture['id'] and image['edit']['rotate'] == 270 and image['edit']['values'] == {'채도': -100}
    stale = await client.put(base + f"/docs/{doc['id']}/images", json={'revision': doc['revision'], 'images': []})
    assert stale.status_code == 409
    bad = await client.put(base + f"/docs/{doc['id']}/images", json={'revision': res.json()['revision'], 'images': [
        {'asset_id': picture['id'], 'edit': {'rotate': 45}}]})
    assert bad.status_code == 422
    links = (await client.get(f"/assets/{picture['id']}/links")).json()
    assert [d['id'] for d in links['docs']] == [doc['id']]


# ---------- 이메일 변경 ----------

async def test_email_change_requires_password_and_unique_email(client, login):
    await login(client, email='other@test.com')
    await client.post('/auth/logout')
    await login(client)
    wrong = await client.patch('/profile/email', json={'email': 'new@test.com', 'password': 'wrong-password'})
    assert wrong.status_code == 403
    taken = await client.patch('/profile/email', json={'email': 'other@test.com', 'password': 'password123'})
    assert taken.status_code == 409
    changed = await client.patch('/profile/email', json={'email': 'New@Test.com', 'password': 'password123'})
    assert changed.status_code == 200 and changed.json()['email'] == 'new@test.com'
    await client.post('/auth/logout')
    assert (await client.post('/auth/login', json={'email': 'new@test.com', 'password': 'password123'})).status_code == 200


# ---------- 리뷰 회귀: 판매 입금 한도·재고 보상·게시할 일 중복 ----------

async def sale_of(client, base, pid, quantity=1):
    product, _ = await registered(client, base, pid)
    res = await client.post(base + f"/products/{product['id']}/records",
                            json={'type': 'sale', 'date': '2026-11-25', 'lines': [{'option_index': 0, 'quantity': quantity}]})
    return product, res.json()['record']


async def test_restoring_payment_cannot_overpay_sale(ws):
    client, base, pid, _ = ws
    _, sale = await sale_of(client, base, pid)
    first = (await client.post(base + f"/sales/{sale['id']}/payments", json={'amount': 30000, 'date': '2026-11-26'})).json()
    entry = (await client.get(base + '/ledger')).json()['entries'][0]
    await client.delete(base + f"/ledger/{entry['id']}")
    assert first['unpaid_amount'] == 0
    again = await client.post(base + f"/sales/{sale['id']}/payments", json={'amount': 30000, 'date': '2026-11-27'})
    assert again.status_code == 201
    restored = await client.post(base + f"/ledger/{entry['id']}/restore")
    assert restored.status_code == 422
    ledger = (await client.get(base + '/ledger')).json()
    assert (ledger['income'], ledger['unpaid']) == (30000, 0)
    # 휴지통의 판매 입금은 고칠 수 없다.
    edit = await client.patch(base + f"/ledger/{entry['id']}", json={'title': 'x', 'revision': entry['revision'] + 1})
    assert edit.status_code == 409


async def test_concurrent_payments_cannot_exceed_sale(ws):
    import asyncio
    client, base, pid, _ = ws
    _, sale = await sale_of(client, base, pid)
    results = await asyncio.gather(*[
        client.post(base + f"/sales/{sale['id']}/payments", json={'amount': 20000, 'date': '2026-11-26'}) for _ in range(3)])
    assert sorted(r.status_code for r in results) == [201, 422, 422]
    assert (await client.get(base + '/ledger')).json()['income'] == 20000


async def test_failed_record_rolls_back_stock(ws, monkeypatch):
    client, base, pid, _ = ws
    product, _ = await registered(client, base, pid)
    from app.services import ledger

    async def broken(*args, **kwargs):
        raise RuntimeError('ledger down')
    monkeypatch.setattr(ledger, 'insert_entry', broken)
    res = await client.post(base + f"/products/{product['id']}/records", json={
        'type': 'sale', 'date': '2026-11-25', 'lines': [{'option_index': 0, 'quantity': 2}],
        'paid_amount': 1000, 'paid_date': '2026-11-25'})
    assert res.status_code == 500
    after = (await client.get(base + '/products')).json()[0]
    assert [o['inventory'] for o in after['options']] == [4, 2] and after['options'][0]['recorded_sold'] == 0
    assert (await client.get(base + '/stock-records')).json() == []


async def test_concurrent_task_links_create_one_task(ws, model):
    import asyncio
    client, base, pid, _ = ws
    product, picture = await registered(client, base, pid)
    model([answer('본문')])
    post = (await client.post(base + '/sns-posts', json={'product_ids': [product['id']]})).json()
    await client.put(base + f"/sns-posts/{post['id']}", json={'status': 'saved', 'revision': post['revision']})
    results = await asyncio.gather(*[
        client.post(base + f"/sns-posts/{post['id']}/task", json={'title': '게시', 'date': '2026-11-28'}) for _ in range(3)])
    ids = {r.json()['task']['id'] for r in results if r.status_code in (200, 201)}
    assert len(ids) == 1
    assert len([t for t in (await client.get(base + '/tasks')).json() if t['source_sns_id'] == post['id']]) == 1
