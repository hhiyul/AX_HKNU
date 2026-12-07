// 시작 섹션에서 함께 쓰는 부품: 단순한 틀(MiniShell), 단계 화면 틀(SetupLayout), 진행 막대, 확인 줄, 선택 버튼, 겹쳐 뜨는 창.
import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Bell, House, Settings, X } from 'lucide-react'
import { go } from '../../lib/router.js'
import { useStore } from '../../data/store.js'
import { Button } from '../../ui/kit.jsx'
import ProfileMenu from '../../ui/ProfileMenu.jsx'
import { SideNav } from '../../ui/Shell.jsx'
import Avatar from '../../ui/Avatar.jsx'
import './start.css'

// 브랜드·프로젝트 등록 전의 틀: 레일에는 홈만, 메뉴에는 홈·알림함·설정만 (Figma 'Navigation / workspace · brand')
export function MiniShell({ title, sub, children }) {
  const [menu, setMenu] = useState(false)
  const user = useStore((s) => s.user)
  return (
    <div className="hf-app">
      <SideNav title={title}>
        <nav className="hf-rail" aria-label="워크스페이스">
          <span className="hf-rail__logo" aria-label="AX STUDIO">
            AX
          </span>
          <div className="hf-rail__group">
            <button type="button" className="hf-rail__btn" aria-label="워크스페이스 홈" title="워크스페이스 홈" onClick={() => go('/workspace')}>
              <House size={24} aria-hidden />
            </button>
          </div>
          <div className="hf-rail__bottom">
            <button type="button" className="hf-rail__btn" aria-label="내 계정" aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
              <Avatar user={user} size={24} />
            </button>
            {menu && <ProfileMenu onClose={() => setMenu(false)} />}
          </div>
        </nav>
        <nav className="hf-nav" aria-label="메뉴">
          <div className="hf-nav__context">
            <span className="hf-nav__eyebrow">WORKSPACE</span>
            <strong className="t-18s">{title}</strong>
            <span className="t-14r">{sub}</span>
          </div>
          <div className="hf-nav__menus">
            <button type="button" className="hf-nav__item" onClick={() => go('/workspace')}>
              <House size={24} aria-hidden />홈
            </button>
          </div>
          <div className="hf-nav__common">
            <button type="button" className="hf-nav__item" onClick={() => go('/notifications')}>
              <Bell size={24} aria-hidden />
              알림함
            </button>
            <button type="button" className="hf-nav__item" onClick={() => go('/settings')}>
              <Settings size={24} aria-hidden />
              설정
            </button>
          </div>
        </nav>
      </SideNav>
      <main className="hf-main hf-main--full">
        <div className="hf-main__inner">{children}</div>
      </main>
    </div>
  )
}

// 단계 화면: 위 흰 줄(제목 · 브랜드 공통) + 진행 막대 + 본문 + 아래 고정 버튼 줄
export function SetupLayout({ bar, children, onPrev, secondary, onSecondary, next, onNext, nextLoading, nextDisabled }) {
  return (
    <div className="st-setup">
      <header className="st-setup__bar">
        <strong>{bar}</strong>
        <span>브랜드 공통</span>
      </header>
      <div className="st-setup__body">{children}</div>
      <footer className="st-setup__foot">
        <Button variant="ghost" className="st-prev" onClick={onPrev}>
          이전
        </Button>
        <div className="st-setup__fwd">
          {secondary && (
            <Button variant="ghost" onClick={onSecondary}>
              {secondary}
            </Button>
          )}
          <Button variant="primary" onClick={onNext} loading={nextLoading} disabled={nextLoading || nextDisabled}>
            {next}
          </Button>
        </div>
      </footer>
    </div>
  )
}

// 진행 막대. step: 지금 단계(1부터), done이면 모두 채움
export function Progress({ label, labels, step, done }) {
  const total = labels.length
  const filled = done ? total : step
  return (
    <div className="st-progress">
      <div className="st-progress__status">
        <strong>{label}</strong>
        <span>{done ? '완료' : `${step} / ${total}`}</span>
      </div>
      <div className="st-progress__track" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={filled} aria-label={label}>
        <i style={{ width: `${(filled / total) * 100}%` }} />
      </div>
      <div className="st-progress__labels">
        {labels.map((l, i) => (
          <span key={l} data-on={i < filled ? '' : undefined}>
            {i + 1}. {l}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Heading({ title, sub }) {
  return (
    <div className="st-heading">
      <h1>{title}</h1>
      {sub && <p>{sub}</p>}
    </div>
  )
}

// 확인 화면의 한 줄: 라벨 / 값 + 수정 버튼
// editor를 넘기고 editing이면 그 자리에서 고친다 (BR-01C QA: 항목별 수정)
export function SummaryRow({ label, value, empty = '나중에 입력', onEdit, editing, editor }) {
  return (
    <div className="st-sum" data-editing={editing ? '' : undefined}>
      <div className="st-sum__label">{label}</div>
      <div className="st-sum__value">
        {editing ? <div className="st-sum__editor">{editor}</div> : <p>{value || empty}</p>}
        <Button onClick={onEdit} aria-label={`${label} ${editing ? '수정 완료' : '수정'}`} aria-expanded={editor ? !!editing : undefined}>
          {editing ? '완료' : '수정'}
        </Button>
      </div>
    </div>
  )
}

// 라벨이 붙은 입력칸 (라벨 문구는 Figma 그대로 '(필수)'를 포함해 넘긴다)
export function TextField({ label, hint, error, hintDark, className = '', multiline, required, ...rest }) {
  const id = useId()
  const hintId = `${id}-h`
  const Tag = multiline ? 'textarea' : 'input'
  return (
    <div className={`st-field ${className}`}>
      <label htmlFor={id}>{label}</label>
      <Tag
        id={id}
        className="hf-input"
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={error || hint ? hintId : undefined}
        {...rest}
      />
      {error ? (
        <p id={hintId} className="st-err" role="alert">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className={`st-hint ${hintDark ? 'st-hint--dark' : ''}`}>
            {hint}
          </p>
        )
      )}
    </div>
  )
}

export function Choices({ options, value = [], onToggle, gap12, label }) {
  return (
    <div className={`st-choices ${gap12 ? 'st-choices--12' : ''}`} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" className="st-choice" aria-pressed={value.includes(o)} onClick={() => onToggle(o)}>
          {o}
        </button>
      ))}
    </div>
  )
}

export const toggle = (list, v) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

// 겹쳐 뜨는 창 (공용 Modal과 제목 크기·모서리가 달라 섹션 안에 둔다)
export function Dialog({ title, onClose, width = 640, r16, children, label }) {
  const ref = useRef(null)
  useEffect(() => {
    const h = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', h)
    ref.current?.querySelector('button:not(.st-dialog__close),input')?.focus()
    return () => window.removeEventListener('keydown', h)
  }, [onClose])
  return createPortal(
    <div className="hf-dim" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div
        ref={ref}
        className={`st-dialog ${r16 ? 'st-dialog--r16' : ''}`}
        style={{ width: `min(${width}px, 100%)` }}
        role="dialog"
        aria-modal="true"
        aria-label={label || title}
      >
        {title && (
          <div className="st-dialog__head">
            <h2>{title}</h2>
            {onClose && width >= 640 && (
              <button type="button" className="st-dialog__close" onClick={onClose} aria-label="닫기">
                <X size={16} />
              </button>
            )}
          </div>
        )}
        {children}
      </div>
    </div>,
    document.body,
  )
}

// '과장된 표현' + 은/는
export function eunNeun(word) {
  const c = word?.charCodeAt(word.length - 1) || 0
  if (c < 0xac00 || c > 0xd7a3) return '은'
  return (c - 0xac00) % 28 ? '은' : '는'
}

// 화면 사이에 잠깐 들고 다니는 값 (가입 중인 이메일, 브랜드 입력 초안)
export const temp = {
  get(key, fallback = null) {
    try {
      return JSON.parse(sessionStorage.getItem(`ax-start-${key}`)) ?? fallback
    } catch {
      return fallback
    }
  },
  set(key, v) {
    try {
      sessionStorage.setItem(`ax-start-${key}`, JSON.stringify(v))
    } catch {
      /* 저장할 수 없으면 이번 화면에서만 유지 */
    }
  },
  clear(key) {
    sessionStorage.removeItem(`ax-start-${key}`)
  },
}
