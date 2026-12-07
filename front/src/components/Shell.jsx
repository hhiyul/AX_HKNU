// AX / HF / Brand rail + Navigation + Workspace (1920 = 64 + 240 + 1616)
import { useEffect, useState } from 'react'
import { go } from '../lib/router.js'
import { Avatar, Icon } from './ui.jsx'
import { ProfileMenu } from './ProfileMenu.jsx'
import { profilePhotoSrc } from '../api/auth.js'
import { LogoutDialog, NotificationsDrawer, SettingsModal } from './GlobalPanels.jsx'
import { brandInitial, useSession } from '../lib/session.jsx'

/* 설정·알림함·로그아웃은 현재 화면 위에 띄운다 */
export const openPanel = (name) => window.dispatchEvent(new CustomEvent('ax:panel', { detail: name }))

const WORK_MENUS = [
  { key: 'home', label: '홈', icon: 'home' },
  { key: 'products', label: '제품 관리', icon: 'package', to: '/products' },
  { key: 'docs', label: '문서 관리', icon: 'file-text', to: '/docs' },
  { key: 'schedule', label: '일정 관리', icon: 'calendar-days', to: '/schedule' },
  { key: 'accounting', label: '정산 관리', icon: 'wallet', to: '/accounting' },
  { key: 'chat', label: 'AI 어시', icon: 'message-circle', to: '/chat' },
]

export function BrandRail({ badge }) {
  const [menu, setMenu] = useState(false)
  const { brand, user } = useSession()
  if (badge === true) badge = brand ? brandInitial(brand) : null
  return (
    <nav className="rail" aria-label="AX STUDIO">
      <p className="en t-18sb" style={{ letterSpacing: 0 }}>
        AX
      </p>
      <button type="button" className="rail__btn" aria-label="워크스페이스 홈" onClick={() => go('/workspace')}>
        <Icon name="home" />
      </button>
      <button type="button" className="rail__btn" aria-label="새 프로젝트 만들기" onClick={() => go('/projects/new')}>
        <Icon name="folder-plus" />
      </button>
      {badge && (
        <button type="button" className="rail__brand" aria-label={`${brand?.name || ''} 브랜드`} onClick={() => go('/brand/basic')}>
          {badge}
        </button>
      )}
      <div className="rail__profile" onMouseEnter={() => setMenu(true)} onMouseLeave={() => setMenu(false)}>
        <button type="button" aria-label="계정" onClick={() => go('/account')}>
          <Avatar size={24} src={profilePhotoSrc(user)} />
        </button>
        {menu && <ProfileMenu />}
      </div>
    </nav>
  )
}

function NavItem({ item, selected, onClick }) {
  return (
    <button type="button" className="nav__item" aria-current={selected ? 'page' : undefined} onClick={onClick}>
      <Icon name={item.icon} />
      <span className="t-14r">{item.label}</span>
    </button>
  )
}

/* scope: 'project' (브랜드·프로젝트) | 'workspace' (브랜드 공통) */
export function Navigation({ scope = 'project', active }) {
  const { brand, project, projectBrand } = useSession()
  const ctx =
    scope === 'workspace' || !project
      ? { title: brand?.name || '브랜드 공통', sub: '모든 작업을 한곳에서' }
      : { title: projectBrand?.name || '브랜드 없음', sub: project.name }
  const homeTo = scope === 'workspace' ? '/workspace' : '/home'
  return (
    <aside className="nav">
      <button type="button" className="nav__context" onClick={() => go('/projects')}>
        <span className="en t-13r" style={{ letterSpacing: '0.13px' }}>
          WORKSPACE
        </span>
        <span className="t-18sb">{ctx.title}</span>
        <span className="t-14r">{ctx.sub}</span>
      </button>
      <div className="nav__menus">
        {WORK_MENUS.map((m) => (
          <NavItem key={m.key} item={m} selected={active === m.key} onClick={() => go(m.to || homeTo)} />
        ))}
      </div>
      <div className="nav__common">
        <NavItem item={{ label: '알림함', icon: 'bell' }} selected={active === 'notifications'} onClick={() => openPanel('notifications')} />
        <NavItem item={{ label: '설정', icon: 'settings' }} selected={active === 'settings'} onClick={() => openPanel('settings')} />
      </div>
    </aside>
  )
}

/* 기본 앱 화면: 레일 + 내비게이션 + 작업 영역 */
/* 좁은 화면(1024px 이하) 위쪽 줄: 메뉴 열기 + 현재 메뉴 이름. 데스크톱에서는 CSS로 숨긴다 */
function MobileTopBar({ scope, active, onMenu }) {
  const { brand, project } = useSession()
  const current = WORK_MENUS.find((m) => m.key === active)
  const title = current?.label || (scope === 'workspace' || !project ? brand?.name || 'AX STUDIO' : project.name)
  return (
    <header className="mtop">
      <button type="button" className="mtop__btn" aria-label="메뉴 열기" onClick={onMenu}>
        <Icon name="menu" />
      </button>
      <p className="t-16sb grow mtop__title">{title}</p>
      <button type="button" className="mtop__btn" aria-label="알림함" onClick={() => openPanel('notifications')}>
        <Icon name="bell" />
      </button>
    </header>
  )
}

export function AppShell({ scope, active, children, workClass = '', overlay, railBadge }) {
  const [panel, setPanel] = useState(null)
  const [navOpen, setNavOpen] = useState(false)
  useEffect(() => {
    const on = (e) => {
      setPanel(e.detail)
      setNavOpen(false)
    }
    const shut = () => setNavOpen(false)
    window.addEventListener('ax:panel', on)
    window.addEventListener('hashchange', shut)
    return () => {
      window.removeEventListener('ax:panel', on)
      window.removeEventListener('hashchange', shut)
    }
  }, [])
  const close = () => setPanel(null)
  return (
    <div className={`app ${navOpen ? 'app--nav-open' : ''}`}>
      {panel === 'settings' && <SettingsModal onClose={close} />}
      {panel === 'notifications' && <NotificationsDrawer onClose={close} />}
      {panel === 'logout' && <LogoutDialog onClose={close} />}
      <MobileTopBar scope={scope} active={active} onMenu={() => setNavOpen(true)} />
      <div className="app__scrim" aria-hidden="true" onClick={() => setNavOpen(false)} />
      <BrandRail badge={railBadge} />
      <Navigation scope={scope} active={active} />
      <main className={`work ${workClass}`}>{children}</main>
      {overlay}
    </div>
  )
}

/* 작업 영역 안: 제목 고정 + 본문 스크롤 (Local screen heading / Content viewport) */
export function Page({ title, sub, actions, children, width = 1080, headPad = '32px 0 24px', bodyGap = 32, before, footer, footerSurface, headExtra }) {
  return (
    <div className="page">
      {before}
      {(title || sub) && (
        <header className="page__head" style={{ width, padding: headPad }}>
          <div className="row g24 wfull">
            <h1 className="t-30b grow">{title}</h1>
            {actions}
          </div>
          {sub && <p className="t-14r pre">{sub}</p>}
          {headExtra}
        </header>
      )}
      <div className="page__body scroll-y">
        <div className="page__inner" style={{ width, gap: bodyGap }}>
          {children}
        </div>
      </div>
      {footer && (
        <div className="page__footer" style={footerSurface ? { background: 'var(--ax-bg-surface)' } : undefined}>
          <div>{footer}</div>
        </div>
      )}
    </div>
  )
}
