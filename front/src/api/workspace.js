// 백엔드 /brands · /projects (backend/app/routers/brands.py, projects.py)
// BrandOut: { id, name, description, target_customer, keywords[], colors[], status, ... }
// ProjectOut: { id, brand_id, name, description, stage, status, revision, ... }
import { get, patch, post } from './client.js'

export const listBrands = () => get('/brands?limit=100')
export const createBrand = (body) => post('/brands', body)
export const updateBrand = (id, body) => patch(`/brands/${id}`, body)

export const listProjects = () => get('/projects?limit=100')
export const getProject = (id) => get(`/projects/${id}`)
// 보낸 필드만 저장한다. revision 필수.
export const updateProject = (id, body) => patch(`/projects/${id}`, body)
// 같은 저장 요청이 두 번 들어가지 않게 Idempotency-Key를 붙인다.
export const createProject = (body) =>
  post('/projects', body, { headers: { 'Idempotency-Key': crypto.randomUUID() } })
