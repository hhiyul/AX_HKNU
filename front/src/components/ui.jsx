// 와이어프레임 공통 원본(WF / Controls, Wire / Start, AX UI) 대응 컴포넌트

export function Button({ variant, href, children, ...rest }) {
  const className = ['btn', variant && `btn--${variant}`].filter(Boolean).join(' ')
  if (href) return <a className={className} href={`#${href}`} {...rest}>{children}</a>
  return <button type="button" className={className} {...rest}>{children}</button>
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

// WF / Product / Metric
export function MetricCard({ label, value, note }) {
  return (
    <Card gap8>
      <p className="t-ui">{label}</p>
      <p className="t-section">{value}</p>
      <p className="t-ui">{note}</p>
    </Card>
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

// Wire / Start / Photo Placeholder
export function PhotoPlaceholder({ label, meta = '대표 이미지', width = 208 }) {
  return (
    <div className="photo" style={{ width }}>
      <div className="photo__image t-ui">{label}</div>
      <p className="t-ui">{meta}</p>
    </div>
  )
}

// Wire / Start / Textarea
export function TextField({ label, placeholder, help, id, ...rest }) {
  return (
    <div className="field">
      <label className="t-control" htmlFor={id}>{label}</label>
      <textarea id={id} className="field__input" placeholder={placeholder} {...rest} />
      {help && <p className="t-ui">{help}</p>}
    </div>
  )
}

// Wire / Start / Suggested Action
export function SuggestedAction({ title, body, action = '시작하기', href }) {
  return (
    <a className="suggested" href={href ? `#${href}` : undefined} role={href ? undefined : 'button'} tabIndex={0}>
      <p className="t-row-title">{title}</p>
      <p>{body}</p>
      <p>{action}</p>
    </a>
  )
}

export function PageHeading({ title, subtitle }) {
  return (
    <header className="page-heading container">
      <h1 className="t-page">{title}</h1>
      {subtitle && <p className="t-control">{subtitle}</p>}
    </header>
  )
}
