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

  // 로그인 화면으로 보낼 때는 원래 가려던 경로를 next에 남기고, 로그인된 채 /login에 오면 그 경로로 돌려보낸다
  const here = window.location.hash.replace(/^#/, '') || '/'
  let redirect = null
  if (!hit) redirect = signedIn ? '/workspace' : '/login'
  else if (!hit.route.public && !signedIn) redirect = `/login?next=${encodeURIComponent(here)}`
  else if (signedIn && route.path === '/login') redirect = route.query.next || '/workspace'
  else if (hit.route.project && !project) redirect = '/workspace'
  if (redirect === route.path) redirect = null

  useEffect(() => {
    if (redirect) replace(redirect)
  }, [redirect])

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
