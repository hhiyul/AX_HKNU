// Calendar v2: 월 이동 줄 · 월간 칸 · 주간(한 주 칸 + 일정 목록) · 연도·월 직접 이동 · 주간 날짜 선택
import { useState } from 'react'
import { Icon, Modal } from '../../components/ui.jsx'
import { DOW, addDays, colorOf, dotted, monthCells, parse, stateOf } from './store.js'

const YEARS = [2023, 2024, 2025, 2026, 2027]

/* 이전 · 가운데 연월(누르면 고르기) · 오늘 · 다음 */
export function MonthNav({ label, unit, onMove, onOpenPicker, onToday, pickerOpen, children }) {
  return (
    <div className="sc-nav">
      <button type="button" className="icon-btn sc-nav__arrow" aria-label={`이전 ${unit}`} onClick={() => onMove(-1)}>
        <Icon name="chevron-left" size={20} />
      </button>
      <div className="sc-nav__center">
        <button type="button" className="sc-nav__title" aria-expanded={pickerOpen} onClick={onOpenPicker}>
          {label}
          <Icon name="chevron-down" size={20} />
        </button>
        <button type="button" className="sc-today" onClick={onToday}>
          오늘
        </button>
        {children}
      </div>
      <button type="button" className="icon-btn sc-nav__arrow" aria-label={`다음 ${unit}`} onClick={() => onMove(1)}>
        <Icon name="chevron-right" size={20} />
      </button>
    </div>
  )
}

function TaskChip({ t, colors }) {
  return (
    <span className="sc-chip" style={{ borderLeftColor: colorOf(t, colors) }}>
      {t.title}
    </span>
  )
}

function DayCell({ k, sel, now, tasks, colors, onPick, showDay = true }) {
  if (!k) return <div className="sc-cell sc-cell--empty" />
  return (
    <button type="button" className="sc-cell" aria-pressed={sel === k} aria-label={dotted(k)} onClick={() => onPick(k)}>
      {showDay && <span className={`sc-cell__day ${k === now ? 'is-today' : ''}`}>{parse(k).getDate()}</span>}
      {tasks.slice(0, 3).map((t) => (
        <TaskChip key={t.id} t={t} colors={colors} />
      ))}
      {tasks.length > 3 && <span className="t-13r c-secondary">{`+${tasks.length - 3}개`}</span>}
    </button>
  )
}

function Weekdays({ labels = DOW }) {
  return (
    <div className="sc-weekdays">
      {labels.map((d) => (
        <span key={d}>{d}</span>
      ))}
    </div>
  )
}

/* 월간: 144px 정사각 칸 */
export function MonthGrid({ ym, sel, now, byDate, colors, onPick }) {
  const cells = monthCells(ym.y, ym.m)
  return (
    <div className="sc-cal">
      <Weekdays />
      <div className="sc-grid">
        {cells.map((k, i) => (
          <DayCell key={k || `e${i}`} k={k} sel={sel} now={now} tasks={k ? byDate(k) : []} colors={colors} onPick={onPick} />
        ))}
      </div>
    </div>
  )
}

/* 주간: 고른 주의 7칸 + 날짜별 할 일 목록 */
export function WeekView({ start, sel, now, byDate, colors, onPick, onOpen }) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i))
  return (
    <div className="sc-week">
      <div className="sc-cal">
        <Weekdays labels={days.map((k, i) => `${DOW[i]} ${parse(k).getDate()}`)} />
        <div className="sc-grid">
          {days.map((k) => (
            <DayCell key={k} k={k} sel={sel} now={now} tasks={byDate(k)} colors={colors} onPick={onPick} />
          ))}
        </div>
      </div>
      <div className="sc-agenda">
        {days.map((k, i) => (
          <div key={k} className={`sc-agenda__day ${sel === k ? 'is-selected' : ''}`}>
            <button type="button" className="sc-agenda__date" onClick={() => onPick(k)}>
              <span className="t-14sb">{`${parse(k).getMonth() + 1}.${parse(k).getDate()}`}</span>
              <span className="t-13r c-secondary">{DOW[i]}</span>
            </button>
            <div className="col g8 grow">
              {byDate(k).length === 0 && <p className="t-13r c-secondary sc-agenda__empty">등록한 할 일이 없어요.</p>}
              {byDate(k).map((t) => (
                <button key={t.id} type="button" className="sc-agenda__task" style={{ borderLeftColor: colorOf(t, colors) }} onClick={() => onOpen(t)}>
                  <span className="t-14m grow">{t.title}</span>
                  <span className="t-13r c-brand">{stateOf(t, now)}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* SC / 연도·월 직접 이동 (480 × 378) */
export function YearMonthPicker({ ym, onPick, onClose }) {
  const [year, setYear] = useState(ym.y)
  return (
    <div className="sc-pop" role="dialog" aria-label="연도·월 직접 이동">
      <div className="row between">
        <p className="t-24sb">연도·월 직접 이동</p>
        <button type="button" className="icon-btn icon-btn--44" aria-label="닫기" onClick={onClose}>
          <Icon name="x" size={20} />
        </button>
      </div>
      <div className="row g8">
        {YEARS.map((y) => (
          <button key={y} type="button" className="sc-pick sc-pick--year" aria-pressed={year === y} onClick={() => setYear(y)}>
            {y}
          </button>
        ))}
      </div>
      <div className="sc-pick-grid">
        {Array.from({ length: 12 }, (_, m) => (
          <button key={m} type="button" className="sc-pick" aria-pressed={ym.y === year && ym.m === m} onClick={() => onPick({ y: year, m })}>
            {`${m + 1}월`}
          </button>
        ))}
      </div>
    </div>
  )
}

/* OVERLAY / 일정 날짜 선택 (주간 보기 위, 664 × 630) */
export function WeekDatePicker({ sel, now, onPick, onClose }) {
  const [ym, setYm] = useState(() => ({ y: parse(sel).getFullYear(), m: parse(sel).getMonth() }))
  const move = (dir) => setYm(({ y, m }) => ({ y: m + dir < 0 ? y - 1 : m + dir > 11 ? y + 1 : y, m: (m + dir + 12) % 12 }))
  return (
    <Modal width={664} radius={16} onClose={onClose} className="sc-date-modal">
      <div className="row between">
        <h2 className="t-24sb">날짜 선택</h2>
        <button type="button" className="icon-btn" aria-label="닫기" onClick={onClose}>
          <Icon name="x" size={20} />
        </button>
      </div>
      <div className="sc-nav">
        <button type="button" className="icon-btn sc-nav__arrow" aria-label="이전 달" onClick={() => move(-1)}>
          <Icon name="chevron-left" size={20} />
        </button>
        <p className="t-20sb">{`${ym.y}년 ${ym.m + 1}월`}</p>
        <button type="button" className="icon-btn sc-nav__arrow" aria-label="다음 달" onClick={() => move(1)}>
          <Icon name="chevron-right" size={20} />
        </button>
      </div>
      <div className="sc-mini">
        {DOW.map((d) => (
          <span key={d} className="sc-mini__dow">
            {d}
          </span>
        ))}
        {monthCells(ym.y, ym.m).map((k, i) =>
          k ? (
            <button key={k} type="button" className={`sc-mini__day ${k === now ? 'is-today' : ''}`} aria-pressed={k === sel} onClick={() => onPick(k)}>
              {parse(k).getDate()}
            </button>
          ) : (
            <span key={`e${i}`} />
          ),
        )}
      </div>
    </Modal>
  )
}
