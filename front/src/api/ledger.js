// 백엔드 /projects/{id}/ledger (backend/app/routers/ledger.py, schemas/ledger.py)
// LedgerOut: { income, expense, entries: [{ id, type: income|expense, title, amount(>=1), date, note, revision }] }
import { del, get, patch, post, uuid } from './client.js'

export const getLedger = (projectId, status = 'active') => get(`/projects/${projectId}/ledger?status=${status}`)
export const createEntry = (projectId, body) => post(`/projects/${projectId}/ledger`, body)
export const updateEntry = (projectId, id, body) => patch(`/projects/${projectId}/ledger/${id}`, body)
export const deleteEntry = (projectId, id) => del(`/projects/${projectId}/ledger/${id}`)

// 판매 기록(재고와 같은 기록)과 입금. 입금은 정산 수입 내역으로 남는다.
export const listSales = (projectId, status = 'all') => get(`/projects/${projectId}/sales?status=${status}`)
export const addPayment = (projectId, saleId, body) =>
  post(`/projects/${projectId}/sales/${saleId}/payments`, body, { headers: { 'Idempotency-Key': uuid() } })
export const restoreEntry = (projectId, id) => post(`/projects/${projectId}/ledger/${id}/restore`)
