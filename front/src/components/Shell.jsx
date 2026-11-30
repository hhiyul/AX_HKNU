import { useState } from 'react'
import chevronUp from '../assets/chevron-up.svg'
import iconHouse from '../assets/icon-house.svg'
import iconChat from '../assets/icon-message-circle.svg'
import iconCalendar from '../assets/icon-calendar-days.svg'
import iconPackage from '../assets/icon-package.svg'
import iconFile from '../assets/icon-file-text.svg'
import iconWallet from '../assets/icon-wallet.svg'
import iconBell from '../assets/icon-bell.svg'
import iconSettings from '../assets/icon-settings.svg'
import { listConversations } from '../api/chat.js'
import { SAMPLE_MODE, useLoad } from '../api/client.js'
import { updateTheme } from '../api/auth.js'
import { go, paths } from '../router.js'
import { useSession } from '../session.jsx'
import { applyTheme } from '../theme.js'
import { Button, Choice, Dialog } from './ui.jsx'
import { useWorkspace } from '../workspace.jsx'

// HF / Workspace / rail : 어두운 브랜드 목록 · 아래 프로필
function BrandRail() {
  const userName = useSession()?.user?.name || '나'
  const { brands, brand, selectBrand } = useWorkspace()
  return (
    <nav className="brand-rail" aria-label="브랜드">
      <a className="brand-rail__logo" href={`#${paths.home}`} aria-label="AX 홈">AX</a>
      {brands.map((b) => (
        <a key={b.id} className="brand-rail__brand t-ui" href={`#${paths.brand}`} title={b.name}
          aria-current={b.id === brand?.id ? 'true' : undefined} onClick={() => selectBrand(b.id)}>{b.short}</a>
      ))}
      <a className="brand-rail__add" href={`#${paths.setupBrand}?new=1`} aria-label="브랜드 추가">＋</a>
      <div className="brand-rail__spacer" />
      <a className="brand-rail__profile" href={`#${paths.account}`} title={`${userName} · 내 계정`} aria-label="내 계정">
        {userName.slice(0, 1)}
      </a>
    </nav>
  )
}

// Lucide 아이콘을 글자색으로 칠한다(선택·다크 모드에서 색이 따라감)
function NavIcon({ src }) {
  return <span className="nav-icon" aria-hidden="true" style={{ WebkitMaskImage: `url("${src}")`, maskImage: `url("${src}")` }} />
}

function NavItem({ to, active, icon, children }) {
  return (
    <a className="nav-item" href={`#${to}`} aria-current={active ? 'page' : undefined}>
      <NavIcon src={icon} />{children}
    </a>
  )
}

const THEMES = [['system', '기기 설정'], ['light', '라이트'], ['dark', '다크']]

// 설정 창: 로그인 정보 · 화면 테마(계정에 저장) · 로그아웃
function SettingsDialog({ onClose }) {
  const session = useSession()
  const user = session.user
  const [theme, setTheme] = useState(user?.theme || 'system')
  const [error, setError] = useState('')

  const pick = async (next) => {
    const prev = theme
    setTheme(next)
    applyTheme(next) // 바로 보이게 먼저 적용
    setError('')
    if (SAMPLE_MODE) return
    try {
      session.signedIn(await updateTheme(next))
    } catch (err) {
      setTheme(prev)
      applyTheme(prev)
      setError(err.message)
    }
  }
  const signOut = async () => {
    await session.signOut()
    go(paths.login)
  }

  return (
    <Dialog title="설정" size="medium" onClose={onClose}>
      <section className="settings-group">
        <p className="t-row-title">로그인 정보</p>
        <div className="settings-card">
          <div className="table__identity" style={{ flex: 1 }}>
            <p className="t-control">{user?.name}</p>
            <p className="t-ui c-body">{user?.email}</p>
          </div>
          <Button href={paths.account} onClick={onClose}>계정 관리</Button>
        </div>
      </section>
      <section className="settings-group">
        <p className="t-row-title">화면 테마</p>
        <div className="choice-row choice-row--tight" role="radiogroup" aria-label="화면 테마">
          {THEMES.map(([k, l]) => <Choice key={k} selected={theme === k} onClick={() => pick(k)}>{l}</Choice>)}
        </div>
        <p className="t-ui c-body">기기 설정을 고르면 운영체제의 라이트·다크 설정을 따라요. 계정에 저장돼 다른 기기에서도 같아요.</p>
        {error && <p className="t-ui auth-field__error">{error}</p>}
      </section>
      <div className="dialog__actions dialog__actions--split">
        <Button tone="ink" onClick={signOut}>로그아웃</Button>
        <Button onClick={onClose}>닫기</Button>
      </div>
    </Dialog>
  )
}

function SidebarFoot({ section }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="sidebar__footer">
      <div className="sidebar__divider" />
      <a className="sidebar__footer-link" href={`#${paths.notifications}`}
        aria-current={section === 'notifications' ? 'page' : undefined}><NavIcon src={iconBell} />알림함</a>
      <button type="button" className="sidebar__footer-link" aria-haspopup="dialog" onClick={() => setOpen(true)}><NavIcon src={iconSettings} />설정</button>
      {open && <SettingsDialog onClose={() => setOpen(false)} />}
    </div>
  )
}

// AI Wire / History Accordion + Recent Five Conversations
function ChatHistory({ activeId }) {
  const [open, setOpen] = useState(true)
  const { project } = useWorkspace()
  const res = useLoad(() => listConversations(project.id), [project.id, activeId])
  const recentConversations = (res.data || []).filter((c) => c.message_count > 0).slice(0, 5)
    .map((c) => ({ id: c.id, title: c.title || c.preview || '제목 없는 대화' }))
  return (
    <div className="history">
      <button type="button" className="history__header" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span>최근 대화</span>
        <img className="history__chevron" src={chevronUp} width="20" height="20" alt="" />
      </button>
      {open && (
        <div className="history__list">
          {recentConversations.map((c) => (
            <a key={c.id} className="history__item" href={`#${paths.conversation(c.id)}`}
              aria-current={c.id === activeId ? 'page' : undefined} title={c.title}>
              {c.title}
            </a>
          ))}
          <a className="history__all" href={`#${paths.conversations}`}
            aria-current={activeId === 'all' ? 'page' : undefined}>전체 대화</a>
        </div>
      )}
    </div>
  )
}

// HF 최신: 홈 · AI 채팅 · 일정 · 제품 · 문서 · 정산 순서, Lucide 아이콘
const NAV = [
  ['home', paths.home, '프로젝트 홈', iconHouse],
  ['chat', paths.chat, 'AI 채팅', iconChat],
  ['schedule', paths.schedule, '프로젝트 일정', iconCalendar],
  ['products', paths.products, '제품 관리', iconPackage],
  ['docs', paths.docs, '문서 관리', iconFile],
  ['finance', paths.finance, '정산', iconWallet],
]

// HF / Workspace / Navigation / home·products·chat·docs·schedule·finance
// AI 채팅을 고르면 그 아래에 새 채팅(40px)과 최근 대화가 열린다.
function Sidebar({ section, activeConversation }) {
  return (
    <aside className="sidebar" aria-label="프로젝트 메뉴">
      <nav className="sidebar__nav">
        {NAV.map(([key, to, label, icon]) => (
          <div key={key} style={{ display: 'contents' }}>
            <NavItem to={to} active={section === key} icon={icon}>{label}</NavItem>
            {key === 'chat' && section === 'chat' && (
              <>
                <a className="nav-new-chat" href={`#${paths.chatNew}`}>＋ 새 채팅</a>
                <ChatHistory activeId={activeConversation} />
              </>
            )}
          </div>
        ))}
      </nav>
      <SidebarFoot section={section} />
    </aside>
  )
}

// HF / Workspace / Navigation / brand·projects : 프로젝트를 만들기 전 브랜드 메뉴
const BRAND_NAV = [
  ['setupBrand', paths.setupBrand, '브랜드 설정'],
  ['setupProject', paths.setupProject, '프로젝트 만들기'],
]

function BrandSidebar({ section }) {
  const { brand } = useWorkspace()
  return (
    <aside className="sidebar sidebar--brand" aria-label="브랜드 메뉴">
      <a className="t-row-title" href={`#${brand ? paths.brand : paths.setupBrand}`}>{brand?.name || '새 브랜드'}</a>
      <p className="t-control">프로젝트 만들기 전</p>
      <p className="t-ui c-body">브랜드</p>
      <div className="sidebar__divider" />
      <nav className="sidebar__nav">
        {BRAND_NAV.map(([key, to, label]) => (
          <a key={key} className="nav-item nav-item--brand" href={`#${to}`}
            aria-current={section === key ? 'page' : undefined}>{label}</a>
        ))}
      </nav>
      <SidebarFoot section={section} />
    </aside>
  )
}

// mode: 'project'(프로젝트 안 메뉴) | 'brand'(프로젝트를 만들기 전 브랜드 메뉴)
export default function Shell({ section, mode = 'project', activeConversation, children }) {
  return (
    <div className="app">
      <BrandRail />
      {mode === 'brand'
        ? <BrandSidebar section={section} />
        : <Sidebar section={section} activeConversation={activeConversation} />}
      <main className="workspace">{children}</main>
    </div>
  )
}
