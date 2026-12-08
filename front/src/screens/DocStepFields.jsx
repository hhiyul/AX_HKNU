// 문서 작성 단계 카드: 단계 데이터(docSteps.js)의 입력칸을 그린다.
import { Button } from '../components/ui.jsx'

const reqLabel = (f) => `${f.label}${f.required ? '(필수)' : '(선택)'}`

function LineField({ f, value, onChange, onBlur }) {
  if (f.options) {
    return (
      <label className="de-field">
        <span className="t-14r">{f.label}</span>
        <select className="de-input" value={value} onChange={(e) => onChange(e.target.value)} onBlur={onBlur}>
          {f.options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
    )
  }
  return (
    <label className="de-field">
      <span className="t-14r">{reqLabel(f)}</span>
      <input className="de-input" maxLength={2000} value={value} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />
      {f.help && <span className="t-13r">{f.help}</span>}
    </label>
  )
}

function AreaField({ f, value, onChange, onBlur }) {
  return (
    <label className="de-field">
      <span className="t-14r">{reqLabel(f)}</span>
      <textarea className="de-input de-input--area" maxLength={8000} value={value} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />
      {f.help && <span className="t-13r">{f.help}</span>}
    </label>
  )
}

function TableField({ f, rows, onChange, onBlur }) {
  const setCell = (ri, ci, v) => onChange(rows.map((r, i) => (i === ri ? r.map((c, j) => (j === ci ? v : c)) : r)))
  const last = f.cols.length - 1
  return (
    <div className="col">
      <div className="de-table__head t-13r">
        {f.cols.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
      {rows.map((r, ri) => (
        <div key={ri} className="de-table__row">
          {r.custom ? (
            <input className="de-cell de-cell--name" aria-label={f.cols[0]} value={r[0]} onChange={(e) => setCell(ri, 0, e.target.value)} onBlur={onBlur} />
          ) : (
            <span className="t-14r">{r[0]}</span>
          )}
          {r.slice(1).map((c, ci) => {
            const calc = f.calc && ci + 1 === last
            return (
              <input
                key={ci}
                className={`de-cell ${ci === 1 ? 'de-cell--sm' : ''}`}
                aria-label={`${r[0]} ${f.cols[ci + 1]}`}
                value={calc ? f.calc(r) : c}
                readOnly={calc}
                placeholder={calc ? '' : '미정'}
                onChange={(e) => setCell(ri, ci + 1, e.target.value)}
                onBlur={onBlur}
              />
            )
          })}
        </div>
      ))}
      {f.add && (
        <div style={{ paddingTop: 20 }}>
          <Button variant="secondary" size="sm" className="btn--regular" onClick={() => onChange([...rows, Object.assign(f.cols.map(() => ''), { custom: true })])}>
            {f.add}
          </Button>
        </div>
      )}
    </div>
  )
}

function Summary({ f, values }) {
  const [a, b, note] = f.lines(values)
  return (
    <div className="de-summary">
      <p className="t-14r">{f.label === '펀딩 가격' ? a : b}</p>
      <p className="t-18sb">{f.label === '펀딩 가격' ? b : a}</p>
      <p className="t-13r">{note}</p>
    </div>
  )
}

function FieldView({ f, values, set, onBlur }) {
  if (f.kind === 'summary') return <Summary f={f} values={values} />
  if (f.kind === 'trio') {
    return (
      <div className="de-trio">
        {f.items.map((x) => (
          <LineField key={x.label} f={x} value={values[x.label] ?? ''} onChange={(v) => set(x.label, v)} onBlur={onBlur} />
        ))}
      </div>
    )
  }
  if (f.kind === 'table') return <TableField f={f} rows={values[f.label] || []} onChange={(v) => set(f.label, v)} onBlur={onBlur} />
  const Comp = f.kind === 'area' ? AreaField : LineField
  return <Comp f={f} value={values[f.label] ?? ''} onChange={(v) => set(f.label, v)} onBlur={onBlur} />
}

/* 단계 카드: 제목·설명 → (제품 사실·사진) → 입력칸 → 상태와 항목 저장·AI 도움 */
export function StepCard({ step, values, onValues, onBlur, status, busy, dirty, onSave, onAi, onTask, children }) {
  const set = (label, v) => onValues({ ...values, [label]: v })
  const title = step.heading || `${step.code} · ${step.name}${step.optional ? ' (선택)' : ''}`
  return (
    <section className="de-card">
      <div className="col g16">
        <h2 className="t-18sb">{title}</h2>
        <p className="t-14r">{step.desc}</p>
      </div>
      {children}
      {step.fields.map((f, i) => (
        <FieldView key={f.label || i} f={f} values={values} set={set} onBlur={onBlur} />
      ))}
      {step.taskAction && (
        <div>
          <Button variant="secondary" size="sm" className="btn--regular" onClick={onTask}>
            {step.taskAction}
          </Button>
        </div>
      )}
      {step.refs && <p className="t-13r">{step.refs}</p>}
      <div className="row g16">
        <p className="t-13r grow">{status}</p>
        <Button variant="text" size="sm" disabled={busy || !dirty} onClick={onSave}>
          항목 저장
        </Button>
        <Button variant="text" size="sm" onClick={onAi}>
          AI 도움
        </Button>
      </div>
    </section>
  )
}
