// AI 채팅: 대화(/conversations) · 메시지(/messages) · 실행(/runs, SSE 스트림)
// 실행 사건: { seq, kind, content } — kind: started · generating · delta(본문 조각) · assist_candidate · ...
import { useCallback, useEffect, useRef, useState } from 'react'
import { BASE, del, get, patch, post, put } from './client.js'

const p = (pid) => `/projects/${pid}`

export const listConversations = (pid, status = 'active') => get(`${p(pid)}/conversations?limit=100&status=${status}`)
export const createConversation = (pid, title) => post(`${p(pid)}/conversations`, title ? { title } : {})
export const renameConversation = (pid, id, title, revision) => patch(`${p(pid)}/conversations/${id}`, { title, revision })
export const trashConversation = (pid, id) => del(`${p(pid)}/conversations/${id}`)
export const restoreConversation = (pid, id) => post(`${p(pid)}/conversations/${id}/restore`)
// 이 대화에서 AI가 참고할 자료 종류. { scope: { kinds, excluded, message_ids }, revision }
export const getScope = (pid, id) => get(`${p(pid)}/conversations/${id}/scope`)
export const saveScope = (pid, id, scope, revision) => put(`${p(pid)}/conversations/${id}/scope`, { scope, revision })
export const listMessages = (pid, conversationId) =>
  get(`${p(pid)}/messages?limit=100${conversationId ? `&conversation_id=${conversationId}` : ''}`)

export const startRun = (pid, body) => post(`${p(pid)}/runs`, body)
export const getRun = (pid, runId) => get(`${p(pid)}/runs/${runId}`)
export const stopRun = (pid, runId) => post(`${p(pid)}/runs/${runId}/stop`)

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
        else if (['generating', 'started', 'document_route', 'tool_started', 'tool_finished'].includes(ev.kind)) setState((s) => ({ ...s, note: ev.content }))
      }, ctrl.signal)
    } catch (err) {
      if (err.name === 'AbortError') return null
    }
    const run = await getRun(projectId, runId).catch(() => null)
    const status = run?.status === 'running' ? 'unknown' : run?.status || 'unknown'
    setState((s) => ({ ...s, status }))
    return run
  }, [projectId])

  const stop = useCallback(async () => {
    if (state.runId) await stopRun(projectId, state.runId).catch(() => null)
  }, [projectId, state.runId])

  const reset = useCallback(() => setState({ runId: null, text: '', status: 'idle', note: '' }), [])
  return { ...state, follow, stop, reset }
}
