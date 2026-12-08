// 실제 AI 연결 (VITE_DATA_MODE 가 demo 가 아닐 때)
//   대화 목록은 sync(backend.js)가 맞추고, 여기서는 메시지 보내기(실행 /runs + SSE)·중지·메시지 불러오기를 맡는다.
//   화면의 대화(conversations.messages)는 그대로 쓰고, 서버 메시지 id 는 메시지의 sid 에 적어 둔다.
import { api, ApiError, BASE } from '../../api/client.js'
import { applyServer, getState } from '../../data/store.js'
import { assetIdOf, reloadColl, uploadImage } from '../../data/sync.js'
import { ALL_SCOPES } from './responder.js'

const P = (pid) => `/projects/${pid}`
export const assetUrl = (id) => `${BASE}/assets/${id}/file`

// 화면의 참고 범위 → 서버 자료 종류
const KIND_OF = {
  brand: ['brand'],
  product: ['product', 'record'],
  docs: ['document'],
  refs: ['file', 'memo', 'contact'],
  tasks: ['task', 'ledger'],
}
const kindsFor = (scope) => ['project', ...new Set((scope || ALL_SCOPES).flatMap((k) => KIND_OF[k] || []))]
const ALL_KINDS = kindsFor(ALL_SCOPES)

const FAIL_TEXT = {
  RUN_ACTIVE: '이 프로젝트에서 AI가 이미 답변을 만들고 있어요. 끝난 뒤 다시 보내주세요.',
  TOOL_BUDGET_EXHAUSTED: 'AI가 자료를 확인하다 정해진 단계 수를 넘겨 답변을 마치지 못했어요. 질문을 조금 더 구체적으로 바꿔 다시 보내주세요.',
  MODEL_LIMIT_EXCEEDED: '참고할 자료가 너무 많아요. 참고 범위를 줄인 뒤 다시 보내주세요.',
  RATE_LIMITED: '요청이 많아 잠시 막혔어요. 1분쯤 뒤에 다시 시도해주세요.',
  CREDIT_EXHAUSTED: 'AI 크레딧이 부족해요. 관리자에게 알려주세요.',
  PROJECT_NOT_ACTIVE: '프로젝트가 보관함이나 휴지통에 있어 답변을 저장하지 않았어요.',
  POLICY_BLOCKED: 'AI 안전 정책상 답할 수 없는 요청이에요. 질문을 바꿔 다시 보내주세요.',
  ASSET_LIMIT: '프로젝트에 올릴 수 있는 파일 20개가 다 찼어요. 쓰지 않는 사진이나 파일을 지운 뒤 다시 보내주세요.',
  FILE_TOO_LARGE: '사진이 너무 커요. 20MB 이하 사진으로 다시 붙여주세요.',
  NETWORK_ERROR: '서버에 연결할 수 없어요. 잠시 후 다시 시도해주세요.',
  NOT_READY: '대화를 아직 저장하지 못했어요. 잠시 후 다시 시도해주세요.',
}
export const failText = (code) => FAIL_TEXT[code] || null

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// 새로 만든 대화·프로젝트가 서버에 저장될 때까지 기다린다
async function waitFor(fn, ms = 30000) {
  const end = Date.now() + ms
  for (;;) {
    const v = fn()
    if (v) return v
    if (Date.now() > end) throw new ApiError(0, 'NOT_READY', '')
    await sleep(200)
  }
}

const convOf = (id) => getState().conversations.find((c) => c.id === id)
const projectOf = (c) => getState().projects.find((p) => p.id === c?.projectId)

// 참고 범위가 바뀌었으면 서버에 저장한다
async function saveScope(pid, cid, scope) {
  const kinds = kindsFor(scope)
  const cur = await api(`${P(pid)}/conversations/${cid}/scope`)
  const now = cur?.scope?.kinds || ALL_KINDS
  if (now.length === kinds.length && kinds.every((k) => now.includes(k))) return
  await api(`${P(pid)}/conversations/${cid}/scope`, {
    method: 'PUT',
    body: { scope: { kinds, excluded: cur?.scope?.excluded || [], message_ids: cur?.scope?.message_ids || [] }, revision: cur?.revision || 0 },
  })
}

// 붙인 사진(dataURL)을 프로젝트 파일로 올린다. onUrl(i, url)로 화면의 사진 주소를 바꾼다.
async function uploadImages(images, projectSid, onUrl) {
  const ids = []
  for (let i = 0; i < images.length; i++) {
    const src = images[i].src
    let url = src
    if (src.startsWith('data:')) {
      url = await uploadImage(src, { projectSid, type: 'product_image' })
      onUrl(i, url)
    }
    const id = assetIdOf(url)
    if (id) ids.push(id)
  }
  return ids
}

// 실행을 시작한다. { pid, runId }
export async function startRun(convId, q, { onImageUrl } = {}) {
  const c0 = convOf(convId)
  const project = await waitFor(() => projectOf(convOf(convId) || c0)?._sid && projectOf(convOf(convId) || c0))
  const c = await waitFor(() => convOf(convId)?._sid && convOf(convId))
  const pid = project._sid
  const assetIds = q.images?.length ? await uploadImages(q.images, pid, onImageUrl || (() => {})) : []
  await saveScope(pid, c._sid, c.scope).catch((e) => console.warn('[ai] scope', e))
  const r = await api(`${P(pid)}/runs`, {
    method: 'POST',
    body: {
      text: q.text || '첨부한 사진을 살펴봐 주세요.',
      conversation_id: c._sid,
      ...(assetIds.length ? { asset_ids: assetIds } : {}),
    },
  })
  return { pid, runId: r.run_id }
}

// SSE 를 fetch 로 읽는다(쿠키 포함). 서버가 실행을 닫으면 끝난다.
export async function streamRun(pid, runId, onEvent, signal) {
  const res = await fetch(`${BASE}${P(pid)}/runs/${runId}/stream`, { credentials: 'include', signal })
  if (!res.ok || !res.body) throw new ApiError(res.status, 'STREAM_FAILED', '')
  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buf = ''
  for (;;) {
    const { value, done } = await reader.read()
    if (done) break
    buf += decoder.decode(value, { stream: true })
    let i
    while ((i = buf.indexOf('\n\n')) >= 0) {
      const chunk = buf.slice(0, i)
      buf = buf.slice(i + 2)
      const data = chunk
        .split('\n')
        .filter((l) => l.startsWith('data: '))
        .map((l) => l.slice(6))
        .join('\n')
      if (data) {
        try {
          onEvent(JSON.parse(data))
        } catch {
          /* 깨진 사건은 건너뜀 */
        }
      }
    }
  }
}

export const getRun = (pid, runId) => api(`${P(pid)}/runs/${runId}`)
export const stopRun = (pid, runId) => api(`${P(pid)}/runs/${runId}/stop`, { method: 'POST' }).catch(() => null)
export const getMessage = async (pid, cid, mid) => {
  const list = await api(`${P(pid)}/messages?limit=100&conversation_id=${cid}`)
  return (list || []).find((m) => m.id === mid) || null
}

// ── 서버 메시지 → 화면 메시지 ──
const KIND_LINK = {
  project: ['프로젝트', '/home'],
  brand: ['브랜드', '/settings'],
  product: ['제품', '/products'],
  record: ['제품 기록', '/products'],
  document: ['문서', '/docs'],
  task: ['일정', '/schedule'],
  ledger: ['정산', '/accounting'],
  memo: ['메모', '/docs/refs'],
  file: ['참고 자료', '/docs/refs'],
  contact: ['거래처', '/docs/refs?tab=contacts'],
}

export function refsOf(manifest = []) {
  const seen = new Set()
  return manifest
    .filter((s) => s && s.key && !seen.has(s.key) && seen.add(s.key))
    .slice(0, 12)
    .map((s) => {
      const [label, link] = KIND_LINK[s.kind] || ['자료', '/docs/refs']
      return { id: s.key, title: s.title || label, body: s.status === 'partial' ? '일부만 확인했어요.' : '', scope: label, link }
    })
}

// 답변에 딸린 할 일 후보·등록한 일정·내려받기 파일
export function extrasOf(m) {
  const out = {}
  const props = (m.proposals || []).filter((x) => !x.task_id)
  if (props.length) out.card = { type: 'tasks', items: props.map((x) => ({ title: x.title, date: x.suggested_date || null })) }
  if ((m.files || []).length) out.files = m.files.map((f) => ({ id: f.id, name: f.file_name, url: assetUrl(f.id) }))
  return out
}

export function fromServer(m) {
  const base = { sid: m.id, createdAt: m.created_at, refs: [] }
  if (m.role === 'USER') {
    return {
      ...base,
      id: `m_${m.id}`,
      role: 'user',
      text: m.content || '',
      status: 'done',
      ...(m.asset_ids?.length ? { images: m.asset_ids.map((id, i) => ({ id, name: `사진 ${i + 1}`, src: assetUrl(id) })) } : {}),
    }
  }
  return {
    ...base,
    id: `m_${m.id}`,
    role: 'assistant',
    text: m.content || '',
    refs: refsOf(m.source_manifest),
    status: m.completion === 'COMPLETE' ? 'done' : 'stopped',
    ...extrasOf(m),
  }
}

// 서버 메시지를 화면 메시지와 합친다. 화면에만 있는 답변(할 일 등록 완료·실패 안내 등)은 남긴다.
export function mergeMessages(local = [], server = [], hidden = []) {
  const bySid = new Map(local.filter((m) => m.sid).map((m) => [m.sid, m]))
  const out = []
  const used = new Set()
  server.forEach((sm, i) => {
    if (hidden.includes(sm.id)) return
    const mine = bySid.get(sm.id)
    const mapped = fromServer(sm)
    if (mine) {
      used.add(mine.id)
      out.push({ ...mapped, ...mine, text: mine.status === 'stopped' ? mine.text : mapped.text || mine.text, images: mine.images?.length ? mine.images : mapped.images })
    } else out.push(mapped)
    // 답이 없이 실패한 질문
    const next = server[i + 1]
    if (sm.role === 'USER' && sm.run_outcome && sm.run_outcome.status !== 'completed' && (!next || next.role === 'USER')) {
      const code = sm.run_outcome.error_code
      out.push({ id: `e_${sm.id}`, role: 'assistant', text: '', refs: [], status: 'error', errorText: failText(code), createdAt: sm.created_at })
    }
  })
  const serverText = new Set(out.map((m) => `${m.role}:${m.text}`))
  for (const m of local) {
    if (used.has(m.id) || out.some((x) => x.id === m.id)) continue
    if (m.sid) continue // 서버에서 지웠거나 숨긴 메시지
    if (m.status === 'done' && !m.card && serverText.has(`${m.role}:${m.text}`)) continue
    out.push(m)
  }
  return out.sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''))
}

// 대화를 열 때 한 번 서버 메시지를 불러와 합친다
const loaded = new Set()
export async function loadMessages(convId) {
  const c = convOf(convId)
  const p = projectOf(c)
  if (!c?._sid || !p?._sid || loaded.has(c._sid)) return
  loaded.add(c._sid)
  try {
    const list = []
    for (let skip = 0; skip < 1000; skip += 100) {
      const page = await api(`${P(p._sid)}/messages?limit=100&skip=${skip}&conversation_id=${c._sid}`)
      list.push(...(page || []))
      if (!page || page.length < 100) break
    }
    const server = list.filter((m) => !m.purpose).sort((a, b) => (a.ordinal ?? 0) - (b.ordinal ?? 0))
    if (!server.length) return
    applyServer((d) => {
      d.conversations = d.conversations.map((x) =>
        x.id === convId ? { ...x, messages: mergeMessages(x.messages || [], server, x.hiddenSids || []) } : x,
      )
    })
  } catch (e) {
    loaded.delete(c._sid)
    console.warn('[ai] messages', e)
  }
}

export const reloadTasks = () => reloadColl('tasks').catch(() => null)
