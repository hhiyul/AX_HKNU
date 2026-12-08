// 문서 검토의 '원본 정보 차이'와 '일정·금액 불일치' 판단 기준. 화면·브라우저에 의존하지 않는다(front/tests에서 검사).
//
// 원본 정보 차이(diff): 문서에 적은 값이 지금 제품 정보와 다를 때
//   - 리워드 구성 제품의 금액이 지금 옵션 판매가와 다름(문서에서 '이 금액 유지'를 고른 것은 제외)
//   - 리워드 구성 제품이 지워졌거나 옵션이 없어짐
//   - 소재·규격(제작 과정)에 제품 정보의 소재(제작 과정) 낱말이 하나도 없음
// 일정·금액 불일치(money): 문서 안의 숫자·날짜끼리, 또는 연결한 할 일과 맞지 않을 때
//   - 펀딩 목표금액이 예상 비용 합계보다 적음
//   - 할인율이 100%를 넘거나, 할인 금액이 리워드 구성 금액보다 큼
//   - 배송·운영 일정의 예정일이 앞 단계보다 빠름, '확정'인데 예정일이 없음
//   - 이 문서에서 만든 할 일 중 날짜가 지났는데 끝내지 않은 것
// 결과: [{ cat: 'diff' | 'money', step: 단계키, text }]

const won = (n) => `${Math.round(Number(n) || 0).toLocaleString('ko-KR')}원`

// '1,200,000원', '120만원', '1억 2천만' → 숫자. 숫자가 없으면 null
export function parseMoney(v) {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null
  const s = String(v ?? '').replace(/[\s,]/g, '')
  if (!/\d/.test(s)) return null
  let total = 0
  let rest = s
  const unit = (re, mul) => {
    const m = rest.match(re)
    if (m) {
      total += Number(m[1] || 1) * mul
      rest = rest.replace(m[0], '')
    }
  }
  unit(/(\d+(?:\.\d+)?)억/, 1e8)
  unit(/(\d+(?:\.\d+)?)천만/, 1e7)
  unit(/(\d+(?:\.\d+)?)백만/, 1e6)
  unit(/(\d+(?:\.\d+)?)만/, 1e4)
  unit(/(\d+(?:\.\d+)?)천/, 1e3)
  const plain = rest.match(/\d+(?:\.\d+)?/)
  if (plain) total += Number(plain[0])
  return Math.round(total)
}

// '2026-12-20', '2026.12.20', '12/20', '12월 20일' → 'YYYY-MM-DD'. 모르면 null
export function parseDay(v, year = new Date().getFullYear()) {
  const s = String(v ?? '')
  const p = (n) => String(n).padStart(2, '0')
  let m = s.match(/(\d{4})\s*[.\-/년]\s*(\d{1,2})\s*[.\-/월]\s*(\d{1,2})/)
  if (m) return `${m[1]}-${p(m[2])}-${p(m[3])}`
  m = s.match(/(\d{1,2})\s*[./월]\s*(\d{1,2})\s*일?/)
  if (m && Number(m[1]) <= 12 && Number(m[2]) <= 31) return `${year}-${p(m[1])}-${p(m[2])}`
  return null
}

const words = (s) =>
  String(s || '')
    .split(/[\s,·/()+&]+|및|그리고/)
    .map((w) => w.replace(/[.\-:;]+$/g, '').trim())
    .filter((w) => w.length >= 2 || /[가-힣]/.test(w))

// 제품 값의 낱말이 문서 글에 하나라도 있으면 같은 내용으로 본다
function mentions(docText, productText) {
  const ws = words(productText)
  if (!ws.length) return true
  const t = String(docText || '').replace(/\s+/g, '')
  return ws.some((w) => t.includes(w.replace(/\s+/g, '')))
}

const rewardsOf = (doc) => {
  const r = doc?.steps?.rewards
  return [r, ...(r?.extras || [])].filter(Boolean)
}

function rewardTotal(rw) {
  return (rw.items || []).reduce((a, it) => a + (Number(it.price) || 0) * (Number(it.qty) || 1), 0)
}

// stepLabels: { 단계 이름: 단계키 } (할 일의 source.section → 단계)
export function consistency(doc, { products = [], tasks = [], today, stepLabels = {} } = {}) {
  const out = []
  const push = (cat, step, text) => out.push({ cat, step, text })
  const steps = doc?.steps || {}
  const day = today || new Date().toISOString().slice(0, 10)
  const year = Number(day.slice(0, 4))

  // ── 리워드: 금액·구성 제품 ──
  rewardsOf(doc).forEach((rw, i) => {
    const name = rw.name?.trim() || `리워드 ${i + 1}`
    for (const it of rw.items || []) {
      if (!it.productId) continue
      const p = products.find((x) => x.id === it.productId)
      const o = p?.options?.find((x) => x.id === it.optionId)
      if (!p || (it.optionId && !o)) {
        push('diff', 'rewards', `${name}의 구성 제품 '${it.label || '제품'}'을 제품 목록에서 찾을 수 없어요.`)
        continue
      }
      const now = o ? o.price : p.price
      if (now == null || it.price == null || Number(now) === Number(it.price)) continue
      if (doc.keepPrices?.[it.optionId] === Number(now)) continue
      push('diff', 'rewards', `${name}의 '${it.label || p.name}' 금액 ${won(it.price)}이 지금 판매가 ${won(now)}와 달라요.`)
    }
    const d = parseMoney(rw.discount)
    if (d != null && d > 0) {
      const total = rewardTotal(rw)
      if ((rw.discountType || '할인율') === '할인율' && d > 100) push('money', 'rewards', `${name}의 할인율 ${d}%가 100%를 넘어요.`)
      else if (rw.discountType === '할인 금액' && total > 0 && d > total) push('money', 'rewards', `${name}의 할인 금액 ${won(d)}이 구성 금액 ${won(total)}보다 커요.`)
    }
  })

  // ── 소재·제작 과정: 제품 정보와 비교 ──
  const picked = products.filter((p) => (doc?.productIds || []).includes(p.id))
  const specs = steps.specs?.material
  if (typeof specs === 'string' && specs.trim()) {
    for (const p of picked) {
      if (p.material?.trim() && !mentions(specs, p.material)) push('diff', 'specs', `소재·규격에 '${p.name}' 제품 정보의 소재(${p.material.trim()})가 없어요.`)
    }
  }
  const process = steps.background?.process
  if (typeof process === 'string' && process.trim()) {
    for (const p of picked) {
      if (p.process?.trim() && !mentions(process, p.process)) push('diff', 'background', `제작 과정이 '${p.name}' 제품 정보의 제작 과정과 달라요.`)
    }
  }

  // ── 예산: 목표금액 < 비용 합계 ──
  const budget = steps.budget
  if (budget) {
    const goal = parseMoney(budget.goal)
    const sum = (budget.rows || []).reduce((a, r) => a + (parseMoney(r.cost) || 0), 0)
    if (goal != null && goal > 0 && sum > 0 && goal < sum) push('money', 'budget', `펀딩 목표금액 ${won(goal)}이 예상 비용 합계 ${won(sum)}보다 적어요.`)
  }

  // ── 일정: 단계 순서·확정 표시 ──
  const shipping = steps.shipping?.rows || []
  let prev = null
  for (const r of shipping) {
    const d = parseDay(r.date, year)
    if (r.value === '확정' && !d) push('money', 'shipping', `${r.item || '일정'}을 확정으로 표시했지만 예정일이 없어요.`)
    if (d && prev && d < prev.d) push('money', 'shipping', `${r.item || '다음 단계'} 예정일(${d})이 앞 단계 ${prev.item || ''}(${prev.d})보다 빨라요.`)
    if (d) prev = { d, item: r.item }
  }

  // ── 이 문서에서 만든 할 일: 날짜가 지났는데 끝내지 않음 ──
  for (const t of tasks) {
    if (t.deletedAt || t.source?.kind !== 'doc' || t.source?.id !== doc?.id) continue
    if (t.status === 'done' || !t.date || t.date >= day) continue
    const step = stepLabels[t.source?.section] || null
    push('money', step, `연결한 할 일 '${t.title}'의 날짜(${t.date})가 지났어요.`)
  }
  return out
}
