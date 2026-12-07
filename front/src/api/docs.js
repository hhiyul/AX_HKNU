// 백엔드 /projects/{id}/docs (backend/app/routers/docs.py, schemas/docs.py)
// 문서 = 양식(funding·business_plan)의 항목(section) 목록. 항목마다 임시 입력(draft)·저장 본문(text)·검토 완료(REVIEWED).
import { ApiError, BASE, del, get, patch, post, put } from './client.js'

const base = (pid) => `/projects/${pid}/docs`
const sec = (pid, docId, sectionId) => `${base(pid)}/${docId}/sections/${sectionId}`

export const listDocs = (pid, status = 'active') => get(`${base(pid)}?status=${status}`)
export const getDoc = (pid, id) => get(`${base(pid)}/${id}`)
export const createDoc = (pid, body) =>
  post(base(pid), body, { headers: { 'Idempotency-Key': crypto.randomUUID() } })
export const renameDoc = (pid, id, title, revision) => patch(`${base(pid)}/${id}`, { title, revision })
export const trashDoc = (pid, id) => del(`${base(pid)}/${id}`)
export const restoreDoc = (pid, id) => post(`${base(pid)}/${id}/restore`)
// 저장본 기준 점검(모델 호출 없음): 필수 누락·임시 입력·미검토·제품 원본 변경
export const inspectDoc = (pid, id) => get(`${base(pid)}/${id}/inspection`)

export const saveDraft = (pid, docId, sectionId, text, draftRevision) =>
  put(`${sec(pid, docId, sectionId)}/draft`, { text, draft_revision: draftRevision })
export const discardDraft = (pid, docId, sectionId, draftRevision) =>
  del(`${sec(pid, docId, sectionId)}/draft?draft_revision=${draftRevision}`)
// materialIds를 보내지 않으면 항목에 붙인 사진·자료는 그대로 둔다.
export const saveSection = (pid, docId, sectionId, text, revision, materialIds) =>
  put(sec(pid, docId, sectionId), materialIds ? { text, revision, material_ids: materialIds } : { text, revision })
export const reviewSection = (pid, docId, sectionId, revision) =>
  post(`${sec(pid, docId, sectionId)}/review`, { revision })

export const previewDoc = (pid, id) => get(`${base(pid)}/${id}/preview`)
export const exportUrl = (pid, id, fmt) => `${BASE}${base(pid)}/${id}/export/${fmt}`

// 내려받기: 변환에 실패하면(예: 서버에 변환 도구 없음) 서버 메시지를 ApiError로 알린다.
export async function downloadExport(pid, id, fmt, fallbackName = 'document') {
  let res
  try {
    res = await fetch(exportUrl(pid, id, fmt), { credentials: 'include' })
  } catch {
    throw new ApiError(0, 'NETWORK_ERROR', '서버에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.')
  }
  if (!res.ok) {
    const data = await res.json().catch(() => null)
    throw new ApiError(res.status, data?.code || `HTTP_${res.status}`, data?.message || '파일을 만들지 못했어요.')
  }
  const blob = await res.blob()
  const cd = res.headers.get('content-disposition') || ''
  const m = cd.match(/filename\*=UTF-8''([^;]+)/i)
  const name = m ? decodeURIComponent(m[1]) : `${fallbackName}.${fmt}`
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

// AI 후보: 실행 id를 받아 진행을 따라간 뒤, 항목 메시지의 candidate를 임시 입력에 적용한다.
export const assistSection = (pid, docId, sectionId, action, request = '') =>
  post(`${sec(pid, docId, sectionId)}/assist`, { action, request })
export const sectionMessages = (pid, docId, sectionId) => get(`${sec(pid, docId, sectionId)}/messages`)
export const applyCandidate = (pid, docId, sectionId, messageId, draftRevision, confirm = false) =>
  post(`${sec(pid, docId, sectionId)}/apply`, { message_id: messageId, draft_revision: draftRevision, confirm })
// 할 일 후보(아직 일정 아님): 답변 메시지의 proposals
export const proposeTasks = (pid, docId, sectionId, request = '') =>
  post(`${sec(pid, docId, sectionId)}/task-proposals`, { request })

export const stopRun = (pid, runId) => post(`/projects/${pid}/runs/${runId}/stop`)

// 실행(/runs/{id}/stream, SSE)이 끝날 때까지 기다린 뒤 실행 결과를 돌려준다.
export async function waitRun(pid, runId, onEvent, signal) {
  try {
    const res = await fetch(`${BASE}/projects/${pid}/runs/${runId}/stream`, { credentials: 'include', signal })
    if (res.ok && res.body) {
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buf = ''
      for (;;) {
        const { value, done } = await reader.read()
        if (done) break
        buf += decoder.decode(value, { stream: true })
        let i
        while ((i = buf.indexOf('\n\n')) >= 0) {
          const data = buf.slice(0, i).split('\n').filter((l) => l.startsWith('data: ')).map((l) => l.slice(6)).join('\n')
          buf = buf.slice(i + 2)
          if (data) {
            try { onEvent?.(JSON.parse(data)) } catch { /* 깨진 사건은 건너뜀 */ }
          }
        }
      }
    }
  } catch (err) {
    if (err.name === 'AbortError') throw err
  }
  return get(`/projects/${pid}/runs/${runId}`)
}

export const TEMPLATE = {
  funding: { label: '펀딩 상세페이지', short: '펀딩' },
  business_plan: { label: '사업계획서', short: '사업계획서' },
}

// /docs/new/:type 화면 종류 → 백엔드 양식
export const NEW_TYPES = {
  funding: { template: 'funding', label: '펀딩 상세페이지', scope: '현재 프로젝트' },
  'project-plan': { template: 'business_plan', label: '프로젝트 사업계획서', scope: '현재 프로젝트' },
  'brand-plan': { template: 'business_plan', label: '브랜드 사업계획서', scope: '브랜드 전체' },
}

// 진행 요약: 필수 항목 검토 수 기준
export function docState(d) {
  const p = d.progress
  if (!p) return { label: '작성 중', done: false, review: '' }
  const total = p.required_total + p.optional_total
  const reviewed = p.required_reviewed + p.optional_reviewed
  const done = p.required_total > 0 && p.required_reviewed === p.required_total
  return { label: done ? '작성 완료' : '작성 중', done, review: `검토 ${reviewed}/${total}`, reviewed, total }
}

export const conflictMsg = (err) =>
  err?.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 수정했어요. 새로고침한 뒤 다시 시도해 주세요.' : err?.message || '요청을 처리하지 못했어요.'

export function ago(iso) {
  if (!iso) return ''
  const days = Math.floor((Date.now() - new Date(iso)) / 86400000)
  return days <= 0 ? '오늘' : days === 1 ? '어제' : `${days}일 전`
}

// 작성 흐름(제품 중심·스토리 중심)은 화면 순서만 바꾼다. 백엔드에 저장하지 않고 이 브라우저에 기억한다.
const FLOW_KEY = (docId) => `ax.docFlow.${docId}`
export function rememberFlow(docId, flow) {
  try { if (flow) localStorage.setItem(FLOW_KEY(docId), flow) } catch { /* 저장소 없음 */ }
}
export function recallFlow(docId) {
  try { return localStorage.getItem(FLOW_KEY(docId)) } catch { return null }
}
