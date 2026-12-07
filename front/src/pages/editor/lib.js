// 문서 작성 화면에서 함께 쓰는 계산·문구
import { DOC_KINDS, DOC_STEPS, stepDone } from '../../data/docSteps.js'

export const stepsOf = (kind) => DOC_STEPS[kind] || []
export const isPlan = (kind) => DOC_KINDS[kind]?.group === '사업계획서'
export const isFunding = (kind) => DOC_KINDS[kind]?.group === '펀딩'

// 단계 탭 이름: 제목에 '(선택)'이 붙은 단계는 ' · 선택'
export const tabLabel = (s, i) => `${i + 1}. ${s.label}${/\(선택\)/.test(s.title || '') ? ' · 선택' : ''}`

// 'F04 · 리워드 구성' → 'F04 리워드 구성' (코드가 없으면 null)
export function stepCode(s) {
  const m = /^([A-Z]\d{2}) · (.+?)(\s*\(선택\))?$/.exec(s?.title || '')
  return m ? `${m[1]} ${m[2]}` : null
}

// 제목 줄 아래: 칠보 팔찌 컬렉션 · 펀딩용 · 제품 중심 / 브랜드 전체 · 사업계획서
export function docSubtitle(doc, project) {
  const scope = doc.projectId ? project?.name || '프로젝트' : '브랜드 전체'
  if (doc.kind === 'funding') return `${scope} · 펀딩용 · 제품 중심`
  if (doc.kind === 'story') return `${scope} · 펀딩용 · 스토리 중심`
  return `${scope} · ${DOC_KINDS[doc.kind]?.group || '문서'}`
}

// 머리 오른쪽 진행: 작성하고 직접 확인(항목 저장)한 단계 수. 펀딩은 '작성 완료', 사업계획서는 '확인 완료'
export function headProgress(doc) {
  const steps = stepsOf(doc.kind)
  const n = steps.filter((s) => doc.review?.[s.key] && stepDone(doc, s.key)).length
  return { label: isPlan(doc.kind) ? '확인 완료' : '작성 완료', n, total: steps.length }
}

// 값 비었는지
export const empty = (v) => v == null || (typeof v === 'string' ? !v.trim() : Array.isArray(v) ? v.length === 0 : false)

// 숫자만 남기기 (30,000원 → 30000)
export const digits = (v) => {
  const s = String(v ?? '').replace(/[^\d]/g, '')
  return s ? Number(s) : ''
}

// 리워드 하나의 계산: 기본가 합계, 할인, 최종 가격
export function rewardPrice(r) {
  const base = (r?.items || []).reduce((a, it) => a + (Number(it.price) || 0) * (Number(it.qty) || 0), 0)
  const d = Number(String(r?.discount ?? '').replace(/[^\d.]/g, '')) || 0
  const off = r?.discountType === '할인 금액' ? Math.min(d, base) : Math.round((base * Math.min(d, 100)) / 100)
  return { base, off, final: base - off }
}

// 제품에서 가져온 사실 (제품 소개 단계 위쪽)
export function factsOf(products) {
  if (!products.length) return null
  const mats = [...new Set(products.map((p) => p.material).filter(Boolean))].map((m) => m.replaceAll(' · ', '·'))
  const sizes = products
    .filter((p) => (p.sizes || []).length)
    .map((p) => `${p.category || p.name}: ${p.sizes.map((s) => s.replace(' · 둘레 ', ' ')).join('·')}`)
  return {
    title: products.map((p) => p.name).join(' · '),
    line: [mats.length ? `소재: ${mats.join('·')}` : null, ...sizes].filter(Boolean).join(' / '),
  }
}

// 옵션 이름: 레드/S
export const optionName = (o) => [o.color, String(o.size || '').split(' ')[0]].filter((x) => x && x !== '단일').join('/') || '기본'

// 문서에 남은 금액과 지금 제품 정보가 다른 리워드 구성 제품 찾기
export function priceChanges(doc, products) {
  const r = doc.steps?.rewards
  const all = [r, ...(r?.extras || [])].filter(Boolean)
  const out = []
  for (const rw of all) {
    for (const it of rw.items || []) {
      if (!it.productId || !it.optionId) continue
      const p = products.find((x) => x.id === it.productId)
      const o = p?.options?.find((x) => x.id === it.optionId)
      if (!o || Number(o.price) === Number(it.price)) continue
      if (doc.keepPrices?.[it.optionId] === Number(o.price)) continue
      out.push({ item: it, product: p, option: o })
    }
  }
  return out
}

// 이미지 편집값 → 화면에 보이는 모양
export const ADJUST = [
  { key: 'exposure', label: '노출' },
  { key: 'contrast', label: '대비' },
  { key: 'saturation', label: '채도' },
  { key: 'temperature', label: '색온도' },
]
export const ADVANCED = [
  { key: 'highlight', label: '하이라이트' },
  { key: 'shadow', label: '그림자' },
  { key: 'hue', label: '색조' },
  { key: 'lightness', label: '명도' },
]
export function imageFilter(e = {}) {
  const v = (k) => Number(e[k]) || 0
  const parts = [
    `brightness(${1 + v('exposure') / 100 + v('lightness') / 200 + v('highlight') / 400})`,
    `contrast(${1 + v('contrast') / 100 - v('shadow') / 400})`,
    `saturate(${1 + v('saturation') / 100})`,
  ]
  if (v('temperature') > 0) parts.push(`sepia(${v('temperature') / 250})`)
  if (v('temperature') < 0) parts.push(`hue-rotate(${v('temperature') / 5}deg)`)
  if (v('hue')) parts.push(`hue-rotate(${v('hue') * 1.8}deg)`)
  if (e.filter === 'warm') parts.push('sepia(0.25) saturate(1.15)')
  if (e.filter === 'mono') parts.push('grayscale(1)')
  return parts.join(' ')
}
export function imageStyle(e = {}) {
  return {
    filter: imageFilter(e),
    transform: e.rotate ? `rotate(${e.rotate}deg)` : undefined,
  }
}
export const ratioCss = (r) => (r === '1:1' ? '1 / 1' : r === '4:3' ? '4 / 3' : undefined)
