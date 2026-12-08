// 일정 화면 공통 값·도우미. 백엔드에 없는 값(일정 색, 날짜 미정 할 일)은 이 브라우저에만 저장한다.

export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
export const DOW = ['월', '화', '수', '목', '금', '토', '일']
export const DOW_FULL = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일']

// Inline task creation · 일정 색 선택
export const COLORS = [
  ['deep', '딥 레드', 'var(--ax-color-brand-700)'],
  ['red', '레드', 'var(--ax-color-brand-500)'],
  ['rose', '로즈', 'var(--ax-color-brand-300)'],
  ['gray', '그레이', 'var(--ax-color-gray-500)'],
  ['black', '블랙', 'var(--ax-color-gray-900)'],
]
export const colorName = (k) => (COLORS.find(([id]) => id === k) || COLORS[0])[1]
const colorValue = (k) => (COLORS.find(([id]) => id === k) || COLORS[0])[2]

// 반복은 만들 때만 고른다. 회차마다 일정이 하나씩 생긴다(매주 12회, 매월 6회).
export const REPEATS = [
  ['none', '반복 없음'],
  ['weekly', '매주'],
  ['monthly', '매월'],
]
export const repeatLabel = (r) => (REPEATS.find(([k]) => k === r) || REPEATS[0])[1]

export const pad = (n) => String(n).padStart(2, '0')
export const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const dotted = (k) => (k ? k.replaceAll('-', '.') : '날짜 미정')
// 'YYYY-MM-DD'를 그 날짜의 로컬 Date로(시간대 때문에 하루 밀리지 않게)
export const parse = (k) => {
  const [y, m, d] = k.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export const addDays = (k, n) => {
  const d = parse(k)
  d.setDate(d.getDate() + n)
  return keyOf(d)
}
// 월요일 시작 주의 첫날
export const weekStartOf = (k) => addDays(k, -((parse(k).getDay() + 6) % 7))
export const dayTitle = (k) => {
  const d = parse(k)
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 ${DOW_FULL[d.getDay()]}`
}
// 그 달을 7칸씩 채운 날짜 배열(앞뒤 빈칸은 null)
export function monthCells(y, m) {
  const lead = (new Date(y, m, 1).getDay() + 6) % 7
  const count = new Date(y, m + 1, 0).getDate()
  const cells = Array.from({ length: lead }, () => null)
  for (let d = 1; d <= count; d++) cells.push(keyOf(new Date(y, m, d)))
  while (cells.length % 7) cells.push(null)
  return cells
}

export const stateOf = (t, now) => (t.done ? '완료' : t.date && t.date < now ? '기한 지남' : '진행 전')
export const sourceOf = (t) =>
  t.source
    ? `문서에서 등록 · ${t.source.doc_title || '문서'}${t.source.section_title ? ` · ${t.source.section_title}` : ''}`
    : t.source_proposal_id || t.source_conversation_id
      ? 'AI 대화에서 등록'
      : t.source_sns_id
        ? 'SNS 글에서 등록'
        : '직접 등록'
export const errorText = (e) => (e.status === 409 ? '다른 곳에서 이 할 일이 바뀌었어요. 새로 불러온 뒤 다시 시도해 주세요.' : e.message)

const readJson = (k, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(k) || 'null') ?? fallback
  } catch {
    return fallback
  }
}
const writeJson = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v))
  } catch {
    /* 저장소를 못 쓰는 브라우저 */
  }
}

// 일정 색: 할 일 id → 색 키
const COLOR_KEY = 'ax.taskColors'
export const readColors = () => readJson(COLOR_KEY, {})
export const writeColors = (map) => writeJson(COLOR_KEY, map)
export const defaultColor = (t) => (t.done ? 'gray' : t.source || t.source_proposal_id ? 'red' : 'deep')
export const colorOf = (t, colors) => colorValue(t.done ? 'gray' : colors[t.id] || defaultColor(t))

// 날짜 미정 할 일(프로젝트별). 문서에서 일괄 등록할 때 날짜가 없으면 여기에 보관한다.
const undatedKey = (projectId) => `ax.undatedTasks.${projectId}`
export const readUndated = (projectId) => readJson(undatedKey(projectId), [])
export const writeUndated = (projectId, list) => writeJson(undatedKey(projectId), list)
// 다른 화면(문서 검토 등)에서 날짜 없는 할 일을 보관할 때 쓴다. item: { title, note?, doc_id?, doc_title? }
export function addUndatedTasks(projectId, items) {
  const stamp = Date.now()
  const added = items.map((it, i) => ({ id: `undated-${stamp}-${i}`, title: it.title, note: it.note || '', doc_id: it.doc_id || null, doc_title: it.doc_title || '' }))
  writeUndated(projectId, [...readUndated(projectId), ...added])
  return added
}
