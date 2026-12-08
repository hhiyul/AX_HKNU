// 문서 작성 단계(펀딩·스토리·프로젝트/브랜드 사업계획서 각 8단계) 데이터와 본문 변환
// 화면 단계는 백엔드 항목(F01~F08, B01~B08)에 하나씩 대응한다. 필수·선택은 백엔드 항목 기준과 같게 맞췄다.
// 여러 입력칸은 백엔드에 글 하나로 저장한다: "[라벨]\n값" 블록, 표는 "칸 | 칸 | 칸" 줄.

/* ── 금액·수량 ── */
export const num = (v) => Number(String(v ?? '').replace(/[^\d.]/g, '')) || 0
export const wonText = (n) => `${Math.round(n).toLocaleString('ko-KR')}원`

/* ── 입력칸 정의 도우미 ── */
const area = (label, placeholder, more = {}) => ({ kind: 'area', label, placeholder, required: true, ...more })
const line = (label, placeholder, more = {}) => ({ kind: 'line', label, placeholder, required: true, ...more })

// 표: cols[0]은 항목 이름(기본 행은 고정, 추가한 행은 입력), calc가 있으면 마지막 칸은 자동 계산
const table = (label, cols, rows, more = {}) => ({ kind: 'table', label, cols, rows, ...more })
const times = (r) => (num(r[1]) && num(r[2]) ? wonText(num(r[1]) * num(r[2])) : '')

const productRows = (ctx) =>
  ctx.products.flatMap((p) => {
    const opts = (p.options || []).filter((o) => o.name || o.color || o.size)
    const label = (o) => `${p.name} · ${[o.color, o.size, o.name].filter(Boolean).join('/') || '기본'}`
    const price = (o) => (o?.sale_price ?? p.sale_price) != null ? wonText(o?.sale_price ?? p.sale_price) : ''
    return opts.length ? opts.slice(0, 3).map((o) => [label(o), price(o), '1개', '']) : [[`${p.name} · 기본`, price(), '1개', '']]
  })

/* ── 요약 상자(자동 계산) ── */
function rewardSummary(v) {
  const base = (v['구성'] || []).reduce((s, r) => s + num(times(r)), 0)
  const rate = num(v['할인율'])
  const off = v['할인 방식'] === '할인 금액' ? rate : Math.round((base * rate) / 100)
  return [`기본가 합계 ${wonText(base)} − 할인 ${wonText(off)}`, `최종 펀딩 가격 ${wonText(Math.max(0, base - off))}`, '제품의 기본 판매가는 유지하고 이 리워드에만 적용해요.']
}
function planSummary(v) {
  const sales = (v['예상 매출'] || []).reduce((s, r) => s + num(times(r)), 0)
  const cost = (v['예상 비용'] || []).reduce((s, r) => s + num(r[3]), 0)
  return [`예상 매출 ${wonText(sales)}`, `예상 비용 ${wonText(cost)}`, '기간: 현재 프로젝트 / 판매가 × 수량 = 예상 매출 · 순이익과 달라요.']
}

/* ── 펀딩 단계 ── */
const FUNDING = {
  photo: {
    sid: 'F02', label: '사진', ai: '사진', photo: true, heading: '대표 이미지와 사용 장면',
    desc: '대표 컷과 디테일을 확인하세요. 착용·사용 사진을 추가하면 크기와 사용 모습을 더 잘 전할 수 있어요.',
    fields: [line('이미지 설명', '칠보 장식의 색과 은 체인의 형태를 보여주는 대표 사진이에요.')],
  },
  intro: {
    sid: 'F01', label: '제품 소개', name: '제품 소개', facts: true,
    desc: '선택한 제품의 사실을 바탕으로, 무엇이고 어떤 점이 좋은지 한눈에 소개하세요.',
    fields: [area('제품 한 줄 소개', '프로젝트를 시작한 배경과 소개를 작성해주세요.', { help: '기록된 사실을 참고하되, 설명 글은 직접 확인해 작성해요.' })],
  },
  spec: {
    sid: 'F04', label: '특징·규격', name: '특징·규격',
    desc: '소재·크기·색·사용 장면을 구체적으로 적고 선택 기준을 정리하세요.',
    fields: [
      line('소재·규격', '칠보 장식·은 체인 / 팔찌 S·M, 목걸이 45cm'),
      line('컬러·구성', '레드·블루 / 팔찌·목걸이'),
      area('제품의 특징과 사용 장면', '직접 색을 입힌 칠보 장식으로 일상의 옷차림에 색을 더합니다.'),
    ],
  },
  reward: {
    sid: 'F05', label: '리워드 구성', name: '리워드 구성',
    desc: '제품·옵션과 포함 개수를 조합하고 할인 후 펀딩 가격을 정하세요.',
    fields: [
      line('리워드명', '팔찌 2개 + 목걸이 1개 세트'),
      table('구성', ['제품·옵션', '기본 판매가', '포함 수량', '기본가 합계'], productRows, { calc: times, add: '구성 제품 추가' }),
      { kind: 'trio', items: [line('할인 방식', '할인율', { required: false, options: ['할인율', '할인 금액'] }), line('할인율', '10%', { required: false }), line('제공 수량', '30세트')] },
      { kind: 'summary', label: '펀딩 가격', lines: rewardSummary },
    ],
  },
  story: {
    sid: 'F03', label: '만든 배경', name: '만든 배경', optional: true,
    desc: '어떤 계기에서 시작했고 무엇을 전하고 싶었나요? 실제 경험과 작업 과정을 들려주세요.',
    fields: [area('제작 의도와 배경', '매일 사용할 수 있는 작은 장신구로 칠보의 색을 전하고 싶었습니다.'), line('제작 과정', '도안 → 채색·소성 → 체인 조립 → 검수·포장')],
  },
  budget: {
    sid: 'F07', label: '예산', name: '예산', optional: true,
    desc: '예상 비용과 산출 근거를 항목별로 확인하세요.',
    fields: [
      line('펀딩 목표금액', '5,000,000원', { required: false }),
      table('비용', ['비용 항목', '산출 기준', '기준 단위', '예상 비용'], () => [['제품 제작비', '', '', ''], ['포장재', '', '', ''], ['배송비', '', '', '']], { add: '비용 항목 추가' }),
      area('산출 근거와 확인 내용', '선택한 제품 원가와 견적 자료를 참고해 비용을 확인합니다.', { required: false, help: '예산은 실제 입출금 내역과 구분해요.' }),
    ],
    refs: '참고 · 제품 원가 · 공방 견적서',
  },
  ship: {
    sid: 'F06', label: '제작·배송', name: '제작·배송',
    desc: '단계별 일정과 확인할 조건을 적고 실행할 일을 연결하세요.',
    fields: [
      table('단계', ['단계', '담당·확인처', '예정일', '확정 여부'], () => [['제작', '', '', ''], ['검수', '', '', ''], ['포장·발송', '', '', '']], { add: '단계 추가' }),
      area('제작·배송 조건', '확인한 제작 수량과 발송 조건을 기록해주세요.', { help: '미확정 정보가 남으면 문서를 완료할 수 없어요.' }),
    ],
    taskAction: '확인할 일을 할 일로 정리',
    refs: '참고 · 제작 기록 · 포장재 납기 기록',
  },
  notice: {
    sid: 'F08', label: '안내', name: '안내',
    desc: '변동 가능한 조건과 대응 방법을 확인하세요.',
    fields: [
      area('확인한 위험과 대응', '제작·배송 과정에서 변동 가능한 조건과 대응 방법을 작성해주세요.', { help: '확인되지 않은 내용을 사실처럼 기재하지 않도록 검토해요.' }),
      area('후원자 안내', '진행 상황과 변경 사항을 알릴 방법을 작성해주세요.'),
    ],
  },
}
const PRODUCT_ORDER = ['photo', 'intro', 'spec', 'reward', 'story', 'budget', 'ship', 'notice']
const STORY_ORDER = ['story', 'intro', 'photo', 'spec', 'reward', 'budget', 'ship', 'notice']

/* ── 사업계획서 단계 ── */
const PLAN = [
  { sid: 'B01', label: '사업 요약', name: '사업 요약', desc: '누구에게 무엇을 제공하고, 이번 계획에서 무엇을 확인할까요?', fields: [area('사업 개요', '칠보 제품을 개발하고 펀딩과 온라인 채널로 고객 반응을 확인합니다.'), area('사업의 목표', '제품의 제작·판매 과정을 정리하고 다음 운영에 활용합니다.')] },
  { sid: 'B02', label: '고객', name: '고객과 문제', desc: '고객이 제품을 고르는 상황과 필요한 가치를 구체적으로 적어주세요.', fields: [area('주요 고객', '자신의 취향을 표현할 장신구를 찾는 고객'), area('고객의 필요와 문제', '제품 선택 상황과 필요한 가치를 구체적으로 작성합니다.')] },
  { sid: 'B04', label: '시장·근거', name: '시장·근거', desc: '비교한 제품과 조사 자료의 출처·확인 시점을 함께 기록해요.', fields: [area('시장·기회', '대상 시장과 판매 기회를 자료를 바탕으로 작성합니다.'), area('근거 자료·출처·조사 시점', '자료명과 출처, 확인한 시점을 입력하세요.')] },
  { sid: 'B03', label: '제품·실행', name: '제품·실현 방법', desc: '제품의 차이와 실제 제작할 방법·가능한 범위를 설명해요.', fields: [area('제품 설명', '제품의 소재, 규격과 구성을 소개합니다.'), area('차별점', '직접 색을 입힌 장식과 제작 경험을 설명합니다.')] },
  { sid: 'B06', label: '판매·홍보', name: '판매·고객 접점', desc: '고객에게 알리는 곳과 구매로 이어지는 경로를 정리해요.', fields: [area('판매 채널', '펀딩·온라인 판매'), area('홍보 실행 계획', '제품 소개글·이미지를 준비하고 게시할 일을 연결합니다.')] },
  {
    sid: 'B05', label: '수익·비용', name: '매출·비용 가정', desc: '단위: 원·개 / 아래 금액은 계획 가정이며 실제 정산과 구분해요.',
    fields: [
      table('예상 매출', ['예상 매출 항목', '판매가 가정', '수량 가정', '금액'], (ctx) => ctx.products.map((p) => [p.name, p.sale_price != null ? wonText(p.sale_price) : '', '', '']), { calc: times, add: '매출 항목 추가' }),
      table('예상 비용', ['비용 항목', '산출 기준', '기준', '예상 비용'], () => [['제품 제작원가', '원가×수량', '제품별', ''], ['운영비', '운영 예산', '1회', '']], { add: '비용 항목 추가' }),
      { kind: 'summary', label: '매출·비용 요약', lines: planSummary },
      area('원가·비용 근거', '원가와 비용을 어떤 자료로 확인했는지 작성해주세요.'),
    ],
  },
  { sid: 'B07', label: '실행 일정', name: '실행 일정', desc: '단계별 산출물과 완료 기준을 적고, 날짜가 없는 일은 미정으로 남겨요.', fields: [area('추진 일정', '자료 확인 → 문서 검토 → 펀딩 준비 → 홍보 실행'), area('단계별 확인 기준', '각 단계에 필요한 자료와 완료 기준을 작성합니다.')] },
  { sid: 'B08', label: '운영·검증', name: '운영·역량·검증', desc: '누가 무엇을 맡는지, 가능한 작업과 도움이 필요한 일을 정리해요.', fields: [area('운영 방법·역할', '제작·판매·홍보·재고 확인의 담당과 방법을 작성합니다.'), area('검증·기록 방법', '고객 반응과 판매 기록을 어떤 방식으로 확인할지 작성합니다.')] },
]

/* 문서 종류·흐름에 맞는 8단계. code는 화면에 보이는 순서 번호(F01·B01…). */
export function stepsFor(templateId, flow) {
  if (templateId === 'business_plan') return PLAN.map((s, i) => ({ ...s, key: s.sid, tab: s.label, heading: undefined, code: `B0${i + 1}` }))
  const order = flow === 'story' ? STORY_ORDER : PRODUCT_ORDER
  return order.map((k, i) => {
    const s = FUNDING[k]
    const heading = flow === 'story' && k === 'story' ? '만들게 된 배경' : s.heading
    // 제품 중심 흐름은 선택 단계 탭에 '· 선택'을 붙인다(피그마 기준)
    return { ...s, key: k, heading, code: `F0${i + 1}`, tab: s.optional && flow !== 'story' ? `${s.label} · 선택` : s.label }
  })
}

// 백엔드 항목 제목 → 화면 단계 이름(미리보기·검토에서 같은 이름으로 보이게)
export function labelOf(templateId, sectionId) {
  const all = templateId === 'business_plan' ? PLAN : Object.values(FUNDING)
  return all.find((s) => s.sid === sectionId)?.label
}

/* ── 본문 ↔ 입력칸 ── */
const flatFields = (step) => step.fields.flatMap((f) => (f.kind === 'trio' ? f.items : [f]))
const inputFields = (step) => flatFields(step).filter((f) => f.kind !== 'summary')

export function emptyValues(step, ctx) {
  return Object.fromEntries(inputFields(step).map((f) => [f.label, f.kind === 'table' ? f.rows(ctx) : f.options ? f.options[0] : '']))
}

const rowLine = (f, r) => (f.calc ? [...r.slice(0, -1), f.calc(r)] : r).map((c) => String(c ?? '').trim()).join(' | ')

export function compose(step, v) {
  const fields = inputFields(step)
  if (fields.length === 1 && fields[0].kind !== 'table') return (v[fields[0].label] || '').trim()
  const blocks = flatFields(step).map((f) => {
    if (f.kind === 'summary') return `[${f.label}]\n${f.lines(v).slice(0, 2).join('\n')}`
    if (f.kind === 'table') {
      const rows = (v[f.label] || []).filter((r) => r.slice(1).some((c) => String(c).trim()))
      return rows.length ? `[${f.label}]\n${[f.cols, ...rows].map((r, i) => (i ? rowLine(f, r) : r.join(' | '))).join('\n')}` : ''
    }
    const text = (v[f.label] || '').trim()
    return text ? `[${f.label}]\n${text}` : ''
  })
  // 입력이 하나도 없으면 빈 글(요약 상자만 있는 글은 저장하지 않는다)
  return fields.some((f) => f.kind !== 'table' && !f.options && (v[f.label] || '').trim()) ? blocks.filter(Boolean).join('\n\n') : ''
}

export function parse(step, text, ctx) {
  const base = emptyValues(step, ctx)
  const fields = inputFields(step)
  const src = (text || '').trim()
  if (!src) return base
  const first = fields.find((f) => f.kind === 'area') || fields[0]
  if (fields.length === 1 || !/^\[[^\]\n]+\]$/m.test(src)) return { ...base, [first.label]: src }
  const out = { ...base }
  for (const part of src.split(/^(?=\[[^\]\n]+\]$)/m)) {
    const [head, ...rest] = part.split('\n')
    const f = fields.find((x) => `[${x.label}]` === head.trim())
    if (!f) continue
    const body = rest.join('\n').trim()
    out[f.label] = f.kind === 'table' ? body.split('\n').slice(1).map((l) => l.split(' | ')).map((r) => f.cols.map((_, i) => r[i] ?? '')) : body
  }
  return out
}

// 표에서 아직 정해지지 않은 칸(미정·미확정·빈 칸)이 있는 행 이름 — 할 일 후보
export function openRows(step, v) {
  const t = step.fields.find((f) => f.kind === 'table')
  if (!t) return []
  return (v[t.label] || []).filter((r) => r.slice(1).some((c) => !String(c).trim() || /미정|미확정/.test(c))).map((r) => r[0]).filter(Boolean)
}
