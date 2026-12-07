// 화면 라우팅. 로그인 전에는 공개 화면만, 프로젝트가 필요한 화면은 프로젝트를 고른 뒤에만 연다.
import { useEffect } from 'react'
import { replace, useRoute } from './lib/router.js'
import { useCurrent, useStore } from './data/store.js'
import { matchRoute } from './routes.jsx'
import { Overlays } from './ui/overlay.jsx'

function Routed() {
  const route = useRoute()
  const signedIn = useStore((s) => s.session?.signedIn)
  const { project } = useCurrent()
  const hit = matchRoute(route.path)
  // 로그인 확인·계정 데이터 불러오기가 끝날 때까지는 어느 화면으로도 보내지 않는다
  const loading = useStore((s) => !!s.session?.checking || s.sync?.status === 'loading')

  // 로그인 화면으로 보낼 때는 원래 가려던 경로를 next에 남기고, 로그인된 채 /login에 오면 그 경로로 돌려보낸다
  const here = window.location.hash.replace(/^#/, '') || '/'
  let redirect = null
  if (loading) redirect = null
  else if (!hit) redirect = signedIn ? '/workspace' : '/login'
  else if (!hit.route.public && !signedIn) redirect = `/login?next=${encodeURIComponent(here)}`
  else if (signedIn && route.path === '/login') redirect = route.query.next || '/workspace'
  else if (hit.route.project && !project) redirect = '/workspace'
  if (redirect === route.path) redirect = null

  useEffect(() => {
    if (redirect) replace(redirect)
  }, [redirect])

  if (loading)
    return (
      <div className="app-loading" role="status" aria-live="polite">
        <span className="app-loading__mark en">AX STUDIO</span>
        <span>작업 공간을 불러오는 중이에요…</span>
      </div>
    )
  if (redirect || !hit) return null
  const Screen = hit.route.element
  return <Screen key={route.path} params={hit.params} query={route.query} />
}

export default function App() {
  return (
    <>
      <Routed />
      <Overlays />
    </>
  )
}
