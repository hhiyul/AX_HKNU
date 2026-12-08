// 할 일 입력: 인라인 만들기(SC-03~05) · 수정(SC-07) · 색상 고르기
import { useId, useState } from 'react'
import { Button, dot } from '../../ui/kit.jsx'
import { add, getState, patch, remove, simulate, uid } from '../../data/store.js'
import { toast } from '../../ui/overlay.jsx'
import { COLORS, REPEAT_OPTIONS, colorLabel, repeatDates } from './lib.js'
import { DatePickerDialog } from './Calendar.jsx'
import { InlineAi } from '../../ui/ContextAi.jsx'
import { settle } from '../../data/sync.js'

export function ColorPicker({ value, onChange }) {
  const id = useId()
  return (
    <div className="sc-field">
      <div className="sc-colors__head">
        <span className="sc-field__label" id={id}>
          색상
        </span>
        <span>{colorLabel(value)}</span>
      </div>
      <div className="sc-colors" role="radiogroup" aria-labelledby={id}>
        {COLORS.map((c) => (
          <button
            key={c.value}
            type="button"
            role="radio"
            className="sc-swatch"
            aria-checked={value === c.value}
            aria-label={c.label}
            title={c.label}
            onClick={() => onChange(c.value)}
          >
            <i style={{ background: c.value }} />
          </button>
        ))}
      </div>
    </div>
  )
}

function Labeled({ label, required, hint, hintBrand, error, children }) {
  const id = useId()
  return (
    <div className="sc-field">
      <label className="sc-field__label" htmlFor={id}>
        {label}
        {required && '(필수)'}
      </label>
      {children(id)}
      {(error || hint) && (
        <p className={`sc-hint ${error || hintBrand ? 'sc-hint--brand' : ''}`} role={error ? 'alert' : undefined}>
          {error || hint}
        </p>
      )}
    </div>
  )
}

// 같은 할 일을 반복 날짜마다 만든다. 첫 항목을 돌려준다.
// 반복으로 만든 할 일은 seriesId로 묶는다(반복을 바꿀 때 같은 묶음의 뒤 날짜를 정리하려고).
function addTasks(base, repeat) {
  const dates = repeatDates(base.date, repeat)
  const seriesId = dates.length > 1 ? uid('ser') : undefined
  return dates.map((date) => add('tasks', { ...base, date, repeat, ...(seriesId ? { seriesId } : {}) })).at(0)
}

export function InlineTaskForm({ date, project, onCancel, onSaved }) {
  const [title, setTitle] = useState('')
  const [memo, setMemo] = useState('')
  const [color, setColor] = useState(COLORS[0].value)
  const [scope, setScope] = useState(project?.id || '')
  const [repeat, setRepeat] = useState('none')
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)

  const save = async (e) => {
    e.preventDefault()
    if (!title.trim()) {
      setError(true)
      document.getElementById('sc-inline-title')?.focus()
      return
    }
    setBusy(true)
    try {
      await simulate()
      const t = addTasks(
        { projectId: scope || null, title: title.trim(), date, memo: memo.trim(), status: 'todo', color, source: { kind: 'manual', id: null }, deletedAt: null },
        repeat,
      )
      await settle()
      onSaved(t)
    } catch (err) {
      toast(err.message, { tone: 'error' })
      setBusy(false)
    }
  }

  return (
    <form className="sc-inline" onSubmit={save} noValidate aria-label="이 날짜에 할 일 추가">
      <Labeled label="할 일" required hint="할 일 내용을 입력해 주세요." hintBrand error={null}>
        {() => (
          <input
            id="sc-inline-title"
            className="sc-box sc-box--input"
            placeholder="할 일을 입력해 주세요."
            value={title}
            aria-invalid={error || undefined}
            aria-describedby={error ? 'sc-inline-err' : undefined}
            onChange={(e) => {
              setTitle(e.target.value)
              if (e.target.value.trim()) setError(false)
            }}
            autoFocus
          />
        )}
      </Labeled>
      {error && (
        <span id="sc-inline-err" className="sr-only" role="alert">
          할 일 내용을 입력해 주세요.
        </span>
      )}
      <Labeled label="날짜" hint="왼쪽 달력에서 날짜를 바꿀 수 있어요.">
        {(id) => <input id={id} className="sc-box" value={dot(date)} readOnly />}
      </Labeled>
      <Labeled label="소속">
        {(id) => (
          <select id={id} className="sc-box sc-box--input" value={scope} onChange={(e) => setScope(e.target.value)}>
            {project && <option value={project.id}>{project.name}</option>}
            <option value="">브랜드 공통</option>
          </select>
        )}
      </Labeled>
      <Labeled label="반복">
        {(id) => (
          <select id={id} className="sc-box sc-box--input" value={repeat} onChange={(e) => setRepeat(e.target.value)}>
            {REPEAT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        )}
      </Labeled>
      <ColorPicker value={color} onChange={setColor} />
      <Labeled label="메모">
        {(id) => <textarea id={id} className="sc-box sc-box--input" placeholder="메모를 남길 수 있어요." value={memo} onChange={(e) => setMemo(e.target.value)} />}
      </Labeled>
      <InlineAi
        kind="schedule"
        field="메모"
        label="AI로 할 일 정리"
        text={memo}
        projectId={scope || project?.id}
        disabled={!title.trim() && !memo.trim()}
        context={[
          { label: '할 일', value: title },
          { label: '날짜', value: date },
        ]}
        onApply={setMemo}
      />
      <div className="sc-inline__actions">
        <Button onClick={onCancel} disabled={busy}>
          취소
        </Button>
        <Button type="submit" variant="primary" loading={busy} disabled={busy}>
          할 일 저장
        </Button>
      </div>
    </form>
  )
}

// SC-07 할 일을 수정해요.
export function EditTaskForm({ task, tasks, onCancel, onSaved }) {
  const [title, setTitle] = useState(task.title)
  const [date, setDate] = useState(task.date)
  const [repeat, setRepeat] = useState(task.repeat || 'none')
  const [color, setColor] = useState(task.color || COLORS[0].value)
  const [memo, setMemo] = useState(task.memo || '')
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [picker, setPicker] = useState(false)

  const save = async (e) => {
    e.preventDefault()
    const next = {}
    if (!title.trim()) next.title = '할 일 내용을 입력해 주세요.'
    if (!date) next.date = '날짜를 선택해 주세요.'
    setErrors(next)
    if (Object.keys(next).length) return
    setBusy(true)
    try {
      await simulate()
      const repeatChanged = repeat !== (task.repeat || 'none')
      // 반복을 바꾸면 같은 묶음에서 이 할 일보다 뒤 날짜인 반복분(아직 안 끝낸 것)은 휴지통으로 옮긴다
      const old = repeatChanged && task.seriesId
        ? getState().tasks.filter((t) => t.seriesId === task.seriesId && t.id !== task.id && !t.deletedAt && t.status !== 'done' && (t.date || '') > (task.date || ''))
        : []
      for (const t of old) remove('tasks', t.id)
      const seriesId = repeatChanged && repeat !== 'none' ? uid('ser') : repeat === 'none' ? undefined : task.seriesId
      patch('tasks', task.id, { title: title.trim(), date, repeat, color, memo: memo.trim(), seriesId })
      // 반복을 새로 켜거나 바꾸면 다음 날짜들에 같은 할 일을 더 만든다
      if (repeatChanged && repeat !== 'none') {
        for (const d of repeatDates(date, repeat).slice(1)) {
          add('tasks', { projectId: task.projectId, title: title.trim(), date: d, memo: memo.trim(), status: 'todo', color, repeat, seriesId, source: task.source, deletedAt: null })
        }
      }
      if (old.length) toast(`예전 반복 일정 ${old.length}개를 '삭제한 일정'으로 옮겼어요.`)
      await settle()
      onSaved()
    } catch (err) {
      toast(err.message, { tone: 'error' })
      setBusy(false)
    }
  }

  return (
    <form id="sc-edit" className="sc-form" style={{ flex: 1 }} onSubmit={save} noValidate aria-label="할 일 수정">
      <Labeled label="할 일" required error={errors.title}>
        {(id) => (
          <input
            id={id}
            className="sc-box sc-box--input"
            value={title}
            aria-invalid={!!errors.title || undefined}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="할 일을 입력해 주세요."
            autoFocus
          />
        )}
      </Labeled>
      <Labeled label="날짜" required error={errors.date}>
        {(id) => (
          <button id={id} type="button" className="sc-box sc-box--input" aria-invalid={!!errors.date || undefined} aria-haspopup="dialog" onClick={() => setPicker(true)}>
            {date ? dot(date) : <span className="sc-placeholder">날짜를 선택해 주세요.</span>}
          </button>
        )}
      </Labeled>
      <Labeled label="반복">
        {(id) => (
          <select id={id} className="sc-box sc-box--input" value={repeat} onChange={(e) => setRepeat(e.target.value)}>
            {REPEAT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        )}
      </Labeled>
      <ColorPicker value={color} onChange={setColor} />
      <Labeled label="메모">
        {(id) => <textarea id={id} className="sc-box sc-box--input" value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="메모를 남길 수 있어요." />}
      </Labeled>
      <InlineAi
        kind="schedule"
        field="메모"
        label="AI로 할 일 정리"
        text={memo}
        projectId={task.projectId}
        disabled={!title.trim() && !memo.trim()}
        context={[
          { label: '할 일', value: title },
          { label: '날짜', value: date },
        ]}
        onApply={setMemo}
      />
      {picker && (
        <DatePickerDialog
          date={date}
          tasks={tasks}
          onClose={() => setPicker(false)}
          onPick={(d) => {
            setDate(d)
            setErrors((x) => ({ ...x, date: undefined }))
            setPicker(false)
          }}
        />
      )}
      <EditActions busy={busy} onCancel={onCancel} />
    </form>
  )
}

function EditActions({ busy, onCancel }) {
  return (
    <div className="sc-panel__foot" style={{ paddingTop: 8 }}>
      <Button type="submit" variant="primary" loading={busy} disabled={busy}>
        변경 내용 저장
      </Button>
      <Button className="sc-quiet" onClick={onCancel} disabled={busy}>
        취소
      </Button>
    </div>
  )
}
