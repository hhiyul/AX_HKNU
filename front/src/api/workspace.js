// 백엔드 /brands · /projects (backend/app/routers/brands.py, projects.py)
// BrandOut: { id, name, description, target_customer, keywords[], colors[], status, ... }
// ProjectOut: { id, brand_id, name, description, stage, status, revision, ... }
import { del, get, patch, post } from './client.js'

export const listBrands = () => get('/brands?limit=100')
export const createBrand = (body) => post('/brands', body)
export const updateBrand = (id, body) => patch(`/brands/${id}`, body)
// 브랜드 정보만 지운다. 남은 프로젝트는 "브랜드 없음"이 되므로 화면에서는 프로젝트가 없을 때만 지우게 한다.
export const deleteBrand = (id) => del(`/brands/${id}`)

// status: active(진행 중) · archived(보관함) · trash(휴지통)
export const listProjects = (status = 'active', brandId) =>
  get(`/projects?limit=100&status=${status}${brandId ? `&brand_id=${brandId}` : ''}`)
// 휴지통에 있는 프로젝트를 딸린 자료까지 완전히 지운다. 되돌릴 수 없다.
export const deleteProjectForever = (id) => del(`/projects/${id}?permanent=true`)
// 보낸 필드만 저장한다. revision 필수.
export const updateProject = (id, body) => patch(`/projects/${id}`, body)
// 같은 저장 요청이 두 번 들어가지 않게 Idempotency-Key를 붙인다.
export const createProject = (body) =>
  post('/projects', body, { headers: { 'Idempotency-Key': crypto.randomUUID() } })
