// 공통 화면 경로: 알림함 · 설정 창 · 브랜드 설정. 모두 프로젝트를 고르지 않아도 열린다.
import Notifications from './Notifications.jsx'
import Settings from './Settings.jsx'
import { BrandBasic, BrandMore } from './BrandEdit.jsx'

export const routes = [
  { path: '/notifications', element: Notifications },
  { path: '/settings', element: Settings },
  { path: '/settings/brand/edit', element: BrandBasic },
  { path: '/settings/brand/more', element: BrandMore },
  { path: '/settings/:tab', element: Settings },
]
