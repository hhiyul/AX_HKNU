// 공통 부품 (Figma HF / UI COMPONENTS). 섹션 화면은 이것부터 쓰고, 없으면 섹션 안에서 만든다.
import { useId } from 'react'
import { LoaderCircle } from 'lucide-react'

// Button: variant 'secondary'(기본) | 'primary' | 'quiet' | 'ghost' | 'danger', size 'sm'(40) | 기본(44) | 'md'(48) | 'lg'(56)
export function Button({ variant = 'secondary', size, block, regular, selected, loading, icon: Icon, className = '', children, type = 'button', ...rest }) {
  const cls = [
    'hf-btn',
    `hf-btn--${variant}`,
    size && `hf-btn--${size}`,
    block && 'hf-btn--block',
    regular && 'hf-btn--regular',
    selected && 'hf-btn--selected',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <button type={type} className={cls} aria-pressed={selected === undefined ? undefined : !!selected} {...rest}>
      {loading ? <LoaderCircle size={18} className="hf-spin" aria-hidden /> : Icon ? <Icon size={20} aria-hidden /> : null}
      {children}
    </button>
  )
}

export function IconButton({ label, icon: Icon, size = 20, outline, className = '', ...rest }) {
  return (
    <button type="button" className={`hf-icon-btn ${outline ? 'hf-icon-btn--outline' : ''} ${className}`} aria-label={label} title={label} {...rest}>
      <Icon size={size} aria-hidden />
    </button>
  )
}

// 라벨 + 입력칸 + 도움말/오류. required면 라벨 뒤에 '필수' 표시.
export function Field({ label, required, optional, hint, error, children, className = '', id: given, style }) {
  const auto = useId()
  const id = given || auto
  return (
    <div className={`hf-field ${className}`} style={style}>
      {label && (
        <label className="hf-label" htmlFor={id}>
          {label}
          {required && <span className="hf-req">필수</span>}
          {optional && <span className="c-tertiary"> (선택)</span>}
        </label>
      )}
      {typeof children === 'function' ? children({ id, invalid: !!error }) : children}
      {error ? (
        <p className="hf-error" role="alert">
          {error}
        </p>
      ) : (
        hint && <p className="hf-hint">{hint}</p>
      )}
    </div>
  )
}

export function Input({ large, invalid, className = '', ...rest }) {
  return <input className={`hf-input ${large ? 'hf-input--lg' : ''} ${className}`} aria-invalid={invalid || undefined} {...rest} />
}

export function TextArea({ invalid, className = '', rows = 4, ...rest }) {
  return <textarea className={`hf-input ${className}`} rows={rows} aria-invalid={invalid || undefined} {...rest} />
}

export function Select({ options = [], className = '', large, ...rest }) {
  return (
    <select className={`hf-input ${large ? 'hf-input--lg' : ''} ${className}`} {...rest}>
      {options.map((o) => {
        const v = typeof o === 'string' ? o : o.value
        return (
          <option key={v} value={v}>
            {typeof o === 'string' ? o : o.label}
          </option>
        )
      })}
    </select>
  )
}

export function Checkbox({ label, className = '', ...rest }) {
  return (
    <label className={`hf-check ${className}`}>
      <input type="checkbox" {...rest} />
      {label && <span>{label}</span>}
    </label>
  )
}

export function Notice({ title, children, tone, className = '', action }) {
  return (
    <div className={`hf-notice ${tone === 'error' ? 'hf-notice--error' : ''} ${className}`} role={tone === 'error' ? 'alert' : undefined}>
      {title && <p className="hf-notice__title">{title}</p>}
      {children && <div className="hf-notice__body">{children}</div>}
      {action}
    </div>
  )
}

export function Card({ as: As = 'div', r12, className = '', children, ...rest }) {
  return (
    <As className={`hf-card ${r12 ? 'hf-card--r12' : ''} ${className}`} {...rest}>
      {children}
    </As>
  )
}

// 기록 줄: 제목 | 열(200) | 작은 열(160) | 끝(80, 오른쪽 정렬). onClick 있으면 버튼.
export function RecordRow({ title, col, colSm, end, onClick, className = '', children, ...rest }) {
  const body = (
    <>
      <span className="hf-row__title">{title}</span>
      {col !== undefined && <span className="hf-row__col">{col}</span>}
      {colSm !== undefined && <span className="hf-row__col--sm">{colSm}</span>}
      {end !== undefined && <span className="hf-row__end">{end}</span>}
      {children}
    </>
  )
  return onClick ? (
    <button type="button" className={`hf-row ${className}`} onClick={onClick} {...rest}>
      {body}
    </button>
  ) : (
    <div className={`hf-row ${className}`} {...rest}>
      {body}
    </div>
  )
}

export function Section({ title, action, children, className = '', gap }) {
  return (
    <section className={`hf-section ${className}`} style={gap !== undefined ? { gap } : undefined}>
      {(title || action) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {title && <h2 className="hf-section__title" style={{ flex: 1 }}>{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

// 월간/주간/목록 같은 선택 버튼 묶음
export function Segmented({ value, onChange, options, className = '' }) {
  return (
    <div className={`hf-seg ${className}`} role="group">
      {options.map((o) => (
        <button key={o.value} type="button" className="hf-seg__btn" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.icon && <o.icon size={18} aria-hidden />}
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Tabs({ value, onChange, options, className = '' }) {
  return (
    <div className={`hf-tabs ${className}`} role="tablist">
      {options.map((o) => (
        <button key={o.value} type="button" role="tab" className="hf-tabs__btn" aria-selected={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Chip({ pressed, children, ...rest }) {
  return (
    <button type="button" className="hf-chip" aria-pressed={!!pressed} {...rest}>
      {children}
    </button>
  )
}

export function Tag({ brand, children }) {
  return <span className={`hf-tag ${brand ? 'hf-tag--brand' : ''}`}>{children}</span>
}

export function Empty({ title, body, action }) {
  return (
    <div className="hf-empty">
      {title && <p className="t-14s">{title}</p>}
      {body && <p className="t-14r c-secondary">{body}</p>}
      {action}
    </div>
  )
}

// 숫자·날짜 형식
export const won = (n) => `${Math.round(Number(n) || 0).toLocaleString('ko-KR')}원`
export const num = (n) => (Number(n) || 0).toLocaleString('ko-KR')
export const dot = (d) => (d ? String(d).slice(0, 10).replaceAll('-', '.') : '—')
export function korDate(d) {
  if (!d) return ''
  const x = new Date(`${String(d).slice(0, 10)}T00:00:00`)
  return `${x.getFullYear()}년 ${x.getMonth() + 1}월 ${x.getDate()}일 ${'일월화수목금토'[x.getDay()]}요일`
}
// 데모 기준 '오늘' (Figma 예시는 2026년 12월)
export function today() {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}
