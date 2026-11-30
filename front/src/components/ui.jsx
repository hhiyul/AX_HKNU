// HF 공통 원본(HF / Workspace, AX / Button, Wire / Start) 대응 컴포넌트
import { useEffect } from 'react'
import checkIcon from '../assets/icon-selected.svg'
import closeIcon from '../assets/icon-close.svg'

// AX / Button · 14 버튼과 입력칸
// tone: 'blue'(가장 중요한 일) | 'ink'(차분한 주요 버튼) | 'soft'(곁에서 돕는 일) | 'ghost' | 기본은 테두리
// size: 32(표 안) | 36(데스크톱 기본) | 44(터치)
export function Button({ tone, size = 36, href, className, children, ...rest }) {
  const cls = ['btn', tone && `btn--${tone}`, size !== 36 && `btn--${size}`, className].filter(Boolean).join(' ')
  if (href) return <a className={cls} href={`#${href}`} {...rest}>{children}</a>
  return <button type="button" className={cls} {...rest}>{children}</button>
}

export function Card({ muted, gap8, className, children }) {
  const cls = ['card', muted && 'card--muted', gap8 && 'card--gap-8', className].filter(Boolean).join(' ')
  return <div className={cls}>{children}</div>
}

// AX UI/Card: 제목 22 Bold + 본문 14 body색
export function InfoCard({ title, body }) {
  return (
    <Card gap8>
      <p className="t-heading">{title}</p>
      <p className="t-ui card__body">{body}</p>
    </Card>
  )
}

// HF / Workspace / metric
export function MetricCard({ label, value, note }) {
  return (
    <div className="metric">
      <p className="t-ui">{label}</p>
      <p className="t-page">{value}</p>
      <p className="t-ui">{note}</p>
    </div>
  )
}

export function Section({ title, children }) {
  return (
    <section className="section">
      <h2 className="t-section">{title}</h2>
      {children}
    </section>
  )
}

export function StatusCard({ title, state, body }) {
  return (
    <Card>
      <div className="status-row">
        <p className="t-row-title">{title}</p>
        <p className="t-ui status-row__state">{state}</p>
      </div>
      <p className="t-ui">{body}</p>
    </Card>
  )
}

// HF / Workspace / photo
export function Photo({ src, alt = '', label, meta = '대표 이미지', width = 208 }) {
  return (
    <div className="photo" style={{ width }}>
      <div className="photo__image t-ui">{src ? <img src={src} alt={alt} /> : label}</div>
      <p className="t-ui">{meta}</p>
    </div>
  )
}

// "이름 · 필수" 라벨은 HF처럼 옅은 파랑 '필수' 표시로 보여준다.
export function LabelText({ children }) {
  if (typeof children !== 'string' || !/\s·\s필수$/.test(children)) return children
  return <>{children.replace(/\s·\s필수$/, '')}<span className="req-badge">필수</span></>
}

// HF / Workspace / textarea
export function TextField({ label, placeholder, help, id, ...rest }) {
  return (
    <div className="field">
      <label className="t-control" htmlFor={id}><LabelText>{label}</LabelText></label>
      <textarea id={id} className="field__input" placeholder={placeholder} {...rest} />
      {help && <p className="t-ui">{help}</p>}
    </div>
  )
}

// Wire / Start / Suggested Action
export function SuggestedAction({ title, body, action = '시작하기', href, onClick }) {
  const onKeyDown = (e) => { if (!href && onClick && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onClick() } }
  return (
    <a className="suggested" href={href ? `#${href}` : undefined} role={href ? undefined : 'button'} tabIndex={0}
      onClick={href ? undefined : onClick} onKeyDown={onKeyDown}>
      <p className="t-row-title">{title}</p>
      <p>{body}</p>
      <p className="suggested__action">{action}</p>
    </a>
  )
}

export function PageHeading({ eyebrow, title, subtitle, actions }) {
  return (
    <header className="page-heading container">
      {eyebrow && <p className="t-ui c-body page-heading__eyebrow">{eyebrow}</p>}
      <div className="page-heading__row">
        <h1 className="t-page">{title}</h1>
        {actions && <div className="btn-row btn-row--tight">{actions}</div>}
      </div>
      {subtitle && <p className="t-control page-heading__sub">{subtitle}</p>}
    </header>
  )
}

// 작업 화면 기본 틀: 제목 · 스크롤 본문 · 아래 고정 버튼 줄
export function Page({ title, subtitle, actions, footer, children }) {
  return (
    <>
      <PageHeading title={title} subtitle={subtitle} actions={actions} />
      <div className="viewport">
        <div className="container stack-32">{children}</div>
      </div>
      {footer && <PinnedFooter {...footer} />}
    </>
  )
}

// Pinned footer / Sticky action bar
export function PinnedFooter({ note, children }) {
  return (
    <div className="pinned-footer">
      <div className="container pinned-footer__bar">
        <p className="t-ui pinned-footer__note">{note}</p>
        {children}
      </div>
    </div>
  )
}

// 왼쪽 입력 848 · 오른쪽 도움 400
export function FormLayout({ aside, children }) {
  return (
    <div className="form-layout">
      <div className="form-layout__main">{children}</div>
      {aside && <aside className="form-layout__aside">{aside}</aside>}
    </div>
  )
}

// HF / Workspace / field (한 줄 입력)
export function Field({ label, help, id, multiline, className, ...rest }) {
  const Tag = multiline ? 'textarea' : 'input'
  return (
    <div className={['field', className].filter(Boolean).join(' ')}>
      <label className="t-control" htmlFor={id}><LabelText>{label}</LabelText></label>
      <Tag id={id} className={multiline ? 'field__input' : 'field__input field__input--line'} {...rest} />
      {help && <p className="t-ui">{help}</p>}
    </div>
  )
}

// HF / Workspace / Choice: 고르면 옅은 배경 + 체크
export function Choice({ selected, onClick, children }) {
  return (
    <button type="button" className="choice" aria-pressed={!!selected} onClick={onClick}>
      <span>{children}</span>
      {selected && <img src={checkIcon} width="20" height="20" alt="" />}
    </button>
  )
}

// 여러 개를 고를 수 있는 Choice 묶음
export function ChoiceGroup({ label, help, options, value, onChange, multiple = true }) {
  const toggle = (o) => {
    if (!multiple) return onChange([o])
    onChange(value.includes(o) ? value.filter((v) => v !== o) : [...value, o])
  }
  return (
    <div className="field" role="group" aria-label={label}>
      {label && <p className="t-control"><LabelText>{label}</LabelText></p>}
      <div className="choice-row">
        {options.map((o) => <Choice key={o} selected={value.includes(o)} onClick={() => toggle(o)}>{o}</Choice>)}
      </div>
      {help && <p className="t-ui c-body">{help}</p>}
    </div>
  )
}

// useLoad 결과에 맞춰 불러오는 중 · 오류 · 내용을 보여준다.
export function LoadState({ res, children }) {
  if (res.loading && !res.data) return <p className="t-ui c-body" role="status">불러오는 중…</p>
  if (res.error) {
    return (
      <div className="notice">
        <p className="t-row-title">불러오지 못했어요.</p>
        <p className="t-ui">{res.error.message}</p>
        <div className="btn-row"><Button onClick={res.reload}>다시 시도</Button></div>
      </div>
    )
  }
  return children
}

export function Divider() {
  return <div className="divider" />
}

// WF / Dialog / Surface + Header + Dim. size: small 640 · medium 960 · large 1120
// 지우기·휴지통 같은 되돌리기 어려운 동작 전에 묻는 창
export function ConfirmDialog({ title, body, confirm = '확인', busy, onConfirm, onClose }) {
  return (
    <Dialog title={title} onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>취소</Button><Button size={44} tone="ink" disabled={busy} onClick={onConfirm}>{confirm}</Button></>}>
      <p className="t-control">{body}</p>
    </Dialog>
  )
}

export function Dialog({ title, size = 'small', onClose, children, actions, labelledBy }) {
  const titleId = labelledBy || `dialog-${title}`
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="dialog-dim" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className={`dialog dialog--${size}`} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="dialog__header">
          <h2 id={titleId} className="t-section">{title}</h2>
          <button type="button" className="icon-btn" aria-label="닫기" onClick={onClose} autoFocus>
            <img src={closeIcon} width="24" height="24" alt="" />
          </button>
        </div>
        {children}
        {actions && <div className="dialog__actions">{actions}</div>}
      </div>
    </div>
  )
}

// Toast: 먹색 바탕 · 흰 글자. 3초 뒤 사라진다.
// tone="success": HF-FN 금액 18 기록 완료 알림(오른쪽 아래 흰 카드)
export function Toast({ message, onDone, tone }) {
  useEffect(() => {
    const t = setTimeout(() => onDone?.(), 3000)
    return () => clearTimeout(t)
  }, [onDone])
  return <div className={tone ? `toast toast--${tone}` : 'toast'} role="status">{message}</div>
}
