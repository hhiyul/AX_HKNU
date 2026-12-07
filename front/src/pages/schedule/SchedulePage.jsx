// 프로젝트 일정 (Figma HF / 11 SCHEDULE): 월간·주간·목록 달력 + 오른쪽 패널
import { useState } from 'react'
import { CalendarDays, List } from 'lucide-react'
import { AppShell } from '../../ui/Shell.jsx'
import { today } from '../../ui/kit.jsx'
import { useCurrent } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { addDays, addMonths, byDate, datedTasks, originLine, projectTasks, scheduleHref, validDate } from './lib.js'
import { DateDetailDialog, DatePickerDialog, MonthGrid, MonthNav, WeekAgenda, WeekRow, YearMonthPicker } from './Calendar.jsx'
import { BrandPanel, DayPanel, ListPanel, MissingPanel, TaskPanel, TrashPanel, UndatedPanel } from './Panels.jsx'
import './schedule.css'

const VIEWS = [
  { value: 'month', label: '월간', icon: CalendarDays, size: 16 },
  { value: 'week', label: '주간', icon: CalendarDays, size: 16 },
  { value: 'list', label: '목록', icon: List, size: 20 },
]
const SCOPES = [
  { mode: 'undated', label: '날짜 미정', path: '/schedule/undated' },
  { mode: 'brand', label: '브랜드 공통', path: '/schedule/brand' },
  { mode: 'trash', label: '삭제한 일정', path: '/schedule/trash' },
]

export default function SchedulePage({ mode = 'main', params = {}, query = {} }) {
  const { project, state: s } = useCurrent()
  const [picker, setPicker] = useState(null) // 'ym' | 'week'
  const [detailDate, setDetailDate] = useState(null)

  const view = VIEWS.some((v) => v.value === query.view) ? query.view : 'month'
  const task = mode === 'task' ? (s.tasks || []).find((t) => t.id === params.id) : null
  const date = validDate(query.date) ? query.date : task?.date || today()
  const base = mode === 'task' ? `/schedule/task/${params.id}` : mode === 'main' ? '/schedule' : `/schedule/${mode}`

  const tasks = datedTasks(s, project?.id)
  const allProject = projectTasks(s, project?.id).filter((t) => t.date).sort(byDate)
  const line = (t) => originLine(t, s, project)

  // 같은 화면(패널)에서 날짜·보기만 바꾼다
  const stay = (next, v = view) => go(`${base}?view=${v}&date=${next}`)
  // 날짜 칸을 누르면 그 날의 패널로
  const pick = (d) => {
    if (view === 'list') {
      if (d !== date) stay(d)
      setDetailDate(d)
    } else go(scheduleHref({ view, date: d }))
  }
  const openTask = (t) => go(`/schedule/task/${t.id}?view=${view === 'list' ? 'month' : view}${t.date ? `&date=${t.date}` : ''}`)
  const backToList = () => go(scheduleHref({ view, date }))

  const unit = view === 'week' ? 'week' : 'month'
  const shift = (n) => stay(unit === 'week' ? addDays(date, n * 7) : addMonths(date, n))

  let panel
  if (mode === 'task') {
    if (!task) panel = <MissingPanel onBack={backToList} />
    else if (task.deletedAt) panel = <TrashPanel project={project} selectedId={task.id} onBack={backToList} />
    else panel = <TaskPanel task={task} project={project} tasks={tasks} back={backToList} />
  } else if (mode === 'trash') panel = <TrashPanel project={project} selectedId={query.id} onBack={backToList} />
  else if (mode === 'undated') panel = <UndatedPanel project={project} onOpen={openTask} onBack={backToList} />
  else if (mode === 'brand') panel = <BrandPanel project={project} onOpen={openTask} onBack={backToList} />
  else if (view === 'list') panel = <ListPanel tasks={allProject} project={project} date={date} onOpen={openTask} />
  else panel = <DayPanel date={date} tasks={tasks} project={project} startAdding={query.add === '1'} onOpen={openTask} />

  const selected = mode === 'task' && task && !task.date ? null : date

  return (
    <AppShell nav="schedule" context={mode === 'brand' ? 'workspace' : undefined} width="wide" head={false}>
      <div className="sc-page">
        <header className="sc-head">
          <h1>프로젝트 일정</h1>
          <p>{project?.name}의 할 일을 날짜별로 확인해요.</p>
        </header>

        <div className="sc-toolbar">
          <div className="sc-views" role="group" aria-label="보기">
            {VIEWS.map((v) => (
              <button key={v.value} type="button" className="sc-view" aria-pressed={view === v.value} onClick={() => go(scheduleHref({ view: v.value, date }))}>
                <v.icon size={v.size} aria-hidden />
                {v.label}
              </button>
            ))}
          </div>
          <nav className="sc-scopes" aria-label="일정 범위">
            {SCOPES.map((x) => (
              <button
                key={x.mode}
                type="button"
                className="sc-scope"
                aria-current={mode === x.mode ? 'page' : undefined}
                onClick={() => go(mode === x.mode ? scheduleHref({ view, date }) : `${x.path}?view=${view}&date=${date}`)}
              >
                {x.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="sc-body">
          <div className={`sc-cal-col ${view === 'week' ? 'sc-cal-col--week' : ''}`}>
            <MonthNav
              date={date}
              unit={unit}
              titleLabel={view === 'week' ? '날짜 선택' : '날짜로 이동'}
              onPrev={() => shift(-1)}
              onNext={() => shift(1)}
              onToday={() => stay(today())}
              onTitle={() => setPicker(view === 'week' ? 'week' : 'ym')}
            />
            {view === 'week' ? (
              <>
                <WeekRow date={date} tasks={tasks} onSelect={pick} />
                <WeekAgenda date={date} tasks={tasks} lineOf={line} onOpen={openTask} />
              </>
            ) : (
              <MonthGrid date={date} selected={selected} tasks={tasks} onSelect={pick} />
            )}
          </div>
          <div className="sc-panel-slot">{panel}</div>
        </div>
      </div>

      {picker === 'ym' && (
        <YearMonthPicker
          date={date}
          onClose={() => setPicker(null)}
          onPick={(d) => {
            setPicker(null)
            stay(d)
          }}
        />
      )}
      {picker === 'week' && (
        <DatePickerDialog
          date={date}
          tasks={tasks}
          onClose={() => setPicker(null)}
          onPick={(d) => {
            setPicker(null)
            go(scheduleHref({ view: 'week', date: d }))
          }}
        />
      )}
      {detailDate && (
        <DateDetailDialog
          date={detailDate}
          tasks={tasks}
          lineOf={(t) => (t.source?.kind === 'doc' ? line(t) : t.projectId ? project?.name : '브랜드 공통')}
          onClose={() => setDetailDate(null)}
          onOpen={(t) => {
            setDetailDate(null)
            openTask(t)
          }}
          onAdd={() => {
            const d = detailDate
            setDetailDate(null)
            go(`${scheduleHref({ view: 'month', date: d })}&add=1`)
          }}
        />
      )}
    </AppShell>
  )
}
