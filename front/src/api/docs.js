// 백엔드 /projects/{id}/docs (backend/app/routers/docs.py, schemas/docs.py)
// 문서 = 양식(funding·business_plan)의 항목(section) 목록. 항목마다 임시 입력(draft)·저장 본문(text)·검토 완료(REVIEWED).
import { BASE, del, get, patch, post, put, uuid } from './client.js'

const base = (pid) => `/projects/${pid}/docs`
const sec = (pid, docId, sectionId) => `${base(pid)}/${docId}/sections/${sectionId}`

export const listDocs = (pid, status = 'active') => get(`${base(pid)}?status=${status}`)
export const getDoc = (pid, id) => get(`${base(pid)}/${id}`)
export const createDoc = (pid, body) =>
  post(base(pid), body, { headers: { 'Idempotency-Key': uuid() } })
export const renameDoc = (pid, id, title, revision) => patch(`${base(pid)}/${id}`, { title, revision })
export const trashDoc = (pid, id) => del(`${base(pid)}/${id}`)
// 문서 이미지와 편집값(원본 파일은 그대로)
export const saveDocImages = (pid, id, images, revision) => put(`${base(pid)}/${id}/images`, { images, revision })
export const restoreDoc = (pid, id) => post(`${base(pid)}/${id}/restore`)

export const saveDraft = (pid, docId, sectionId, text, draftRevision) =>
  put(`${sec(pid, docId, sectionId)}/draft`, { text, draft_revision: draftRevision })
export const discardDraft = (pid, docId, sectionId, draftRevision) =>
  del(`${sec(pid, docId, sectionId)}/draft?draft_revision=${draftRevision}`)
export const saveSection = (pid, docId, sectionId, text, revision) =>
  put(sec(pid, docId, sectionId), { text, revision })
export const reviewSection = (pid, docId, sectionId, revision) =>
  post(`${sec(pid, docId, sectionId)}/review`, { revision })

export const previewDoc = (pid, id) => get(`${base(pid)}/${id}/preview`)
export const exportUrl = (pid, id, fmt) => `${BASE}${base(pid)}/${id}/export/${fmt}`

// AI 후보: 실행 id를 받아 /runs/{id}/stream 으로 진행을 본 뒤, 항목 메시지의 candidate를 적용한다.
export const assistSection = (pid, docId, sectionId, action, request = '') =>
  post(`${sec(pid, docId, sectionId)}/assist`, { action, request })
export const sectionMessages = (pid, docId, sectionId) => get(`${sec(pid, docId, sectionId)}/messages`)
// 저장된 버전만 검사한다(AI 호출 없음). { issues: [{ code, message, section_id?, source_key? }], limits }
export const inspectDoc = (pid, id) => get(`${base(pid)}/${id}/inspection`)
// 항목별 AI가 참고할 자료. { references: [{ type, id?, text? }], scope, revision }
export const getAssistContext = (pid, docId, sectionId) => get(`${sec(pid, docId, sectionId)}/assist-context`)
export const saveAssistContext = (pid, docId, sectionId, references, scope, revision) =>
  put(`${sec(pid, docId, sectionId)}/assist-context`, { references, scope, revision })
// 이 항목에서 할 일 후보를 받는다(실행). 후보는 항목 메시지의 proposals이고 아직 일정이 아니다.
export const proposeTasks = (pid, docId, sectionId, request = '') =>
  post(`${sec(pid, docId, sectionId)}/task-proposals`, { request })
export const applyCandidate = (pid, docId, sectionId, messageId, draftRevision, confirm = false) =>
  post(`${sec(pid, docId, sectionId)}/apply`, { message_id: messageId, draft_revision: draftRevision, confirm })

export const TEMPLATE = {
  funding: { label: '펀딩 상세페이지', short: '펀딩' },
  business_plan: { label: '사업계획서', short: '사업계획서' },
}

// 진행 요약: 필수 항목 검토 수 기준
export function docState(d) {
  const p = d.progress
  if (!p) return { label: '작성 중', done: false }
  const done = p.required_total > 0 && p.required_reviewed === p.required_total
  return { label: done ? '작성 완료' : '작성 중', done, review: `검토 ${p.required_reviewed + p.optional_reviewed}/${p.required_total + p.optional_total}` }
}
