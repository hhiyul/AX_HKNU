// 달력 부품: 월 이동 줄, 월간 칸, 주간 줄, 주간 할 일 목록, 날짜로 이동·날짜 선택·날짜 상세 창
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Button, korDate, today } from '../../ui/kit.jsx'
import { STATUS, WEEKDAYS, addDays, iso, monthTitle, monthWeeks, parse, shortKor, tasksOn, weekDays, weekIndex } from './lib.js'

// 창 틀 (Figma: 흰 상자 r12 · pad 24 · 뒤 40% 어둡게)
export function ScDialog({ label, width, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const back = document.activeElement
    ref.current?.querySelector('[data-autofocus], button')?.focus()
    const h = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', h)
    return () => {
      window.removeEventListener('keydown', h)
      back?.focus?.()
    }
  }, [onClose])
  return createPortal(
    <div className="hf-dim" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div ref={ref} className="sc-dialog" role="dialog" aria-modal="true" aria-label={label} style={{ width: `min(${width}px, 100%)` }}>
        {children}
      </div>
    </div>,
    document.body,
  )
}

function Arrow({ dir, label, onClick }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <span className="sc-arrow-wrap">
      <button type="button" className="sc-arrow" aria-label={label} onClick={onClick}>
        <Icon size={20} aria-hidden />
      </button>
      <span className="sc-tip" aria-hidden>
        {label}
      </span>
    </span>
  )
}

// 이전 · 2026년 12월 ▾ · 오늘 · 다음
export function MonthNav({ date, unit = 'month', onPrev, onNext, onToday, onTitle, titleLabel }) {
  const prev = unit === 'week' ? '이전 주' : '이전 달'
  const next = unit === 'week' ? '다음 주' : '다음 달'
  return (
    <div className="sc-nav">
      <Arrow dir="prev" label={prev} onClick={onPrev} />
      <div className="sc-nav__center">
        <button type="button" className="sc-nav__title" onClick={onTitle} aria-haspopup="dialog" aria-label={`${monthTitle(date)} · ${titleLabel}`}>
          {monthTitle(date)}
          <ChevronDown size={20} aria-hidden />
        </button>
        <button type="button" className="sc-today" onClick={onToday}>
          오늘
        </button>
      </div>
      <Arrow dir="next" label={next} onClick={onNext} />
    </div>
  )
}

function Weekdays() {
  return (
    <div className="sc-weekdays" aria-hidden>
      {WEEKDAYS.map((w) => (
        <span key={w}>{w}</span>
      ))}
    </div>
  )
}

// 방향키로 날짜 옮기기 (←→ 하루, ↑↓ 일주일)
const KEY_STEP = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }

function Day({ date, other, selected, tabbable, tasks, compact, onSelect, onKeyMove }) {
  const t = today()
  const d = parse(date)
  const max = compact ? 1 : 2
  const shown = tasks.slice(0, max)
  const rest = tasks.length - shown.length
  return (
    <button
      type="button"
      className="sc-day"
      data-date={date}
      aria-pressed={selected}
      tabIndex={tabbable ?? selected ? 0 : -1}
      aria-label={`${korDate(date)}${date === t ? ' 오늘' : ''} · 할 일 ${tasks.length}개`}
      onClick={() => onSelect(date)}
      onKeyDown={(e) => {
        const step = KEY_STEP[e.key]
        if (step) {
          e.preventDefault()
          onKeyMove(addDays(date, step))
        }
      }}
    >
      <span className={`sc-day__num ${date === t ? 'sc-day__num--today' : ''} ${other ? 'sc-day__num--other' : ''}`}>{d.getDate()}</span>
      {shown.map((x) => (
        <span key={x.id} className={`sc-chip ${x.status === 'done' ? 'sc-chip--done' : ''}`} style={{ borderLeftColor: x.color || undefined }}>
          {compact ? '할 일' : x.title}
        </span>
      ))}
      {rest > 0 && <span className="sc-more">외 {rest}개</span>}
    </button>
  )
}

// 키보드로 옮긴 날짜 칸에 포커스를 다시 준다
function useFocusDate(ref) {
  const want = useRef(null)
  useEffect(() => {
    if (!want.current) return
    ref.current?.querySelector(`[data-date="${want.current}"]`)?.focus()
    want.current = null
  })
  return (date) => (want.current = date)
}

export function MonthGrid({ date, selected, tasks, compact, onSelect, label = '월간 달력' }) {
  const ref = useRef(null)
  const focusNext = useFocusDate(ref)
  const d = parse(date)
  const weeks = monthWeeks(d.getFullYear(), d.getMonth())
  const sel = selected && selected.slice(0, 7) === date.slice(0, 7) ? selected : null
  // 선택한 날이 이 달에 없으면 1일이 Tab 순서를 받는다
  const tabDate = sel || iso(new Date(d.getFullYear(), d.getMonth(), 1))
  const move = (next) => {
    focusNext(next)
    onSelect(next)
  }
  return (
    <div ref={ref} className={`sc-month ${compact ? 'sc-month--compact' : ''}`} role="group" aria-label={label}>
      <Weekdays />
      {weeks.map((w, i) => (
        <div key={i} className="sc-week">
          {w.map((x, j) =>
            x ? (
              <Day
                key={x}
                date={x}
                selected={x === sel}
                tasks={tasksOn(tasks, x)}
                compact={compact}
                onSelect={onSelect}
                onKeyMove={move}
                tabbable={x === tabDate}
              />
            ) : (
              <span key={`e${j}`} className="sc-day sc-day--empty" aria-hidden />
            ),
          )}
        </div>
      ))}
    </div>
  )
}

export function WeekRow({ date, tasks, onSelect }) {
  const ref = useRef(null)
  const focusNext = useFocusDate(ref)
  const month = date.slice(0, 7)
  const move = (next) => {
    focusNext(next)
    onSelect(next)
  }
  return (
    <div ref={ref} className="sc-month sc-weekcal" role="group" aria-label="주간 달력">
      <Weekdays />
      <div className="sc-week">
        {weekDays(date).map((x) => (
          <Day key={x} date={x} other={x.slice(0, 7) !== month} selected={x === date} tasks={tasksOn(tasks, x)} onSelect={onSelect} onKeyMove={move} />
        ))}
      </div>
    </div>
  )
}

export function WeekAgenda({ date, tasks, lineOf, onOpen }) {
  const days = weekDays(date)
  return (
    <section className="sc-agenda" aria-label={`${weekIndex(date)}주차 일정`}>
      <div className="sc-agenda__head">
        <h2>{weekIndex(date)}주차 일정</h2>
        <p>
          {korDate(days[0])} &nbsp;–&nbsp; {korDate(days[6])}
        </p>
      </div>
      <div>
        {days.map((d) => {
          const list = tasksOn(tasks, d)
          return (
            <div key={d} className="sc-agenda__day">
              <h3 className="sc-agenda__date">{korDate(d)}</h3>
              {list.length === 0 ? (
                <p className="sc-agenda__none">등록된 할 일이 없어요.</p>
              ) : (
                list.map((t) => (
                  <button key={t.id} type="button" className="sc-agenda__task" onClick={() => onOpen(t)}>
                    <strong>{t.title}</strong>
                    <span>{[lineOf(t), t.memo].filter(Boolean).join('\n')}</span>
                  </button>
                ))
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

// SC / 연도·월 직접 이동: '날짜로 이동'
export function YearMonthPicker({ date, onPick, onClose }) {
  const d = parse(date)
  const [year, setYear] = useState(d.getFullYear())
  const base = d.getFullYear()
  const years = [base - 3, base - 2, base - 1, base, base + 1]
  return (
    <ScDialog label="날짜로 이동" width={480} onClose={onClose}>
      <div className="sc-modal-head">
        <h2>날짜로 이동</h2>
        <button type="button" className="sc-close" aria-label="닫기" onClick={onClose}>
          <X size={20} aria-hidden />
        </button>
      </div>
      <div className="sc-years" role="group" aria-label="연도">
        {years.map((y) => (
          <button key={y} type="button" className="sc-opt" aria-pressed={y === year} onClick={() => setYear(y)} data-autofocus={y === year || undefined}>
            {y}
          </button>
        ))}
      </div>
      <div className="sc-months" role="group" aria-label="월">
        {Array.from({ length: 12 }, (_, m) => (
          <button
            key={m}
            type="button"
            className="sc-opt"
            aria-pressed={year === d.getFullYear() && m === d.getMonth()}
            onClick={() => onPick(iso(new Date(year, m, 1)))}
          >
            {m + 1}월
          </button>
        ))}
      </div>
    </ScDialog>
  )
}

// OVERLAY / 일정 날짜 선택: 작은 달력에서 하루 고르기
export function DatePickerDialog({ title = '날짜 선택', date, tasks, onPick, onClose }) {
  const [cursor, setCursor] = useState(date || today())
  const [ym, setYm] = useState(false)
  const shift = (n) => {
    const d = parse(cursor)
    setCursor(iso(new Date(d.getFullYear(), d.getMonth() + n, 1)))
  }
  return (
    <ScDialog label={title} width={664} onClose={onClose}>
      <div className="sc-modal-head">
        <h2>{title}</h2>
        <button type="button" className="sc-close" aria-label="닫기" onClick={onClose} style={{ width: 32, height: 32 }}>
          <X size={20} aria-hidden />
        </button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <MonthNav
          date={cursor}
          titleLabel="날짜로 이동"
          onPrev={() => shift(-1)}
          onNext={() => shift(1)}
          onToday={() => setCursor(today())}
          onTitle={() => setYm(true)}
        />
        <MonthGrid compact date={cursor} selected={date} tasks={tasks} onSelect={onPick} label="날짜 선택 달력" />
      </div>
      {ym && (
        <YearMonthPicker
          date={cursor}
          onClose={() => setYm(false)}
          onPick={(x) => {
            setCursor(x)
            setYm(false)
          }}
        />
      )}
    </ScDialog>
  )
}

// HF / 16 CALENDAR DATE DETAILS: 날짜 상세
export function DateDetailDialog({ date, tasks, lineOf, onOpen, onAdd, onClose }) {
  const list = tasksOn(tasks, date)
  return (
    <ScDialog label={shortKor(date)} width={560} onClose={onClose}>
      <h2 className="t-24s">{shortKor(date)}</h2>
      <div className="sc-datedetail">
        {list.length === 0 ? (
          <>
            <strong>등록된 할 일이 없어요.</strong>
            <p>할 일이 생기면 새로 작성해 이곳에서 확인할 수 있어요.</p>
          </>
        ) : (
          list.map((t) => (
            <button key={t.id} type="button" onClick={() => onOpen(t)}>
              <strong>{t.title}</strong>
              <p>{[`${lineOf(t)} · ${STATUS[t.status] || '진행 전'}`, t.memo].filter(Boolean).join('\n')}</p>
            </button>
          ))
        )}
      </div>
      <div className="sc-actions-end">
        <Button onClick={onClose}>닫기</Button>
        <Button variant="primary" onClick={onAdd} data-autofocus>
          새 할 일 작성
        </Button>
      </div>
    </ScDialog>
  )
}
