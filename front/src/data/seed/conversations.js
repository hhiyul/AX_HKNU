// 예시 데이터: conversations (Figma HF / 03 AI CHAT 의 예시 대화).
// 화면에서 함께 쓰는 추가 필드: summary(목록 한 줄 설명), topic(지난 대화 주제 필터),
// messages[].card(답변 아래 카드), messages[].nav(긴 대화 위치 미리보기 제목·설명).
const day = (d, h = 10, m = 0) => `${d}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00.000+09:00`

// 첫 대화는 지금 이어가는 대화라 메시지 시각을 오늘로 둔다(Figma AI-04처럼 날짜 구분 없이 보임).
const todayIso = (min) => {
  const d = new Date()
  d.setHours(9, min, 0, 0)
  return d.toISOString()
}

const ALL = ['brand', 'product', 'docs', 'refs', 'tasks']

const PACKING = {
  id: 'ref-packing',
  title: '포장재 납기 확인',
  body: '발주·도착 시점 확인이 필요한 참고 기록이에요.',
  scope: '현재 프로젝트 · 참고 기록',
  link: '/docs/refs?tab=record',
}
const PRODUCT = {
  id: 'ref-product',
  title: '칠보 컬러 팔찌',
  body: '소재·제작 의도가 기록된 제품 정보예요. 원본에서 내용을 확인하세요.',
  scope: '현재 프로젝트 · 제품 정보',
  link: '/products/prd-1',
}

const turn = (id, at, q, a, extra = {}) => [
  { id: `${id}-q`, role: 'user', text: q, refs: [], status: 'done', createdAt: at },
  { id: `${id}-a`, role: 'assistant', text: a, refs: extra.refs || [], status: 'done', createdAt: at, ...(extra.nav ? { nav: extra.nav } : {}) },
]

export const conversations = [
  {
    id: 'conv-1',
    projectId: 'p1',
    title: '칠보 팔찌 활용 시작하기',
    summary: '공방에 확인할 내용과 다음 할 일 정리',
    topic: '제작·발주',
    scope: ALL,
    messages: [
      ...turn(
        'conv-1-1',
        todayIso(0),
        '포장 메모를 보고, 공방에 확인할 내용을 정리해줘.',
        '공방에는 제작·검수·포장재 순서로 확인하면 좋아요.\n\n1. 제작 수량과 기간\n현재 제작 가능한 수량과 추가 제작 소요 기간을 확인해주세요.\n\n2. 검수와 포장\n제품 검수에 필요한 시간과 포장 작업을 시작할 수 있는 날짜를 확인해주세요.\n\n3. 포장재 준비\n포장재 발주일과 도착 예정일을 확인해주세요.\n\n확인한 날짜를 일정에 기록하면 다음 준비 사항을 이어서 관리할 수 있어요.',
        { refs: [PACKING], nav: { title: '공방에 확인할 내용', body: '제작 수량·기간, 검수와 포장, 포장재 준비를\n순서대로 정리했어요.' } },
      ),
      ...turn(
        'conv-1-2',
        todayIso(5),
        '칠보 팔찌를 소개할 SNS 글 초안을 써줘.',
        'SNS 소개 글 초안을 정리했어요.\n\n손끝에서 완성한 작은 색의 조각, 칠보 컬러 팔찌.\n칠보의 색과 질감을 살린 포인트에 가벼운 체인을 더했어요.\n원하는 길이로 조절해 일상에서 편하게 착용할 수 있어요.\n\n함께 준비할 사진\n• 칠보의 색이 잘 보이는 대표 사진\n• 팔찌의 길이와 크기를 알 수 있는 착용 사진\n• 마감과 체인을 확인할 수 있는 상세 사진\n\n게시 전에는 실제 제품 정보와 사진이 맞는지 확인해주세요.',
        { refs: [PRODUCT], nav: { title: '칠보 팔찌 SNS 글 초안', body: '칠보의 색과 질감을 소개하는 글이에요.\n대표 사진과 착용 사진을 함께 준비해요.' } },
      ),
      ...turn(
        'conv-1-3',
        todayIso(10),
        '앞에서 정리한 준비 사항을 일정에 추가할 수 있게 정리해줘.',
        '일정으로 옮길 준비 사항을 정리했어요.\n\n1. 공방 제작 가능 수량·기간 확인\n이번에 제작할 수량과 추가 제작에 필요한 기간을 확인해요.\n\n2. 제품 검수·포장 일정 확인\n제품 검수가 끝나는 날짜와 포장을 시작할 수 있는 날짜를 확인해요.\n\n3. 포장재 납기 확인\n포장재 도착 예정일을 확인하고 포장 일정과 맞춰요.\n\n아직 확인하지 않은 날짜는 비워두세요.\n실제 날짜를 확인한 뒤 선택한 항목을 일정에 등록할 수 있어요.',
        { refs: [PACKING, PRODUCT], nav: { title: '일정으로 옮길 준비 사항', body: '제작 수량·기간, 검수·포장, 포장재 납기를\n일정에 올릴 수 있게 정리했어요.' } },
      ),
    ],
    createdAt: day('2026-11-25', 9),
    updatedAt: day('2026-11-25', 18),
  },
  {
    id: 'conv-2',
    projectId: 'p1',
    title: '제품 촬영 준비',
    summary: '촬영할 제품과 준비 사항 확인',
    topic: '촬영',
    scope: ALL,
    messages: turn(
      'conv-2-1',
      day('2026-11-25', 11),
      '제품 사진을 찍으려고 해. 무엇을 준비하면 좋을까?',
      '촬영 전에 제품과 소품을 나눠 준비하면 좋아요.\n\n• 색상별 칠보 컬러 팔찌(레드·블루)\n• 길이를 보여줄 착용 컷용 소품\n• 마감과 체인이 보이는 상세 컷 배경\n\n찍은 사진은 제품 정보에 올려두면 펀딩·SNS 글에서 바로 고를 수 있어요.',
    ),
    createdAt: day('2026-11-25', 11),
    updatedAt: day('2026-11-25', 11, 20),
  },
  {
    id: 'conv-3',
    projectId: 'p1',
    title: '펀딩 리워드 구성',
    summary: '단품·세트 리워드 구성 정리',
    topic: '펀딩',
    scope: ALL,
    messages: turn(
      'conv-3-1',
      day('2026-11-24', 15),
      '펀딩 리워드를 단품과 세트로 나눠서 구성해줘.',
      '리워드는 단품과 세트로 나눠 보여주면 고르기 쉬워요.\n\n• 단품: 칠보 컬러 팔찌 1개(색상·길이 선택)\n• 세트: 칠보 컬러 팔찌와 칠보 미니 참 묶음\n\n가격과 수량은 제품에 등록한 옵션을 기준으로 확인한 뒤 펀딩 문서에 반영해주세요.',
    ),
    createdAt: day('2026-11-24', 15),
    updatedAt: day('2026-11-24', 15, 30),
  },
  {
    id: 'conv-4',
    projectId: 'p1',
    title: 'SNS 소개글 다듬기',
    summary: '제품 소개글의 말투와 길이 검토',
    topic: 'SNS',
    scope: ALL,
    messages: turn(
      'conv-4-1',
      day('2026-11-23', 14),
      'SNS 소개글이 너무 길어. 말투는 유지하고 짧게 다듬어줘.',
      '말투는 그대로 두고 문장을 줄였어요.\n\n오늘의 옷차림에 작은 색 하나를 더해보세요.\n직접 색을 입힌 칠보 장식과 은 체인으로 만든 컬러 팔찌를 소개합니다.\n\n게시 전에 해시태그와 사진 순서도 함께 확인해주세요.',
    ),
    createdAt: day('2026-11-23', 14),
    updatedAt: day('2026-11-23', 14, 15),
  },
  {
    id: 'conv-5',
    projectId: 'p1',
    title: '공방 제작 일정 확인',
    summary: '제작 수량·기간과 검수·포장 일정 확인',
    topic: '제작·발주',
    scope: ALL,
    messages: turn(
      'conv-5-1',
      day('2026-11-22', 10),
      '공방에 제작 일정을 확인하려고 해. 어떤 내용을 준비하면 좋을까?',
      '제품별 필요한 수량과 제작 소요 기간, 검수와 포장 일정을 구분해서 확인하면 좋아요. 포장재가 준비되는 날짜도 함께 기록해두세요.',
      { refs: [{ id: 'ref-memo', title: '포장 메모', body: '포장 방법과 포장재 준비 메모예요.', scope: '참고 자료 · 포장 메모', link: '/docs/refs?tab=record' }] },
    ),
    createdAt: day('2026-11-22', 10),
    updatedAt: day('2026-11-22', 10, 10),
  },
  {
    id: 'conv-6',
    projectId: 'p1',
    title: '포장재 발주 확인',
    summary: '포장재 준비와 확인할 사항 정리',
    topic: '제작·발주',
    scope: ALL,
    messages: turn(
      'conv-6-1',
      day('2026-11-20', 16),
      '포장재 발주 전에 확인할 것을 알려줘.',
      '발주 전에 아래 세 가지를 확인해주세요.\n\n• 필요한 포장 상자·파우치 수량\n• 발주일과 도착 예정일\n• 견적서의 단가와 배송비\n\n도착 예정일은 일정에 기록해두면 포장 작업 날짜와 맞추기 쉬워요.',
    ),
    createdAt: day('2026-11-20', 16),
    updatedAt: day('2026-11-20', 16, 20),
  },
  {
    id: 'conv-7',
    projectId: 'p1',
    title: '사업계획서 구성',
    summary: '사업계획서 항목과 필요한 자료 확인',
    topic: '사업계획·브랜드',
    scope: ALL,
    messages: turn(
      'conv-7-1',
      day('2026-11-19', 13),
      '사업계획서에 어떤 항목이 들어가야 해?',
      '사업계획서는 보통 아래 순서로 정리해요.\n\n• 브랜드와 제품 소개\n• 시장과 고객\n• 제작·판매 계획\n• 예산과 일정\n\n제품·정산 기록이 있으면 숫자 항목을 채울 때 함께 참고할 수 있어요.',
    ),
    createdAt: day('2026-11-19', 13),
    updatedAt: day('2026-11-19', 13, 30),
  },
  {
    id: 'conv-8',
    projectId: 'p1',
    title: '브랜드 소개 정리',
    summary: '브랜드 소개와 제품 라인업 정리',
    topic: '사업계획·브랜드',
    scope: ALL,
    messages: turn(
      'conv-8-1',
      day('2026-11-18', 11),
      '온결 공방 소개를 짧게 정리해줘.',
      '온결 공방은 직접 만든 칠보 장신구로 일상에 작은 색을 더하는 공방이에요.\n\n제품 라인업\n• 칠보 컬러 팔찌\n• 칠보 미니 참\n\n브랜드 소개는 설정의 브랜드 정보와 맞는지 확인해주세요.',
    ),
    createdAt: day('2026-11-18', 11),
    updatedAt: day('2026-11-18', 11, 15),
  },
]
