// 설정 창 · 알림함은 Figma 수정본처럼 '보던 화면' 위에 겹쳐 뜬다.
// 마지막으로 연 일반 화면 경로를 기억해 두고, 그 화면을 뒤에 그린 다음 창을 띄운다.
import { Component } from 'react'
import { replace } from '../../lib/router.js'
import { useCurrent } from '../../data/store.js'
import { matchRoute } from '../../routes.jsx'
import { AppShell } from '../../ui/Shell.jsx'

const KEY = 'ax-gl-behind'
// 설정 창 · 알림함 · 브랜드 설정 화면은 뒤에 둘 화면으로 기억하지 않는다
const skip = (p) => p === '/notifications' || p === '/settings' || p.startsWith('/settings/')

function record() {
  const full = window.location.hash.replace(/^#/, '') || '/'
  const path = full.split('?')[0]
  if (skip(path)) return
  const hit = matchRoute(path)
  if (!hit || hit.route.public) return
  try {
    sessionStorage.setItem(KEY, full)
  } catch {
    /* 저장소를 못 쓰면 기본 화면을 뒤에 둔다 */
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', record)
  // 모듈이 모두 준비된 뒤 처음 연 경로도 기억
  setTimeout(record, 0)
}

function saved() {
  try {
    return sessionStorage.getItem(KEY) || ''
  } catch {
    return ''
  }
}

// 지금 뒤에 둘 화면: 기억한 경로가 열 수 없는 화면이면 홈(프로젝트 없으면 작업실)
function useBehind() {
  const { project } = useCurrent()
  const full = saved()
  const [path, search = ''] = full.split('?')
  let hit = path ? matchRoute(path) : null
  if (hit && (hit.route.public || (hit.route.project && !project))) hit = null
  if (hit) return { full, hit, query: Object.fromEntries(new URLSearchParams(search)) }
  const fallback = project ? '/home' : '/workspace'
  return { full: fallback, hit: matchRoute(fallback), query: {} }
}

export function useCloseTo() {
  const { full } = useBehind()
  return () => replace(full)
}

class Guard extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export function Behind({ nav }) {
  const { hit, query } = useBehind()
  const fallback = <AppShell nav={nav} />
  if (!hit) return fallback
  const Screen = hit.route.element
  return (
    <div className="gl-behind" inert aria-hidden="true">
      <Guard fallback={fallback}>
        <Screen params={hit.params} query={query} />
      </Guard>
    </div>
  )
}
