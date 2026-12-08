// 제품·수량 계산과 저장 도우미. 수량은 항상 productRecords 를 합산해서 구한다.
import { getState, now, uid, update } from '../../data/store.js'
import { dot, today } from '../../ui/kit.jsx'

export const STEPS = [
  { n: 1, label: '기본 정보' },
  { n: 2, label: '옵션·가격' },
  { n: 3, label: '수량·확인' },
]

export const TYPE_LABEL = { make: '제작', sell: '판매', adjust: '조정' }

// 'S · 둘레 16cm' → 'S'
export const sizeShort = (s) => String(s || '').split(' · ')[0]
export const optionLabel = (o) => (o ? `${o.color} / ${sizeShort(o.size)}` : '')
export const optionKey = (color, size) => `${color}|${size}`

export const toNum = (v) => {
  const n = Number(String(v ?? '').replace(/[^\d-]/g, ''))
  return Number.isFinite(n) ? n : 0
}
// 입력칸 표시: 12000 → '12,000원'
export const wonInput = (v) => (v === '' || v === null || v === undefined ? '' : `${toNum(v).toLocaleString('ko-KR')}원`)

export const isRecordOf = (p) => (r) => r.productId === p.id && !r.deletedAt

// 옵션별 제작·판매·조정·재고
export function optionStats(product, records) {
  const mine = (records || []).filter(isRecordOf(product))
  return (product.options || []).map((o) => {
    const rs = mine.filter((r) => r.optionId === o.id)
    const sum = (t) => rs.filter((r) => r.type === t).reduce((a, r) => a + (Number(r.quantity) || 0), 0)
    const made = sum('make')
    const sold = sum('sell')
    const adjust = sum('adjust')
    return { ...o, label: optionLabel(o), made, sold, adjust, stock: made - sold + adjust }
  })
}

export function productStats(product, records) {
  const opts = optionStats(product, records)
  const mine = (records || []).filter(isRecordOf(product))
  const t = today()
  const total = (k) => opts.reduce((a, o) => a + o[k], 0)
  const baseSold = mine.filter((r) => r.type === 'sell' && r.base).reduce((a, r) => a + r.quantity, 0)
  const baseMade = mine.filter((r) => r.type === 'make' && r.base).reduce((a, r) => a + r.quantity, 0)
  const restockAt = opts.reduce((a, o) => a + (Number(o.min) || 0), 0)
  const stock = total('stock')
  const low = product.status === 'registered' && opts.some((o) => o.stock <= (Number(o.min) || 0))
  return {
    options: opts,
    made: total('made'),
    sold: total('sold'),
    adjust: total('adjust'),
    stock,
    baseSold,
    baseMade,
    today: mine.filter((r) => r.type === 'sell' && !r.base && r.date === t).reduce((a, r) => a + r.quantity, 0),
    restockAt,
    low,
  }
}

// 제품 목록·홈의 설명 줄
export function productLine(p) {
  if ((p.options || []).length === 1) return `단일 옵션 · 보충 기준 ${p.options[0].min ?? 0}개`
  return `컬러·크기별 옵션 · 기본 판매가 ${toNum(p.price).toLocaleString('ko-KR')}원`
}

// 등록 단계별 완료 여부
export function stepDone(p, n) {
  if (!p) return false
  if (n === 1) return (p.photos || []).length > 0 && !!p.name?.trim() && !!p.summary?.trim() && !!p.material?.trim() && !!p.process?.trim()
  if (n === 2)
    return (
      toNum(p.cost) > 0 &&
      toNum(p.price) > 0 &&
      (p.colors || []).length > 0 &&
      (p.sizes || []).length > 0 &&
      (p.options || []).length > 0 &&
      p.options.every((o) => toNum(o.cost) > 0 && toNum(o.price) > 0)
    )
  if (n === 3) return !!p.baseDate && (p.options || []).every((o) => toNum(o.baseMade) >= toNum(o.baseSold))
  return false
}
export const allDone = (p) => stepDone(p, 1) && stepDone(p, 2) && stepDone(p, 3)
export const firstTodo = (p) => (STEPS.find((s) => !stepDone(p, s.n)) || STEPS[2]).n
export const draftLink = (p) => `/products/new/${firstTodo(p)}?draft=${p.id}`

// 작성 중 제품의 안내 문구
export function draftNote(p) {
  if (allDone(p)) return '모든 필수 정보를 입력했어요. 등록 전 내용을 확인하세요.'
  const n = firstTodo(p)
  if (n === 1) return '기본 정보 입력을 마치면 등록할 수 있어요.'
  if (n === 2) return '옵션과 가격 입력을 마치면 등록할 수 있어요.'
  return '수량 입력을 마치면 등록할 수 있어요.'
}

// 컬러 × 크기 조합을 만든다. 이미 있는 조합은 금액·수량을 그대로 둔다.
export function buildOptions(p) {
  const old = new Map((p.options || []).map((o) => [optionKey(o.color, o.size), o]))
  const list = []
  for (const color of p.colors || [])
    for (const size of p.sizes || []) {
      const prev = old.get(optionKey(color, size))
      list.push(
        prev || {
          id: uid('opt'),
          color,
          size,
          cost: toNum(p.cost),
          price: toNum(p.price),
          custom: false,
          min: 5,
          baseMade: 0,
          baseSold: 0,
          quantity: 0,
        },
      )
    }
  return list
}

// 기록을 합산한 값을 제품에 함께 저장해 둔다 (다른 화면이 product.stock 등을 바로 읽는다)
function syncTotals(d, productId) {
  const p = d.products.find((x) => x.id === productId)
  if (!p) return
  const s = productStats(p, d.productRecords)
  p.made = s.made
  p.sold = s.sold
  p.stock = s.stock
  p.restockAt = s.restockAt
  p.options = p.options.map((o) => ({ ...o, quantity: s.options.find((x) => x.id === o.id)?.stock ?? 0 }))
  p.updatedAt = now()
}

export function touchRecent(d, p, label) {
  d.recent = [
    { id: uid('rec'), kind: 'product', refId: p.id, title: p.name, label, link: `/products/${p.id}`, at: now() },
    ...(d.recent || []).filter((r) => !(r.kind === 'product' && r.refId === p.id)),
  ].slice(0, 20)
}

// 등록 완료: 기초 수량을 기록으로 남기고 상태를 바꾼다
export function registerProduct(id) {
  update((d) => {
    const p = d.products.find((x) => x.id === id)
    if (!p) return
    const at = now()
    d.productRecords = (d.productRecords || []).filter((r) => !(r.productId === id && r.base))
    for (const o of p.options) {
      const made = toNum(o.baseMade)
      const sold = toNum(o.baseSold)
      if (made) d.productRecords.push({ id: uid('rec'), productId: id, optionId: o.id, type: 'make', quantity: made, date: p.baseDate, memo: '기초 수량', base: true, createdAt: at, updatedAt: at })
      if (sold) d.productRecords.push({ id: uid('rec'), productId: id, optionId: o.id, type: 'sell', quantity: sold, date: null, memo: '기초 수량', base: true, createdAt: at, updatedAt: at })
    }
    p.status = 'registered'
    p.registeredAt = at
    p.step = 3
    syncTotals(d, id)
    touchRecent(d, p, '제품 등록 완료')
  })
}

// 'MMDD' 일련번호: S-1125-01
function nextCode(list, prefix, date) {
  const md = String(date || today()).slice(5, 10).replace('-', '')
  const head = `${prefix}-${md}-`
  const n = list.filter((x) => String(x || '').startsWith(head)).length + 1
  return `${head}${String(n).padStart(2, '0')}`
}

// 제작·판매·조정 기록 저장. rows: [{ optionId, quantity, unitPrice? }]  → groupId
export function saveRecords(product, type, { date, memo, rows, reason, direction, partner, payment, paid }) {
  const groupId = uid('grp')
  const saleTotal = rows.reduce((a, r) => a + r.quantity * (r.unitPrice || 0), 0)
  const paidRatio = saleTotal > 0 ? Math.min(1, toNum(paid) / saleTotal) : 0
  update((d) => {
    const at = now()
    d.productRecords = d.productRecords || []
    const codes = d.productRecords.map((r) => r.code)
    const ledgerCodes = (d.ledger || []).map((l) => l.code)
    // 일부 입금은 옵션별로 나누되, 반올림 차이는 마지막 줄에 몰아 합이 입력 금액과 같게 한다
    let paidLeft = payment === 'partial' ? Math.round(toNum(paid)) : 0
    rows.forEach((row, i) => {
      const o = product.options.find((x) => x.id === row.optionId)
      const rec = {
        id: uid('rec'),
        productId: product.id,
        optionId: row.optionId,
        type,
        quantity: type === 'adjust' ? (direction === 'down' ? -row.quantity : row.quantity) : row.quantity,
        date,
        memo: memo || '',
        groupId,
        createdAt: at,
        updatedAt: at,
      }
      if (type === 'adjust') rec.reason = reason
      if (type === 'sell') {
        const amount = row.quantity * row.unitPrice
        rec.unitPrice = row.unitPrice
        rec.partner = partner || ''
        rec.code = nextCode(codes, 'S', date)
        codes.push(rec.code)
        const ledgerId = uid('led')
        const lcode = nextCode(ledgerCodes, 'A', date)
        ledgerCodes.push(lcode)
        // 일부 입금은 입력한 금액을 옵션별 판매 금액 비율로 나눈다
        const share = i === rows.length - 1 ? paidLeft : Math.round(amount * paidRatio)
        const deposit = payment === 'paid' ? amount : payment === 'partial' ? Math.max(0, Math.min(amount, share, paidLeft)) : 0
        if (payment === 'partial') paidLeft -= deposit
        d.ledger = [
          ...(d.ledger || []),
          {
            id: ledgerId,
            code: lcode,
            projectId: product.projectId,
            type: 'sale',
            title: `${product.name} 판매`,
            amount,
            date,
            memo: [partner, memo].filter(Boolean).join(' · '),
            productId: product.id,
            optionLabel: optionLabel(o),
            quantity: row.quantity,
            recordId: rec.id,
            deposits: deposit > 0 ? [{ id: uid('dep'), amount: deposit, date, memo: '' }] : [],
            createdAt: at,
            updatedAt: at,
          },
        ]
        rec.ledgerId = ledgerId
      }
      d.productRecords.push(rec)
    })
    syncTotals(d, product.id)
    const p = d.products.find((x) => x.id === product.id)
    if (p) touchRecent(d, p, `${TYPE_LABEL[type]} 기록`)
  })
  return groupId
}

export function projectProducts(state, projectId) {
  return (state.products || []).filter((p) => p.projectId === projectId)
}

export const getProduct = (id) => getState().products.find((p) => p.id === id)

// 시각이 붙은 ISO 는 이 기기 날짜로 바꾼다
export function localDay(iso) {
  const s = String(iso || '')
  if (s.length <= 10) return s
  const x = new Date(s)
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`
}

// 오늘 / 어제 / 2026.12.05
export function relDay(iso) {
  if (!iso) return ''
  const d = localDay(iso)
  const t = today()
  if (d === t) return '오늘'
  const y = new Date(`${t}T00:00:00`)
  y.setDate(y.getDate() - 1)
  const ys = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`
  return d === ys ? '어제' : dot(d)
}

// 입금 상태: 판매 금액과 입금 합계로 정한다
export function payState(ledger) {
  if (!ledger) return { label: '미입금', paid: 0, unpaid: 0 }
  const paid = (ledger.deposits || []).reduce((a, x) => a + (Number(x.amount) || 0), 0)
  const unpaid = Math.max(0, (Number(ledger.amount) || 0) - paid)
  return { label: paid <= 0 ? '미입금' : unpaid > 0 ? '일부 입금' : '입금 완료', paid, unpaid }
}

// 수량 변동 이력: 기초 수량 이후 기록을 날짜순으로 쌓아 '반영 후 재고'(제품 전체)를 구한다. 최신이 위.
export function historyRows(product, records, ledger = []) {
  const mine = (records || []).filter(isRecordOf(product))
  const base = mine.filter((r) => r.base)
  let made = base.filter((r) => r.type === 'make').reduce((a, r) => a + r.quantity, 0)
  let sold = base.filter((r) => r.type === 'sell').reduce((a, r) => a + r.quantity, 0)
  let adjust = 0
  const rows = mine
    .filter((r) => !r.base)
    .sort((a, b) => String(a.date).localeCompare(String(b.date)) || String(a.createdAt).localeCompare(String(b.createdAt)))
    .map((r) => {
      const before = { made, sold, stock: made - sold + adjust }
      if (r.type === 'make') made += r.quantity
      if (r.type === 'sell') sold += r.quantity
      if (r.type === 'adjust') adjust += r.quantity
      const after = made - sold + adjust
      const o = product.options.find((x) => x.id === r.optionId)
      const delta = r.type === 'sell' ? -r.quantity : r.quantity
      const led = r.type === 'sell' ? ledger.find((l) => l.id === r.ledgerId || l.recordId === r.id) : null
      const pay = payState(led)
      let text = ''
      if (r.type === 'make') text = `추가 제작 ${r.quantity.toLocaleString('ko-KR')}개 · 제작 수량 ${before.made.toLocaleString('ko-KR')} → ${made.toLocaleString('ko-KR')}개`
      if (r.type === 'sell')
        text = [`판매 ${r.quantity.toLocaleString('ko-KR')}개`, `${(r.quantity * (r.unitPrice || 0)).toLocaleString('ko-KR')}원`, pay.label, r.code].filter(Boolean).join(' · ')
      if (r.type === 'adjust')
        text = `${r.reason || '조정'} ${Math.abs(r.quantity).toLocaleString('ko-KR')}개 ${r.quantity < 0 ? '감소' : '증가'} · 재고 ${before.stock.toLocaleString('ko-KR')} → ${after.toLocaleString('ko-KR')}개`
      return { rec: r, option: o, label: optionLabel(o), delta, after, text, ledger: led, pay }
    })
  return rows.reverse()
}

export const signed = (n) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n).toLocaleString('ko-KR')}개`

// 기초 수량 한 줄
export function baseLine(product, records) {
  const s = productStats(product, records)
  return `${dot(product.baseDate)} · 제작 ${s.baseMade.toLocaleString('ko-KR')}개 / 기존 판매 ${s.baseSold.toLocaleString('ko-KR')}개 / 재고 ${(s.baseMade - s.baseSold).toLocaleString('ko-KR')}개`
}

// '제작 100 − 판매 20 + 조정 0'
export function stockFormula(s, { always = true } = {}) {
  const head = `제작 ${s.made.toLocaleString('ko-KR')} − 판매 ${s.sold.toLocaleString('ko-KR')}`
  if (!always && !s.adjust) return head
  return `${head} ${s.adjust < 0 ? '−' : '+'} 조정 ${Math.abs(s.adjust).toLocaleString('ko-KR')}`
}
