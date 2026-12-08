// 일정 오른쪽 패널(408 × 804): 제목 · 내부 스크롤 본문 · 아래 고정 행동
import { Notice } from '../../components/ui.jsx'
import { COLORS, REPEATS, colorName, colorOf, repeatLabel } from './store.js'

export function Panel({ title, sub, children, actions, align = 'end' }) {
  return (
    <section className="sc-panel" aria-label={title}>
      <header className="sc-panel__head">
        <h2 className="t-24sb">{title}</h2>
        {sub && <p className="t-13r">{sub}</p>}
      </header>
      <div className="sc-panel__body">{children}</div>
      {actions && <div className={`sc-panel__actions sc-panel__actions--${align}`}>{actions}</div>}
    </section>
  )
}

/* 날짜 칸 오른쪽 목록의 할 일 카드 */
export function TaskCard({ t, state, projectName, colors, source, onClick }) {
  return (
    <button type="button" className="sc-task" style={{ borderLeftColor: colorOf(t, colors) }} onClick={onClick}>
      <p className="t-16sb">{t.title}</p>
      <p className="t-13r c-brand">{state}</p>
      <p className="t-13r pre">{[projectName, t.note].filter(Boolean).join('\n')}</p>
      {source && <p className="t-13r c-secondary">{source}</p>}
    </button>
  )
}

/* ROW: 제목 · 두 줄 정보 · 오른쪽 아래 행동 글자(열기 등) */
export function Row({ title, lines, action = '열기', selected, onClick }) {
  return (
    <button type="button" className="sc-row" aria-pressed={selected === undefined ? undefined : selected} onClick={onClick}>
      <span className="t-14sb">{title}</span>
      {lines.filter(Boolean).map((l, i) => (
        <span key={i} className="t-13r">
          {l}
        </span>
      ))}
      <span className="t-13r sc-row__action">{action}</span>
    </button>
  )
}

/* 읽기 전용 칸(SC-06 · 14) */
export function ReadField({ label, value, children }) {
  return (
    <div className="field">
      <span className="field__label">{label}</span>
      <div className="input sc-read">{value}</div>
      {children}
    </div>
  )
}

function ColorField({ value, onChange }) {
  return (
    <div className="field">
      <div className="row between">
        <span className="field__label">색상</span>
        <span className="t-13r">{colorName(value)}</span>
      </div>
      <div className="row g16" role="radiogroup" aria-label="일정 색상">
        {COLORS.map(([k, name, css]) => (
          <button key={k} type="button" role="radio" className="color-dot" aria-checked={value === k} aria-pressed={value === k} aria-label={name} style={{ background: css }} onClick={() => onChange(k)} />
        ))}
      </div>
    </div>
  )
}

function Label({ text, required }) {
  return (
    <span className="field__label">
      {text}
      {required && '(필수)'}
    </span>
  )
}

/* Inline task creation (SC-03~05) · 할 일 수정(SC-07) */
export function TaskFields({ form, set, errors, projectName, editing }) {
  return (
    <div className="col g16">
      <div className="field">
        <Label text="할 일" required />
        <input className="input" value={form.title} placeholder="할 일을 입력해 주세요." aria-invalid={!!errors?.title || undefined} onChange={(e) => set('title', e.target.value)} />
        {errors?.title && <span className="field__error">{errors.title}</span>}
      </div>
      <div className="field">
        <Label text="날짜" required={editing} />
        <input className="input" type="date" value={form.date} aria-invalid={!!errors?.date || undefined} onChange={(e) => set('date', e.target.value)} />
        <span className={errors?.date ? 'field__error' : 'field__help'}>{errors?.date || '왼쪽 달력에서 날짜를 바꿀 수 있어요.'}</span>
      </div>
      {!editing && <ReadField label="소속" value={projectName} />}
      <div className="field">
        <span className="field__label">반복</span>
        {form.locked ? (
          <div className="input sc-read" title="반복은 만들 때만 정할 수 있어요.">
            {repeatLabel(form.repeat)}
          </div>
        ) : (
          <select className="input" value={form.repeat} onChange={(e) => set('repeat', e.target.value)}>
            {REPEATS.map(([k, l]) => (
              <option key={k} value={k}>
                {l}
              </option>
            ))}
          </select>
        )}
      </div>
      <ColorField value={form.color} onChange={(v) => set('color', v)} />
      <div className="field">
        <span className="field__label">메모</span>
        <textarea className="input sc-memo" value={form.note} placeholder="메모를 남길 수 있어요." onChange={(e) => set('note', e.target.value)} />
      </div>
    </div>
  )
}

/* 상단 안내(Notice / 제품 사진 촬영 · 완료 등) */
export function PanelNotice({ title, children }) {
  return (
    <Notice title={title} className="sc-notice">
      {children}
    </Notice>
  )
}

