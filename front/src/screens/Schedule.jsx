// 13 날짜 기반 일정 · 반복 할 일
// HF-SC-01 월간 · SC-02 간단 팝업 · SC-03 목록(날짜 미정 포함) · SC-04 삭제 후 빈 상태 · SC-05 추가 · SC-06 수정
// SC-07 완료 필터 빈 상태 · SC-08/09 10월·12월 · SC-10 새 일정 · SC-11 필터 · SC-12 삭제 확인 · SC-13 등록 완료
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Choice, Dialog, Field, Toast } from '../components/ui.jsx'
import { paths } from '../router.js'

const TODAY = { y: 2026, m: 11, d: 24 }
const SEED = [
  { id: 1, title: '은 체인 공급 단가 확인', date: '2026-11-17', memo: '공급처에 단가와 최소 수량을 확인해요.', done: false },
  { id: 2, title: '공방 일정 확인', date: '2026-11-24', memo: '제작 수량과 소요 기간을 확인해요.', done: false },
  { id: 3, title: '제품 사진 촬영', date: '2026-11-27', memo: '제품 사진과 연출 컷을 촬영해요.', done: false },
  { id: 4, title: '포장재 발주', date: '2026-11-28', memo: '포장재 수량과 납기를 확인해요.', done: false },
  { id: 5, title: '펀딩 공개 목표일', date: '2026-11-30', memo: '펀딩 상세페이지를 공개해요.', done: false },
  { id: 6, title: '포장재 견적 비교', date: '', memo: '', done: false },
  { id: 7, title: '소개글에 사용할 사진 고르기', date: '', memo: '', done: false },
]

const pad = (n) => String(n).padStart(2, '0')
const dotted = (iso) => (iso ? iso.replaceAll('-', '.') : '날짜 미정')

function monthGrid(y, m) {
  const first = new Date(y, m - 1, 1).getDay()
  const days = new Date(y, m, 0).getDate()
  const cells = []
  for (let i = 0; i < 35; i++) {
    const d = i - first + 1
    if (d < 1) cells.push({ out: true, d: new Date(y, m - 1, d).getDate() })
    else if (d > days) cells.push({ out: true, d: d - days })
    else cells.push({ d, iso: `${y}-${pad(m)}-${pad(d)}` })
  }
  return cells
}

// SC-05 / SC-06 할 일 추가·수정
function TaskModal({ initial, onClose, onSave }) {
  const [title, setTitle] = useState(initial?.title || '제품 사진 촬영 준비')
  const [date, setDate] = useState(dotted(initial?.date || '2026-11-27'))
  const [repeat, setRepeat] = useState('반복 없음')
  const [memo, setMemo] = useState(initial?.memo ?? '촬영할 제품과 소품을 준비하고 순서를 정리해요.')
  const editing = !!initial?.id
  return (
    <Dialog title={editing ? '할 일 수정' : '할 일 추가'} onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>취소</Button><Button size={44} tone="ink" disabled={!title.trim()}
        onClick={() => onSave({ ...initial, title, date: date === '날짜 미정' ? '' : date.replaceAll('.', '-'), memo })}>{editing ? '변경 저장' : '할 일 등록'}</Button></>}>
      <Field id="task-title" label="할 일 · 필수" value={title} onChange={(e) => setTitle(e.target.value)} />
      <Field id="task-date" label="날짜 · 필수" value={date} onChange={(e) => setDate(e.target.value)} />
      <div className="choice-row choice-row--tight">
        {['반복 없음', '매주', '매월'].map((r) => <Choice key={r} selected={repeat === r} onClick={() => setRepeat(r)}>{r}</Choice>)}
      </div>
      <p className="t-control">반복되는 할 일은 회차별로 완료 여부를 관리해요.</p>
      <Field id="task-memo" multiline label="메모 · 선택" value={memo} onChange={(e) => setMemo(e.target.value)} />
    </Dialog>
  )
}

export default function Schedule({ view: initialView = 'month', month: initialMonth = 11, dialog, state }) {
  const [events, setEvents] = useState(state === 'deleted' ? [] : SEED)
  const [view, setView] = useState(initialView)
  const [month, setMonth] = useState(Number(initialMonth))
  const [open, setOpen] = useState(dialog ? { type: dialog } : null)
  const [filter, setFilter] = useState({ scope: '현재 프로젝트', status: state === 'done' ? '완료' : '전체' })
  const [more, setMore] = useState(false)
  const [toast, setToast] = useState('')
  const year = 2026
  const shown = events.filter((e) => filter.status === '전체' || (filter.status === '완료' ? e.done : !e.done))
  const byDate = (iso) => shown.filter((e) => e.date === iso)
  const save = (ev) => {
    if (ev.id) setEvents(events.map((e) => (e.id === ev.id ? ev : e)))
    else {
      const id = Date.now()
      setEvents([...events, { ...ev, id, done: false }])
      if (ev.date) setMonth(Number(ev.date.slice(5, 7)))
      setOpen({ type: 'popup', id, fresh: true })
      setToast('할 일을 등록했어요.')
      return
    }
    setOpen(null)
    setToast('변경 내용을 저장했어요.')
  }
  const current = open?.id ? events.find((e) => e.id === open.id) : null

  return (
    <Shell section="schedule">
      <header className="page-heading container">
        <div className="page-heading__row">
          <h1 className="t-page">일정</h1>
          <Button tone="soft" href={paths.chatFrom('schedule')}>AI로 일정 정리</Button>
        </div>
        <p className="t-ui">칠보 팔찌 프로젝트 · 할 일과 목표일을 한곳에서 확인하세요.</p>
      </header>
      <div className="viewport">
        <div className="container stack-32">
          <div className="calendar card">
            <div className="calendar__bar">
              {view === 'month' ? (
                <>
                  <p className="t-row-title" style={{ width: 120 }}>{year}년 {month}월</p>
                  <Button size={44} onClick={() => setMonth(Math.max(1, month - 1))}>이전</Button>
                  <Button size={44} onClick={() => setMonth(Math.min(12, month + 1))}>다음</Button>
                  <Button size={44} onClick={() => setMonth(TODAY.m)}>오늘</Button>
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
                {monthGrid(year, month).map((c, i) => {
                  const isToday = month === TODAY.m && c.d === TODAY.d && !c.out
                  return (
                    <div key={i} className={`month__cell${c.out ? ' month__cell--out' : ''}`}>
                      <span className={`month__day t-ui${isToday ? ' month__day--today' : ''}`}>{c.d}{isToday && ' · 오늘'}</span>
                      {!c.out && byDate(c.iso).map((e) => (
                        <button key={e.id} type="button" className={`event${e.done ? ' event--done' : ''}`} onClick={() => setOpen({ type: 'popup', id: e.id })}>{e.title}</button>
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
                    <p className="t-ui">{filter.status === '완료' ? '할 일을 완료로 표시하면 여기에 보여요.' : '삭제한 일정은 목록에서 사라져요. 새 일정을 추가해보세요.'}</p>
                    <div className="btn-row"><Button tone="ink" onClick={() => setOpen({ type: 'add' })}>＋ 일정 추가</Button></div>
                  </div>
                )}
                {shown.map((e) => {
                  const overdue = e.date && e.date < `${TODAY.y}-${TODAY.m}-${TODAY.d}` && !e.done
                  const today = e.date === `${TODAY.y}-${TODAY.m}-${TODAY.d}`
                  return (
                    <div key={e.id} className="task-row">
                      <input type="checkbox" checked={e.done} aria-label={`${e.title} 완료`}
                        onChange={() => setEvents(events.map((x) => (x.id === e.id ? { ...x, done: !x.done } : x)))} />
                      <div className="stack-8" style={{ flex: 1 }}>
                        <p className="t-row-title" style={{ fontSize: 16 }}>{e.title}</p>
                        <p className="t-ui">{dotted(e.date)}{overdue ? ' · 기한 지남' : ''}{today ? ' · 오늘' : ''} · 할 일</p>
                        <div className="btn-row btn-row--tight">
                          <Button href={paths.docManage('fund')}>문서에서 보기</Button>
                          <Button onClick={() => setOpen({ type: 'edit', id: e.id })}>수정</Button>
                          <Button onClick={() => setOpen({ type: 'delete', id: e.id })}>삭제</Button>
                        </div>
                      </div>
                    </div>
                  )
                })}
                <p className="t-ui" style={{ marginTop: 48 }}>날짜를 지정하면 같은 할 일이 달력에도 표시됩니다.</p>
              </div>
            )}
            {view === 'month' && filter.status === '완료' && shown.length === 0 && (
              <p className="t-ui">완료한 일정이 없어요. 필터를 초기화하면 전체 일정을 볼 수 있어요.</p>
            )}
          </div>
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
            <p className="t-control">{dotted(current.date)} · 할 일</p>
            {current.memo && <p className="t-control">{current.memo}</p>}
            <div className="btn-row btn-row--tight">
              <Button size={44} href={paths.docManage('fund')}>연결 문서 보기</Button>
              <Button size={44} onClick={() => setOpen({ type: 'edit', id: current.id })}>수정</Button>
            </div>
            <div className="btn-row btn-row--tight">
              <Button size={44} tone="ink" onClick={() => { setEvents(events.map((x) => (x.id === current.id ? { ...x, done: !x.done } : x))); setOpen(null) }}>{current.done ? '완료 취소' : '완료로 표시'}</Button>
              <Button size={44} onClick={() => setOpen({ type: 'delete', id: current.id })}>삭제</Button>
            </div>
          </div>
        </div>
      )}
      {open?.type === 'add' && <TaskModal onClose={() => setOpen(null)} onSave={save} />}
      {open?.type === 'edit' && current && <TaskModal initial={current} onClose={() => setOpen(null)} onSave={save} />}
      {open?.type === 'delete' && current && (
        <Dialog title="일정을 삭제할까요?" onClose={() => setOpen(null)}
          actions={<><Button size={44} onClick={() => setOpen(null)}>취소</Button><Button size={44} tone="ink" onClick={() => { setEvents(events.filter((e) => e.id !== current.id)); setOpen(null); setToast('일정을 삭제했어요.') }}>삭제</Button></>}>
          <p className="t-control">‘{current.title}’ 일정을 삭제하면 달력과 목록에서 사라져요. 연결된 문서는 그대로 남아요.</p>
        </Dialog>
      )}
      {open?.type === 'filter' && (
        <FilterDialog value={filter} onClose={() => setOpen(null)} onApply={(f) => { setFilter(f); setOpen(null) }} />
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
      <p className="t-row-title" style={{ fontSize: 16 }}>프로젝트 범위</p>
      <div className="choice-row choice-row--tight">
        {['현재 프로젝트', '모든 프로젝트'].map((s) => <Choice key={s} selected={f.scope === s} onClick={() => setF({ ...f, scope: s })}>{s}</Choice>)}
      </div>
      <p className="t-row-title" style={{ fontSize: 16 }}>진행 상태</p>
      <div className="choice-row choice-row--tight">
        {['전체', '할 일', '완료'].map((s) => <Choice key={s} selected={f.status === s} onClick={() => setF({ ...f, status: s })}>{s}</Choice>)}
      </div>
    </Dialog>
  )
}
