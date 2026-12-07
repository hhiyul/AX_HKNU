// 제품 예시 데이터 (Figma PRD 화면 값)
export const products = [
  {
    id: 'bracelet',
    name: '칠보 컬러 팔찌',
    desc: '컬러·크기별 옵션 · 기본 판매가 30,000원',
    today: 0,
    total: 20,
    stock: 80,
    made: 100,
    status: '등록 완료',
  },
  {
    id: 'charm',
    name: '칠보 미니 참',
    desc: '단일 옵션 · 보충 기준 5개',
    today: 0,
    total: 7,
    stock: 3,
    made: 10,
    status: '보충 필요',
  },
  {
    id: 'draft',
    name: '새 컬러 팔찌',
    desc: '옵션과 가격 입력을 마치면 등록할 수 있어요.',
    status: '입력 필요',
  },
]

export const OPTION_ROWS = [
  { color: '레드', size: 'S', cost: '12,000원', price: '30,000원', basis: '기본 금액 적용', made: 30, sold: 6, min: 5 },
  { color: '레드', size: 'M', cost: '13,000원', price: '35,000원', basis: '개별 금액', made: 20, sold: 4, min: 5 },
  { color: '블루', size: 'S', cost: '12,000원', price: '30,000원', basis: '기본 금액 적용', made: 30, sold: 5, min: 5 },
  { color: '블루', size: 'M', cost: '13,000원', price: '35,000원', basis: '개별 금액', made: 20, sold: 5, min: 5 },
]
