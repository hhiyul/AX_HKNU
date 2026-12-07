// 예시 데이터: ledger (Figma HF / 12 ACCOUNTING의 예시 값).
// 판매(sale)는 quantity(수량)를 함께 둬서 '30,000원 × 5개'처럼 단가를 보여 준다.
// 날짜 없는 입금(date: null)은 '기존 입금'으로 표시한다.
const T = '2026-12-01T09:00:00.000Z'

export const ledger = [
  {
    id: 'led-1',
    projectId: 'p1',
    type: 'sale',
    title: '칠보 컬러 팔찌 판매',
    amount: 150000,
    date: null,
    memo: '',
    productId: 'prd-1',
    optionLabel: '레드 / S',
    quantity: 5,
    deposits: [{ id: 'dep-1', amount: 100000, date: null, memo: '' }],
    createdAt: T,
    updatedAt: T,
  },
  {
    id: 'led-2',
    projectId: 'p1',
    type: 'expense',
    title: '포장재 구입',
    amount: 35000,
    date: '2026-12-02',
    memo: '',
    productId: null,
    optionLabel: '',
    deposits: [],
    createdAt: '2026-12-02T09:00:00.000Z',
    updatedAt: '2026-12-02T09:00:00.000Z',
  },
]
