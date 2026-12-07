// 참고 자료: 파일(/assets) · 기록(/projects/{id}/items/record) · 거래처(/projects/{id}/contacts)
import { BASE, del, get, post, put } from './client.js'

export const listFiles = (projectId) => get(`/assets?project_id=${projectId}&limit=100`)
export function uploadFile(file, { projectId, brandId, assetType = 'document' }) {
  const form = new FormData()
  form.append('file', file)
  form.append('asset_type', assetType)
  if (projectId) form.append('project_id', projectId)
  if (brandId) form.append('brand_id', brandId)
  return post('/assets', form)
}
export const deleteFile = (assetId) => del(`/assets/${assetId}`)
export const fileUrl = (assetId) => `${BASE}/assets/${assetId}/file`
export const isImage = (asset) => (asset?.mime_type || '').startsWith('image/')

export function fileKind(asset) {
  const ext = (asset.file_name || '').split('.').pop().toLowerCase()
  if (isImage(asset)) return '이미지'
  if (ext === 'pdf') return 'PDF 문서'
  if (ext === 'docx' || ext === 'doc') return 'Word 문서'
  if (ext === 'md' || ext === 'txt') return '텍스트'
  return '파일'
}

export const listRecords = (projectId) => get(`/projects/${projectId}/items/record?limit=100`)
export const createRecord = (projectId, title, content) =>
  post(`/projects/${projectId}/items/record`, { title, content }, { headers: { 'Idempotency-Key': crypto.randomUUID() } })
export const updateRecord = (projectId, key, { title, content, revision }) =>
  put(`/projects/${projectId}/items/record/${key}`, { title, content, revision }, { headers: { 'Idempotency-Key': crypto.randomUUID() } })
export const deleteRecord = (projectId, key, revision) => del(`/projects/${projectId}/items/record/${key}?revision=${revision}`)

export const listContacts = (projectId) => get(`/projects/${projectId}/contacts`)
export const createContact = (projectId, body) =>
  post(`/projects/${projectId}/contacts`, body, { headers: { 'Idempotency-Key': crypto.randomUUID() } })
export const updateContact = (projectId, id, body) => put(`/projects/${projectId}/contacts/${id}`, body)
