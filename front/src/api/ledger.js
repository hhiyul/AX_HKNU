// 백엔드 /projects/{id}/ledger · /sales (backend/app/routers/ledger.py, stock.py)
// LedgerOut: { income, expense, unpaid, entries: [{ id, type: income|expense, title, amount(>=1), date, note, sale_id, evidence[], contact, revision }] }
// 판매 기록: { id, product_id, product_name, date, lines[{ option_name, quantity, unit_price, amount }], contact_name, amount, paid_amount, unpaid_amount }
import { del, get, patch, post } from './client.js'

export const getLedger = (projectId) => get(`/projects/${projectId}/ledger`)
export const createEntry = (projectId, body) => post(`/projects/${projectId}/ledger`, body)
export const updateEntry = (projectId, id, body) => patch(`/projects/${projectId}/ledger/${id}`, body)
export const deleteEntry = (projectId, id) => del(`/projects/${projectId}/ledger/${id}`)

// { unpaid, sales: [판매 기록] } · status=unpaid면 입금이 남은 기록만
export const listSales = (projectId, status = 'all') => get(`/projects/${projectId}/sales?status=${status}`)
// 입금은 정산 수입 내역(sale_id 연결)으로 남는다. 바뀐 판매 기록을 돌려준다.
export const addPayment = (projectId, recordId, body) =>
  post(`/projects/${projectId}/sales/${recordId}/payments`, body, { headers: { 'Idempotency-Key': crypto.randomUUID() } })
