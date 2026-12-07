// 정산 화면 부품 (Figma HF / ACCOUNTING / COMPONENTS & STATES)
import { useId } from 'react'

// HF / Accounting metric: 라벨 · 큰 금액 · 설명
export function Metric({ label, value, note }) {
  return (
    <div className="ac-metric">
      <p className="ac-metric__label">{label}</p>
      <p className="ac-metric__value">{value}</p>
      <p className="ac-metric__note">{note}</p>
    </div>
  )
}

export function Metrics({ children }) {
  return <div className="ac-metrics">{children}</div>
}

// HF / Accounting read-only datum: 왼쪽 라벨 160 · 오른쪽 값
export function Datum({ label, children }) {
  return (
    <div className="ac-datum">
      <span className="ac-datum__label">{label}</span>
      <span className="ac-datum__value">{children}</span>
    </div>
  )
}

// 모달 안 상태 상자 (오류·저장 중·실패)
export function InlineStatus({ tone, children }) {
  return (
    <div className={`ac-status ${tone === 'error' ? 'ac-status--error' : ''}`} role={tone === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  )
}

// 라벨(Figma 문구 그대로) + 56px 입력칸 + 오류 도움말
export function AcField({ label, error, children }) {
  const id = useId()
  return (
    <div className="ac-field">
      <label className="ac-field__label" htmlFor={id}>
        {label}
      </label>
      {children({ id, invalid: !!error, describedBy: error ? `${id}-err` : undefined })}
      {error && (
        <p className="ac-field__error" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  )
}

// HF / Accounting transaction type: 수입 · 지출
export function TypeChoice({ value, onChange, disabled }) {
  return (
    <div className="ac-type" role="radiogroup" aria-label="구분">
      <span className="ac-type__label">구분</span>
      <div className="ac-type__choices">
        {[
          ['income', '수입'],
          ['expense', '지출'],
        ].map(([v, l]) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={value === v}
            className="ac-type__btn"
            disabled={disabled}
            onClick={() => onChange(v)}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  )
}
