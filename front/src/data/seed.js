// 예시 데이터. Figma HF Prototype의 '온결 공방 · 칠보 팔찌 컬렉션' 값을 따른다.
// 항목 모양은 data/README.md 에 정리돼 있다.
import { products, productRecords } from './seed/products.js'
import { tasks } from './seed/tasks.js'
import { docs } from './seed/docs.js'
import { references } from './seed/references.js'
import { ledger } from './seed/ledger.js'
import { conversations } from './seed/conversations.js'
import { notifications } from './seed/notifications.js'

const T = '2026-12-01T09:00:00.000Z'

export function demoSeed() {
  return structuredClone({
    version: 1,
    session: { signedIn: false, email: 'maker@example.com' },
    user: { id: 'u1', name: '김은서', email: 'maker@example.com', avatar: null, phone: '' },
    brands: [
      {
        id: 'b1',
        name: '온결 공방',
        artist: '김은서',
        fields: ['장신구'],
        intro: '직접 만든 칠보 장신구로 일상에 작은 색을 더하는 공방입니다.',
        story: '직접 색을 입히고 구워낸 칠보 장식으로 오래 쓸 물건을 만듭니다.',
        customer: '자신의 취향을 표현하는 장신구를 찾는 사람',
        voice: '',
        keywords: [],
        logo: null,
        images: [],
        colors: [],
        channels: [],
        contact: '',
        createdAt: T,
      },
    ],
    currentBrandId: 'b1',
    projects: [
      {
        id: 'p1',
        brandId: 'b1',
        name: '칠보 팔찌 컬렉션',
        goal: '첫 펀딩 공개와 SNS 홍보 준비',
        description: '칠보 팔찌의 첫 펀딩 공개와 SNS 홍보 콘텐츠 준비를 마칩니다.',
        outputs: ['펀딩', 'SNS 홍보'],
        targetDate: null,
        productIds: [],
        createdAt: T,
        updatedAt: T,
      },
    ],
    currentProjectId: 'p1',
    products: products ?? [],
    productRecords: productRecords ?? [],
    tasks: tasks ?? [],
    docs: docs ?? [],
    references: references ?? [],
    ledger: ledger ?? [],
    conversations: conversations ?? [],
    notifications: notifications ?? [],
    memos: [],
    recent: [],
    settings: { theme: 'light', language: 'ko', notifyEmail: true, notifyTasks: true },
    demo: { failNext: false },
  })
}

// 회원가입으로 들어온 새 계정: 브랜드·프로젝트 없이 시작한다.
export function emptySeed(user = {}) {
  const base = demoSeed()
  return {
    ...base,
    session: { signedIn: true, email: user.email || '' },
    user: { ...base.user, name: user.name || '', email: user.email || '', ...user },
    brands: [],
    currentBrandId: null,
    projects: [],
    currentProjectId: null,
    products: [],
    productRecords: [],
    tasks: [],
    docs: [],
    references: [],
    ledger: [],
    conversations: [],
    notifications: [],
    memos: [],
    recent: [],
  }
}
