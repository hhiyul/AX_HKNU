import { useState } from 'react'
import chevronUp from '../assets/chevron-up.svg'
import { brand, project, recentConversations, user } from '../data/sample.js'
import { paths } from '../router.js'

// HF / Workspace / rail : 어두운 브랜드 목록 · 아래 프로필
function BrandRail() {
  return (
    <nav className="brand-rail" aria-label="브랜드">
      <a className="brand-rail__logo" href={`#${paths.home}`} aria-label="AX 홈">AX</a>
      <a className="brand-rail__brand t-ui" href={`#${paths.home}`} title={brand.name}>{brand.short}</a>
      <button type="button" className="brand-rail__add" aria-label="브랜드 추가">＋</button>
      <div className="brand-rail__spacer" />
      <a className="brand-rail__profile" href={`#${paths.account}`} title={`${user.name} · 내 계정`} aria-label="내 계정">
        {user.name.slice(0, 1)}
      </a>
    </nav>
  )
}

function NavItem({ to, active, children }) {
  return (
    <a className="nav-item" href={`#${to}`} aria-current={active ? 'page' : undefined}>{children}</a>
  )
}

function SidebarHead() {
  return (
    <>
      <a className="t-row-title" href={`#${paths.settings}`}>{brand.name}</a>
      <a className="t-control" href={`#${paths.home}`}>{project.name}</a>
      <p className="t-ui c-body">프로젝트</p>
      <div className="sidebar__divider" />
    </>
  )
}

function SidebarFoot({ section }) {
  return (
    <div className="sidebar__footer">
      <div className="sidebar__divider" />
      <a className="sidebar__footer-link" href={`#${paths.notifications}`}
        aria-current={section === 'notifications' ? 'page' : undefined}>알림함</a>
      <a className="sidebar__footer-link" href={`#${paths.settings}`}
        aria-current={section === 'settings' ? 'page' : undefined}>설정</a>
    </div>
  )
}

// AI Wire / History Accordion + Recent Five Conversations
function ChatHistory({ activeId }) {
  const [open, setOpen] = useState(true)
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

const NAV = [
  ['home', paths.home, '프로젝트 홈'],
  ['products', paths.products, '제품 관리'],
  ['chat', paths.chat, 'AI 채팅'],
  ['docs', paths.docs, '문서'],
  ['schedule', paths.schedule, '일정'],
  ['finance', paths.finance, '정산'],
]

// HF / Workspace / Navigation / home·products·chat·docs·schedule·finance
// AI 채팅을 고르면 그 아래에 새 채팅(40px)과 최근 대화가 열린다.
function Sidebar({ section, activeConversation }) {
  return (
    <aside className="sidebar" aria-label="프로젝트 메뉴">
      <SidebarHead />
      <nav className="sidebar__nav">
        {NAV.map(([key, to, label]) => (
          <div key={key} style={{ display: 'contents' }}>
            <NavItem to={to} active={section === key}>{label}</NavItem>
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
  return (
    <aside className="sidebar sidebar--brand" aria-label="브랜드 메뉴">
      <a className="t-row-title" href={`#${paths.brand}`}>{brand.name}</a>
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
