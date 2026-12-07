// 오른쪽 'AI 어시'의 예시 답변 (Figma 08 AI & IMAGE ASSISTANCE 문구). 실제 AI는 부르지 않는다.
const simulateAi = (ms) => new Promise((r) => setTimeout(r, ms))

// 단계별 수정안: '단계키.항목키' → 글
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

// 수정안을 넣을 항목: 수정안이 있는 글 항목, 없으면 첫 글 항목
export function aiTarget(step) {
  const texts = (step?.fields || []).filter((f) => f.type === 'text' || f.type === 'textarea')
  return texts.find((f) => PROPOSALS[`${step.key}.${f.key}`]) || texts.find((f) => f.type === 'textarea') || texts[0] || null
}

export function proposalFor(step, field, current) {
  return PROPOSALS[`${step.key}.${field?.key}`] || (typeof current === 'string' ? current.trim() : '')
}

// 요청 → 답변 (지연 후)
export async function askAi(step) {
  await simulateAi(900)
  return {
    role: 'assistant',
    text: `${step.label} 내용을 정리했어요. 수정안을 비교한 뒤 반영해 주세요.`,
    refs: '참고 · 제품 정보·브랜드 소개',
  }
}
