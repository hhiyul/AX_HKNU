// SC-01 월간 · SC-02 목록 · SC-15 주간 · SC-03~05 할 일 추가(빈칸·준비·오류) · SC-06~10 보기·수정·삭제 · SC-11 날짜 미정 · SC-12 브랜드 공통 · SC-01A AI 등록 · SC 날짜 이동
import { useMemo, useState } from 'react'
import { go } from '../lib/router.js'
import { useProject } from '../lib/session.jsx'
import { useLoad } from '../api/client.js'
import { createTask, deleteTask, listTasks, restoreTask, today, updateTask } from '../api/tasks.js'
import { AppShell } from '../components/Shell.jsx'
import { Button, Choice, FormField, Icon, Toast } from '../components/ui.jsx'

const COLORS = ['#6e0000', '#990000', '#cf8686', '#848484', '#222222']
const DOW = ['월', '화', '수', '목', '금', '토', '일']
const DOW_FULL = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일']
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
// 반복은 만들 때만 고른다. 회차마다 일정이 하나씩 생긴다(매주 12회, 매월 6회).
const REPEATS = [
  ['none', '반복 없음'],
  ['weekly', '매주'],
  ['monthly', '매월'],
]
const repeatLabel = (r) => (REPEATS.find(([k]) => k === r) || REPEATS[0])[1]

const pad = (n) => String(n).padStart(2, '0')
const key = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`
const dotted = (k) => (k ? k.replaceAll('-', '.') : '날짜 미정')
// 'YYYY-MM-DD'를 그 날짜의 로컬 Date로(시간대 때문에 하루 밀리지 않게)
const parse = (k) => {
  const [y, m, d] = k.split('-').map(Number)
  return new Date(y, m - 1, d)
}
const stateOf = (t, now) => (t.done ? '완료' : t.date < now ? '기한 지남' : '진행 전')
const colorOf = (t) => (t.done ? COLORS[3] : t.source || t.source_proposal_id ? COLORS[1] : COLORS[0])
const sourceOf = (t) => (t.source ? `${t.source.doc_title || '문서'}${t.source.section_title ? ` · ${t.source.section_title}` : ''}` : t.source_proposal_id ? 'AI 대화에서 등록' : '직접 등록')
const errorText = (e) => (e.status === 409 ? '다른 곳에서 이 할 일이 바뀌었어요. 새로 불러온 뒤 다시 시도해 주세요.' : e.message)

// 할 일 저장. 수정이면 바뀐 값만 보낸다.
async function saveTask(projectId, f, original) {
  const body = { title: f.title.trim(), date: f.date, note: f.note.trim() }
  if (!original) return createTask(projectId, { ...body, repeat: f.repeat || 'none' })
  return updateTask(projectId, original.id, { ...body, revision: original.revision })
}

function checkTask(f) {
  if (!f.title.trim()) return { title: '할 일을 입력해주세요.' }
  if (!DATE_RE.test(f.date || '')) return { date: '날짜를 골라주세요.' }
  return null
}

function TaskForm({ initial, projectName, busy, error, onCancel, onSave }) {
  const [f, setF] = useState(initial)
  const [err, setErr] = useState(null)
  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }))
  return (
    <div className="col g16">
      <FormField label="할 일(필수)" placeholder="할 일을 입력하세요." value={f.title} onChange={set('title')} invalid={!!err?.title} hint={err?.title} />
      <FormField label="날짜(필수)" type="date" value={f.date} onChange={set('date')} invalid={!!err?.date} hint={err?.date || '왼쪽 달력에서 고른 날짜가 먼저 들어가요.'} />
      <div className="col g4">
        <p className="t-14m">소속</p>
        <p className="t-14r">{projectName}</p>
      </div>
      <RepeatField value={f.repeat} locked={f.locked} onChange={set('repeat')} />
      <FormField multiline label="메모" placeholder="메모를 입력하세요." value={f.note} onChange={set('note')} />
      {error && <p className="field__error">{error}</p>}
      <div className="row g12">
        <Button variant="secondary" className="grow" onClick={onCancel}>
          취소
        </Button>
        <Button
          className="grow"
          disabled={busy}
          onClick={() => {
            const bad = checkTask(f)
            setErr(bad)
            if (!bad) onSave(f)
          }}
        >
          {busy ? '저장 중…' : '할 일 저장'}
        </Button>
      </div>
    </div>
  )
}

function RepeatField({ value = 'none', locked, onChange }) {
  return (
    <div className="col g8">
      <p className="t-14m">반복</p>
      {locked ? (
        <p className="t-14r">{`${repeatLabel(value)} · 반복은 만들 때만 정할 수 있어요.`}</p>
      ) : (
        <div className="row g12">
          {REPEATS.map(([k, l]) => (
            <Choice key={k} selected={value === k} onClick={() => onChange(k)}>
              {l}
            </Choice>
          ))}
        </div>
      )}
    </div>
  )
}

function TaskCard({ t, now, projectName, onClick }) {
  return (
    <button type="button" className="task-card" style={{ borderLeftColor: colorOf(t) }} onClick={onClick}>
      <p className="t-16sb">{t.title}</p>
      <p className="t-13r c-brand">{stateOf(t, now)}</p>
      <p className="t-13r">
        {projectName}
        {t.note && (
          <>
            <br />
            {t.note}
          </>
        )}
      </p>
    </button>
  )
}

/* /schedule?view=month|week|list&date=YYYY-MM-DD */
export default function Schedule({ query }) {
  const project = useProject()
  const now = today()
  const start = DATE_RE.test(query.date || '') ? query.date : now
  const { data, error, loading, reload, setData } = useLoad(
    () => Promise.all([listTasks(project.id, 'active'), listTasks(project.id, 'trash')]).then(([active, trash]) => ({ active, trash })),
    [project.id],
  )
  const tasks = data?.active || []
  const deleted = data?.trash || []
  const [view, setView] = useState(query.view || 'month')
  const [ym, setYm] = useState(() => ({ y: parse(start).getFullYear(), m: parse(start).getMonth() }))
  const [sel, setSel] = useState(start)
  const [panel, setPanel] = useState({ mode: 'day' })
  const [side, setSide] = useState(null)
  const [busy, setBusy] = useState(false)
  const [actionError, setActionError] = useState(null)
  const [toast, setToast] = useState(null)
  const [jump, setJump] = useState(false)

  const days = useMemo(() => {
    const first = new Date(ym.y, ym.m, 1)
    const lead = (first.getDay() + 6) % 7
    const count = new Date(ym.y, ym.m + 1, 0).getDate()
    const cells = Array.from({ length: lead }, () => null)
    for (let d = 1; d <= count; d++) cells.push(d)
    while (cells.length % 7) cells.push(null)
    return cells
  }, [ym])

  const byDate = (k) => tasks.filter((t) => t.date === k)
  const selDate = parse(sel)
  const dayTitle = `${selDate.getFullYear()}년 ${selDate.getMonth() + 1}월 ${selDate.getDate()}일 ${DOW_FULL[selDate.getDay()]}`
  const moveMonth = (dir) => setYm(({ y, m }) => (m + dir < 0 ? { y: y - 1, m: 11 } : m + dir > 11 ? { y: y + 1, m: 0 } : { y, m: m + dir }))
  const openPanel = (next) => {
    setActionError(null)
    setPanel(next)
  }
  const pickDate = (k) => {
    setSel(k)
    const d = parse(k)
    setYm({ y: d.getFullYear(), m: d.getMonth() })
  }

  // 서버 응답으로 목록을 바로 고친다.
  const run = async (work, message) => {
    setBusy(true)
    setActionError(null)
    try {
      await work()
      setToast(message)
      return true
    } catch (e) {
      setActionError(errorText(e))
      return false
    } finally {
      setBusy(false)
    }
  }
  const putActive = (t) => setData((d) => ({ ...d, active: [...d.active.filter((x) => x.id !== t.id), t].sort((a, b) => a.date.localeCompare(b.date)) }))

  const save = (f) =>
    run(async () => {
      const saved = await saveTask(project.id, f, panel.task)
      if (!panel.task && saved.repeat && saved.repeat !== 'none') reload()
      else putActive(saved)
      pickDate(saved.date)
      setPanel({ mode: 'view', task: saved })
    }, panel.task ? '할 일을 수정했어요.' : '할 일을 추가했어요.')
  const toggleDone = (t) =>
    run(async () => {
      const saved = await updateTask(project.id, t.id, { done: !t.done, revision: t.revision })
      putActive(saved)
      setPanel({ mode: 'view', task: saved })
    }, t.done ? '진행 전으로 되돌렸어요.' : '완료로 표시했어요.')
  const remove = (t) =>
    run(async () => {
      await deleteTask(project.id, t.id)
      setData((d) => ({ active: d.active.filter((x) => x.id !== t.id), trash: [{ ...t, status: 'trash' }, ...d.trash] }))
      setPanel({ mode: 'day' })
    }, '할 일을 삭제했어요.')
  const restore = (t) =>
    run(async () => {
      const saved = await restoreTask(project.id, t.id)
      setData((d) => ({ active: d.active, trash: d.trash.filter((x) => x.id !== t.id) }))
      putActive(saved)
    }, '할 일을 되돌렸어요.')

  const sideList =
    side === 'overdue'
      ? tasks.filter((t) => !t.done && t.date < now)
      : side === 'done'
        ? tasks.filter((t) => t.done)
        : side === 'deleted'
          ? deleted
          : null
  const SIDE_TITLE = { overdue: '기한 지난 일정', done: '완료한 일정', deleted: '삭제한 일정' }
  const head = (title, sub) => (
    <div className="col g8" style={{ paddingBottom: 24, borderBottom: '1px solid var(--ax-border-subtle)' }}>
      <h2 className="t-24sb">{title}</h2>
      <p className="t-13r">{sub}</p>
    </div>
  )

  const panelBody = loading && !data ? (
    <p className="t-14r c-secondary">불러오는 중이에요…</p>
  ) : error ? (
    <>
      <p className="t-14r">{error.message}</p>
      <div>
        <Button variant="secondary" size="sm" onClick={reload}>
          다시 불러오기
        </Button>
      </div>
    </>
  ) : sideList !== null ? (
    <>
      {head(SIDE_TITLE[side], `할 일 ${sideList.length}개`)}
      {sideList.length === 0 && <p className="t-14r c-secondary">해당하는 할 일이 없어요.</p>}
      {actionError && <p className="field__error">{actionError}</p>}
      {sideList.map((t) => (
        <div key={t.id} className="col g8">
          <TaskCard
            t={t}
            now={now}
            projectName={project.name}
            onClick={() => {
              if (side === 'deleted') return
              pickDate(t.date)
              setSide(null)
              openPanel({ mode: 'view', task: t })
            }}
          />
          {side === 'deleted' && (
            <Button variant="secondary" size="sm" disabled={busy} onClick={() => restore(t)}>
              되돌리기
            </Button>
          )}
        </div>
      ))}
    </>
  ) : panel.mode === 'add' || panel.mode === 'edit' ? (
    <>
      {head(dayTitle, `할 일 ${byDate(sel).length}개`)}
      <TaskForm
        key={panel.task?.id || sel}
        initial={
          panel.task
            ? { title: panel.task.title, date: panel.task.date, note: panel.task.note || '', repeat: panel.task.repeat || 'none', locked: true }
            : { title: '', date: sel, note: '', repeat: 'none' }
        }
        projectName={project.name}
        busy={busy}
        error={actionError}
        onCancel={() => openPanel({ mode: panel.task ? 'view' : 'day', task: panel.task })}
        onSave={save}
      />
    </>
  ) : panel.mode === 'view' ? (
    <>
      {head(panel.task.title, `${dotted(panel.task.date)} · ${stateOf(panel.task, now)}`)}
      {[
        ['소속', project.name],
        ['반복', repeatLabel(panel.task.repeat)],
        ['등록 경로', sourceOf(panel.task)],
        ['메모', panel.task.note || '메모 없음'],
      ].map(([l, v]) => (
        <div key={l} className="col g4">
          <p className="t-13r c-secondary">{l}</p>
          <p className="t-14r pre">{v}</p>
        </div>
      ))}
      {actionError && <p className="field__error">{actionError}</p>}
      {panel.confirm ? (
        <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
          <p className="t-16sb">이 할 일을 삭제할까요?</p>
          <p className="t-13r">삭제한 일정에서 다시 되돌릴 수 있어요.</p>
          <div className="row g8">
            <Button variant="secondary" size="sm" onClick={() => setPanel({ ...panel, confirm: false })}>
              취소
            </Button>
            <Button size="sm" disabled={busy} onClick={() => remove(panel.task)}>
              {busy ? '삭제 중…' : '삭제'}
            </Button>
          </div>
        </div>
      ) : (
        <div className="col g12" style={{ marginTop: 'auto' }}>
          <Button variant="secondary" disabled={busy} onClick={() => toggleDone(panel.task)}>
            {panel.task.done ? '진행 전으로 되돌리기' : '완료로 표시'}
          </Button>
          <div className="row g12">
            <Button variant="secondary" className="grow" onClick={() => setPanel({ ...panel, confirm: true })}>
              삭제
            </Button>
            <Button className="grow" onClick={() => openPanel({ mode: 'edit', task: panel.task })}>
              수정
            </Button>
          </div>
        </div>
      )}
    </>
  ) : (
    <>
      {head(dayTitle, `할 일 ${byDate(sel).length}개`)}
      {byDate(sel).length === 0 && <p className="t-14r c-secondary">이 날짜에 등록한 할 일이 없어요.</p>}
      {byDate(sel).map((t) => (
        <TaskCard key={t.id} t={t} now={now} projectName={project.name} onClick={() => openPanel({ mode: 'view', task: t })} />
      ))}
      <div className="row" style={{ marginTop: 'auto', justifyContent: 'flex-end' }}>
        <Button icon="plus" onClick={() => openPanel({ mode: 'add' })}>
          이 날짜에 할 일 추가
        </Button>
      </div>
    </>
  )

  const weekStart = (() => {
    const d = parse(sel)
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7))
    return d
  })()

  return (
    <AppShell scope="project" active="schedule">
      <div className="schedule">
        <div className="schedule__main">
          <div className="col g12">
            <h1 className="t-30b">프로젝트 일정</h1>
            <p className="t-13r">{`${project.name}의 할 일을 날짜별로 확인해요.`}</p>
          </div>
          <div className="row g8" style={{ marginTop: 16 }}>
            {[
              ['month', '월간', 'l-calendar-days'],
              ['week', '주간', 'l-calendar-days'],
              ['list', '목록', 'list'],
            ].map(([v, l, i]) => (
              <button key={v} type="button" className="view-tab" aria-pressed={view === v} onClick={() => setView(v)}>
                <Icon name={i} size={16} color={view === v ? 'var(--ax-icon-inverse)' : undefined} />
                {l}
              </button>
            ))}
          </div>
          <div className="row between" style={{ marginTop: 20 }}>
            <button type="button" className="icon-btn cal-nav" aria-label="이전 달" onClick={() => moveMonth(-1)}>
              <Icon name="chevron-left" size={20} />
            </button>
            <div className="row g12" style={{ position: 'relative' }}>
              <button type="button" className="row g8 t-24sb" onClick={() => setJump((j) => !j)}>
                {`${ym.y}년 ${ym.m + 1}월`}
                <Icon name="chevron-down" size={20} />
              </button>
              <Button
                variant="secondary"
                size="xs"
                onClick={() => {
                  pickDate(now)
                  setSide(null)
                  openPanel({ mode: 'day' })
                }}
              >
                오늘
              </Button>
              {jump && (
                <div className="jump-pop">
                  <p className="t-14sb">연도·월 직접 이동</p>
                  <div className="row g8">
                    {[-1, 0, 1].map((dy) => {
                      const y = parse(now).getFullYear() + dy
                      return (
                        <button key={y} type="button" className="chip chip--sm" aria-pressed={ym.y === y} onClick={() => setYm((o) => ({ ...o, y }))}>
                          {y}년
                        </button>
                      )
                    })}
                  </div>
                  <div className="grid-4">
                    {Array.from({ length: 12 }).map((_, m) => (
                      <button
                        key={m}
                        type="button"
                        className="chip chip--sm"
                        aria-pressed={ym.m === m}
                        onClick={() => {
                          setYm((o) => ({ ...o, m }))
                          setJump(false)
                        }}
                      >
                        {m + 1}월
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <button type="button" className="icon-btn cal-nav" aria-label="다음 달" onClick={() => moveMonth(1)}>
              <Icon name="chevron-right" size={20} />
            </button>
          </div>
          {view === 'month' && (
            <div className="cal">
              <div className="cal__head">
                {DOW.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
              <div className="cal__grid">
                {days.map((d, i) => {
                  if (!d) return <div key={i} className="cal__cell cal__cell--empty" />
                  const k = key(ym.y, ym.m, d)
                  return (
                    <button
                      key={i}
                      type="button"
                      className="cal__cell"
                      aria-pressed={sel === k}
                      onClick={() => {
                        setSel(k)
                        setSide(null)
                        openPanel({ mode: 'day' })
                      }}
                    >
                      <span className={`cal__day ${k === now ? 'is-today' : ''}`}>{d}</span>
                      {byDate(k).map((t) => (
                        <span key={t.id} className="cal__task" style={{ borderLeftColor: colorOf(t) }}>
                          {t.title}
                        </span>
                      ))}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
          {view === 'week' && (
            <div className="cal" style={{ marginTop: 16 }}>
              <div className="cal__head">
                {DOW.map((d, i) => {
                  const day = new Date(weekStart)
                  day.setDate(day.getDate() + i)
                  return <span key={d}>{`${d} ${day.getDate()}`}</span>
                })}
              </div>
              <div className="cal__grid" style={{ gridTemplateRows: '560px' }}>
                {DOW.map((_, i) => {
                  const day = new Date(weekStart)
                  day.setDate(day.getDate() + i)
                  const k = key(day.getFullYear(), day.getMonth(), day.getDate())
                  return (
                    <button
                      key={k}
                      type="button"
                      className="cal__cell"
                      aria-pressed={sel === k}
                      onClick={() => {
                        setSel(k)
                        setSide(null)
                        openPanel({ mode: 'day' })
                      }}
                    >
                      {byDate(k).map((t) => (
                        <span key={t.id} className="cal__task" style={{ borderLeftColor: colorOf(t) }}>
                          {t.title}
                        </span>
                      ))}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
          {view === 'list' && (
            <div className="col" style={{ marginTop: 16, background: 'var(--ax-bg-surface)' }}>
              {data && tasks.length === 0 && <p className="t-14r c-secondary" style={{ padding: 24 }}>아직 등록한 할 일이 없어요.</p>}
              {tasks.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="list-task"
                  onClick={() => {
                    pickDate(t.date)
                    setSide(null)
                    openPanel({ mode: 'view', task: t })
                  }}
                >
                  <span className="t-14r" style={{ width: 120 }}>
                    {dotted(t.date)}
                  </span>
                  <span className="t-16sb grow" style={{ textAlign: 'left' }}>
                    {t.title}
                  </span>
                  <span className="t-14r" style={{ width: 160 }}>
                    {project.name}
                  </span>
                  <span className="t-14r c-brand" style={{ width: 80 }}>
                    {stateOf(t, now)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="schedule__side">
          <div className="side-tabs">
            {[
              ['overdue', '기한 지난 일정'],
              ['done', '완료한 일정'],
              ['deleted', '삭제한 일정'],
            ].map(([k, l]) => (
              <button
                key={k}
                type="button"
                aria-pressed={side === k}
                onClick={() => {
                  setActionError(null)
                  setSide(side === k ? null : k)
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="day-panel">{panelBody}</div>
        </div>
      </div>
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AppShell>
  )
}

const DRAFT_KEY = 'ax.scheduleTaskDraft'
const readDraft = (scope) => {
  try {
    const d = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || 'null')
    return d && d.scope === scope ? d.form : null
  } catch {
    return null
  }
}
const writeDraft = (scope, form) => {
  try {
    if (form) sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ scope, form }))
    else sessionStorage.removeItem(DRAFT_KEY)
  } catch {
    /* 저장소를 못 쓰는 브라우저 */
  }
}

/* SAI-0 ~ 3 할 일 확인 · /schedule/task?id=할일id | ?title=&date=&note= (다른 화면에서 넘긴 후보) */
export function ScheduleTask({ query }) {
  const project = useProject()
  const scope = `${project.id}:${query.id || 'new'}`
  const { data, error, loading } = useLoad(() => (query.id ? listTasks(project.id) : Promise.resolve(null)), [project.id, query.id])
  const original = query.id ? data?.find((t) => t.id === query.id) : null
  const [f, setF] = useState(
    () => readDraft(scope) || { title: query.title || '', date: DATE_RE.test(query.date || '') ? query.date : today(), note: query.note || '', repeat: 'none' },
  )
  const [touched, setTouched] = useState(() => !!readDraft(scope))
  const [err, setErr] = useState(null)
  const [busy, setBusy] = useState(false)
  const [saveError, setSaveError] = useState(null)
  // 기존 할 일을 처음 불러오면 폼에 채운다(이어 쓰던 내용이 있으면 그대로 둔다).
  const [filled, setFilled] = useState(null)
  if (original && filled !== original.id) {
    setFilled(original.id)
    if (!touched) setF({ title: original.title, date: original.date, note: original.note || '', repeat: original.repeat || 'none' })
  }
  const set = (k) => (v) => {
    setTouched(true)
    setF((o) => {
      const next = { ...o, [k]: v }
      writeDraft(scope, next)
      return next
    })
  }
  const save = async () => {
    const bad = checkTask(f)
    setErr(bad)
    if (bad) return
    setBusy(true)
    setSaveError(null)
    try {
      const saved = await saveTask(project.id, f, original)
      writeDraft(scope, null)
      go(`/schedule?date=${saved.date}`)
    } catch (e) {
      setSaveError(errorText(e))
      setBusy(false)
    }
  }
  const cancel = () => {
    writeDraft(scope, null)
    go('/schedule')
  }
  return (
    <AppShell scope="project" active="schedule">
      <div className="work-scroll" style={{ alignItems: 'center', padding: '32px 88px 48px' }}>
        <div className="col g24" style={{ width: 960 }}>
          <h1 className="t-30b">할 일과 날짜를 확인해 주세요.</h1>
          {query.id && loading ? (
            <p className="t-14r">불러오는 중이에요…</p>
          ) : query.id && (error || !original) ? (
            <div className="alert">
              <p className="t-14m">{error ? error.message : '할 일을 찾을 수 없어요. 삭제됐는지 일정에서 확인해 주세요.'}</p>
            </div>
          ) : (
            <>
              {saveError && (
                <div className="alert">
                  <p className="t-14m">{`${saveError} 입력한 내용은 그대로 남아 있어요.`}</p>
                </div>
              )}
              <div className="col g16">
                <FormField label="할 일(필수)" placeholder="할 일을 입력하세요." value={f.title} onChange={set('title')} invalid={!!err?.title} hint={err?.title} />
                <FormField label="날짜(필수)" type="date" value={f.date} onChange={set('date')} invalid={!!err?.date} hint={err?.date} />
                <div className="col g4">
                  <p className="t-14m">소속</p>
                  <p className="t-14r">{project.name}</p>
                </div>
                <RepeatField value={f.repeat} locked={!!original} onChange={set('repeat')} />
                <FormField multiline label="메모" placeholder="메모를 입력하세요." value={f.note} onChange={set('note')} />
              </div>
              <div className="row g12">
                <Button size="sm" disabled={busy} onClick={save}>
                  {busy ? '저장 중…' : saveError ? '다시 저장' : '할 일 저장'}
                </Button>
                <Button variant="text" size="sm" onClick={cancel}>
                  취소
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </AppShell>
  )
}
