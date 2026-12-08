// 문서 검토의 '원본 정보 차이'·'일정·금액 불일치' 기준 (src/pages/docs/consistency.js)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { consistency, parseDay, parseMoney } from '../src/pages/docs/consistency.js'

const product = {
  id: 'p1',
  name: '칠보 팔찌',
  price: 35000,
  material: '은, 칠보 유약',
  process: '도안 소성 연마',
  options: [{ id: 'o1', color: '청색', price: 38000 }],
}

test('금액 글을 숫자로 읽는다', () => {
  assert.equal(parseMoney('1,200,000원'), 1200000)
  assert.equal(parseMoney('120만원'), 1200000)
  assert.equal(parseMoney('1억 2천만'), 120000000)
  assert.equal(parseMoney('미정'), null)
  assert.equal(parseMoney(3000), 3000)
})

test('날짜 글을 YYYY-MM-DD로 읽는다', () => {
  assert.equal(parseDay('2026.12.20'), '2026-12-20')
  assert.equal(parseDay('12월 3일', 2026), '2026-12-03')
  assert.equal(parseDay('12/31', 2026), '2026-12-31')
  assert.equal(parseDay('다음 달'), null)
})

test('빈 문서는 문제가 없다', () => {
  assert.deepEqual(consistency({ id: 'd1', steps: {} }, { products: [product], today: '2026-12-08' }), [])
})

test('리워드 금액이 지금 옵션 판매가와 다르면 원본 정보 차이', () => {
  const doc = { id: 'd1', productIds: ['p1'], steps: { rewards: { name: '얼리버드', items: [{ productId: 'p1', optionId: 'o1', label: '청색', price: 35000, qty: 1 }] } } }
  const out = consistency(doc, { products: [product], today: '2026-12-08' })
  assert.equal(out.length, 1)
  assert.equal(out[0].cat, 'diff')
  assert.equal(out[0].step, 'rewards')
  assert.match(out[0].text, /38,000원/)
  // '이 금액 유지'를 고른 것은 넘어간다
  assert.deepEqual(consistency({ ...doc, keepPrices: { o1: 38000 } }, { products: [product], today: '2026-12-08' }), [])
})

test('지운 제품·옵션은 찾을 수 없다고 알린다', () => {
  const doc = { id: 'd1', steps: { rewards: { items: [{ productId: 'gone', label: '목걸이', price: 1000 }] } } }
  const out = consistency(doc, { products: [product], today: '2026-12-08' })
  assert.equal(out[0].cat, 'diff')
  assert.match(out[0].text, /찾을 수 없어요/)
})

test('소재가 제품 정보와 하나도 겹치지 않으면 차이로 본다', () => {
  const base = { id: 'd1', productIds: ['p1'] }
  assert.deepEqual(consistency({ ...base, steps: { specs: { material: '은 체인에 칠보 장식' } } }, { products: [product] }), [])
  const out = consistency({ ...base, steps: { specs: { material: '스테인리스' } } }, { products: [product] })
  assert.equal(out.length, 1)
  assert.equal(out[0].step, 'specs')
})

test('할인·예산·일정 숫자끼리 맞지 않으면 금액·일정 불일치', () => {
  const doc = {
    id: 'd1',
    steps: {
      rewards: { name: 'A', discount: '120', discountType: '할인율', items: [] },
      budget: { goal: '100만원', rows: [{ cost: '80만원' }, { cost: '50만원' }] },
      shipping: { rows: [{ item: '제작', date: '2026-12-20' }, { item: '발송', date: '2026-12-10' }, { item: '정산', value: '확정' }] },
    },
  }
  const out = consistency(doc, { products: [], today: '2026-12-08' })
  assert.deepEqual(out.map((x) => x.step), ['rewards', 'budget', 'shipping', 'shipping'])
  assert.ok(out.every((x) => x.cat === 'money'))
})

test('이 문서에서 만든 할 일이 날짜가 지났는데 남아 있으면 알린다', () => {
  const doc = { id: 'd1', steps: {} }
  const tasks = [
    { title: '샘플 촬영', date: '2026-12-01', status: 'todo', source: { kind: 'doc', id: 'd1', section: '배송 일정' } },
    { title: '끝낸 일', date: '2026-12-01', status: 'done', source: { kind: 'doc', id: 'd1' } },
    { title: '다른 문서', date: '2026-12-01', status: 'todo', source: { kind: 'doc', id: 'd2' } },
    { title: '앞으로', date: '2026-12-20', status: 'todo', source: { kind: 'doc', id: 'd1' } },
  ]
  const out = consistency(doc, { tasks, today: '2026-12-08', stepLabels: { '배송 일정': 'shipping' } })
  assert.equal(out.length, 1)
  assert.equal(out[0].step, 'shipping')
  assert.match(out[0].text, /샘플 촬영/)
})
