// GL / PROFILE HOVER MENU · 레일 프로필에 마우스를 올리면 열린다.
import { go } from '../lib/router.js'
import { Avatar, Icon } from './ui.jsx'
import { user } from '../data/sample.js'

const openPanel = (name) => window.dispatchEvent(new CustomEvent('ax:panel', { detail: name }))

export function ProfileMenu() {
  return (
    <div className="profile-menu" role="menu">
      <button type="button" className="row g12 profile-menu__who" onClick={() => go('/account')}>
        <Avatar size={40} border={1} />
        <span className="col g4 grow">
          <span className="t-16sb" style={{ letterSpacing: '0.32px' }}>
            {user.name}
          </span>
          <span className="t-14r c-tertiary" style={{ lineHeight: '22px' }}>
            {user.email}
          </span>
        </span>
      </button>
      <span className="hr" />
      <button type="button" className="profile-menu__item" role="menuitem" onClick={() => openPanel('settings')}>
        <Icon name="settings" size={20} />
        <span className="t-14sb">설정</span>
      </button>
      <button type="button" className="profile-menu__item" role="menuitem" onClick={() => openPanel('notifications')}>
        <Icon name="bell" size={20} />
        <span className="t-14sb grow">알림함</span>
        <span className="t-14r c-accent">{user.unread}</span>
      </button>
      <span className="hr" />
      <button type="button" className="profile-menu__item" role="menuitem" style={{ paddingLeft: 40 }} onClick={() => openPanel('logout')}>
        <span className="t-14sb">로그아웃</span>
      </button>
    </div>
  )
}
