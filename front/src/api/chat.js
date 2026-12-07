// AI 채팅: 대화(/conversations) · 메시지(/messages) · 실행(/runs, SSE 스트림)
// 실행 사건: { seq, kind, content } — kind: started · generating · delta(본문 조각) · assist_candidate · ...
import { useCallback, useEffect, useRef, useState } from 'react'
import { BASE, get, patch, post, put } from './client.js'

const p = (pid) => `/projects/${pid}`

export const listConversations = (pid) => get(`${p(pid)}/conversations`)
export const createConversation = (pid, title) => post(`${p(pid)}/conversations`, title ? { title } : {})
export const renameConversation = (pid, id, title, revision) => patch(`${p(pid)}/conversations/${id}`, { title, revision })
export const listMessages = (pid, conversationId) =>
  get(`${p(pid)}/messages?limit=100${conversationId ? `&conversation_id=${conversationId}` : ''}`)

// 대화별 참고 범위 { scope: { kinds, excluded, message_ids }, revision }
export const getScope = (pid, conversationId) => get(`${p(pid)}/conversations/${conversationId}/scope`)
export const saveScope = (pid, conversationId, scope, revision) =>
  put(`${p(pid)}/conversations/${conversationId}/scope`, { scope, revision })
export const SCOPE_KINDS = ['project', 'brand', 'plan', 'record', 'document', 'task', 'economics', 'ledger', 'memo', 'file', 'product', 'contact']

export const startRun = (pid, body) => post(`${p(pid)}/runs`, body)
export const getRun = (pid, runId) => get(`${p(pid)}/runs/${runId}`)
export const stopRun = (pid, runId) => post(`${p(pid)}/runs/${runId}/stop`)

// 실행 시작 오류를 화면 문장으로
export const runError = (err) =>
  err?.code === 'RUN_ACTIVE' ? '이 프로젝트에서 AI가 이미 답변을 만들고 있어요. 끝난 뒤 다시 보내주세요.' : err?.message || '요청을 보내지 못했어요.'

// SNS 글은 프로젝트 산출물(items/document)로 저장한다. 본문 = 캡션 + 빈 줄 + 해시태그
export const getSnsPost = (pid, key) => get(`${p(pid)}/items/document/${key}`)
export const createSnsPost = (pid, title, content) => post(`${p(pid)}/items/document`, { title, content })
export const saveSnsPost = (pid, key, title, content, revision) => put(`${p(pid)}/items/document/${key}`, { title, content, revision })

// 새 대화를 만들고(참고 범위를 골랐으면 먼저 저장) 첫 메시지 실행을 시작한다. { conversation, runId }
export async function startConversation(pid, text, { kinds, title, mode } = {}) {
  const conversation = await createConversation(pid, title)
  if (kinds && kinds.length !== SCOPE_KINDS.length) {
    await saveScope(pid, conversation.id, { kinds, excluded: [], message_ids: [] }, 0)
  }
  const { run_id: runId } = await startRun(pid, { text, conversation_id: conversation.id, ...(mode ? { mode } : {}) })
  return { conversation, runId }
}

// SSE를 fetch로 읽는다(쿠키 포함). 서버가 실행을 닫으면 스트림이 끝난다.
export async function streamRun(pid, runId, onEvent, signal) {
  const res = await fetch(`${BASE}${p(pid)}/runs/${runId}/stream`, { credentials: 'include', signal })
  if (!res.ok || !res.body) throw new Error('진행 상황을 받지 못했어요.')
  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buf = ''
  for (;;) {
    const { value, done } = await reader.read()
    if (done) break
    buf += decoder.decode(value, { stream: true })
    let i
    while ((i = buf.indexOf('\n\n')) >= 0) {
      const chunk = buf.slice(0, i)
      buf = buf.slice(i + 2)
      const data = chunk.split('\n').filter((l) => l.startsWith('data: ')).map((l) => l.slice(6)).join('\n')
      if (data) {
        try { onEvent(JSON.parse(data)) } catch { /* 깨진 사건은 건너뜀 */ }
      }
    }
  }
}

// 실행 하나를 따라간다: 본문 조각을 모으고, 끝나면 실행 결과(status·assistant_message_id)를 돌려준다.
export function useRun(projectId) {
  const [state, setState] = useState({ runId: null, text: '', status: 'idle', note: '' })
  const abort = useRef(null)
  useEffect(() => () => abort.current?.abort(), [])

  const follow = useCallback(async (runId) => {
    abort.current?.abort()
    const ctrl = new AbortController()
    abort.current = ctrl
    setState({ runId, text: '', status: 'running', note: '' })
    try {
      await streamRun(projectId, runId, (ev) => {
        if (ev.kind === 'delta') setState((s) => ({ ...s, text: s.text + ev.content }))
        else if (ev.kind === 'generating' || ev.kind === 'started' || ev.kind === 'document_route') setState((s) => ({ ...s, note: ev.content }))
      }, ctrl.signal)
    } catch (err) {
      if (err.name === 'AbortError') return null
    }
    if (ctrl.signal.aborted) return null
    const run = await getRun(projectId, runId).catch(() => null)
    const status = run?.status === 'running' ? 'unknown' : run?.status || 'unknown'
    setState((s) => ({ ...s, status }))
    // 화면을 떠나 끊긴 경우만 null. 결과를 못 읽었으면 status만 담아 돌려준다.
    return run || { id: runId, status }
  }, [projectId])

  const stop = useCallback(async () => {
    if (state.runId) await stopRun(projectId, state.runId).catch(() => null)
  }, [projectId, state.runId])

  const reset = useCallback(() => setState({ runId: null, text: '', status: 'idle', note: '' }), [])
  return { ...state, follow, stop, reset }
}
