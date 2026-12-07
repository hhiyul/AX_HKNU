// 모든 화면 경로. 각 섹션(pages/*/routes.jsx)이 자기 경로를 내보낸다.
import { match } from './lib/router.js'
import { routes as start } from './pages/start/routes.jsx'
import { routes as products } from './pages/products/routes.jsx'
import { routes as ai } from './pages/ai/routes.jsx'
import { routes as docs } from './pages/docs/routes.jsx'
import { routes as editor } from './pages/editor/routes.jsx'
import { routes as schedule } from './pages/schedule/routes.jsx'
import { routes as accounting } from './pages/accounting/routes.jsx'
import { routes as global } from './pages/global/routes.jsx'

export const ROUTES = [...start, ...products, ...ai, ...editor, ...docs, ...schedule, ...accounting, ...global]

export function matchRoute(path) {
  for (const r of ROUTES) {
    const params = match(r.path, path)
    if (params) return { route: r, params }
  }
  return null
}
