// AI 대화 진행 상태. 화면(경로)이 바뀌어도 답변 생성이 이어지도록 컴포넌트 밖에 둔다.
//   send(convId|null, text) → 대화 id (새 대화면 만든다)
//   1~2초 기다린 뒤(simulate) 예시 답변을 글자 단위로 보여 주고, 끝나면 conversations 에 저장한다.
//   stop() → 지금까지 보인 글을 'stopped' 로 저장 / demo.failNext → 'error' 로 저장
import { useSyncExternalStore } from 'react'
import { add, getState, now, patch, simulate, uid } from '../../data/store.js'
import { ALL_SCOPES, respond, titleFor } from './responder.js'

let state = { gen: null, draft: null, scope: ALL_SCOPES, copied: null }
const subs = new Set()
const set = (p) => {
  state = { ...state, ...p }
  subs.forEach((f) => f())
}
const sub = (f) => (subs.add(f), () => subs.delete(f))
const get = () => state

export function useEngine() {
  return useSyncExternalStore(sub, get, get)
}

const conv = (id) => getState().conversations.find((c) => c.id === id)

function pushMessage(convId, msg) {
  patch('conversations', convId, (c) => ({ messages: [...(c.messages || []), msg] }))
}

// 생성 과정 없이 바로 남기는 답변 (할 일 등록 완료 등)
export function addMessage(convId, msg) {
  pushMessage(convId, { id: uid('msg'), role: 'assistant', refs: [], status: 'done', createdAt: now(), ...msg })
}

// 새 대화의 참고 범위 (대화가 생기기 전)
export function setDraftScope(scope) {
  set({ scope })
}

// 입력창에 글을 넣는다 (요청 수정하기 등)
export function fillComposer(convId, text, images = []) {
  set({ draft: { convId, text, images, n: Math.random() } })
}

// 입력창이 넘겨받은 글을 비운다 (다시 열 때 또 채워지지 않게)
export function takeDraft() {
  if (state.draft) set({ draft: null })
}

export function markCopied(id) {
  set({ copied: id })
  setTimeout(() => state.copied === id && set({ copied: null }), 2500)
}

export function send(convId, text, extra = {}) {
  const body = text.trim()
  const images = extra.images || []
  if ((!body && !images.length) || state.gen) return convId
  const project = getState().projects.find((p) => p.id === getState().currentProjectId)
  let id = convId
  if (!id) {
    const c = add('conversations', {
      projectId: project?.id || null,
      title: extra.title || (body ? titleFor(body) : '사진 질문'),
      summary: !body ? `사진 ${images.length}장` : body.length > 28 ? `${body.slice(0, 28)}…` : body,
      topic: '',
      scope: state.scope,
      messages: [],
    })
    id = c.id
  }
  const q = { id: uid('msg'), role: 'user', text: body, refs: [], status: 'done', createdAt: now() }
  if (images.length) q.images = images
  pushMessage(id, q)
  run(id, q)
  return id
}

// 실패·중지한 답변을 지우고 같은 질문으로 다시 만든다
export function regenerate(convId, assistantId) {
  const c = conv(convId)
  if (!c || state.gen) return
  const idx = c.messages.findIndex((m) => m.id === assistantId)
  const q = [...c.messages.slice(0, idx)].reverse().find((m) => m.role === 'user')
  patch('conversations', convId, (x) => ({ messages: x.messages.filter((m) => m.id !== assistantId) }))
  if (q) run(convId, q)
}

// 실패한 답변과 그 질문을 지우고 질문을 입력창으로 돌려준다
export function editRequest(convId, assistantId) {
  const c = conv(convId)
  if (!c) return
  const idx = c.messages.findIndex((m) => m.id === assistantId)
  const q = [...c.messages.slice(0, idx)].reverse().find((m) => m.role === 'user')
  patch('conversations', convId, (x) => ({ messages: x.messages.filter((m) => m.id !== assistantId && m.id !== q?.id) }))
  if (q) fillComposer(convId, q.text, q.images)
}

let live = null // 지금 만드는 답변(바뀌는 값). state.gen 은 화면용 복사본

const snap = (g) => ({ id: g.id, convId: g.convId, qid: g.qid, phase: g.phase, shown: g.shown })

export function stop() {
  const g = live
  if (!g) return
  live = null
  g.cancelled = true
  clearInterval(g.timer)
  // 입력한 요청은 입력창에 남겨 둔다 (AI-09A)
  const q = conv(g.convId)?.messages?.find((m) => m.id === g.qid)
  if (q) fillComposer(g.convId, q.text, q.images)
  pushMessage(g.convId, {
    id: g.id,
    role: 'assistant',
    text: g.shown,
    refs: g.shown ? g.answer?.refs || [] : [],
    status: 'stopped',
    createdAt: now(),
  })
  set({ gen: null })
}

async function run(convId, q) {
  const c = conv(convId)
  const g = { id: uid('msg'), convId, qid: q.id, phase: 'wait', shown: '', answer: null, cancelled: false, timer: null }
  live = g
  set({ gen: snap(g) })
  try {
    await simulate(1000 + Math.random() * 1000)
  } catch {
    if (g.cancelled) return
    live = null
    pushMessage(convId, { id: g.id, role: 'assistant', text: '', refs: [], status: 'error', createdAt: now() })
    set({ gen: null })
    return
  }
  if (g.cancelled) return
  const answer = respond(q.text, { projectId: c?.projectId, scope: c?.scope || ALL_SCOPES, images: q.images?.length || 0 })
  g.answer = answer
  g.phase = 'typing'
  const full = answer.text
  let i = 0
  g.timer = setInterval(() => {
    if (g.cancelled) return clearInterval(g.timer)
    i = Math.min(full.length, i + 3)
    g.shown = full.slice(0, i)
    if (i >= full.length) {
      clearInterval(g.timer)
      live = null
      const { text, refs, card, nav } = answer
      pushMessage(convId, {
        id: g.id,
        role: 'assistant',
        text,
        refs: refs || [],
        status: 'done',
        createdAt: now(),
        ...(card ? { card } : {}),
        ...(nav ? { nav } : {}),
      })
      set({ gen: null })
    } else set({ gen: snap(g) })
  }, 18)
}
