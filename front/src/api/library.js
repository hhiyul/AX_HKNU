// 참고 자료: 파일(/assets) · 기록(/projects/{id}/items/record) · 거래처(/projects/{id}/contacts)
import { BASE, del, get, post, put, uuid } from './client.js'

export const listFiles = (projectId) => get(`/assets?project_id=${projectId}&limit=100`)
export function uploadFile(file, { projectId, brandId, assetType = 'document' }) {
  const form = new FormData()
  form.append('file', file)
  form.append('asset_type', assetType)
  if (projectId) form.append('project_id', projectId)
  if (brandId) form.append('brand_id', brandId)
  return post('/assets', form)
}
export const fileUrl = (assetId) => `${BASE}/assets/${assetId}/file`
// 이 파일을 쓰는 문서·SNS 글·정산 내역
export const fileLinks = (assetId) => get(`/assets/${assetId}/links`)
// 지우면 파일을 참고하던 AI 설정(file_refs)에서도 빠진다.
export const deleteFile = (assetId) => del(`/assets/${assetId}`)

export const listRecords = (projectId) => get(`/projects/${projectId}/items/record?limit=100`)
export const createRecord = (projectId, title, content) =>
  post(`/projects/${projectId}/items/record`, { title, content }, { headers: { 'Idempotency-Key': uuid() } })

export const listContacts = (projectId) => get(`/projects/${projectId}/contacts`)
export const createContact = (projectId, body) => post(`/projects/${projectId}/contacts`, body)
export const updateContact = (projectId, id, body) => put(`/projects/${projectId}/contacts/${id}`, body)
