// 문서 종류와 작성 단계 (Figma 06 / 06A / 07). 문서 작성(editor) 섹션이 각 단계의 입력 항목(fields)을 채운다.
// 검토·미리보기 화면은 이 정의로 진행 상황과 본문을 그린다.
export const DOC_KINDS = {
  funding: { label: '펀딩 상세페이지', group: '펀딩', short: '펀딩' },
  story: { label: '펀딩 스토리', group: '펀딩', short: '스토리' },
  projectPlan: { label: '프로젝트 사업계획서', group: '사업계획서', short: '사업계획서' },
  brandPlan: { label: '브랜드 사업계획서', group: '사업계획서', short: '브랜드 사업계획서' },
  sns: { label: 'SNS 글', group: 'SNS 글', short: 'SNS' },
}

// required: 완료 전에 꼭 써야 하는 단계.
// fields: [{ key, label, type, required, placeholder, hint }]
//   type: 'text'(한 줄) | 'textarea'(여러 줄) | 'images'(doc.images 사용) | 'rewards'(구성 제품 표) | 'extras'(추가 리워드)
//         | 'table'(표: columns = [{ key, label, money? }], rows 기본 행 = defaults) | 'select'(options)
// 값은 doc.steps[단계키][필드키] 에 둔다. 표는 행 배열({ id, ...열 값 }), 금액 열은 원 단위 숫자.
const OPT = '입력하지 않아도 문서를 완료할 수 있어요.'

const photos = (title, desc) => ({
  key: 'photos',
  label: '사진',
  required: true,
  title,
  desc,
  fields: [
    { key: 'images', label: '이미지', type: 'images', required: true },
    { key: 'caption', label: '이미지 설명', type: 'text', required: true },
  ],
})

const intro = (title, desc, label) => ({
  key: 'intro',
  label: '제품 소개',
  required: true,
  title,
  desc,
  facts: true,
  fields: [
    {
      key: 'intro',
      label,
      type: 'textarea',
      required: true,
      placeholder: '프로젝트를 시작한 배경과 소개를 작성해주세요.',
      hint: '기록된 사실을 참고하되, 설명 글은 직접 확인해 작성해요.',
    },
  ],
})

const specs = (title, desc) => ({
  key: 'specs',
  label: '특징·규격',
  required: true,
  title,
  desc,
  fields: [
    { key: 'material', label: '소재·규격', type: 'text', required: true },
    { key: 'colors', label: '컬러·구성', type: 'text', required: true },
    { key: 'features', label: '제품의 특징과 사용 장면', type: 'textarea', required: true },
  ],
})

const rewards = {
  key: 'rewards',
  label: '리워드 구성',
  required: true,
  title: 'F04 · 리워드 구성',
  desc: '제품·옵션과 포함 개수를 조합하고 할인 후 펀딩 가격을 정하세요.',
  fields: [
    { key: 'name', label: '리워드명', type: 'text', required: true },
    { key: 'items', label: '구성 제품', type: 'rewards', required: true },
    { key: 'discountType', label: '할인 방식', type: 'select', options: ['할인율', '할인 금액'] },
    { key: 'discount', label: '할인율', type: 'text' },
    { key: 'quantity', label: '제공 수량', type: 'text', required: true },
    { key: 'extras', label: '추가 리워드', type: 'extras' },
  ],
}

const background = (title, desc, req) => ({
  key: 'background',
  label: '만든 배경',
  required: req,
  title,
  desc,
  fields: [
    { key: 'intent', label: '제작 의도와 배경', type: 'textarea', required: req, placeholder: req ? undefined : OPT },
    { key: 'process', label: '제작 과정', type: 'text', required: req, placeholder: req ? undefined : OPT },
  ],
})

const BUDGET_COLS = [
  { key: 'item', label: '비용 항목', fixed: true },
  { key: 'note', label: '산출 기준', placeholder: '산출 기준' },
  { key: 'quantity', label: '기준 단위', placeholder: '수량' },
  { key: 'cost', label: '예상 비용', money: true, placeholder: '예상 비용' },
]
const budget = (title, req) => ({
  key: 'budget',
  label: '예산',
  required: false,
  title,
  desc: '예상 비용과 산출 근거를 항목별로 확인하세요.',
  source: '참고 · 제품 원가 · 공방 견적서',
  fields: [
    { key: 'goal', label: '펀딩 목표금액', type: 'text', money: true, required: req, placeholder: req ? undefined : OPT },
    { key: 'rows', label: '비용 항목', type: 'table', columns: BUDGET_COLS, defaults: ['제품 제작비', '포장재', '배송비'] },
    {
      key: 'basis',
      label: '산출 근거와 확인 내용',
      type: 'textarea',
      required: req,
      placeholder: req ? undefined : OPT,
      hint: '예산은 실제 입출금 내역과 구분해요.',
    },
  ],
})

const shipping = (title) => ({
  key: 'shipping',
  label: '제작·배송',
  required: true,
  title,
  desc: '단계별 일정과 확인할 조건을 적고 실행할 일을 연결하세요.',
  source: '참고 · 제작 기록 · 포장재 납기 기록',
  tasks: true,
  fields: [
    {
      key: 'rows',
      label: '단계',
      type: 'table',
      columns: [
        { key: 'item', label: '단계', fixed: true },
        { key: 'note', label: '담당·확인처', placeholder: '담당·확인처' },
        { key: 'date', label: '예정일', placeholder: '미정' },
        { key: 'value', label: '확정 여부', select: ['확정', '미확정'] },
      ],
      defaults: ['제작', '검수', '포장·발송'],
    },
    {
      key: 'terms',
      label: '제작·배송 조건',
      type: 'textarea',
      required: true,
      placeholder: '확인한 제작 수량과 발송 조건을 기록해주세요.',
      hint: '미확정 정보가 남으면 문서를 완료할 수 없어요.',
    },
  ],
})

const notice = (title) => ({
  key: 'notice',
  label: '안내',
  title,
  desc: '변동 가능한 조건과 대응 방법을 확인하세요.',
  fields: [
    {
      key: 'risks',
      label: '확인한 위험과 대응',
      type: 'textarea',
      required: true,
      placeholder: '제작·배송 과정에서 변동 가능한 조건과 대응 방법을 작성해주세요.',
      hint: '확인되지 않은 내용을 사실처럼 기재하지 않도록 검토해요.',
    },
    { key: 'backers', label: '후원자 안내', type: 'textarea', required: true, placeholder: '진행 상황과 변경 사항을 알릴 방법을 작성해주세요.' },
  ],
})

const two = (a, b) => [
  { key: a[0], label: a[1], type: 'textarea', required: true, placeholder: a[2] },
  { key: b[0], label: b[1], type: 'textarea', required: true, placeholder: b[2] },
]

const plan = [
  {
    key: 'summary',
    label: '사업 요약',
    required: true,
    title: 'B01 · 사업 요약',
    desc: '누구에게 무엇을 제공하고, 이번 계획에서 무엇을 확인할까요?',
    fields: two(['overview', '사업 개요'], ['goal', '사업의 목표']),
  },
  {
    key: 'customer',
    label: '고객',
    required: true,
    title: 'B02 · 고객과 문제',
    desc: '고객이 제품을 고르는 상황과 필요한 가치를 구체적으로 적어주세요.',
    fields: two(['customer', '주요 고객'], ['needs', '고객의 필요와 문제']),
  },
  {
    key: 'market',
    label: '시장·근거',
    required: true,
    title: 'B03 · 시장·근거',
    desc: '비교한 제품과 조사 자료의 출처·확인 시점을 함께 기록해요.',
    fields: two(['market', '시장·기회'], ['evidence', '근거 자료·출처·조사 시점', '자료명과 출처, 확인한 시점을 입력하세요.']),
  },
  {
    key: 'product',
    label: '제품·실행',
    required: true,
    title: 'B04 · 제품·실현 방법',
    desc: '제품의 차이와 실제 제작할 방법·가능한 범위를 설명해요.',
    fields: two(['description', '제품 설명'], ['difference', '차별점']),
  },
  {
    key: 'sales',
    label: '판매·홍보',
    required: true,
    title: 'B05 · 판매·고객 접점',
    desc: '고객에게 알리는 곳과 구매로 이어지는 경로를 정리해요.',
    fields: two(['channels', '판매 채널'], ['promotion', '홍보 실행 계획']),
  },
  {
    key: 'finance',
    label: '수익·비용',
    required: true,
    title: 'B06 · 매출·비용 가정',
    desc: '단위: 원·개 / 아래 금액은 계획 가정이며 실제 정산과 구분해요.',
    source: '근거: 제품 원가·견적 자료 / 확인일과 포함·제외 비용을 함께 적어요.',
    fields: [
      {
        key: 'revenue',
        label: '예상 매출 항목',
        type: 'table',
        columns: [
          { key: 'item', label: '예상 매출 항목', fixed: true },
          { key: 'price', label: '판매가 가정', money: true, placeholder: '판매가' },
          { key: 'qty', label: '수량 가정', unit: '개', placeholder: '수량' },
          { key: 'amount', label: '금액', money: true, computed: (r) => (Number(r.price) || 0) * (Number(r.qty) || 0) },
        ],
        defaults: ['팔찌', '목걸이'],
      },
      {
        key: 'costs',
        label: '비용 항목',
        type: 'table',
        columns: [
          { key: 'item', label: '비용 항목', fixed: true },
          { key: 'note', label: '산출 기준', placeholder: '산출 기준' },
          { key: 'quantity', label: '기준', placeholder: '기준' },
          { key: 'cost', label: '예상 비용', money: true, placeholder: '예상 비용' },
        ],
        defaults: ['제품 제작원가', '운영비'],
      },
      {
        key: 'basis',
        label: '원가·비용 근거',
        type: 'textarea',
        required: true,
        placeholder: '자료명·확인일·단가 기준과 포장·수수료·배송 포함 여부를 적어주세요.',
        hint: '근거를 확인한 뒤 검토 완료로 표시해요.',
      },
    ],
  },
  {
    key: 'timeline',
    label: '실행 일정',
    required: false,
    title: 'B07 · 실행 일정',
    desc: '단계별 산출물과 완료 기준을 적고, 날짜가 없는 일은 미정으로 남겨요.',
    fields: two(['plan', '추진 일정'], ['criteria', '단계별 확인 기준']),
  },
  {
    key: 'ops',
    label: '운영·검증',
    required: false,
    title: 'B08 · 운영·역량·검증',
    desc: '누가 무엇을 맡는지, 가능한 작업과 도움이 필요한 일을 정리해요.',
    fields: two(['roles', '운영 방법·역할'], ['verify', '검증·기록 방법']),
  },
]

export const DOC_STEPS = {
  funding: [
    photos('대표 이미지와 사용 장면', '대표 컷과 디테일을 확인하세요. 착용·사용 사진을 추가하면 크기와 사용 모습을 더 잘 전할 수 있어요.'),
    intro('F02 · 제품 소개', '선택한 제품의 사실을 바탕으로, 무엇이고 어떤 점이 좋은지 한눈에 소개하세요.', '제품 한 줄 소개'),
    specs('F03 · 특징·규격', '소재·크기·색·사용 장면을 구체적으로 적고 선택 기준을 정리하세요.'),
    rewards,
    background('F05 · 만든 배경 (선택)', '제품을 이해한 뒤, 누가 왜 만들었는지 작업의 배경과 과정을 전해보세요.', false),
    budget('F06 · 예산 (선택)', false),
    shipping('F07 · 제작·배송'),
    { ...notice('F08 · 안내'), required: true },
  ],
  story: [
    background('만들게 된 배경', '어떤 계기에서 시작했고 무엇을 전하고 싶었나요? 실제 경험과 작업 과정을 들려주세요.', true),
    intro('작가와 작품 이야기', '만든 사람의 생각을 작품의 가치와 연결해 소개하세요. 이미 작성한 제품 정보는 그대로 가져와요.', '작품 소개'),
    photos('작업 과정과 완성 사진', '이야기를 뒷받침할 작업 과정 사진과 완성작을 함께 정리하세요. 과정 사진이 없다면 추가할 수 있어요.'),
    specs('제품의 가치와 특징', '작업 이야기에서 드러난 가치를 제품의 소재·규격·사용 장면으로 구체화하세요.'),
    rewards,
    budget('F05 · 프로젝트 예산', true),
    shipping('F06 · 제작·배송 계획'),
    { ...notice('F08 · 위험·후원자 안내'), required: false },
  ],
  projectPlan: plan,
  brandPlan: plan,
  sns: [
    {
      key: 'body',
      label: '본문·이미지',
      required: true,
      fields: [
        { key: 'images', label: '게시 이미지', type: 'images', required: true },
        { key: 'caption', label: '게시 캡션 · 공개', type: 'textarea', required: true },
        { key: 'hashtags', label: '해시태그', type: 'text' },
      ],
    },
  ],
}

// 값이 채워졌는지 (문자열·숫자·배열·객체 모두)
function filled(v) {
  if (v == null) return false
  if (typeof v === 'string') return v.trim().length > 0
  if (typeof v === 'number') return true
  if (typeof v === 'boolean') return v
  if (Array.isArray(v)) return v.some(filled)
  if (typeof v === 'object') return Object.entries(v).some(([k, x]) => k !== 'id' && k !== 'item' && filled(x))
  return false
}

// 단계 하나가 채워졌는지.
//   필수 입력 항목이 있는 단계: 필수 항목을 모두 채워야 작성한 것으로 본다 (이미지 항목은 doc.images).
//   필수 항목이 없는 단계(선택 단계): 무엇이든 하나 적으면 작성한 것으로 본다.
export function stepDone(doc, key) {
  const step = (DOC_STEPS[doc?.kind] || []).find((s) => s.key === key)
  const v = doc?.steps?.[key]
  const req = (step?.fields || []).filter((f) => f.required)
  if (req.length) {
    return req.every((f) => {
      if (f.type === 'images') return (doc?.images || []).some((x) => !x.deletedAt)
      return filled(v && typeof v === 'object' && !Array.isArray(v) ? v[f.key] : undefined)
    })
  }
  return filled(v)
}

export function docProgress(doc) {
  const steps = DOC_STEPS[doc?.kind] || []
  const done = steps.filter((s) => stepDone(doc, s.key))
  const required = steps.filter((s) => s.required)
  const reqDone = required.filter((s) => stepDone(doc, s.key))
  return { total: steps.length, done: done.length, required: required.length, requiredDone: reqDone.length, complete: reqDone.length === required.length }
}
