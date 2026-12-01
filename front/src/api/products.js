// 백엔드 /projects/{id}/products (backend/app/routers/catalog.py, schemas/catalog.py) · /assets
// 저장은 언제나 제품 전체를 보낸다(PUT). 등록(registered) 후에는 옵션 수량·기준일을 바꿀 수 없다.
import { BASE, get, post, put, uuid } from './client.js'

export const listProducts = (projectId) => get(`/projects/${projectId}/products`)
export const createProduct = (projectId, body) => post(`/projects/${projectId}/products`, body)
export const updateProduct = (projectId, id, body) => put(`/projects/${projectId}/products/${id}`, body)

export function uploadPhoto(file, { projectId, brandId }) {
  const form = new FormData()
  form.append('file', file)
  form.append('asset_type', 'product_image')
  if (projectId) form.append('project_id', projectId)
  if (brandId) form.append('brand_id', brandId)
  return post('/assets', form)
}
export const photoUrl = (assetId) => `${BASE}/assets/${assetId}/file`

// 같은 브랜드의 여러 프로젝트 등록 완료 제품(문서 라인업). 각 제품에 project_name
export const listBrandProducts = (brandId) => get(`/products${brandId ? `?brand_id=${brandId}` : ''}`)

// 제작·판매·재고 조정 기록. 응답 { record, product }
export const createRecord = (projectId, productId, body) =>
  post(`/projects/${projectId}/products/${productId}/records`, body, { headers: { 'Idempotency-Key': uuid() } })
export const listRecords = (projectId, productId) =>
  get(`/projects/${projectId}/stock-records${productId ? `?product_id=${productId}` : ''}`)

const OPTION_KEYS = ['name', 'size', 'color', 'sale_price', 'initial_quantity', 'produced_quantity', 'sold_quantity', 'replenishment_threshold']
const PRODUCT_KEYS = ['name', 'intent', 'material', 'process', 'photo_ids', 'cost', 'sale_price', 'price_estimated', 'quantity_date', 'status']

// 응답(인벤토리·id 등 포함) → 저장 요청 모양. 정의 밖 필드는 백엔드가 거절한다.
export function toBody(p, patch = {}) {
  const body = Object.fromEntries(PRODUCT_KEYS.map((k) => [k, p[k]]))
  body.options = (p.options || []).map((o) => Object.fromEntries(OPTION_KEYS.map((k) => [k, o[k] ?? (k === 'name' || k === 'size' || k === 'color' ? '' : null)])))
  if (p.revision) body.revision = p.revision
  return { ...body, ...patch }
}

// 옵션별 수량: 기초 수량 + 등록 후 기록(제작·판매·조정)
export const madeOf = (o) => (o.initial_quantity || 0) + (o.produced_quantity || 0) + (o.recorded_produced || 0)
export const soldOf = (o) => (o.sold_quantity || 0) + (o.recorded_sold || 0)
export const stockOf = (o) => o.inventory ?? (madeOf(o) - soldOf(o) + (o.adjusted_quantity || 0))

// 목록·상세 화면에서 쓰는 요약
export function summarize(p) {
  const options = p.options || []
  const sum = (f) => options.reduce((s, o) => s + (f(o) || 0), 0)
  const made = sum(madeOf)
  const sold = sum(soldOf)
  const stock = sum(stockOf)
  const low = p.status === 'registered'
    ? options.filter((o) => o.replenishment_threshold != null && (o.inventory ?? 0) <= o.replenishment_threshold)
    : []
  const price = p.sale_price != null ? ` · 기본 판매가 ${won(p.sale_price)}` : ''
  return {
    id: p.id,
    name: p.name || '이름 없는 제품',
    material: p.material || '',
    status: p.status === 'draft' ? 'draft' : low.length ? 'low' : 'registered',
    summary: p.status === 'draft' ? '작성 중 · 문서 선택 불가' : `옵션 ${options.length}개${price}`,
    made, sold, stock, low,
    restock: low.reduce((s, o) => s + (o.replenishment_threshold || 0), 0),
  }
}

export const won = (n) => `${Number(n || 0).toLocaleString('ko-KR')}원`
