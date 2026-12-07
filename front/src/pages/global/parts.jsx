// 설정 창 안에서 쓰는 줄 부품 (Figma 'Setting / *', 'Section / *', 'Notification / *').
import { Button } from '../../ui/kit.jsx'
import { replace } from '../../lib/router.js'
import { MODE, update } from '../../data/store.js'
import { signOut } from '../../data/sync.js'

export function Sec({ children }) {
  return <h3 className="gl-sec">{children}</h3>
}

// label 160 + 값(남는 폭) + 버튼. 값이 없으면 버튼이 라벨 바로 옆에 온다.
export function Row({ label, value, desc, tall, children }) {
  return (
    <div className={`gl-row ${tall || children ? 'gl-row--tall' : ''}`}>
      <div className="gl-row__head">
        <span className="gl-row__label">{label}</span>
        <div className="gl-row__value">
          {value != null && value !== '' && <span className="gl-row__text">{value}</span>}
          {children}
        </div>
      </div>
      {desc && <p className="gl-row__desc">{desc}</p>}
    </div>
  )
}

export function Act({ children, className = '', ...rest }) {
  return (
    <Button className={`gl-btn ${className}`} {...rest}>
      {children}
    </Button>
  )
}

// 켜짐/꺼짐 줄
export function SwitchRow({ title, desc, on, onChange }) {
  return (
    <div className="gl-noti">
      <div className="gl-noti__head">
        <span className="gl-noti__title">{title}</span>
        <Button className="gl-btn--32 gl-toggle" selected={undefined} aria-pressed={!!on} aria-label={`${title} ${on ? '켜짐' : '꺼짐'}`} onClick={() => onChange(!on)}>
          {on ? '켜짐' : '꺼짐'}
        </Button>
      </div>
      {desc && <p className="gl-row__desc">{desc}</p>}
    </div>
  )
}

// 로그아웃 (프로필 메뉴 · 보안)
// 앱이 먼저 '/login?next=보던 화면'으로 보내므로, 직접 로그아웃한 경우에는 그 뒤에 next 없는 /login으로 바꾼다.
export function logout() {
  if (MODE === 'demo') {
    update((d) => {
      d.session = { ...d.session, signedIn: false }
    })
  } else signOut()
  setTimeout(() => replace('/login'), 50)
}
