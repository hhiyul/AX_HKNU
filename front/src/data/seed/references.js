// 예시 데이터: references (참고 자료: 파일·기록·거래처). 문서 관리(docs) 섹션이 채운다.
// Figma HF / 04 DOCUMENTS & REFERENCES (LIB-03, LIB-08~10) 값. docIds = 이 자료를 참고한 문서, label = 목록 오른쪽 분류 글
const T = '2026-12-03T09:00:00.000Z'
const base = { createdAt: T, updatedAt: T, deletedAt: null }

export const references = [
  {
    ...base,
    id: 'ref-1',
    projectId: 'p1',
    kind: 'file',
    title: '공방 시제품 견적서.pdf',
    body: '시제품 제작 조건과 예상 비용을 확인하는 참고 자료예요.',
    fileName: '공방 시제품 견적서.pdf',
    fileType: 'application/pdf',
    size: 0,
    contact: null,
    label: '견적 자료',
    docIds: ['doc-1', 'doc-2'],
    updatedAt: '2026-12-05T09:00:00.000Z',
  },
  {
    ...base,
    id: 'ref-2',
    projectId: 'p1',
    kind: 'record',
    title: '포장재 납기 확인',
    body: '포장재 납기를 공방에 확인하고 제작·배송 계획에 반영하기.',
    fileName: '',
    fileType: '',
    size: 0,
    contact: null,
    label: '제작 메모',
    docIds: ['doc-1'],
    updatedAt: '2026-12-04T09:00:00.000Z',
  },
  {
    ...base,
    id: 'ref-3',
    projectId: null,
    kind: 'contact',
    title: '칠보 제작 공방',
    body: '',
    fileName: '',
    fileType: '',
    size: 0,
    contact: { name: '', phone: '', email: '', role: '' },
    label: '담당자·연락처',
    docIds: ['doc-1', 'doc-2'],
  },
]
