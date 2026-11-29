// 프로젝트 작업실 글: plan(상품 기획 ck_01~ck_06) · record(참고 기록) · document(저장한 산출물)
// 백엔드 /projects/{id}/items/{kind} (backend/app/routers/workspace.py, schemas/workspace.py)
// ItemOut: { kind, key, title, state: SKIPPED|WRITTEN, content, amount, message_id, draft, revision, updated_at }
import { BASE, del, get, post, put } from './client.js'

const base = (pid, kind) => `/projects/${pid}/items/${kind}`
const once = () => ({ headers: { 'Idempotency-Key': crypto.randomUUID() } })

export const listItems = (pid, kind) => get(`${base(pid, kind)}?limit=100`)
export const getItem = (pid, kind, key) => get(`${base(pid, kind)}/${key}`)
// 보낸 필드만 저장한다. 기획 항목은 content를 비우면 "미작성"으로 돌아간다. amount는 가격결정(ck_05)에만.
export const saveItem = (pid, kind, key, body) => put(`${base(pid, kind)}/${key}`, body, once())
export const createItem = (pid, kind, body) => post(base(pid, kind), body, once())
export const deleteItem = (pid, kind, key, revision) => del(`${base(pid, kind)}/${key}?revision=${revision}`)
export const discardDocumentDraft = (pid, key, revision) => del(`${base(pid, 'document')}/${key}/draft?revision=${revision}`)
export const documentChanges = (pid, key) => get(`${base(pid, 'document')}/${key}/changes`)
export const documentExportUrl = (pid, key, fmt) => `${BASE}${base(pid, 'document')}/${key}/export/${fmt}`
// 6개 기획 항목과 AI와 정리한 내용을 한 파일로 (md·txt·docx·pdf)
export const planExportUrl = (pid, fmt) => `${BASE}/projects/${pid}/plan-export/${fmt}`
