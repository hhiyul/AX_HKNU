// 와이어프레임 대표 상태 데이터. API 연결 전까지 화면 확인용으로 쓴다.

export const brand = {
  name: '온결 공방',
  short: '온결',
  intro: '직접 만든 칠보 장신구로 일상에 작은 색을 더하는 공방입니다.',
  fields: ['장신구'],
}
export const project = {
  name: '칠보 팔찌 컬렉션',
  title: '첫 펀딩 공개와 SNS 홍보 준비',
  purposes: ['펀딩', 'SNS 홍보'],
}
export const user = { name: '김창작' }

export const product = {
  id: 'p1',
  name: '칠보 컬러 팔찌',
  optionSummary: '레드·블루 / S·M · 옵션 4개',
  facts: [
    '칠보 장식·은 체인 / 레드·블루 / S·M, 총 4개 옵션',
    '기본 판매가 30,000원 · 옵션별 금액 있음',
    '누적 판매량 20개 · 현재 재고 80개',
  ],
  todaySold: 0,
  totalSold: 20,
  stock: 80,
  produced: 100,
}

// 제품 목록 (HF-PRD-04 / 04A). status: registered | low | draft
export const products = [
  { id: 'p1', name: '칠보 컬러 팔찌', summary: '옵션 4개 · 기본 판매가 30,000원', today: 0, total: 20, stock: 80, status: 'registered' },
  { id: 'p2', name: '칠보 미니 참', summary: '단일 옵션 · 보충 기준 5개', today: 0, total: 7, stock: 3, restock: 5, status: 'low' },
  { id: 'p3', name: '새 컬러 팔찌', summary: '옵션·가격 작성 중 · 문서 선택 불가', status: 'draft' },
]

export const productStatusLabel = { registered: '등록 완료', low: '보충 필요', draft: '작성 중' }

export const draftProduct = {
  name: '칠보 컬러 팔찌',
  progress: '기본 정보 입력 완료',
  next: '옵션·가격부터 이어서 입력할 수 있어요.',
}

export const recentConversations = [
  { id: 'c1', title: '칠보 팔찌 활용 시작하기' },
  { id: 'c2', title: '제품 촬영 준비' },
  { id: 'c3', title: '펀딩 리워드 구성' },
  { id: 'c4', title: 'SNS 소개글 다듬기' },
  { id: 'c5', title: '공방 제작 일정 확인' },
]
