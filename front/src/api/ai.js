// 'AI 도움' 수정안 (backend/app/routers/ai_suggest.py): 칸 하나의 글 → 수정안 글. 저장은 하지 않는다.
// demo 모드(VITE_DATA_MODE=demo)에서는 서버 없이 fallback(예시 수정안)을 돌려준다.
import { api } from './client.js'
import { getState, MODE, simulate } from '../data/store.js'

const KINDS = ['product', 'sns', 'accounting', 'doc', 'schedule']

function projectSid(projectId) {
  const s = getState()
  const live = (s.projects || []).filter((p) => p._sid && !p.deletedAt)
  const p = live.find((x) => x.id === projectId) || live.find((x) => x.id === s.currentProjectId) || live[0]
  return p?._sid || null
}

// context: [{ label, value }] 화면에 함께 보이는 값(같은 단계의 다른 칸, 금액, 날짜 등)
export async function aiSuggest({ projectId, kind = 'doc', field, text = '', request, context = [], fallback }) {
  if (MODE === 'demo') {
    await simulate(1000 + Math.random() * 800)
    return { text: fallback ? fallback(text) : text, demo: true }
  }
  const sid = projectSid(projectId)
  if (!sid) throw new Error('프로젝트를 먼저 만든 뒤 AI 도움을 쓸 수 있어요.')
  const lines = context
    .filter((c) => c && c.value != null && String(c.value).trim())
    .slice(0, 20)
    .map((c) => ({ label: String(c.label).slice(0, 100), value: String(c.value).slice(0, 2000) }))
  return api(`/projects/${sid}/ai/suggest`, {
    method: 'POST',
    body: {
      kind: KINDS.includes(kind) ? kind : 'doc',
      field: String(field || '내용').slice(0, 100),
      text: String(text || '').slice(0, 8000),
      request: request ? String(request).slice(0, 1000) : null,
      context: lines,
    },
  })
}
