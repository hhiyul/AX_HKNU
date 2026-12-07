// 일정 화면 공용 계산: 날짜, 색상, 상태 이름, 할 일 고르기
import { alive } from '../../data/store.js'
import { DOC_KINDS } from '../../data/docSteps.js'

export const COLORS = [
  { value: '#6e0000', label: '딥 레드' },
  { value: '#990000', label: '레드' },
  { value: '#cf8686', label: '로즈' },
  { value: '#848484', label: '그레이' },
  { value: '#222222', label: '차콜' },
]
export const colorLabel = (v) => COLORS.find((c) => c.value === v)?.label || '딥 레드'

export const STATUS = { todo: '진행 전', doing: '진행 중', done: '완료' }
export const STATUS_OPTIONS = Object.entries(STATUS).map(([value, label]) => ({ value, label }))

export const REPEAT_OPTIONS = [
  { value: 'none', label: '반복 없음' },
  { value: 'weekly', label: '매주' },
  { value: 'monthly', label: '매월' },
]

export const WEEKDAYS = ['월', '화', '수', '목', '금', '토', '일']

const p2 = (n) => String(n).padStart(2, '0')
export const iso = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`
export const parse = (s) => new Date(`${s}T00:00:00`)
export const addDays = (s, n) => {
  const d = parse(s)
  d.setDate(d.getDate() + n)
  return iso(d)
}
export const addMonths = (s, n) => {
  const d = parse(s)
  const day = d.getDate()
  d.setDate(1)
  d.setMonth(d.getMonth() + n)
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()
  d.setDate(Math.min(day, last))
  return iso(d)
}
export const validDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(parse(s).getTime())

// 월요일 시작 주의 첫날
export const weekStart = (s) => {
  const d = parse(s)
  return addDays(s, -((d.getDay() + 6) % 7))
}

// 달력 칸: 그 달의 주 배열 [[iso|null x7], ...] (앞뒤 달 칸은 null)
export function monthWeeks(year, month) {
  const first = new Date(year, month, 1)
  const lead = (first.getDay() + 6) % 7
  const days = new Date(year, month + 1, 0).getDate()
  const cells = Array(lead).fill(null)
  for (let i = 1; i <= days; i++) cells.push(iso(new Date(year, month, i)))
  while (cells.length % 7) cells.push(null)
  const weeks = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  return weeks
}

export const weekDays = (s) => Array.from({ length: 7 }, (_, i) => addDays(weekStart(s), i))

// 그 날짜가 그 달의 몇 번째 주 줄인지 (1부터)
export function weekIndex(s) {
  const d = parse(s)
  const lead = (new Date(d.getFullYear(), d.getMonth(), 1).getDay() + 6) % 7
  return Math.floor((lead + d.getDate() - 1) / 7) + 1
}

export const monthTitle = (s) => {
  const d = parse(s)
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월`
}
export const shortKor = (s) => {
  const d = parse(s)
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`
}

export const byDate = (a, b) => (a.date || '9999').localeCompare(b.date || '9999') || (a.createdAt || '').localeCompare(b.createdAt || '')

// 프로젝트 달력에 보이는 할 일: 현재 프로젝트 + 날짜 있음 + 휴지통 제외
export const projectTasks = (s, projectId) => alive(s.tasks).filter((t) => t.projectId === projectId)
export const datedTasks = (s, projectId) => projectTasks(s, projectId).filter((t) => t.date).sort(byDate)
export const tasksOn = (list, date) => list.filter((t) => t.date === date)

export function scopeName(task, project) {
  if (!task.projectId) return '브랜드 공통'
  return project && project.id === task.projectId ? project.name : '프로젝트'
}

// 기록 줄 두 번째 줄: 문서에서 왔으면 문서 이름, 아니면 소속
export function originLine(task, s, project) {
  if (task.source?.kind === 'doc') {
    const doc = (s.docs || []).find((d) => d.id === task.source.id)
    if (doc) return doc.title || DOC_KINDS[doc.kind]?.label || '연결된 문서'
  }
  return scopeName(task, project)
}

export function sourceText(task, s) {
  const src = task.source || {}
  if (src.kind === 'doc') {
    const doc = (s.docs || []).find((d) => d.id === src.id)
    const name = doc?.title || '연결된 문서'
    return src.section ? `${name} · ${src.section}` : name
  }
  if (src.kind === 'ai') return 'AI 대화에서 등록'
  return '직접 등록'
}

// 반복 일정: 처음 날짜를 포함해 매주 4번 / 매월 3번
export function repeatDates(date, repeat) {
  if (!date || repeat === 'none' || !repeat) return [date]
  if (repeat === 'weekly') return [0, 1, 2, 3].map((i) => addDays(date, i * 7))
  return [0, 1, 2].map((i) => addMonths(date, i))
}

export function scheduleHref({ view = 'month', date } = {}) {
  const q = new URLSearchParams()
  q.set('view', view)
  if (date) q.set('date', date)
  return `/schedule?${q.toString()}`
}
