// 레일 아래 프로필을 누르면 뜨는 메뉴 (Figma 수정본 'GL / PROFILE HOVER MENU' 280).
// 메뉴가 열린 동안 레일의 아바타는 40px로 커진다.
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Bell, Settings } from 'lucide-react'
import { go } from '../lib/router.js'
import { alive, useStore } from '../data/store.js'
import { logout } from '../pages/global/parts.jsx'
import Avatar from './Avatar.jsx'
import '../pages/global/global.css'

export default function ProfileMenu({ onClose }) {
  const menuRef = useRef(null)
  const meRef = useRef(null)
  const user = useStore((s) => s.user)
  const unread = useStore((s) => alive(s.notifications).filter((n) => !n.read).length)

  useEffect(() => {
    const opener = document.activeElement
    menuRef.current?.querySelector('[role="menuitem"]')?.focus()
    const down = (e) => {
      if (menuRef.current?.contains(e.target) || meRef.current?.contains(e.target)) return
      onClose()
    }
    const key = (e) => {
      if (e.key !== 'Escape') return
      onClose()
      opener?.focus?.()
    }
    document.addEventListener('mousedown', down)
    window.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('mousedown', down)
      window.removeEventListener('keydown', key)
    }
  }, [onClose])

  const to = (p) => () => {
    onClose()
    go(p)
  }

  // 위아래 화살표로 항목 사이를 옮긴다
  const arrows = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const items = [...menuRef.current.querySelectorAll('[role="menuitem"]')]
    const i = items.indexOf(document.activeElement)
    const next = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length
    items[next]?.focus()
  }

  return createPortal(
    <>
      <div ref={menuRef} className="gl-pm" role="menu" aria-label="내 계정" onKeyDown={arrows}>
        <button type="button" className="gl-pm__open" role="menuitem" onClick={to('/settings/account')}>
          <Avatar user={user} size={40} />
          <span className="gl-pm__id">
            <span className="gl-pm__name">{user?.name || '작가님'}</span>
            <span className="gl-pm__email">{user?.email}</span>
          </span>
        </button>
        <div className="gl-divider" />
        <button type="button" className="gl-pm__item" role="menuitem" onClick={to('/settings')}>
          <Settings size={20} aria-hidden />
          설정
        </button>
        <div className="gl-pm__row">
          <button type="button" className="gl-pm__item" role="menuitem" onClick={to('/notifications')}>
            <Bell size={20} aria-hidden />
            알림함
            {unread > 0 && <span className="sr-only">안 읽은 알림 {unread}개</span>}
          </button>
          {unread > 0 && (
            <span className="gl-pm__badge" aria-hidden>
              {unread}
            </span>
          )}
        </div>
        <div className="gl-divider" />
        <button
          type="button"
          className="gl-pm__item gl-pm__item--plain"
          role="menuitem"
          onClick={() => {
            onClose()
            logout()
          }}
        >
          로그아웃
        </button>
      </div>
      <button ref={meRef} type="button" className="gl-pm__me" aria-label="내 계정 메뉴 닫기" aria-expanded="true" onClick={onClose}>
        <Avatar user={user} size={40} />
      </button>
    </>,
    document.body,
  )
}
