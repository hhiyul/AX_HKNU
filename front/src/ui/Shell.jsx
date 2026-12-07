// 앱 틀: 왼쪽 레일(64) + 메뉴(240) + 작업 영역. Figma 'Brand rail' · 'Navigation / *' · 'Workspace'.
//
// <AppShell nav="products" title="제품 관리" subtitle="..." actions={<Button/>} width="narrow|wide|full">
//   ...본문...
// </AppShell>
//   nav: 'home' | 'products' | 'docs' | 'schedule' | 'accounting' | 'chat' | 'notifications' | 'settings' | null
//   context: 'project'(기본: 브랜드명 / 프로젝트명) | 'workspace'(브랜드 공통 / 모든 작업을 한곳에서)
//   width: narrow = 본문 1080, wide = 1440, full = 여백 없이 꽉 채움
//   head={false} 로 제목 줄을 숨기고 본문에서 직접 그릴 수 있다.
import { useEffect, useState } from 'react'
import { Bell, Menu, X, CalendarDays, FileText, FolderPlus, House, MessageCircle, Package, Settings, Wallet } from 'lucide-react'
import { go } from '../lib/router.js'
import { useCurrent, useStore } from '../data/store.js'
import ProfileMenu from './ProfileMenu.jsx'
import Avatar from './Avatar.jsx'

export const NAV = [
  { key: 'home', label: '홈', icon: House, to: '/home' },
  { key: 'products', label: '제품 관리', icon: Package, to: '/products' },
  { key: 'docs', label: '문서 관리', icon: FileText, to: '/docs' },
  { key: 'schedule', label: '일정 관리', icon: CalendarDays, to: '/schedule' },
  { key: 'accounting', label: '정산 관리', icon: Wallet, to: '/accounting' },
  { key: 'chat', label: 'AI 어시', icon: MessageCircle, to: '/chat' },
]
const COMMON = [
  { key: 'notifications', label: '알림함', icon: Bell, to: '/notifications' },
  { key: 'settings', label: '설정', icon: Settings, to: '/settings' },
]

export function Rail() {
  const [menu, setMenu] = useState(false)
  const user = useStore((s) => s.user)
  return (
    <nav className="hf-rail" aria-label="워크스페이스">
      <span className="hf-rail__logo" aria-label="AX STUDIO">
        AX
      </span>
      <div className="hf-rail__group">
        <button type="button" className="hf-rail__btn" aria-label="워크스페이스 홈" title="워크스페이스 홈" onClick={() => go('/workspace')}>
          <House size={24} aria-hidden />
        </button>
        <button type="button" className="hf-rail__btn" aria-label="새 프로젝트" title="새 프로젝트" onClick={() => go('/project/new')}>
          <FolderPlus size={24} aria-hidden />
        </button>
      </div>
      <div className="hf-rail__bottom">
        <button type="button" className="hf-rail__btn" aria-label="내 계정" aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
          <Avatar user={user} size={24} />
        </button>
        {menu && <ProfileMenu onClose={() => setMenu(false)} />}
      </div>
    </nav>
  )
}

export function Navigation({ active, context = 'project' }) {
  const { brand, project } = useCurrent()
  const unread = useStore((s) => (s.notifications || []).filter((n) => !n.read && !n.deletedAt).length)
  const ws = context === 'workspace' || !project
  const item = (n) => (
    <button
      key={n.key}
      type="button"
      className="hf-nav__item"
      aria-current={active === n.key ? 'page' : undefined}
      onClick={() => go(ws && !project && NAV.includes(n) ? '/workspace' : n.to)}
    >
      <n.icon size={24} aria-hidden />
      {n.label}
      {n.key === 'notifications' && unread > 0 && <span className="hf-nav__badge">{unread}</span>}
    </button>
  )
  return (
    <nav className="hf-nav" aria-label="메뉴">
      <div className="hf-nav__context">
        <span className="hf-nav__eyebrow">WORKSPACE</span>
        <strong className="t-18s">{ws ? '브랜드 공통' : brand?.name || '브랜드'}</strong>
        <span className="t-14r">{ws ? '모든 작업을 한곳에서' : project?.name}</span>
      </div>
      <div className="hf-nav__menus">{NAV.map(item)}</div>
      <div className="hf-nav__common">{COMMON.map(item)}</div>
    </nav>
  )
}

// 좁은 화면(모바일)에서는 레일·메뉴를 왼쪽에서 밀려 나오는 서랍으로 접고, 위쪽에 메뉴 버튼 줄을 둔다.
// 넓은 화면에서는 .hf-side 가 display: contents 라 원래 배치(레일 + 메뉴) 그대로다.
export function SideNav({ title, children }) {
  const [open, setOpen] = useState(false)
  const { brand, project } = useCurrent()
  const label = title || project?.name || brand?.name || 'AX STUDIO'
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.classList.add('hf-lock')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('hf-lock')
    }
  }, [open])
  // 메뉴 항목을 누르면 서랍을 닫는다 (같은 화면을 다시 눌러도 닫히게)
  const onClick = (e) => {
    if (e.target.closest('.hf-nav__item, .hf-rail__group button, .gl-pmenu button, [role="menuitem"]')) setOpen(false)
  }
  return (
    <>
      <header className="hf-topbar">
        <button type="button" className="hf-topbar__btn" aria-label="메뉴 열기" aria-expanded={open} onClick={() => setOpen(true)}>
          <Menu size={22} aria-hidden />
        </button>
        <span className="hf-topbar__logo en" aria-hidden>
          AX
        </span>
        <strong className="hf-topbar__title">{label}</strong>
      </header>
      {open && <div className="hf-side__dim" onClick={() => setOpen(false)} aria-hidden />}
      <div className={`hf-side${open ? ' is-open' : ''}`} onClick={onClick}>
        {children}
        <button type="button" className="hf-side__close" aria-label="메뉴 닫기" onClick={() => setOpen(false)}>
          <X size={20} aria-hidden />
        </button>
      </div>
    </>
  )
}

export function PageHead({ title, subtitle, actions, children }) {
  return (
    <header className="hf-head">
      <div className="hf-head__text">
        {typeof title === 'string' ? <h1 className="hf-head__title">{title}</h1> : title}
        {subtitle && <p className="hf-head__sub">{subtitle}</p>}
        {children}
      </div>
      {actions && <div className="hf-head__actions">{actions}</div>}
    </header>
  )
}

export function AppShell({ nav, context, title, subtitle, actions, head, width = 'narrow', className = '', children, aside }) {
  return (
    <div className="hf-app">
      <SideNav>
        <Rail />
        <Navigation active={nav} context={context} />
      </SideNav>
      <main className={`hf-main hf-main--${width} ${className}`}>
        <div className="hf-main__inner">
          {head !== false && (title || actions) && <PageHead title={title} subtitle={subtitle} actions={actions} />}
          {head && head !== true && head}
          {children}
        </div>
      </main>
      {aside}
    </div>
  )
}
