// 백엔드 /projects/{id}/tasks (backend/app/routers/tasks.py, schemas/tasks.py)
// TaskOut: { id, title, date(YYYY-MM-DD), note, done, source, status, revision, ... }
import { del, get, patch, post } from './client.js'

export const listTasks = (projectId, status = 'active') => get(`/projects/${projectId}/tasks?status=${status}`)
export const createTask = (projectId, body) => post(`/projects/${projectId}/tasks`, body)
export const updateTask = (projectId, id, body) => patch(`/projects/${projectId}/tasks/${id}`, body)
export const deleteTask = (projectId, id) => del(`/projects/${projectId}/tasks/${id}`)
export const restoreTask = (projectId, id) => post(`/projects/${projectId}/tasks/${id}/restore`)
// 계정 전체 일정(여러 프로젝트). 각 일정에 project_name이 붙는다.
export const listAccountTasks = (brandId) => get(`/tasks${brandId ? `?brand_id=${brandId}` : ''}`)

// 한국 시간 기준 오늘(YYYY-MM-DD)
export function today() {
  const d = new Date(Date.now() + 9 * 3600 * 1000)
  return d.toISOString().slice(0, 10)
}
