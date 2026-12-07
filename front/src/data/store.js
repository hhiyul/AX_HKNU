// 화면 전용 데이터 저장소. 백엔드 없이 이 브라우저(localStorage)에만 저장한다.
// 나중에 백엔드와 연결할 때는 이 파일의 동작만 API 호출로 바꾸면 된다.
//
// 사용법
//   const products = useStore((s) => s.products.filter(...))   // 읽기 (변경 시 자동 다시 그림)
//   update((d) => { d.products.push(item) })                    // 쓰기 (d는 복사본, 마음껏 바꿔도 됨)
//   add('tasks', { title: '...' })  → 새 항목(id·createdAt 자동)을 돌려줌
//   patch('tasks', id, { status: 'done' })
//   remove('tasks', id)          → 휴지통으로 (deletedAt 표시)
//   restore('tasks', id) / purge('tasks', id)
//   await simulate()              → 저장 중… 상태를 보여 주기 위한 가짜 지연 (demo.failNext면 한 번 실패)
import { useSyncExternalStore } from 'react'
import { demoSeed, emptySeed } from './seed.js'

const KEY = 'ax-hf-v1'
const listeners = new Set()

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    const saved = raw && JSON.parse(raw)
    if (saved?.__empty) return emptySeed({ name: '김은서', email: 'maker@example.com' })
    if (saved) return { ...demoSeed(), ...saved }
  } catch {
    /* 저장된 값이 깨졌으면 예시 데이터로 시작 */
  }
  return demoSeed()
}

let state = load()

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* 저장 공간이 없으면 이번 방문에만 유지 */
  }
}

function emit() {
  persist()
  for (const l of listeners) l()
}

export function getState() {
  return state
}

export function update(fn) {
  const draft = structuredClone(state)
  const ret = fn(draft)
  state = ret && typeof ret === 'object' && ret !== draft && !Array.isArray(ret) ? ret : draft
  emit()
}

function subscribe(l) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useStore(selector = (s) => s) {
  const s = useSyncExternalStore(subscribe, getState, getState)
  return selector(s)
}

let seq = 0
export function uid(prefix = 'id') {
  seq += 1
  return `${prefix}-${Date.now().toString(36)}${seq.toString(36)}${Math.random().toString(36).slice(2, 5)}`
}

export const now = () => new Date().toISOString()

export function add(coll, item) {
  const full = { id: uid(coll.slice(0, 3)), createdAt: now(), updatedAt: now(), ...item }
  update((d) => {
    d[coll] = [...(d[coll] || []), full]
  })
  return full
}

export function patch(coll, id, changes) {
  update((d) => {
    d[coll] = (d[coll] || []).map((x) =>
      x.id === id ? { ...x, ...(typeof changes === 'function' ? changes(x) : changes), updatedAt: now() } : x,
    )
  })
}

export function remove(coll, id) {
  patch(coll, id, { deletedAt: now() })
}

export function restore(coll, id) {
  patch(coll, id, { deletedAt: null })
}

export function purge(coll, id) {
  update((d) => {
    d[coll] = (d[coll] || []).filter((x) => x.id !== id)
  })
}

export const alive = (list) => (list || []).filter((x) => !x.deletedAt)

export function simulate(ms = 700) {
  const fail = state.demo?.failNext
  if (fail) update((d) => void (d.demo.failNext = false))
  return new Promise((resolve, reject) =>
    setTimeout(() => (fail ? reject(new Error('저장하지 못했어요. 잠시 후 다시 시도해 주세요.')) : resolve()), ms),
  )
}

// 예시 계정(온결 공방)으로 되돌리기 / 빈 새 계정으로 시작하기
export function resetDemo() {
  state = demoSeed()
  emit()
}

export function resetEmpty(user) {
  state = emptySeed(user)
  emit()
}

// 지금 고른 브랜드·프로젝트
export function useCurrent() {
  const s = useStore()
  const brand = s.brands.find((b) => b.id === s.currentBrandId) || null
  const project = alive(s.projects).find((p) => p.id === s.currentProjectId) || null
  return { brand, project, user: s.user, state: s }
}

export function selectProject(id) {
  update((d) => {
    d.currentProjectId = id
    const p = d.projects.find((x) => x.id === id)
    if (p) d.currentBrandId = p.brandId
  })
}
