// 백엔드 /projects/{id}/ledger (backend/app/routers/ledger.py, schemas/ledger.py)
// LedgerOut: { income, expense, entries: [{ id, type: income|expense, title, amount(>=1), date, note, revision }] }
import { del, get, patch, post } from './client.js'

export const getLedger = (projectId) => get(`/projects/${projectId}/ledger`)
export const createEntry = (projectId, body) => post(`/projects/${projectId}/ledger`, body)
export const updateEntry = (projectId, id, body) => patch(`/projects/${projectId}/ledger/${id}`, body)
export const deleteEntry = (projectId, id) => del(`/projects/${projectId}/ledger/${id}`)
