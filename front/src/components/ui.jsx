// HF 공통 컴포넌트: 아이콘 · 버튼 · 입력 · 안내 · 카드
import { useEffect } from 'react'
const ICONS = import.meta.glob('../assets/ax/*.svg', { eager: true, query: '?url', import: 'default' })
const iconUrl = (name) => ICONS[`../assets/ax/${name}.svg`]

export function Icon({ name, size = 24, color, className = '', style, label }) {
  const url = iconUrl(name)
  return (
    <span
      className={`ax-icon ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{
        width: size,
        height: size,
        '--icon': `url("${url}")`,
        ...(color ? { backgroundColor: color } : null),
        ...style,
      }}
    />
  )
}

export function Button({ variant = 'primary', size, block, icon, iconRight, children, className = '', ...rest }) {
  const cls = ['btn', `btn--${variant}`, size && `btn--${size}`, block && 'btn--block', className].filter(Boolean).join(' ')
  const iconColor = variant === 'primary' ? 'var(--ax-icon-inverse)' : undefined
  return (
    <button type="button" className={cls} {...rest}>
      {icon && <Icon name={icon} size={20} color={iconColor} />}
      {children}
      {iconRight && <Icon name={iconRight} size={20} color={iconColor} />}
    </button>
  )
}

export function Notice({ title, children, tone, className = '', style }) {
  return (
    <div className={`notice ${tone === 'brand' ? 'notice--brand' : ''} ${className}`} style={style}>
      {title && <p className="t-14sb">{title}</p>}
      {children && <p className="t-14r pre">{children}</p>}
    </div>
  )
}

export function Field({ label, help, error, children, className = '', style }) {
  return (
    <label className={`field ${className}`} style={style}>
      {label && <span className="field__label">{label}</span>}
      {children}
      {error ? <span className="field__error">{error}</span> : help ? <span className="field__help">{help}</span> : null}
    </label>
  )
}

export function TextInput({ invalid, radius = 12, className = '', ...rest }) {
  const r = radius === 8 ? 'input--r8' : radius === 6 ? 'input--r6' : ''
  return <input className={`input ${r} ${className}`} aria-invalid={invalid || undefined} {...rest} />
}

export function TextArea({ invalid, rows = 4, className = '', ...rest }) {
  return <textarea className={`input ${className}`} rows={rows} aria-invalid={invalid || undefined} {...rest} />
}

export function Choice({ selected, children, onClick, style }) {
  return (
    <button type="button" className="choice" aria-pressed={!!selected} onClick={onClick} style={style}>
      {`${selected ? '●' : '○'}  ${children}`}
    </button>
  )
}

/* AX / BUTTON / FILTER */
export function Chip({ selected, children, onClick, size, style }) {
  return (
    <button type="button" className={`chip ${size === 'sm' ? 'chip--sm' : ''}`} aria-pressed={!!selected} onClick={onClick} style={style}>
      {children}
    </button>
  )
}

/* 여러 개를 고르는 칩 묶음 */
export function ChipGroup({ options, value = [], onChange, gap = 16, multiple = true }) {
  const toggle = (o) => {
    if (!multiple) return onChange([o])
    onChange(value.includes(o) ? value.filter((v) => v !== o) : [...value, o])
  }
  return (
    <div className="row wrap" style={{ gap }}>
      {options.map((o) => (
        <Chip key={o} selected={value.includes(o)} onClick={() => toggle(o)}>
          {o}
        </Chip>
      ))}
    </div>
  )
}

/* AX / HF / Field / 1080 · 498 (Single line · Multiline) */
export function FormField({ label, hint, multiline, value, onChange, placeholder, invalid, type = 'text', style }) {
  return (
    <div className="field" style={style}>
      {label && <span className="field__label">{label}</span>}
      {multiline ? (
        <textarea
          className="input textarea-104"
          {...(onChange ? { value } : { defaultValue: value })}
          placeholder={placeholder}
          aria-invalid={invalid || undefined}
          onChange={(e) => onChange?.(e.target.value)}
        />
      ) : (
        <input
          className="input"
          type={type}
          {...(onChange ? { value } : { defaultValue: value })}
          placeholder={placeholder}
          aria-invalid={invalid || undefined}
          onChange={(e) => onChange?.(e.target.value)}
        />
      )}
      {hint && <span className={invalid ? 'field__error' : 'field__help'}>{hint}</span>}
    </div>
  )
}

export function Modal({ children, onClose, width = 640, radius = 16, style, className = '' }) {
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className={`modal ${className}`} role="dialog" aria-modal="true" style={{ width, borderRadius: radius, ...style }}>
        {children}
      </div>
    </div>
  )
}

/* 모달 제목 + 닫기(X) + 설명 */
export function ModalHead({ title, children, onClose }) {
  return (
    <div className="col g8">
      <div className="row g16">
        <h2 className="t-24sb grow">{title}</h2>
        {onClose && (
          <button type="button" className="icon-btn" aria-label="닫기" onClick={onClose}>
            <Icon name="x" size={16} />
          </button>
        )}
      </div>
      {children && <p className="t-16r pre">{children}</p>}
    </div>
  )
}

/* 화면 아래 잠깐 뜨는 알림 (GL / FEEDBACK) */
export function Toast({ children, onDone, ms = 2400 }) {
  useEffect(() => {
    const t = setTimeout(() => onDone?.(), ms)
    return () => clearTimeout(t)
  }, [onDone, ms])
  return (
    <div className="toast" role="status">
      {children}
    </div>
  )
}

export function Card({ children, r8, className = '', style, ...rest }) {
  return (
    <div className={`card ${r8 ? 'card--r8' : ''} ${className}`} style={style} {...rest}>
      {children}
    </div>
  )
}

/* Google 공식 G 로고 (branding guidelines) */
export function GoogleG({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  )
}

export function Avatar({ size = 24, src, border = 0.6 }) {
  return (
    <span
      className="shrink0"
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        display: 'inline-flex',
        border: `${border}px solid var(--ax-avatar-border-default)`,
        background: 'var(--ax-avatar-bg-default)',
      }}
    >
      <img src={src || iconUrl('avatar-default')} alt="" width={size} height={size} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </span>
  )
}
