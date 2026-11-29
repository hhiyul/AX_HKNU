// 해시 라우터. nginx 정적 호스팅에서도 새로고침이 된다.
import { useEffect, useState } from 'react'

function parse() {
  const raw = window.location.hash.replace(/^#/, '') || '/home'
  const [path, search = ''] = raw.split('?')
  return {
    path,
    parts: path.split('/').filter(Boolean),
    query: Object.fromEntries(new URLSearchParams(search)),
  }
}

export function useRoute() {
  const [route, setRoute] = useState(parse)
  useEffect(() => {
    const onChange = () => setRoute(parse())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export function go(path) {
  window.location.hash = `#${path}`
}

export const paths = {
  home: '/home',
  products: '/products',
  chat: '/chat',
  chatNew: '/chat/new',
  conversation: (id) => `/chat/c/${id}`,
  conversations: '/chat/all',
  docs: '/docs',
  schedule: '/schedule',
  finance: '/finance',
  notifications: '/notifications',
  settings: '/settings',
  account: '/account',
  // 02 브랜드 · 프로젝트 시작
  brand: '/brand',
  setupBrand: '/setup/brand',
  setupBrandMore: '/setup/brand/more',
  setupProject: '/setup/project',
  // 04 제품 · 제작 · 판매 · 재고
  productNew: '/products/new',
  product: (id) => `/products/${id}`,
  productHistory: (id) => `/products/${id}/history`,
  productEdit: (id) => `/products/${id}/edit`,
  // 06~10 문서 · 자료
  docNew: '/docs/new',
  docPick: (type) => `/docs/new/${type}`,
  // 문서 id 기준
  docEdit: (id, section) => `/docs/edit/${id}${section ? `/${section}` : ''}`,
  library: '/docs/library',
  libraryNote: '/docs/library/note',
  libraryContact: '/docs/library/contact',
  libraryAdd: '/docs/library/add',
  libraryFile: '/docs/library/file',
  // 14 정산
  unpaid: '/finance/unpaid',
  docManage: (id) => `/docs/manage/${id}`,
  review: (id) => `/docs/review/${id}`,
  preview: (id) => `/docs/preview/${id}`,
  done: (id) => `/docs/done/${id}`,
  // 11 SNS
  snsSetup: '/sns/new',
  snsEdit: '/sns/edit',
  snsSaved: '/sns/saved',
  // 01 로그인 · 계정
  login: '/login',
  loginBrand: '/login/brand',
  authSignup: '/auth/signup',
  authVerify: '/auth/verify',
  authReset: '/auth/reset',
  authResetSent: '/auth/reset-sent',
  authNewPassword: '/auth/new-password',
  authDone: '/auth/done',
  authHelp: '/auth/help',
  // 05 AI · 일정·정산에서 연 새 채팅
  chatFrom: (from) => `/chat/from/${from}`,
}
