// 오른쪽 'AI 어시': 선택 항목(단계의 글 칸 하나)의 수정안을 서버 AI(/projects/:id/ai/suggest)에서 받는다.
// demo 모드(VITE_DATA_MODE=demo)에서만 아래 Figma 예시 답변(08 AI & IMAGE ASSISTANCE 문구)을 쓴다.
import { aiSuggest } from '../../api/ai.js'
import { DOC_KINDS } from '../../data/docSteps.js'

// 단계별 예시 수정안: '단계키.항목키' → 글 (demo 모드 전용)
const PROPOSALS = {
  'intro.intro':
    '칠보의 색을 일상의 장신구로 전하는 팔찌와 목걸이를 소개합니다. 이번 펀딩에서는 제품 구성과 제작·판매 과정을 확인하고 고객 반응을 다음 작업에 활용하려 합니다.',
  'photos.caption': '칠보 장식의 색과 은 체인의 형태를 보여주는 대표 사진이에요.',
  'specs.features': '직접 색을 입힌 칠보 장식으로 일상의 옷차림에 색을 더합니다.',
  'background.intent': '매일 사용할 수 있는 작은 장신구로 칠보의 색을 전하고 싶었습니다.',
  'budget.basis': '선택한 제품 원가와 견적 자료를 참고해 비용을 확인합니다.',
  'rewards.name': '팔찌 2개 + 목걸이 1개 세트',
  'summary.overview': '칠보 제품을 개발하고 펀딩과 온라인 채널로 고객 반응을 확인합니다.',
  'customer.customer': '자신의 취향을 표현할 장신구를 찾는 고객',
  'market.market': '대상 시장과 판매 기회를 자료를 바탕으로 작성합니다.',
  'product.description': '칠보 컬러 팔찌·미니 목걸이의 소재, 규격과 구성을 소개합니다.',
  'sales.channels': '펀딩·온라인 판매',
  'timeline.plan': '자료 확인 → 문서 검토 → 펀딩 준비 → 홍보 실행',
  'ops.roles': '제작·판매·홍보·재고 확인의 담당과 방법을 작성합니다.',
}

const isText = (f) => f.type === 'text' || f.type === 'textarea'

// 수정안을 넣을 항목: 수정안이 있는 글 항목, 없으면 첫 여러 줄 항목, 없으면 첫 글 항목
export function aiTarget(step) {
  const texts = (step?.fields || []).filter(isText)
  return texts.find((f) => PROPOSALS[`${step.key}.${f.key}`]) || texts.find((f) => f.type === 'textarea') || texts[0] || null
}

export function proposalFor(step, field, current) {
  return PROPOSALS[`${step.key}.${field?.key}`] || (typeof current === 'string' ? current.trim() : '')
}

// 같은 단계의 다른 칸, 문서 제목·종류, 선택한 제품 정보 → 근거 줄
function contextOf({ step, target, value, doc, products }) {
  const lines = [
    { label: '문서', value: `${DOC_KINDS[doc?.kind]?.label || '문서'} · ${doc?.title || ''}` },
    { label: '단계', value: step.label },
  ]
  for (const f of step.fields || []) {
    if (f.key === target?.key || !isText(f)) continue
    const v = value?.[f.key]
    if (typeof v === 'string' && v.trim()) lines.push({ label: f.label, value: v })
  }
  for (const p of (products || []).slice(0, 4)) {
    const opts = (p.options || []).map((o) => [o.color, o.size, o.price != null ? `${o.price}원` : ''].filter(Boolean).join(' ')).filter(Boolean)
    lines.push({
      label: `제품 · ${p.name}`,
      value: [p.summary, p.material && `소재: ${p.material}`, p.process && `제작 과정: ${p.process}`, p.price != null && `기본 판매가: ${p.price}원`, opts.length && `옵션: ${opts.join(', ')}`]
        .filter(Boolean)
        .join(' / '),
    })
  }
  return lines
}

// 요청 → 답변. 답변의 proposal이 수정안 비교 창에 들어간다.
export async function askAi({ step, target, value, doc, products, request }) {
  const current = typeof value?.[target?.key] === 'string' ? value[target.key] : ''
  const r = await aiSuggest({
    projectId: doc?.projectId,
    kind: 'doc',
    field: `${step.label} · ${target?.label || '내용'}`,
    text: current,
    request,
    context: contextOf({ step, target, value, doc, products }),
    fallback: () => proposalFor(step, target, current),
  })
  const names = (products || []).map((p) => p.name).filter(Boolean)
  return {
    role: 'assistant',
    text: `${target?.label || step.label} 수정안을 만들었어요. 수정안을 비교한 뒤 반영해 주세요.`,
    refs: `참고 · ${names.length ? `${names.slice(0, 2).join('·')} 제품 정보 · ` : ''}브랜드 소개 · 같은 단계의 입력값`,
    proposal: r.text,
  }
}
