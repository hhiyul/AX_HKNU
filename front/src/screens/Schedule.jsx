// SC-01 월간 · SC-02 목록 · SC-15 주간 · SC-03~05 할 일 추가(빈칸·준비·오류) · SC-06~10 보기·수정·삭제 · SC-11 날짜 미정 · SC-12 브랜드 공통 · SC-01A AI 등록 · SC 날짜 이동
import { useMemo, useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell } from '../components/Shell.jsx'
import { AiPanel } from '../components/AiPanel.jsx'
import { Button, FormField, Icon, Toast } from '../components/ui.jsx'
import { project } from '../data/sample.js'

const COLORS = ['#6e0000', '#990000', '#cf8686', '#848484', '#222222']
const COLOR_NAMES = ['딥 레드', '레드', '로즈', '그레이', '블랙']
const DOW = ['월', '화', '수', '목', '금', '토', '일']
const DOW_FULL = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일']

const INITIAL = [
  { id: 1, title: '제품 사진 촬영', date: '2026-12-10', scope: project.name, repeat: '반복 없음', color: 0, memo: '대표 사진과 상세 사진을 촬영해요.', state: '진행 전' },
  { id: 2, title: '포장 상태 확인', date: '2026-12-12', scope: project.name, repeat: '반복 없음', color: 0, memo: '포장재와 완충재 상태를 확인해요.', state: '진행 전' },
  { id: 3, title: 'SNS 글 게시', date: '2026-12-15', scope: project.name, repeat: '반복 없음', color: 0, memo: '칠보 컬러 팔찌 첫 소개글을 직접 게시해요.', state: '진행 전' },
  { id: 4, title: '협업처 미팅 일정 확인', date: '', scope: '브랜드 공통', repeat: '반복 없음', color: 3, memo: '', state: '진행 전' },
]
const AI_TASKS = [
  { id: 11, title: '공방 제작 수량·기간 확인', date: '2026-12-08', scope: project.name, repeat: '반복 없음', color: 1, memo: 'AI 대화에서 등록한 할 일', state: '진행 전', ai: true },
  { id: 12, title: '제품 검수·포장·포장재 납기 확인', date: '2026-12-10', scope: project.name, repeat: '반복 없음', color: 1, memo: 'AI 대화에서 등록한 할 일', state: '진행 전', ai: true },
]

const pad = (n) => String(n).padStart(2, '0')
const key = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`
const dotted = (k) => (k ? k.replaceAll('-', '.') : '날짜 미정')

function TaskForm({ initial, onCancel, onSave }) {
  const [f, setF] = useState(initial)
  const [err, setErr] = useState(false)
  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }))
  return (
    <div className="col g16">
      <FormField label="할 일(필수)" placeholder="할 일을 입력하세요." value={f.title} onChange={set('title')} invalid={err && !f.title.trim()} hint={err && !f.title.trim() ? '할 일을 입력해주세요.' : undefined} />
      <FormField label="날짜" value={dotted(f.date)} onChange={(v) => set('date')(v.replaceAll('.', '-'))} hint="왼쪽 달력에서 날짜를 바꿀 수 있어요." />
      <FormField label="소속" value={f.scope} onChange={set('scope')} />
      <FormField label="반복" value={f.repeat} onChange={set('repeat')} />
      <div className="col g8">
        <div className="row between">
          <p className="t-14m">색상</p>
          <p className="t-13r">{COLOR_NAMES[f.color]}</p>
        </div>
        <div className="row g16">
          {COLORS.map((c, i) => (
            <button key={c} type="button" className="color-dot" aria-pressed={f.color === i} aria-label={COLOR_NAMES[i]} style={{ background: c }} onClick={() => set('color')(i)} />
          ))}
        </div>
      </div>
      <FormField multiline label="메모" placeholder="메모를 입력하세요." value={f.memo} onChange={set('memo')} />
      <div>
        <Button variant="text" size="sm" onClick={() => go('/schedule/task?ai=1')}>
          이 항목 AI 도움
        </Button>
      </div>
      <div className="row g12">
        <Button variant="secondary" className="grow" onClick={onCancel}>
          취소
        </Button>
        <Button
          className="grow"
          onClick={() => {
            if (!f.title.trim()) return setErr(true)
            onSave(f)
          }}
        >
          할 일 저장
        </Button>
      </div>
    </div>
  )
}

function TaskCard({ t, onClick }) {
  return (
    <button type="button" className="task-card" style={{ borderLeftColor: COLORS[t.color] }} onClick={onClick}>
      <p className="t-16sb">{t.title}</p>
      <p className="t-13r c-brand">{t.state}</p>
      <p className="t-13r">
        {t.scope}
        {t.memo && (
          <>
            <br />
            {t.memo}
          </>
        )}
      </p>
    </button>
  )
}

/* /schedule?view=month|week|list&state=ai */
export default function Schedule({ query }) {
  const [tasks, setTasks] = useState(() => (query.state === 'ai' ? [...INITIAL, ...AI_TASKS] : INITIAL))
  const [view, setView] = useState(query.view || 'month')
  const [ym, setYm] = useState({ y: 2026, m: 11 })
  const [sel, setSel] = useState('2026-12-10')
  const [panel, setPanel] = useState({ mode: 'day' })
  const [side, setSide] = useState(null)
  const [deleted, setDeleted] = useState([])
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
  const selDate = new Date(sel)
  const dayTitle = `${selDate.getFullYear()}년 ${selDate.getMonth() + 1}월 ${selDate.getDate()}일 ${DOW_FULL[selDate.getDay()]}`
  const moveMonth = (dir) => setYm(({ y, m }) => (m + dir < 0 ? { y: y - 1, m: 11 } : m + dir > 11 ? { y: y + 1, m: 0 } : { y, m: m + dir }))

  const save = (f) => {
    if (f.id) {
      setTasks((a) => a.map((t) => (t.id === f.id ? f : t)))
      setToast('할 일을 수정했어요.')
    } else {
      setTasks((a) => [...a, { ...f, id: Date.now(), state: '진행 전' }])
      setToast('할 일을 추가했어요.')
    }
    setPanel({ mode: 'day' })
  }
  const remove = (t) => {
    setTasks((a) => a.filter((x) => x.id !== t.id))
    setDeleted((a) => [t, ...a])
    setPanel({ mode: 'day' })
    setToast('할 일을 삭제했어요.')
  }

  const sideList = side === 'undated' ? tasks.filter((t) => !t.date) : side === 'brand' ? tasks.filter((t) => t.scope === '브랜드 공통') : side === 'deleted' ? deleted : null

  const panelBody =
    sideList !== null ? (
      <>
        <div className="col g8" style={{ paddingBottom: 24, borderBottom: '1px solid var(--ax-border-subtle)' }}>
          <h2 className="t-24sb">{side === 'undated' ? '날짜 미정' : side === 'brand' ? '브랜드 공통' : '삭제한 일정'}</h2>
          <p className="t-13r">{`할 일 ${sideList.length}개`}</p>
        </div>
        {sideList.length === 0 && <p className="t-14r c-secondary">해당하는 할 일이 없어요.</p>}
        {sideList.map((t) => (
          <div key={t.id} className="col g8">
            <TaskCard t={t} onClick={() => side !== 'deleted' && setPanel({ mode: 'view', task: t })} />
            {side === 'deleted' && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setDeleted((a) => a.filter((x) => x.id !== t.id))
                  setTasks((a) => [...a, t])
                  setToast('할 일을 되돌렸어요.')
                }}
              >
                되돌리기
              </Button>
            )}
          </div>
        ))}
      </>
    ) : panel.mode === 'add' || panel.mode === 'edit' ? (
      <>
        <div className="col g8" style={{ paddingBottom: 24, borderBottom: '1px solid var(--ax-border-subtle)' }}>
          <h2 className="t-24sb">{dayTitle}</h2>
          <p className="t-13r">{`할 일 ${byDate(sel).length}개`}</p>
        </div>
        <TaskForm
          initial={panel.task || { title: '', date: sel, scope: project.name, repeat: '반복 없음', color: 0, memo: '' }}
          onCancel={() => setPanel({ mode: panel.task ? 'view' : 'day', task: panel.task })}
          onSave={save}
        />
      </>
    ) : panel.mode === 'view' ? (
      <>
        <div className="col g8" style={{ paddingBottom: 24, borderBottom: '1px solid var(--ax-border-subtle)' }}>
          <h2 className="t-24sb">{panel.task.title}</h2>
          <p className="t-13r">{`${dotted(panel.task.date)} · ${panel.task.state}`}</p>
        </div>
        {[
          ['소속', panel.task.scope],
          ['반복', panel.task.repeat],
          ['색상', COLOR_NAMES[panel.task.color]],
          ['메모', panel.task.memo || '메모 없음'],
        ].map(([l, v]) => (
          <div key={l} className="col g4">
            <p className="t-13r c-secondary">{l}</p>
            <p className="t-14r">{v}</p>
          </div>
        ))}
        {panel.confirm ? (
          <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
            <p className="t-16sb">이 할 일을 삭제할까요?</p>
            <p className="t-13r">삭제한 일정에서 다시 되돌릴 수 있어요.</p>
            <div className="row g8">
              <Button variant="secondary" size="sm" onClick={() => setPanel({ ...panel, confirm: false })}>
                취소
              </Button>
              <Button size="sm" onClick={() => remove(panel.task)}>
                삭제
              </Button>
            </div>
          </div>
        ) : (
          <div className="row g12" style={{ marginTop: 'auto' }}>
            <Button variant="secondary" className="grow" onClick={() => setPanel({ ...panel, confirm: true })}>
              삭제
            </Button>
            <Button className="grow" onClick={() => setPanel({ mode: 'edit', task: panel.task })}>
              수정
            </Button>
          </div>
        )}
      </>
    ) : (
      <>
        <div className="col g8" style={{ paddingBottom: 24, borderBottom: '1px solid var(--ax-border-subtle)' }}>
          <h2 className="t-24sb">{dayTitle}</h2>
          <p className="t-13r">{`할 일 ${byDate(sel).length}개`}</p>
        </div>
        {byDate(sel).length === 0 && <p className="t-14r c-secondary">이 날짜에 등록한 할 일이 없어요.</p>}
        {byDate(sel).map((t) => (
          <TaskCard key={t.id} t={t} onClick={() => setPanel({ mode: 'view', task: t })} />
        ))}
        <div className="row" style={{ marginTop: 'auto', justifyContent: 'flex-end' }}>
          <Button icon="plus" onClick={() => setPanel({ mode: 'add' })}>
            이 날짜에 할 일 추가
          </Button>
        </div>
      </>
    )

  const weekStart = (() => {
    const d = new Date(sel)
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
                  setYm({ y: 2026, m: 11 })
                  setSel('2026-12-05')
                }}
              >
                오늘
              </Button>
              {jump && (
                <div className="jump-pop">
                  <p className="t-14sb">연도·월 직접 이동</p>
                  <div className="row g8">
                    {[2025, 2026, 2027].map((y) => (
                      <button key={y} type="button" className="chip chip--sm" aria-pressed={ym.y === y} onClick={() => setYm((o) => ({ ...o, y }))}>
                        {y}년
                      </button>
                    ))}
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
                        setPanel({ mode: 'day' })
                      }}
                    >
                      <span className={`cal__day ${k === '2026-12-05' ? 'is-today' : ''}`}>{d}</span>
                      {byDate(k).map((t) => (
                        <span key={t.id} className="cal__task" style={{ borderLeftColor: COLORS[t.color] }}>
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
                    <button key={k} type="button" className="cal__cell" aria-pressed={sel === k} onClick={() => setSel(k)}>
                      {byDate(k).map((t) => (
                        <span key={t.id} className="cal__task" style={{ borderLeftColor: COLORS[t.color] }}>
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
              {[...tasks]
                .sort((a, b) => (a.date || '9').localeCompare(b.date || '9'))
                .map((t) => (
                  <button key={t.id} type="button" className="list-task" onClick={() => setPanel({ mode: 'view', task: t })}>
                    <span className="t-14r" style={{ width: 120 }}>
                      {dotted(t.date)}
                    </span>
                    <span className="t-16sb grow" style={{ textAlign: 'left' }}>
                      {t.title}
                    </span>
                    <span className="t-14r" style={{ width: 160 }}>
                      {t.scope}
                    </span>
                    <span className="t-14r c-brand" style={{ width: 80 }}>
                      {t.state}
                    </span>
                  </button>
                ))}
            </div>
          )}
        </div>
        <div className="schedule__side">
          <div className="side-tabs">
            {[
              ['undated', '날짜 미정'],
              ['brand', '브랜드 공통'],
              ['deleted', '삭제한 일정'],
            ].map(([k, l]) => (
              <button key={k} type="button" aria-pressed={side === k} onClick={() => setSide(side === k ? null : k)}>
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

/* SAI-0 ~ 3 할 일 확인 + AI 협업 패널 */
export function ScheduleTask({ query }) {
  const [f, setF] = useState({ title: '제품 사진 촬영', date: '2026.12.10', scope: project.name, repeat: '반복 없음', memo: '완성 제품과 포장 상태를 함께 촬영해요.' })
  const [ai, setAi] = useState(query.ai === '1' || query.ai === 'error')
  const [toast, setToast] = useState(null)
  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }))
  return (
    <AppShell
      scope="project"
      active="schedule"
      overlay={
        ai && (
          <AiPanel
            topic="일정 · 메모"
            request="완성 제품과 포장 사진을 찍어야 해요. 할 일을 구체적으로 정리해 주세요."
            original={f.memo}
            suggestion="완성 제품 단독 컷 3장과 포장 상태 컷 2장을 자연광에서 촬영해요."
            fail={query.ai === 'error'}
            onApply={(v) => {
              set('memo')(v)
              setAi(false)
              setToast('메모에 AI 수정안을 반영했어요.')
            }}
            onClose={() => setAi(false)}
          />
        )
      }
    >
      <div className="work-scroll" style={{ alignItems: 'center', padding: '32px 88px 48px' }}>
        <div className="col g24" style={{ width: 960 }}>
          <h1 className="t-30b">할 일과 날짜를 확인해 주세요.</h1>
          <div className="col g16">
            <FormField label="할 일(필수)" value={f.title} onChange={set('title')} />
            <FormField label="날짜(필수)" value={f.date} onChange={set('date')} />
            <FormField label="소속" value={f.scope} onChange={set('scope')} />
            <FormField label="반복" value={f.repeat} onChange={set('repeat')} />
            <FormField label="메모" value={f.memo} onChange={set('memo')} />
            {!ai && (
              <div>
                <Button variant="text" size="sm" onClick={() => setAi(true)}>
                  이 항목 AI 도움
                </Button>
              </div>
            )}
          </div>
          <div className="row g12">
            <Button size="sm" onClick={() => go('/schedule')}>
              할 일 저장
            </Button>
            <Button variant="text" size="sm" onClick={() => go('/schedule')}>
              취소
            </Button>
          </div>
        </div>
      </div>
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AppShell>
  )
}
