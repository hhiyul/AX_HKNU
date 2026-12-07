// 예시 데이터: tasks (할 일). Figma HF / 11 SCHEDULE · 16 CALENDAR DATE DETAILS 의 2026년 12월 값.
// projectId null = 브랜드 공통, date null = 날짜 미정, color = 일정 색상(hex)
const T = '2026-12-01T09:00:00.000Z'
const base = { createdAt: T, updatedAt: T, deletedAt: null, repeat: 'none' }

export const tasks = [
  {
    ...base,
    id: 'task-1',
    projectId: 'p1',
    title: '제품 사진 촬영',
    date: '2026-12-10',
    memo: '대표 사진과 상세 사진을 촬영해요.',
    status: 'todo',
    color: '#6e0000',
    source: { kind: 'manual', id: null },
  },
  {
    ...base,
    id: 'task-2',
    projectId: 'p1',
    title: '포장 상태 확인',
    date: '2026-12-12',
    memo: '포장재와 배송 전 제품 상태를 확인해요.',
    status: 'todo',
    color: '#6e0000',
    source: { kind: 'manual', id: null },
  },
  {
    ...base,
    id: 'task-3',
    projectId: 'p1',
    title: 'SNS 글 게시',
    date: '2026-12-15',
    memo: '준비한 사진과 소개글을 확인한 뒤 게시해요.',
    status: 'todo',
    color: '#6e0000',
    source: { kind: 'doc', id: 'doc-4' },
  },
  {
    // SC-06D 문서에서 등록한 할 일
    ...base,
    id: 'task-4',
    projectId: 'p1',
    title: '제작 단계와 순서 정리',
    date: '2026-12-10',
    memo: '',
    status: 'todo',
    color: '#990000',
    source: { kind: 'doc', id: 'doc-1', section: '제작·배송' },
  },
  {
    // SC-11 날짜 미정
    ...base,
    id: 'task-5',
    projectId: 'p1',
    title: '제작 일정 확인',
    date: null,
    memo: '',
    status: 'todo',
    color: '#6e0000',
    source: { kind: 'doc', id: 'doc-1', section: '제작·배송' },
  },
  {
    // SC-12 브랜드 공통
    ...base,
    id: 'task-6',
    projectId: null,
    title: '브랜드 운영 계획 검토',
    date: '2026-12-15',
    memo: '',
    status: 'todo',
    color: '#848484',
    source: { kind: 'doc', id: 'doc-3' },
  },
  {
    // SC-01A AI 대화에서 등록한 할 일 · SC-02 목록
    ...base,
    id: 'task-7',
    projectId: 'p1',
    title: '펀딩 안내글 게시',
    date: '2026-12-15',
    memo: '',
    status: 'todo',
    color: '#cf8686',
    source: { kind: 'ai', id: 'conv-1' },
  },
  {
    // 삭제한 일정 예시
    ...base,
    id: 'task-8',
    projectId: 'p1',
    title: '촬영 소품 준비',
    date: '2026-12-09',
    memo: '',
    status: 'todo',
    color: '#222222',
    source: { kind: 'manual', id: null },
    deletedAt: '2026-12-05T10:00:00.000Z',
  },
]
