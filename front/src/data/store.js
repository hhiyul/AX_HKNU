// 화면 데이터 저장소. 화면은 이 파일만 보고 읽고 쓴다.
//
// 두 가지 방식으로 돈다.
//   - 'api'  (기본): 로그인한 계정의 데이터를 백엔드에서 불러와 담고, 화면이 바꾼 내용은 data/sync.js 가
//                    백엔드에 보낸다. 백엔드에 자리가 없는 값(메모 보드, 일정 색 등)만 이 브라우저에 남긴다.
//   - 'demo' (VITE_DATA_MODE=demo): 백엔드 없이 예시 데이터(온결 공방)를 이 브라우저에만 저장한다.
//
// 사용법
//   const products = useStore((s) => s.products.filter(...))   // 읽기 (변경 시 자동 다시 그림)
//   update((d) => { d.products.push(item) })                    // 쓰기 (d는 복사본, 마음껏 바꿔도 됨)
//   add('tasks', { title: '...' })  → 새 항목(id·createdAt 자동)을 돌려줌. 백엔드가 진짜 id 를 주면 자동으로 바뀐다.
//   patch('tasks', id, { status: 'done' })
//   remove('tasks', id)          → 휴지통으로 (deletedAt 표시)
//   restore('tasks', id) / purge('tasks', id)
//   await simulate()              → 저장 중… 상태를 보여 주기 위한 짧은 지연 (demo.failNext면 한 번 실패)
//   await flush()                 → 지금까지 바꾼 내용이 백엔드에 다 저장될 때까지 기다림 (실패하면 오류)
import { useSyncExternalStore } from 'react'
import { demoSeed, emptySeed } from './seed.js'

export const MODE = import.meta.env.VITE_DATA_MODE === 'demo' ? 'demo' : 'api'

const KEY = 'ax-hf-v1'
const listeners = new Set()

function loadDemo() {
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

function signedOutState() {
  const s = emptySeed({})
  s.session = { signedIn: false, email: '', checking: true }
  s.sync = { status: 'idle', pending: 0, error: null }
  return s
}

let state = MODE === 'demo' ? loadDemo() : signedOutState()

// demo 방식만 이 브라우저에 저장한다. api 방식은 data/sync.js 가 백엔드에 저장한다.
function persist() {
  if (MODE !== 'demo') return
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* 저장 공간이 없으면 이번 방문에만 유지 */
  }
}

// 백엔드 동기화가 끼어드는 자리 (data/sync.js 가 채운다)
const hooks = { onWrite: null }
export function setWriteHook(fn) {
  hooks.onWrite = fn
}

function emit() {
  persist()
  for (const l of listeners) l()
}

export function getState() {
  return state
}

export function update(fn) {
  const prev = state
  const draft = structuredClone(state)
  const ret = fn(draft)
  state = ret && typeof ret === 'object' && ret !== draft && !Array.isArray(ret) ? ret : draft
  emit()
  if (hooks.onWrite) hooks.onWrite(prev, state)
}

// 백엔드에서 받은 값을 담을 때: 다시 백엔드로 보내지 않는다.
export function applyServer(fn) {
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
  return `tmp_${prefix}-${Date.now().toString(36)}${seq.toString(36)}${Math.random().toString(36).slice(2, 5)}`
}

export const now = () => new Date().toISOString()

// 브랜드별로 나눠 보는 모음. 새 항목에 브랜드를 적어 두어 브랜드를 바꿔도 섞이지 않게 한다.
const BRAND_SCOPED = new Set(['products', 'productRecords', 'tasks', 'docs', 'references', 'ledger', 'conversations', 'memos'])
function withBrand(coll, item) {
  if (!BRAND_SCOPED.has(coll) || item.brandId) return item
  const project = item.projectId ? state.projects.find((p) => p.id === item.projectId) : null
  return { ...item, brandId: project?.brandId || state.currentBrandId || null }
}

export function add(coll, item) {
  const full = { id: uid(coll.slice(0, 3)), createdAt: now(), updatedAt: now(), ...withBrand(coll, item) }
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

const flushers = { fn: () => Promise.resolve() }
export function setFlusher(fn) {
  flushers.fn = fn
}
// 지금까지 바꾼 내용이 백엔드에 저장될 때까지 기다린다. 실패가 있었으면 그 오류로 끝난다.
export function flush() {
  return flushers.fn()
}

export function simulate(ms = 700) {
  const fail = state.demo?.failNext
  if (fail) update((d) => void (d.demo.failNext = false))
  const wait = MODE === 'demo' ? ms : Math.min(ms, 250)
  return new Promise((resolve, reject) =>
    setTimeout(() => (fail ? reject(new Error('저장하지 못했어요. 잠시 후 다시 시도해 주세요.')) : resolve()), wait),
  )
}

// 예시 계정(온결 공방)으로 되돌리기 / 빈 새 계정으로 시작하기 (demo 방식 전용)
export function resetDemo() {
  if (MODE !== 'demo') return
  state = demoSeed()
  emit()
}

export function resetEmpty(user) {
  if (MODE !== 'demo') return
  state = emptySeed(user)
  emit()
}

// api 방식: 로그인/로그아웃 때 상태 전체를 바꾼다 (data/sync.js 가 부른다)
export function replaceState(next) {
  state = next
  emit()
}

export function freshSignedOut() {
  return { ...signedOutState(), session: { signedIn: false, email: '', checking: false } }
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
