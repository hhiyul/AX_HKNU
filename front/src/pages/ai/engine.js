// AI 대화 진행 상태. 화면(경로)이 바뀌어도 답변 생성이 이어지도록 컴포넌트 밖에 둔다.
//   send(convId|null, text) → 대화 id (새 대화면 만든다)
//   1~2초 기다린 뒤(simulate) 예시 답변을 글자 단위로 보여 주고, 끝나면 conversations 에 저장한다.
//   stop() → 지금까지 보인 글을 'stopped' 로 저장 / demo.failNext → 'error' 로 저장
import { useSyncExternalStore } from 'react'
import { add, getState, MODE, now, patch, simulate, uid } from '../../data/store.js'
import { ALL_SCOPES, respond, titleFor } from './responder.js'
import * as remote from './remote.js'

// 계정 데이터(기본)면 서버의 실제 AI, demo 면 Figma 예시 답변
export const REAL = MODE !== 'demo'
const plainTitle = (t) => {
  const x = t.replace(/\s+/g, ' ').trim()
  return x.length > 20 ? `${x.slice(0, 20)}…` : x || '새 대화'
}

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
      title: extra.title || (body ? (REAL ? plainTitle(body) : titleFor(body)) : '사진 질문'),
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
  const a = c.messages[idx]
  const gone = [q?.sid, a?.sid].filter(Boolean)
  // 실제 AI 는 같은 질문을 새 메시지로 다시 보낸다. 앞선 서버 메시지는 숨긴다.
  const q2 = REAL && q ? { ...q, sid: undefined } : q
  patch('conversations', convId, (x) => ({
    hiddenSids: [...(x.hiddenSids || []), ...gone],
    messages: x.messages.filter((m) => m.id !== assistantId).map((m) => (q2 && m.id === q2.id ? q2 : m)),
  }))
  if (q2) run(convId, q2)
}

// 실패한 답변과 그 질문을 지우고 질문을 입력창으로 돌려준다
export function editRequest(convId, assistantId) {
  const c = conv(convId)
  if (!c) return
  const idx = c.messages.findIndex((m) => m.id === assistantId)
  const q = [...c.messages.slice(0, idx)].reverse().find((m) => m.role === 'user')
  const gone = [q?.sid, c.messages[idx]?.sid].filter(Boolean)
  patch('conversations', convId, (x) => ({
    hiddenSids: [...(x.hiddenSids || []), ...gone],
    messages: x.messages.filter((m) => m.id !== assistantId && m.id !== q?.id),
  }))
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
  if (g.abort) g.abort.abort()
  if (g.pid && g.runId) remote.stopRun(g.pid, g.runId).then(() => linkRun(g, true))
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

// 실행이 끝난 뒤 서버 메시지 id 를 화면 메시지에 적는다 (새로고침·다른 기기에서 합칠 때 쓴다)
async function linkRun(g, stopped) {
  try {
    let r = await remote.getRun(g.pid, g.runId)
    for (let i = 0; stopped && r?.status === 'running' && i < 10; i++) {
      await new Promise((ok) => setTimeout(ok, 500))
      r = await remote.getRun(g.pid, g.runId)
    }
    patchMsgs(g.convId, (m) =>
      m.id === g.qid && r?.user_message_id ? { ...m, sid: r.user_message_id } : m.id === g.id && r?.assistant_message_id ? { ...m, sid: r.assistant_message_id } : m,
    )
    return r
  } catch {
    return null
  }
}

const patchMsgs = (convId, fn) => patch('conversations', convId, (c) => ({ messages: (c.messages || []).map(fn) }))

function fail(g, code) {
  if (g.cancelled) return
  live = null
  pushMessage(g.convId, { id: g.id, role: 'assistant', text: '', refs: [], status: 'error', errorText: remote.failText(code), createdAt: now() })
  set({ gen: null })
}

async function runReal(g, q) {
  const { convId } = g
  try {
    const { pid, runId } = await remote.startRun(convId, q, {
      onImageUrl: (i, url) =>
        patchMsgs(convId, (m) => (m.id === q.id ? { ...m, images: m.images.map((x, j) => (j === i ? { ...x, src: url } : x)) } : m)),
    })
    g.pid = pid
    g.runId = runId
    if (g.cancelled) return remote.stopRun(pid, runId)
    g.abort = new AbortController()
    let note = ''
    await remote
      .streamRun(
        pid,
        runId,
        (ev) => {
          if (g.cancelled) return
          if (ev.kind === 'delta') {
            g.phase = 'typing'
            g.shown += ev.content || ''
            set({ gen: snap(g) })
          } else if (ev.kind === 'tasks_registered') note = 'tasks'
        },
        g.abort.signal,
      )
      .catch((e) => {
        if (e.name !== 'AbortError') console.warn('[ai] stream', e)
      })
    if (g.cancelled) return
    const r = await linkRun(g, true)
    if (g.cancelled) return
    if (!r || r.status === 'failed' || (r.status !== 'completed' && !g.shown)) return fail(g, r?.error_code)
    let extra = {}
    if (r.assistant_message_id) {
      const c = conv(convId)
      const m = await remote.getMessage(pid, c?._sid, r.assistant_message_id).catch(() => null)
      if (m) {
        extra = { refs: remote.refsOf(m.source_manifest), ...remote.extrasOf(m) }
        if (m.registered_tasks?.length) note = 'tasks'
        if (m.content) g.shown = m.content
      }
    }
    if (note === 'tasks') remote.reloadTasks()
    live = null
    pushMessage(convId, {
      id: g.id,
      sid: r.assistant_message_id || undefined,
      role: 'assistant',
      text: g.shown,
      refs: [],
      status: r.status === 'completed' ? 'done' : 'stopped',
      createdAt: now(),
      ...extra,
    })
    set({ gen: null })
  } catch (e) {
    fail(g, e?.code)
  }
}

async function run(convId, q) {
  const c = conv(convId)
  const g = { id: uid('msg'), convId, qid: q.id, phase: 'wait', shown: '', answer: null, cancelled: false, timer: null }
  live = g
  set({ gen: snap(g) })
  if (REAL) return runReal(g, q)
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
