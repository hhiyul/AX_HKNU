// 설정 창 (Figma 수정본 'GL / 일반 · 브랜드 · 데이터 관리 · 보안 · 계정'). 보던 화면 위에 960×652 창으로 뜬다.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Eye, FileText, Package, Settings as Gear, X } from 'lucide-react'
import { replace } from '../../lib/router.js'
import { Behind, useCloseTo } from './behind.jsx'
import { useTopDialog } from './dialog.js'
import General from './panes/General.jsx'
import Brand from './panes/Brand.jsx'
import Data from './panes/Data.jsx'
import Security from './panes/Security.jsx'
import Account from './panes/Account.jsx'
import './global.css'

// 계정 아이콘: Figma는 채운 사람 모양
function PersonIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden>
      <circle cx="10" cy="10" r="10" fill="var(--ax-button-bg-selected)" />
      <circle cx="10" cy="7.2" r="3.2" fill="var(--ax-icon-brand)" />
      <path d="M4.6 16.4c.6-3 2.8-4.6 5.4-4.6s4.8 1.6 5.4 4.6z" fill="var(--ax-icon-brand)" />
    </svg>
  )
}

export const TABS = [
  { key: 'general', label: '일반', icon: Gear, Pane: General },
  { key: 'brand', label: '브랜드', icon: Package, Pane: Brand },
  { key: 'data', label: '데이터 관리', icon: FileText, Pane: Data },
  { key: 'security', label: '보안', icon: Eye, Pane: Security },
  { key: 'account', label: '계정', icon: PersonIcon, Pane: Account },
]

// 메뉴를 바꾸면 경로가 바뀌어 창이 다시 그려진다. 그때는 다시 나타나는 효과를 생략한다.
let lastUnmount = 0

export default function SettingsScreen({ params }) {
  const tab = TABS.find((t) => t.key === params.tab) || TABS[0]
  const close = useCloseTo()
  const ref = useRef(null)
  const [fresh] = useState(() => Date.now() - lastUnmount > 400)

  useEffect(() => {
    if (fresh) ref.current?.focus()
    else ref.current?.querySelector('[aria-current="page"]')?.focus()
    return () => {
      lastUnmount = Date.now()
    }
  }, [fresh])

  const trap = useTopDialog(ref, close)

  const { Pane } = tab
  return (
    <>
      <Behind nav="settings" />
      {createPortal(
        <div className={`gl-dim ${fresh ? 'gl-dim--fade' : ''}`} onMouseDown={(e) => e.target === e.currentTarget && close()}>
          <div ref={ref} className="gl-set" tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="gl-set-title" onKeyDown={trap}>
            <nav className="gl-set__nav" aria-label="설정 메뉴">
              <p className="gl-set__heading">설정</p>
              {TABS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  className="gl-set__tab"
                  aria-current={t.key === tab.key ? 'page' : undefined}
                  onClick={() => t.key !== tab.key && replace(`/settings/${t.key}`)}
                >
                  <t.icon size={20} aria-hidden />
                  {t.label}
                </button>
              ))}
            </nav>
            <section className="gl-set__body">
              <div className="gl-set__head">
                <h2 id="gl-set-title" className="gl-set__title">
                  {tab.label}
                </h2>
                <button type="button" className="hf-icon-btn gl-close" aria-label="닫기" onClick={close}>
                  <X size={20} aria-hidden />
                </button>
              </div>
              <Pane />
            </section>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
