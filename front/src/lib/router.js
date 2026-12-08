// 해시 라우터. nginx 정적 호스팅에서도 새로고침이 된다.
import { useEffect, useState } from 'react'

function parse() {
  const raw = window.location.hash.replace(/^#/, '') || '/'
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
    const onChange = () => {
      setRoute(parse())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export function go(path) {
  window.location.hash = `#${path}`
}

export function replace(path) {
  window.location.replace(`#${path}`)
}

export function back(fallback) {
  if (fallback && window.history.length <= 1) go(fallback)
  else window.history.back()
}

// 잘못된 %가 든 주소에서도 화면이 멈추지 않게 원래 글자를 쓴다
function safeDecode(v) {
  try {
    return decodeURIComponent(v)
  } catch {
    return v
  }
}

// '/products/:id' 같은 패턴과 경로를 맞춰 본다. 맞으면 { id } 를, 아니면 null.
export function match(pattern, path) {
  const a = pattern.split('/').filter(Boolean)
  const b = path.split('/').filter(Boolean)
  if (a.length !== b.length) return null
  const params = {}
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith(':')) params[a[i].slice(1)] = safeDecode(b[i])
    else if (a[i] !== b[i]) return null
  }
  return params
}
