// 백엔드 /projects/{id}/sns-posts (backend/app/routers/sns.py)
// 글: { id, title, product_ids, purpose, tone, length, request, body, hashtags, images[{asset_id, memo}], status(draft·saved·trash), task_id, revision }
import { del, get, post, put } from './client.js'

const base = (pid) => `/projects/${pid}/sns-posts`

export const listPosts = (pid) => get(base(pid))
export const getPost = (pid, id) => get(`${base(pid)}/${id}`)
// 작성 조건으로 만들고 AI 초안을 채운다. 초안을 못 만들면 draft_error와 빈 본문
export const createPost = (pid, body) => post(base(pid), body, { headers: { 'Idempotency-Key': crypto.randomUUID() } })
export const savePost = (pid, id, body) => put(`${base(pid)}/${id}`, body)
export const regeneratePost = (pid, id, revision) => post(`${base(pid)}/${id}/regenerate`, { revision })
export const trashPost = (pid, id) => del(`${base(pid)}/${id}`)
export const linkPostTask = (pid, id, body) => post(`${base(pid)}/${id}/task`, body)

export const PURPOSES = ['제품 소개', '펀딩 안내', '제작 과정']
export const TONES = ['브랜드 말투 사용', '담백하게', '친근하게']
export const LENGTHS = ['짧게', '보통', '길게']
