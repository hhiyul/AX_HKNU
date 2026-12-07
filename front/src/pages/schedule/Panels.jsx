// 오른쪽 패널: 선택한 날 · 할 일 목록 · 할 일 상세/수정/삭제/완료 · 삭제한 일정 · 날짜 미정 · 브랜드 공통
import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import { Button, dot, korDate } from '../../ui/kit.jsx'
import { toast } from '../../ui/overlay.jsx'
import { alive, patch, remove, restore, useStore } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { STATUS, STATUS_OPTIONS, byDate, originLine, scheduleHref, scopeName, sourceText, tasksOn } from './lib.js'
import { EditTaskForm, InlineTaskForm } from './TaskForm.jsx'

export function Panel({ title, sub, label, children, foot, grid }) {
  return (
    <aside className="sc-panel" aria-label={label || (typeof title === 'string' ? title : undefined)}>
      <div className="sc-panel__head">
        <h2 className="sc-panel__title">{title}</h2>
        {sub && <p className="sc-panel__sub">{sub}</p>}
      </div>
      <div className="sc-divider" />
      {children}
      {foot && <div className={`sc-panel__foot ${grid ? 'sc-panel__foot--grid' : ''}`}>{foot}</div>}
    </aside>
  )
}

// Calendar detail task: 왼쪽 색 줄 + 제목 · 상태 · 소속/메모
export function TaskCard({ task, line, onClick }) {
  const body = [line, task.memo].filter(Boolean).join('\n')
  return (
    <button type="button" className="sc-task" style={{ borderLeftColor: task.color || undefined }} onClick={onClick}>
      <span className="sc-task__title">{task.title}</span>
      <span className="sc-task__status">{STATUS[task.status] || '진행 전'}</span>
      {body && <span className="sc-task__body">{body}</span>}
    </button>
  )
}

// ROW / 기록 줄: 제목 · 출처(소속) · 날짜 · 끝 글자
export function RecRow({ task, line, end = '열기', onClick, pressed }) {
  const inner = (
    <>
      <span className="sc-rec__title">{task.title}</span>
      <span>{line}</span>
      <span>{task.date ? dot(task.date) : '날짜 미정'}</span>
      <span className="sc-rec__end">{end}</span>
    </>
  )
  return onClick ? (
    <button type="button" className="sc-rec" onClick={onClick} aria-pressed={pressed}>
      {inner}
    </button>
  ) : (
    <div className="sc-rec">{inner}</div>
  )
}

function Notice({ title, children }) {
  return (
    <div className="sc-notice" role="status">
      <strong>{title}</strong>
      <span>{children}</span>
    </div>
  )
}

function useLine(project) {
  const s = useStore()
  return (t) => originLine(t, s, project)
}

// SC-01 · SC-03~05 선택한 날 + 인라인 할 일 추가
export function DayPanel({ date, tasks, project, startAdding, onOpen }) {
  const [adding, setAdding] = useState(!!startAdding)
  const [created, setCreated] = useState(null)
  useEffect(() => {
    setAdding(!!startAdding)
    setCreated(null)
  }, [date, startAdding])
  const list = tasksOn(tasks, date)
  const line = (t) => scopeName(t, project)
  return (
    <Panel title={korDate(date)} sub={`할 일 ${list.length}개`} label="선택한 날짜의 할 일">
      {adding ? (
        <InlineTaskForm
          date={date}
          project={project}
          onCancel={() => setAdding(false)}
          onSaved={(t) => {
            setAdding(false)
            setCreated(t.id)
          }}
        />
      ) : (
        <>
          <div className="sc-tasklist">
            {created && (
              <p className="sc-feedback" role="status">
                할 일을 추가했어요.
              </p>
            )}
            {list.length === 0 ? (
              <div className="sc-empty">
                <strong>등록된 할 일이 없어요.</strong>
                <span>할 일이 생기면 새로 작성해 이곳에서 확인할 수 있어요.</span>
              </div>
            ) : (
              list.map((t) => <TaskCard key={t.id} task={t} line={line(t)} onClick={() => onOpen(t)} />)
            )}
          </div>
          <div className="sc-panel__foot">
            <Button variant="primary" icon={Plus} onClick={() => setAdding(true)}>
              이 날짜에 할 일 추가
            </Button>
          </div>
        </>
      )}
    </Panel>
  )
}

// SC-02 할 일 목록
export function ListPanel({ tasks, project, date, onOpen }) {
  const line = useLine(project)
  return (
    <Panel
      title="할 일 목록"
      foot={
        <Button variant="primary" icon={Plus} onClick={() => go(`${scheduleHref({ view: 'month', date })}&add=1`)}>
          할 일 추가
        </Button>
      }
    >
      <div className="sc-panel__body sc-tasklist">
        <p className="sc-panel__sub">선택한 프로젝트 · 전체 상태</p>
        {tasks.length === 0 ? (
          <div className="sc-empty">
            <strong>등록된 할 일이 없어요.</strong>
            <span>할 일이 생기면 새로 작성해 이곳에서 확인할 수 있어요.</span>
          </div>
        ) : (
          tasks.map((t) => <RecRow key={t.id} task={t} line={line(t)} onClick={() => onOpen(t)} />)
        )}
      </div>
    </Panel>
  )
}

function Info({ label, children }) {
  return (
    <div className="sc-field">
      <span className="sc-field__label">{label}</span>
      <div className="sc-box">{children}</div>
    </div>
  )
}

// SC-06 · SC-06D · SC-14 할 일 상세 → 수정(SC-07) · 삭제 확인(SC-08) · 완료(SC-10)
export function TaskPanel({ task, project, tasks, back }) {
  const s = useStore()
  const [mode, setMode] = useState('detail')
  useEffect(() => setMode('detail'), [task.id])
  const line = originLine(task, s, project)
  const doc = task.source?.kind === 'doc' ? task.source.id : null

  if (mode === 'edit') {
    return (
      <Panel title="할 일을 수정해요." label="할 일 수정">
        <EditTaskForm
          task={task}
          tasks={tasks}
          onCancel={() => setMode('detail')}
          onSaved={() => {
            setMode('detail')
            toast('할 일을 수정했어요.')
          }}
        />
      </Panel>
    )
  }
  if (mode === 'delete') {
    return (
      <Panel
        title="이 할 일을 삭제할까요?"
        foot={
          <>
            <Button
              variant="primary"
              data-autofocus
              onClick={() => {
                remove('tasks', task.id)
                go(`/schedule/trash?id=${task.id}`)
                toast('할 일을 삭제했어요.', {
                  action: '되돌리기',
                  onAction: () => {
                    restore('tasks', task.id)
                    go(`/schedule/task/${task.id}`)
                  },
                })
              }}
            >
              할 일 삭제
            </Button>
            <Button className="sc-quiet" onClick={() => setMode('detail')}>
              취소
            </Button>
          </>
        }
      >
        <div className="sc-panel__body">
          <Notice title={task.title}>삭제한 일정에서 다시 확인하거나 복원할 수 있어요.</Notice>
        </div>
      </Panel>
    )
  }
  if (mode === 'done') {
    return (
      <Panel
        title="할 일을 완료했어요."
        foot={
          <Button variant="primary" onClick={back}>
            목록으로
          </Button>
        }
      >
        <div className="sc-panel__body">
          <Notice title={`${task.title} · 완료`}>연결된 문서의 작성 상태는 바뀌지 않아요.</Notice>
          <RecRow task={task} line={line} end={STATUS[task.status]} />
        </div>
      </Panel>
    )
  }
  return (
    <Panel
      title={task.title}
      label="할 일 상세"
      grid
      foot={
        <>
          <Button
            variant="primary"
            disabled={task.status === 'done'}
            onClick={() => {
              patch('tasks', task.id, { status: 'done' })
              setMode('done')
            }}
          >
            완료로 표시
          </Button>
          <Button onClick={() => setMode('edit')}>할 일 수정</Button>
          <Button className="sc-quiet" onClick={() => setMode('delete')}>
            할 일 삭제
          </Button>
          <Button className="sc-quiet" onClick={back}>
            목록으로
          </Button>
        </>
      }
    >
      <div className="sc-form">
        <Info label="날짜">{task.date ? dot(task.date) : '날짜 미정'}</Info>
        <Info label="소속">{scopeName(task, project)}</Info>
        <Info label="출처">{sourceText(task, s)}</Info>
        <div className="sc-field">
          <label className="sc-field__label" htmlFor="sc-status">
            상태
          </label>
          <select
            id="sc-status"
            className="sc-box sc-box--input"
            value={task.status || 'todo'}
            onChange={(e) => {
              patch('tasks', task.id, { status: e.target.value })
              if (e.target.value === 'done') setMode('done')
              else toast(`${STATUS[e.target.value]}으로 바꿨어요.`)
            }}
          >
            {STATUS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        {doc && (
          <div>
            <Button onClick={() => go(`/docs/${doc}/review`)}>원본 문서 보기</Button>
          </div>
        )}
      </div>
    </Panel>
  )
}

// SC-09 삭제한 일정 → SC-13 일정을 복원했어요.
export function TrashPanel({ project, selectedId, onBack }) {
  const s = useStore()
  const list = (s.tasks || [])
    .filter((t) => t.deletedAt && (t.projectId === project?.id || !t.projectId))
    .sort((a, b) => b.deletedAt.localeCompare(a.deletedAt))
  const [sel, setSel] = useState(selectedId)
  const [restored, setRestored] = useState(null)
  useEffect(() => setSel(selectedId), [selectedId])
  const current = list.find((t) => t.id === sel) || list[0]
  const line = (t) => originLine(t, s, project)

  if (restored) {
    const t = alive(s.tasks).find((x) => x.id === restored)
    if (t) {
      return (
        <Panel
          title="일정을 복원했어요."
          foot={
            <Button variant="primary" onClick={() => go(t.date ? scheduleHref({ view: 'month', date: t.date }) : '/schedule/undated')}>
              목록으로
            </Button>
          }
        >
          <div className="sc-panel__body">
            <Notice title={`${t.title} · ${STATUS[t.status] || '진행 전'}`}>원래 소속과 날짜로 다시 확인할 수 있어요.</Notice>
            <RecRow task={t} line={line(t)} end={STATUS[t.status] || '진행 전'} onClick={() => go(`/schedule/task/${t.id}`)} />
          </div>
        </Panel>
      )
    }
  }

  return (
    <Panel
      title="삭제한 일정"
      foot={
        <>
          {current && (
            <Button
              variant="primary"
              onClick={() => {
                restore('tasks', current.id)
                setRestored(current.id)
              }}
            >
              일정 복원
            </Button>
          )}
          <Button onClick={onBack}>일정으로 돌아가기</Button>
        </>
      }
    >
      <div className="sc-panel__body sc-tasklist">
        {list.length === 0 ? (
          <div className="sc-empty">
            <strong>삭제한 일정이 없어요.</strong>
            <span>할 일을 삭제하면 이곳에서 다시 확인하거나 복원할 수 있어요.</span>
          </div>
        ) : (
          list.map((t) => <RecRow key={t.id} task={t} line={line(t)} pressed={current?.id === t.id} onClick={() => setSel(t.id)} />)
        )}
      </div>
    </Panel>
  )
}

// SC-11 날짜를 정하지 않은 할 일이에요.
export function UndatedPanel({ project, onOpen, onBack }) {
  const s = useStore()
  const list = alive(s.tasks)
    .filter((t) => !t.date && t.projectId === project?.id)
    .sort(byDate)
  const docTask = list.find((t) => t.source?.kind === 'doc')
  const line = (t) => originLine(t, s, project)
  return (
    <Panel
      title="날짜를 정하지 않은 할 일이에요."
      foot={
        <>
          <Button onClick={onBack}>목록으로</Button>
          {docTask && <Button onClick={() => go(`/docs/${docTask.source.id}/review`)}>연결된 문서</Button>}
        </>
      }
    >
      <div className="sc-panel__body sc-tasklist">
        <Notice title="문서에서 가져온 실행할 일">
          문서 검토 후 일괄 등록한 할 일은 날짜가 없어도 보관할 수 있어요. 직접 수정해 저장할 때 날짜를 정해 주세요.
        </Notice>
        {list.length === 0 ? (
          <div className="sc-empty">
            <strong>등록된 할 일이 없어요.</strong>
            <span>할 일이 생기면 새로 작성해 이곳에서 확인할 수 있어요.</span>
          </div>
        ) : (
          list.map((t) => <RecRow key={t.id} task={t} line={line(t)} onClick={() => onOpen(t)} />)
        )}
      </div>
    </Panel>
  )
}

// SC-12 브랜드 전체에서 할 일을 모았어요. (소속이 브랜드 공통인 할 일)
export function BrandPanel({ project, onOpen, onBack }) {
  const s = useStore()
  const list = alive(s.tasks)
    .filter((t) => !t.projectId)
    .sort(byDate)
  const line = (t) => (t.source?.kind === 'doc' ? '브랜드 공통 문서' : originLine(t, s, project))
  return (
    <Panel
      title="브랜드 전체에서 할 일을 모았어요."
      foot={
        <>
          <Button onClick={onBack}>프로젝트 일정</Button>
          <Button onClick={() => go('/workspace')}>워크스페이스 홈</Button>
        </>
      }
    >
      <div className="sc-panel__body sc-tasklist">
        <p className="sc-panel__sub">브랜드 공통 · 보기 범위를 바꿔도 기존 할 일의 소속은 바뀌지 않아요.</p>
        {list.length === 0 ? (
          <div className="sc-empty">
            <strong>등록된 할 일이 없어요.</strong>
            <span>할 일이 생기면 새로 작성해 이곳에서 확인할 수 있어요.</span>
          </div>
        ) : (
          list.map((t) => <RecRow key={t.id} task={t} line={line(t)} onClick={() => onOpen(t)} />)
        )}
      </div>
    </Panel>
  )
}

export function MissingPanel({ onBack }) {
  return (
    <Panel
      title="할 일을 찾을 수 없어요."
      foot={
        <Button variant="primary" onClick={onBack}>
          목록으로
        </Button>
      }
    >
      <p className="sc-panel__sub">삭제했거나 주소가 바뀌었을 수 있어요.</p>
    </Panel>
  )
}
