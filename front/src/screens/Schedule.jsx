// 13 날짜 기반 일정 · 할 일 — 백엔드 /projects/{id}/tasks
// HF-SC-01 월간 · SC-02 간단 팝업 · SC-03 목록 · SC-04 삭제 후 빈 상태 · SC-05 추가 · SC-06 수정
// SC-07 완료 필터 빈 상태 · SC-08/09 이전·다음 달 · SC-10 새 일정 · SC-11 필터 · SC-12 삭제 확인 · SC-13 등록 완료
// 백엔드 할 일은 날짜가 필수다. 반복(매주·매월)은 회차마다 일정을 만들어 회차별로 완료를 관리한다.
// '모든 프로젝트' 범위는 계정 전체 일정(/tasks)을 읽기 전용으로 함께 보여준다.
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Choice, Dialog, Field, LoadState, Toast } from '../components/ui.jsx'
import { createTask, deleteTask, listAccountTasks, listTasks, restoreTask, today, updateTask } from '../api/tasks.js'
import TrashDialog from '../components/TrashDialog.jsx'
import { useLoad } from '../api/client.js'
import { paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const pad = (n) => String(n).padStart(2, '0')
const dotted = (iso) => (iso ? iso.replaceAll('-', '.') : '날짜 미정')
const toEvent = (t) => ({
  id: t.id, title: t.title, date: t.date, memo: t.note || '', done: t.done, revision: t.revision, source: t.source,
  repeat: t.repeat || 'none', projectId: t.project_id, projectName: t.project_name, snsId: t.source_sns_id,
})
const REPEAT = { '반복 없음': 'none', 매주: 'weekly', 매월: 'monthly' }
const REPEAT_LABEL = { weekly: '매주 반복', monthly: '매월 반복' }

function monthGrid(y, m) {
  const first = new Date(y, m - 1, 1).getDay()
  const days = new Date(y, m, 0).getDate()
  const weeks = Math.ceil((first + days) / 7)
  const cells = []
  for (let i = 0; i < weeks * 7; i++) {
    const d = i - first + 1
    if (d < 1) cells.push({ out: true, d: new Date(y, m - 1, d).getDate() })
    else if (d > days) cells.push({ out: true, d: d - days })
    else cells.push({ d, iso: `${y}-${pad(m)}-${pad(d)}` })
  }
  return cells
}

// SC-05 / SC-06 할 일 추가·수정
function TaskModal({ initial, defaultDate, busy, onClose, onSave }) {
  const [title, setTitle] = useState(initial?.title || '')
  const [date, setDate] = useState(initial?.date || defaultDate)
  const [repeat, setRepeat] = useState('반복 없음')
  const [until, setUntil] = useState('')
  const [memo, setMemo] = useState(initial?.memo || '')
  const editing = !!initial?.id
  return (
    <Dialog title={editing ? '할 일 수정' : '할 일 추가'} onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>취소</Button><Button size={44} tone="ink" disabled={!title.trim() || !date || busy}
        onClick={() => onSave({ ...initial, title: title.trim(), date, memo: memo.trim(), repeat: REPEAT[repeat], until })}>{editing ? '변경 저장' : '할 일 등록'}</Button></>}>
      <Field id="task-title" label="할 일 · 필수" value={title} maxLength={100} placeholder="할 일 입력" onChange={(e) => setTitle(e.target.value)} />
      <Field id="task-date" type="date" label="날짜 · 필수" value={date} onChange={(e) => setDate(e.target.value)} />
      {editing ? (
        <p className="t-control">{initial.repeat !== 'none' ? `${REPEAT_LABEL[initial.repeat]} 일정의 이 회차만 바꿔요.` : '반복 없는 할 일이에요.'}</p>
      ) : (
        <>
          <div className="choice-row choice-row--tight">
            {Object.keys(REPEAT).map((r) => <Choice key={r} selected={repeat === r} onClick={() => setRepeat(r)}>{r}</Choice>)}
          </div>
          {repeat !== '반복 없음' && (
            <Field id="task-until" type="date" label="반복 마지막 날 · 선택" value={until} onChange={(e) => setUntil(e.target.value)}
              help={`비우면 ${repeat === '매주' ? '12주' : '6개월'} 동안 만들어요. 한 번에 52회까지 만들 수 있어요.`} />
          )}
          <p className="t-control">반복되는 할 일은 회차별로 완료 여부를 관리해요.</p>
        </>
      )}
      <Field id="task-memo" multiline label="메모 · 선택" value={memo} maxLength={500} onChange={(e) => setMemo(e.target.value)} />
    </Dialog>
  )
}

export default function Schedule({ view: initialView = 'month', dialog, state }) {
  const { project, brand } = useWorkspace()
  const [filter, setFilter] = useState({ scope: '현재 프로젝트', status: state === 'done' ? '완료' : '전체' })
  const all = filter.scope === '모든 프로젝트'
  const res = useLoad(() => (all ? listAccountTasks(brand?.id) : listTasks(project.id)).then((l) => l.map(toEvent)), [project.id, all, brand?.id])
  const events = res.data || []
  const now = today()
  const [ny, nm, nd] = now.split('-').map(Number)
  const [view, setView] = useState(initialView)
  const [ym, setYm] = useState({ y: ny, m: nm })
  const [open, setOpen] = useState(dialog === 'add' || dialog === 'filter' ? { type: dialog } : null)
  const [more, setMore] = useState(false)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const shown = events.filter((e) => filter.status === '전체' || (filter.status === '완료' ? e.done : !e.done))
  const byDate = (iso) => shown.filter((e) => e.date === iso)
  const current = open?.id ? events.find((e) => e.id === open.id) : null
  const move = (delta) => setYm(({ y, m }) => {
    const n = m + delta
    return n < 1 ? { y: y - 1, m: 12 } : n > 12 ? { y: y + 1, m: 1 } : { y, m: n }
  })

  // 저장 결과를 목록에 바로 반영한다.
  const put = (t) => res.setData((list) => [...(list || []).filter((e) => e.id !== t.id), toEvent({ ...t, project_name: project.name })]
    .sort((a, b) => a.date.localeCompare(b.date)))
  const fail = (err) => setToast(err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 수정했어요. 새로고침 후 다시 시도해주세요.' : err.message)

  const save = async (ev) => {
    setBusy(true)
    try {
      if (ev.id) {
        put(await updateTask(project.id, ev.id, { title: ev.title, date: ev.date, note: ev.memo, revision: ev.revision }))
        setOpen(null)
        setToast('변경 내용을 저장했어요.')
      } else {
        const t = await createTask(project.id, {
          title: ev.title, date: ev.date, note: ev.memo, repeat: ev.repeat, repeat_until: ev.repeat !== 'none' && ev.until ? ev.until : null,
        })
        // 반복이면 회차가 여러 개 생기므로 목록을 다시 받는다.
        if (t.repeat !== 'none') res.reload()
        else put({ ...t, project_name: project.name })
        setYm({ y: Number(t.date.slice(0, 4)), m: Number(t.date.slice(5, 7)) })
        setOpen({ type: 'popup', id: t.id, fresh: true })
        setToast('할 일을 등록했어요.')
      }
    } catch (err) { fail(err) } finally { setBusy(false) }
  }
  const toggle = async (e) => {
    try { put(await updateTask(project.id, e.id, { done: !e.done, revision: e.revision })) } catch (err) { fail(err) }
  }
  const remove = async (e) => {
    try {
      await deleteTask(project.id, e.id)
      res.setData((list) => list.filter((x) => x.id !== e.id))
      setOpen(null)
      setToast('일정을 휴지통으로 옮겼어요.')
    } catch (err) { fail(err) }
  }

  return (
    <Shell section="schedule">
      <header className="page-heading container">
        <div className="page-heading__row">
          <h1 className="t-page">일정</h1>
          <div className="btn-row btn-row--tight">
            <Button onClick={() => setOpen({ type: 'trash' })}>휴지통</Button>
            <Button tone="soft" href={paths.chatFrom('schedule')}>AI로 일정 정리</Button>
          </div>
        </div>
        <p className="t-ui">{project.name} · 할 일과 목표일을 한곳에서 확인하세요.</p>
      </header>
      <div className="viewport">
        <div className="container stack-32">
          <LoadState res={res}>
            <div className="calendar card">
              <div className="calendar__bar">
                {view === 'month' ? (
                  <>
                    <p className="t-row-title" style={{ width: 120 }}>{ym.y}년 {ym.m}월</p>
                    <Button size={44} onClick={() => move(-1)}>이전</Button>
                    <Button size={44} onClick={() => move(1)}>다음</Button>
                    <Button size={44} onClick={() => setYm({ y: ny, m: nm })}>오늘</Button>
                  </>
                ) : <p className="t-row-title">전체 일정</p>}
                <span style={{ flex: 1 }} />
                <div className="segmented">
                  <Choice selected={view === 'month'} onClick={() => setView('month')}>월간</Choice>
                  <Choice selected={view === 'list'} onClick={() => setView('list')}>목록</Choice>
                </div>
                <Button size={44} onClick={() => setOpen({ type: 'filter' })}>필터</Button>
                <span className="menu-anchor">
                  <Button size={44} onClick={() => setMore(!more)} aria-expanded={more}>더보기</Button>
                  {more && (
                    <div className="menu" role="menu">
                      <button type="button" role="menuitem" onClick={() => { setFilter({ ...filter, status: '완료' }); setMore(false) }}>완료한 일정 보기</button>
                      <button type="button" role="menuitem" onClick={() => { setView('list'); setMore(false) }}>날짜 미정 일정 보기</button>
                    </div>
                  )}
                </span>
                <Button size={44} tone="ink" onClick={() => setOpen({ type: 'add' })}>＋ 일정 추가</Button>
              </div>

              {view === 'month' ? (
                <div className="month">
                  {['일', '월', '화', '수', '목', '금', '토'].map((w) => <span key={w} className="month__week t-ui">{w}</span>)}
                  {monthGrid(ym.y, ym.m).map((c, i) => {
                    const isToday = !c.out && ym.y === ny && ym.m === nm && c.d === nd
                    return (
                      <div key={i} className={`month__cell${c.out ? ' month__cell--out' : ''}`}>
                        <span className={`month__day t-ui${isToday ? ' month__day--today' : ''}`}>{c.d}{isToday && ' · 오늘'}</span>
                        {!c.out && byDate(c.iso).map((e) => (
                          <button key={e.id} type="button" className={`event${e.done ? ' event--done' : ''}`} onClick={() => setOpen({ type: 'popup', id: e.id })}>
                            {all && e.projectId !== project.id ? `[${e.projectName}] ` : ''}{e.title}
                          </button>
                        ))}
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div>
                  {shown.length === 0 && (
                    <div className="notice notice--roomy" style={{ marginTop: 24 }}>
                      <p className="t-row-title">{filter.status === '완료' ? '완료한 일정이 없어요.' : '표시할 일정이 없어요.'}</p>
                      <p className="t-ui">{filter.status === '완료' ? '할 일을 완료로 표시하면 여기에 보여요.' : '새 일정을 추가해보세요.'}</p>
                      <div className="btn-row"><Button tone="ink" onClick={() => setOpen({ type: 'add' })}>＋ 일정 추가</Button></div>
                    </div>
                  )}
                  {shown.map((e) => (
                    <div key={e.id} className="task-row">
                      <input type="checkbox" checked={e.done} aria-label={`${e.title} 완료`} disabled={e.projectId !== project.id} onChange={() => toggle(e)} />
                      <div className="stack-8" style={{ flex: 1 }}>
                        <p className="t-row-title" style={{ fontSize: 16 }}>{e.title}</p>
                        <p className="t-ui">{dotted(e.date)}{e.date < now && !e.done ? ' · 기한 지남' : ''}{e.date === now ? ' · 오늘' : ''} · 할 일
                          {e.repeat !== 'none' ? ` · ${REPEAT_LABEL[e.repeat]}` : ''}{e.source?.doc_title ? ` · ${e.source.doc_title}` : ''}
                          {all ? ` · ${e.projectName}` : ''}</p>
                        {e.projectId === project.id ? (
                          <div className="btn-row btn-row--tight">
                            {e.source && <Button href={paths.docManage(e.source.doc_id)}>문서에서 보기</Button>}
                            {e.snsId && <Button href={paths.snsEdit(e.snsId)}>SNS 글 보기</Button>}
                            <Button onClick={() => setOpen({ type: 'edit', id: e.id })}>수정</Button>
                            <Button onClick={() => setOpen({ type: 'delete', id: e.id })}>삭제</Button>
                          </div>
                        ) : <p className="t-ui c-body">다른 프로젝트 일정은 그 프로젝트에서 고칠 수 있어요.</p>}
                      </div>
                    </div>
                  ))}
                  <p className="t-ui" style={{ marginTop: 48 }}>같은 할 일이 달력에도 표시됩니다.</p>
                </div>
              )}
              {view === 'month' && filter.status === '완료' && shown.length === 0 && (
                <p className="t-ui">완료한 일정이 없어요. 필터를 초기화하면 전체 일정을 볼 수 있어요.</p>
              )}
            </div>
          </LoadState>
        </div>
      </div>

      {open?.type === 'popup' && current && (
        <div className="dialog-dim dialog-dim--light" onMouseDown={(e) => e.target === e.currentTarget && setOpen(null)}>
          <div className="event-popup" role="dialog" aria-modal="true" aria-label={current.title}>
            <div className="dialog__header">
              <h2 className="t-row-title">{current.title}</h2>
              <button type="button" className="icon-btn" aria-label="닫기" onClick={() => setOpen(null)}>✕</button>
            </div>
            {open.fresh && <p className="t-ui c-blue">새 일정을 등록했어요.</p>}
            <p className="t-control">{dotted(current.date)} · 할 일{current.repeat !== 'none' ? ` · ${REPEAT_LABEL[current.repeat]}` : ''}
              {current.projectId !== project.id ? ` · ${current.projectName}` : ''}</p>
            {current.memo && <p className="t-control">{current.memo}</p>}
            {current.projectId === project.id ? (<>
            <div className="btn-row btn-row--tight">
              {current.source && <Button size={44} href={paths.docManage(current.source.doc_id)}>연결 문서 보기</Button>}
              {current.snsId && <Button size={44} href={paths.snsEdit(current.snsId)}>SNS 글 보기</Button>}
              <Button size={44} onClick={() => setOpen({ type: 'edit', id: current.id })}>수정</Button>
            </div>
            <div className="btn-row btn-row--tight">
              <Button size={44} tone="ink" onClick={() => { toggle(current); setOpen(null) }}>{current.done ? '완료 취소' : '완료로 표시'}</Button>
              <Button size={44} onClick={() => setOpen({ type: 'delete', id: current.id })}>삭제</Button>
            </div>
            </>) : <p className="t-ui c-body">다른 프로젝트 일정은 그 프로젝트에서 고칠 수 있어요.</p>}
          </div>
        </div>
      )}
      {open?.type === 'add' && <TaskModal defaultDate={now} busy={busy} onClose={() => setOpen(null)} onSave={save} />}
      {open?.type === 'edit' && current && <TaskModal initial={current} busy={busy} onClose={() => setOpen(null)} onSave={save} />}
      {open?.type === 'delete' && current && (
        <Dialog title="일정을 삭제할까요?" onClose={() => setOpen(null)}
          actions={<><Button size={44} onClick={() => setOpen(null)}>취소</Button><Button size={44} tone="ink" onClick={() => remove(current)}>삭제</Button></>}>
          <p className="t-control">‘{current.title}’ 일정을 삭제하면 달력과 목록에서 사라져요. 휴지통에서 다시 복원할 수 있어요.</p>
        </Dialog>
      )}
      {open?.type === 'filter' && (
        <FilterDialog value={filter} onClose={() => setOpen(null)} onApply={(f) => { setFilter(f); setOpen(null) }} />
      )}
      {open?.type === 'trash' && (
        <TrashDialog title="일정 휴지통" onClose={() => setOpen(null)} onRestored={res.reload}
          load={() => listTasks(project.id, 'trash')}
          describe={(t) => ({ title: t.title, meta: t.date.replaceAll('-', '.') })}
          restore={(t) => restoreTask(project.id, t.id)} />
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

// SC-11 일정 필터
function FilterDialog({ value, onClose, onApply }) {
  const [f, setF] = useState(value)
  return (
    <Dialog title="일정 필터" size="filter" onClose={onClose}
      actions={<><Button size={44} onClick={() => setF({ scope: '현재 프로젝트', status: '전체' })}>초기화</Button><Button size={44} tone="ink" onClick={() => onApply(f)}>적용하기</Button></>}>
      {/* 모든 프로젝트: 지금 브랜드의 진행 중 프로젝트 일정을 함께 본다(다른 프로젝트 일정은 읽기 전용) */}
      <p className="t-row-title" style={{ fontSize: 16 }}>프로젝트 범위</p>
      <div className="choice-row choice-row--tight">
        {['현재 프로젝트', '모든 프로젝트'].map((x) => <Choice key={x} selected={f.scope === x} onClick={() => setF({ ...f, scope: x })}>{x}</Choice>)}
      </div>
      <p className="t-row-title" style={{ fontSize: 16 }}>진행 상태</p>
      <div className="choice-row choice-row--tight">
        {['전체', '할 일', '완료'].map((s) => <Choice key={s} selected={f.status === s} onClick={() => setF({ ...f, status: s })}>{s}</Choice>)}
      </div>
    </Dialog>
  )
}
