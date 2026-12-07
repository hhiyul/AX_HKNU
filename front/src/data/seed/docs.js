// 예시 데이터: docs (문서). 문서 작성(editor) 섹션이 채운다. 단계 내용은 data/docSteps.js 의 key 를 따른다.
// 문구는 Figma HF / 06 · 06A · 07 · 08 의 예시 값. doc.review = 직접 확인한 단계, doc.facts = 문서를 만들 때 가져온 제품 사실.
import bracelet from '../../pages/editor/img/bracelet.jpg'

const T = '2026-12-01T09:00:00.000Z'
const TODAY = '2026-12-07T09:00:00.000Z'
const YESTERDAY = '2026-12-06T09:00:00.000Z'

const FACTS = {
  title: '칠보 컬러 팔찌 · 칠보 미니 목걸이',
  line: '소재: 칠보 장식·은 체인 / 팔찌: S 16cm·M 18cm / 목걸이: 체인 45cm',
}

const plan = (extra = {}) => ({
  summary: {
    overview: '칠보 제품을 개발하고 펀딩과 온라인 채널로 고객 반응을 확인합니다.',
    goal: '제품의 제작·판매 과정을 정리하고 다음 운영에 활용합니다.',
  },
  customer: {
    customer: '자신의 취향을 표현할 장신구를 찾는 고객',
    needs: '제품 선택 상황과 필요한 가치를 구체적으로 작성합니다.',
  },
  market: {
    market: '대상 시장과 판매 기회를 자료를 바탕으로 작성합니다.',
    evidence: extra.evidence || '',
  },
  product: {
    description: '칠보 컬러 팔찌·미니 목걸이의 소재, 규격과 구성을 소개합니다.',
    difference: '직접 색을 입힌 칠보 장식과 제작 경험을 설명합니다.',
  },
  sales: {
    channels: '펀딩·온라인 판매',
    promotion: '제품 소개글·이미지를 준비하고 게시할 일을 연결합니다.',
  },
  finance: {
    revenue: [
      { id: 'rv-1', item: '팔찌', price: 30000, qty: 20 },
      { id: 'rv-2', item: '목걸이', price: 50000, qty: 10 },
    ],
    costs: [
      { id: 'cs-1', item: '제품 제작원가', note: '원가×수량', quantity: '제품별', cost: 420000 },
      { id: 'cs-2', item: '운영비', note: '운영 예산', quantity: '1회', cost: 80000 },
    ],
    basis: extra.basis || '',
  },
  timeline: {
    plan: '자료 확인 → 문서 검토 → 펀딩 준비 → 홍보 실행',
    criteria: '각 단계에 필요한 자료와 완료 기준을 작성합니다.',
  },
  ops: {
    roles: '제작·판매·홍보·재고 확인의 담당과 방법을 작성합니다.',
    verify: '고객 반응과 판매 기록을 어떤 방식으로 확인할지 작성합니다.',
  },
})

const PLAN_KEYS = ['summary', 'customer', 'market', 'product', 'sales', 'finance', 'timeline', 'ops']
const reviewed = (keys) => Object.fromEntries(keys.map((k) => [k, true]))

export const docs = [
  {
    id: 'doc-1',
    projectId: 'p1',
    kind: 'funding',
    title: '칠보 팔찌 펀딩 상세페이지',
    purpose: '펀딩',
    productIds: ['prd-1'],
    facts: FACTS,
    step: 1,
    status: 'draft',
    review: reviewed(['photos', 'specs']),
    images: [
      { id: 'img-1', src: bracelet, original: bracelet, edit: null },
      { id: 'img-2', src: bracelet, original: bracelet, edit: null },
    ],
    steps: {
      photos: { caption: '칠보 장식의 색과 은 체인의 형태를 보여주는 대표 사진이에요.' },
      intro: { intro: '' },
      specs: {
        material: '칠보 장식·은 체인 / 팔찌 S·M, 목걸이 45cm',
        colors: '레드·블루 / 팔찌·목걸이',
        features: '직접 색을 입힌 칠보 장식으로 일상의 옷차림에 색을 더합니다.',
      },
      rewards: {
        name: '팔찌 2개 + 목걸이 1개 세트',
        items: [
          { id: 'ri-1', productId: 'prd-1', optionId: 'prd-1-o1', label: '팔찌 · 레드/S', price: 30000, qty: 2 },
          { id: 'ri-2', productId: null, optionId: null, label: '미니 목걸이 · 기본', price: 50000, qty: 1 },
        ],
        discountType: '할인율',
        discount: '10%',
        quantity: '30세트',
        extras: [],
      },
      background: {
        intent: '매일 사용할 수 있는 작은 장신구로 칠보의 색을 전하고 싶었습니다.',
        process: '도안 → 채색·소성 → 체인 조립 → 검수·포장',
      },
      budget: {
        goal: 5000000,
        rows: [
          { id: 'bg-1', item: '제품 제작비', note: '제품 원가 합계', quantity: '1세트', cost: 42000 },
          { id: 'bg-2', item: '포장재', note: '박스·완충재', quantity: '1세트', cost: 2000 },
          { id: 'bg-3', item: '배송비', note: '출고 배송', quantity: '1세트', cost: 4000 },
        ],
        basis: '선택한 제품 원가와 견적 자료를 참고해 비용을 확인합니다.',
      },
      shipping: {
        rows: [
          { id: 'sh-1', item: '제작', note: '온결 공방', date: '12월 1일', value: '확정' },
          { id: 'sh-2', item: '검수', note: '온결 공방', date: '12월 8일', value: '확정' },
          { id: 'sh-3', item: '포장·발송', note: '협력 공방', date: '미정', value: '미확정' },
        ],
        terms: '',
      },
      notice: { risks: '', backers: '' },
    },
    createdAt: T,
    updatedAt: TODAY,
    deletedAt: null,
  },
  {
    id: 'doc-2',
    projectId: 'p1',
    kind: 'projectPlan',
    title: '칠보 팔찌 제품 사업계획서',
    purpose: '펀딩',
    productIds: ['prd-1'],
    facts: FACTS,
    step: 6,
    status: 'review',
    review: reviewed(PLAN_KEYS.filter((k) => k !== 'finance')),
    images: [],
    steps: plan({ evidence: '장신구 온라인 판매처 3곳 비교 · 2026.11 확인' }),
    createdAt: T,
    updatedAt: TODAY,
    deletedAt: null,
  },
  {
    id: 'doc-3',
    projectId: null,
    kind: 'brandPlan',
    title: '온결 공방 사업계획서',
    purpose: '',
    productIds: ['prd-1', 'prd-2'],
    facts: FACTS,
    step: 8,
    status: 'done',
    review: reviewed(PLAN_KEYS),
    images: [],
    steps: plan({
      evidence: '장신구 온라인 판매처 3곳 비교 · 2026.11 확인',
      basis: '제품 원가표(2026.11.25 확인) 기준 · 포장·배송비 포함, 판매 수수료 제외',
    }),
    createdAt: T,
    updatedAt: YESTERDAY,
    deletedAt: null,
  },
  {
    id: 'doc-4',
    projectId: 'p1',
    kind: 'sns',
    title: '칠보 컬러 팔찌 첫 소개글',
    purpose: 'SNS 홍보',
    productIds: ['prd-1'],
    step: 1,
    status: 'done',
    review: { body: true },
    images: [
      { id: 'img-3', src: bracelet, original: bracelet, edit: null, memo: '대표 컷' },
      { id: 'img-4', src: bracelet, original: bracelet, edit: null, memo: '디테일 컷' },
    ],
    steps: {
      body: {
        caption: '오늘의 옷차림에 작은 색 하나를 더해보세요.\n직접 색을 입힌 칠보 장식과 은 체인으로 만든 컬러 팔찌를 소개합니다.',
        hashtags: '#온결공방 #칠보팔찌 #핸드메이드',
      },
    },
    createdAt: T,
    updatedAt: TODAY,
    deletedAt: null,
  },
]
