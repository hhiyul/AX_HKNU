import { useState } from 'react'
import chevronUp from '../assets/chevron-up.svg'
import { brand, project, recentConversations, user } from '../data/sample.js'
import { paths } from '../router.js'

// Wire / Brand Rail
function BrandRail() {
  return (
    <nav className="brand-rail" aria-label="브랜드">
      <a className="brand-rail__logo" href={`#${paths.home}`} aria-label="AX 홈">AX</a>
      <a className="brand-rail__brand t-ui" href={`#${paths.home}`} title={brand.name}>{brand.short}</a>
      <button type="button" className="brand-rail__add" aria-label="브랜드 추가">＋</button>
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
      <p className="t-row-title">{brand.name}</p>
      <p className="t-control">{project.name}</p>
      <p className="t-ui">프로젝트</p>
      <div className="sidebar__divider" />
    </>
  )
}

function SidebarFoot() {
  return (
    <>
      <div className="sidebar__spacer" />
      <a className="sidebar__footer-link t-control" href={`#${paths.notifications}`}>알림함</a>
      <a className="sidebar__footer-link t-ui" href={`#${paths.settings}`}>브랜드 정보·설정</a>
      <a className="sidebar__footer-link t-ui" href={`#${paths.account}`}>{user.name} · 내 계정</a>
    </>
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
          <a className="nav-action" href={`#${paths.conversations}`}>전체 대화</a>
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

// Navigation / home : 프로젝트 홈 등 일반 화면
function HomeSidebar({ section, showHistory }) {
  return (
    <aside className="sidebar" aria-label="프로젝트 메뉴">
      <SidebarHead />
      <nav className="sidebar__nav">
        {NAV.map(([key, to, label]) => (
          <div key={key} style={{ display: 'contents' }}>
            <NavItem to={to} active={section === key}>{label}</NavItem>
            {key === 'chat' && showHistory && (
              <div className="nav-history t-ui">
                <p>지난 대화</p>
                <a href={`#${paths.conversation(recentConversations[0].id)}`}>{recentConversations[0].title}</a>
              </div>
            )}
          </div>
        ))}
      </nav>
      <SidebarFoot />
    </aside>
  )
}

// AI Wire / Project Sidebar With Chat History : AI 채팅 화면
function ChatSidebar({ activeConversation }) {
  return (
    <aside className="sidebar sidebar--chat" aria-label="프로젝트 메뉴">
      <SidebarHead />
      <nav className="sidebar__nav">
        {NAV.map(([key, to, label]) => (
          <div key={key} style={{ display: 'contents' }}>
            <NavItem to={to} active={key === 'chat'}>{label}</NavItem>
            {key === 'chat' && (
              <>
                <a className="nav-action" href={`#${paths.chatNew}`}>새 대화</a>
                <ChatHistory activeId={activeConversation} />
              </>
            )}
          </div>
        ))}
      </nav>
      <SidebarFoot />
    </aside>
  )
}

export default function Shell({ section, sidebar = 'home', showHistory, activeConversation, children }) {
  return (
    <div className="app">
      <BrandRail />
      {sidebar === 'chat'
        ? <ChatSidebar activeConversation={activeConversation} />
        : <HomeSidebar section={section} showHistory={showHistory} />}
      <main className="workspace">{children}</main>
    </div>
  )
}
