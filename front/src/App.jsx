// 화면 라우팅 + 로그인 확인. 로그인 전에는 인증 화면만, 프로젝트가 없으면 프로젝트 화면은 열지 않는다.
import { useEffect } from 'react'
import { go, useRoute } from './lib/router.js'
import { SessionProvider, useSession } from './lib/session.jsx'
import { ROUTES, matchRoute } from './routes.jsx'

// 로그인 없이 여는 화면
const PUBLIC = ['/', '/login', '/signup', '/verify', '/reset', '/reset/sent', '/reset/new', '/reset/done']
// 로그인한 사람이 열면 워크스페이스로 보낸다
const GUEST_ONLY = ['/', '/login', '/signup']
// 지금 고른 프로젝트가 있어야 여는 화면
const PROJECT_SCOPED = /^\/(home|products|chat|docs|schedule|accounting)(\/|$)/

function Loading() {
  return (
    <div className="auth" role="status" aria-live="polite">
      <p className="t-14r c-secondary">불러오는 중이에요…</p>
    </div>
  )
}

function Routed() {
  const route = useRoute()
  const { status, project } = useSession()
  const isPublic = PUBLIC.includes(route.path)
  const redirect =
    status === 'guest' && !isPublic
      ? '/login'
      : status === 'ready' && GUEST_ONLY.includes(route.path)
        ? '/workspace'
        : status === 'ready' && !project && PROJECT_SCOPED.test(route.path)
          ? '/projects'
          : null

  useEffect(() => {
    if (redirect) go(redirect)
  }, [redirect])

  if (status === 'loading' || redirect) return <Loading />
  const hit = matchRoute(route.path)
  if (!hit) {
    const Fallback = ROUTES[status === 'ready' ? '/workspace' : '/login']
    return <Fallback query={route.query} />
  }
  const { Screen, params } = hit
  return <Screen key={route.path + JSON.stringify(route.query)} {...params} query={route.query} />
}

export default function App() {
  return (
    <SessionProvider>
      <Routed />
    </SessionProvider>
  )
}
