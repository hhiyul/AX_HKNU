// 백엔드 /projects/{id}/products (backend/app/routers/catalog.py, schemas/catalog.py) · /assets
// 저장은 언제나 제품 전체를 보낸다(PUT). 등록(registered) 후에는 옵션 수량·기준일을 바꿀 수 없다.
// 날짜별 제작·판매·재고 조정 기록은 백엔드에 아직 없다(제품 정본만 관리).
import { BASE, get, post, put } from './client.js'

export const listProducts = (projectId) => get(`/projects/${projectId}/products`)
export const getProduct = (projectId, id) => get(`/projects/${projectId}/products/${id}`)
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

const OPTION_KEYS = ['name', 'size', 'color', 'sale_price', 'initial_quantity', 'produced_quantity', 'sold_quantity', 'replenishment_threshold']
const PRODUCT_KEYS = ['name', 'intent', 'material', 'process', 'photo_ids', 'cost', 'sale_price', 'price_estimated', 'quantity_date', 'status']

// 응답(인벤토리·id 등 포함) → 저장 요청 모양. 정의 밖 필드는 백엔드가 거절한다.
export function toBody(p, patch = {}) {
  const body = Object.fromEntries(PRODUCT_KEYS.map((k) => [k, p[k]]))
  body.options = (p.options || []).map((o) => Object.fromEntries(OPTION_KEYS.map((k) => [k, o[k] ?? (k === 'name' || k === 'size' || k === 'color' ? '' : null)])))
  if (p.revision) body.revision = p.revision
  return { ...body, ...patch }
}

/* ── 입력 칸 ↔ 숫자 ── */
export const digits = (v) => String(v ?? '').replace(/\D/g, '')
export const num = (v) => (digits(v) === '' ? null : Number(digits(v)))
export const comma = (v) => (digits(v) === '' ? '' : Number(digits(v)).toLocaleString('ko-KR'))
export const won = (n) => `${Number(n || 0).toLocaleString('ko-KR')}원`
const uniq = (a) => [...new Set(a.filter(Boolean))]

// 옵션 수량 계산
export const madeOf = (o) => (o.initial_quantity || 0) + (o.produced_quantity || 0)
export const stockOf = (o) => o.inventory ?? madeOf(o) - (o.sold_quantity || 0)
export const optionLabel = (o) => [o.color, o.size].filter(Boolean).join(' / ') || o.name || '기본'

/* ── 등록 단계의 입력 상태 ── */
// 저장된 제품 → 입력 상태
export function toForm(p) {
  const options = p?.options || []
  return {
    id: p?.id,
    revision: p?.revision,
    status: p?.status || 'draft',
    name: p?.name || '',
    intent: p?.intent || '',
    material: p?.material || '',
    process: p?.process || '',
    photo_ids: p?.photo_ids || [],
    cost: comma(p?.cost),
    sale_price: comma(p?.sale_price),
    price_estimated: p?.price_estimated ?? false,
    colors: uniq(options.map((o) => o.color)),
    sizes: uniq(options.map((o) => o.size)),
    prices: Object.fromEntries(options.map((o) => [optionKey(o.color, o.size), comma(o.sale_price)])),
    quantity_date: p?.quantity_date || '',
    qty: Object.fromEntries(
      options.map((o) => [
        optionKey(o.color, o.size),
        {
          made: o.initial_quantity == null && o.produced_quantity == null ? '' : String(madeOf(o)),
          sold: o.sold_quantity == null ? '' : String(o.sold_quantity),
          min: o.replenishment_threshold == null ? '' : String(o.replenishment_threshold),
        },
      ]),
    ),
  }
}

export const optionKey = (color, size) => [color, size].filter(Boolean).join(' / ')

// 컬러 × 크기 조합. 한쪽만 있으면 그쪽만으로 옵션을 만든다(등록 때 빠진 값을 안내받음).
export function combos(f) {
  if (!f.colors.length && !f.sizes.length) return []
  const colors = f.colors.length ? f.colors : ['']
  const sizes = f.sizes.length ? f.sizes : ['']
  return colors.flatMap((color) => sizes.map((size) => ({ key: optionKey(color, size), color, size })))
}

// 입력 상태 → 저장 요청
export function formBody(f, status = f.status || 'draft') {
  const body = {
    name: f.name.trim(),
    intent: f.intent.trim(),
    material: f.material.trim(),
    process: f.process.trim(),
    photo_ids: f.photo_ids,
    cost: num(f.cost),
    sale_price: num(f.sale_price),
    price_estimated: f.price_estimated,
    quantity_date: f.quantity_date || null,
    status,
    options: combos(f).map(({ key, color, size }) => {
      const q = f.qty[key] || {}
      const made = num(q.made)
      return {
        name: key,
        color,
        size,
        sale_price: num(f.prices[key]),
        initial_quantity: made == null ? null : 0,
        produced_quantity: made,
        sold_quantity: num(q.sold),
        replenishment_threshold: num(q.min),
      }
    }),
  }
  if (f.revision) body.revision = f.revision
  return body
}

// 목록·상세 화면에서 쓰는 요약
export function summarize(p) {
  const options = p.options || []
  const sum = (f) => options.reduce((s, o) => s + (f(o) || 0), 0)
  const made = sum(madeOf)
  const sold = sum((o) => o.sold_quantity)
  const stock = sum(stockOf)
  const low = p.status === 'registered' ? options.filter((o) => o.replenishment_threshold != null && stockOf(o) <= o.replenishment_threshold) : []
  const price = p.sale_price != null ? ` · 기본 판매가 ${won(p.sale_price)}` : ''
  return {
    id: p.id,
    name: p.name || '이름 없는 제품',
    status: p.status === 'draft' ? 'draft' : low.length ? 'low' : 'registered',
    summary: p.status === 'draft' ? '옵션과 가격 입력을 마치면 등록할 수 있어요.' : `${options.length > 1 ? `옵션 ${options.length}개` : '단일 옵션'}${price}`,
    made,
    sold,
    stock,
    low,
    restock: low.reduce((s, o) => s + (o.replenishment_threshold || 0), 0),
  }
}
