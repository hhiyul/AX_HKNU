// 백엔드 /projects/{id}/sns-posts (backend/app/routers/sns.py)
// 글: { id, title, product_ids, purpose, tone, length, request, conversation_id, body, hashtags,
//       images[{asset_id, memo}], status(draft·saved·trash), task_id, task, revision, draft_error }
// 자동으로 게시하지 않는다. 저장(status saved)한 글에 '게시할 일'을 일정으로 연결한다.
import { get, post, put } from './client.js'

const base = (pid) => `/projects/${pid}/sns-posts`
const uuid = () =>
  globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`

export const PURPOSES = ['제품 소개', '펀딩 안내', '제작 과정']
export const TONES = ['브랜드 말투 사용', '담백하게', '친근하게']
export const LENGTHS = ['짧게', '보통', '길게']

export const listPosts = (pid) => get(base(pid))
export const getPost = (pid, id) => get(`${base(pid)}/${id}`)
// 작성 조건으로 글을 만들고 AI 초안을 채운다(응답까지 기다림). 초안을 못 만들면 draft_error와 빈 본문.
// body: { product_ids, purpose, tone, length, request, conversation_id, generate }
export const createPost = (pid, body) => post(base(pid), body, { headers: { 'Idempotency-Key': uuid() } })
// 보낸 필드만 저장한다. status 'saved'는 본문과 게시 이미지 1개 이상이 있어야 한다(없으면 422 SNS_INCOMPLETE).
export const savePost = (pid, id, body) => put(`${base(pid)}/${id}`, body)
// 같은 조건으로 본문·해시태그를 다시 만든다(서버에 저장된 revision 기준).
export const regeneratePost = (pid, id, revision) => post(`${base(pid)}/${id}/regenerate`, { revision })
// 게시할 일을 일정으로 등록. 이미 연결돼 있으면 그 일을 돌려준다(task.existing). → { task, post }
export const linkPostTask = (pid, id, body) => post(`${base(pid)}/${id}/task`, body)
