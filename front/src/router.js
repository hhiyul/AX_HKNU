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
}
