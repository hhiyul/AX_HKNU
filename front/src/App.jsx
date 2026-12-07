// 화면 라우팅. 백엔드 연결 전이라 모든 화면은 예시 데이터로 그린다.
import { useRoute } from './lib/router.js'
import { ROUTES, matchRoute } from './routes.jsx'

export default function App() {
  const route = useRoute()
  const hit = matchRoute(route.path)
  if (!hit) {
    const Fallback = ROUTES['/login']
    return <Fallback />
  }
  const { Screen, params } = hit
  return <Screen key={route.path + JSON.stringify(route.query)} {...params} query={route.query} />
}
