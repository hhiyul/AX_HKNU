// 백엔드 동기화. 화면은 store 만 바꾸고(add·patch·remove·update), 이 파일이 바뀐 것을 찾아 백엔드에 보낸다.
//
// 저장은 두 군데로 간다.
//   1) 백엔드 본 모델(브랜드·프로젝트·제품·기록·할 일·정산·문서·대화 …): 모음마다 data/backend.js 의 adapter 가 맡는다.
//   2) 화면 보조 저장소(/ui-meta): 항목 전체의 화면 모양 사본. 백엔드 모델에 자리가 없는 값(일정 색, 옵션 id,
//      문서 단계 입력값, 대화 내용 …)과, 백엔드가 받을 수 없는 항목(날짜 미정 할 일 등)은 여기에만 남는다.
//   불러올 때는 백엔드 항목에 사본을 덮는다. 사본이 더 최근이면 사본을, 다른 곳에서 백엔드를 고쳤으면 백엔드 값을 쓴다.
//
// 항목의 _ 로 시작하는 필드는 동기화용이다: _sid(백엔드 id), _rev(백엔드 revision) 등. 화면은 쓰지 않는다.
// 한 세션 동안 항목 id 는 바뀌지 않는다(새 항목은 tmp_… 그대로, 백엔드 id 는 _sid). 다음 로그인부터는 백엔드 id 를 쓴다.
//
// adapter = {
//   scope: 'user' | 'project',
//   load(ctx) → [{ sid, item, updatedAt }]       // item = 화면 모양(백엔드가 가진 필드만) + _ 필드
//   view(item, ctx) → 백엔드에 보내는 값의 요약     // 바뀌었을 때만 update 를 부른다
//   create(item, ctx) → { sid, patch }             // patch = 항목에 담을 _ 필드 등
//   update(item, ctx) / remove / restore → patch
//   purge(item, ctx)                               // 없으면 지운 표시(tombstone)만 남긴다
//   local(item, state) → true 면 백엔드에 보내지 않고 보조 저장소에만 둔다
//   afterMeta(item, ctx)                           // 사본 저장 뒤 추가로 할 일(입금 등)
// }
// ctx = { state, sid(id), item, project, projectSid, brandSid }
//
// 브랜드 공통 항목: 프로젝트 단위 모음(scope 'project')의 항목이 projectId 없이 brandId만 가지면 브랜드 공통 작업이다.
// 백엔드에서는 브랜드마다 하나인 숨은 '공통' 프로젝트(POST /brands/:id/common)에 저장하고, 불러올 때 projectId를 비운다.
import { api, ApiError, BASE } from '../api/client.js'
import { toast } from '../ui/overlay.jsx'
import { applyServer, flush, freshSignedOut, getState, MODE, replaceState, setFlusher, setWriteHook } from './store.js'
import { emptySeed } from './seed.js'

const ORDER = []
const adapters = {}
export function register(coll, adapter) {
  adapters[coll] = { scope: 'user', ...adapter }
  if (!ORDER.includes(coll)) ORDER.push(coll)
}

// ── id ──
const sidMap = new Map() // 화면 id → 백엔드 id
export const sid = (id) => (id == null ? id : sidMap.get(id) || id)
const TMP = /tmp_[A-Za-z0-9-]+/g
const swapTmp = (v) => (v.includes('tmp_') ? v.replace(TMP, (m) => sidMap.get(m) || m) : v)
const translate = (v) => {
  if (typeof v === 'string') return sidMap.get(v) || swapTmp(v)
  if (Array.isArray(v)) return v.map(translate)
  if (v && typeof v === 'object') {
    const o = {}
    for (const k in v) if (!k.startsWith('_')) o[k] = translate(v[k])
    return o
  }
  return v
}

// 새로 만든 항목의 화면 id(tmp_…)와 백엔드 id. 새로고침하면 백엔드 id 로 불러오므로,
// 주소창에 남은 tmp_ id 를 바꿔 같은 화면을 다시 연다.
const ALIAS_KEY = 'ax-id-alias'
function saveAlias(tmp, real) {
  if (!isTmp(tmp)) return
  try {
    const list = JSON.parse(localStorage.getItem(ALIAS_KEY) || '[]').filter(([a]) => a !== tmp)
    list.push([tmp, real])
    localStorage.setItem(ALIAS_KEY, JSON.stringify(list.slice(-300)))
  } catch {
    /* 저장 공간이 없으면 넘어간다 */
  }
}
function fixHash() {
  const h = window.location.hash
  if (!h.includes('tmp_')) return
  try {
    const map = new Map(JSON.parse(localStorage.getItem(ALIAS_KEY) || '[]'))
    const next = h.replace(TMP, (m) => map.get(m) || m)
    if (next !== h) window.history.replaceState(window.history.state, '', next)
  } catch {
    /* 바꿀 수 없으면 그대로 둔다 */
  }
}
const isTmp = (id) => typeof id === 'string' && id.startsWith('tmp_')

// ── 기억해 둔 백엔드 상태 ──
const kServer = new Map() // coll:id → 백엔드에 있는 값의 view JSON
const kDeleted = new Map() // coll:id → 백엔드에서 휴지통 상태
const kMeta = new Map() // coll:id → 보조 저장소 사본 JSON
const kMetaKey = new Map() // coll:id → 보조 저장소 키
const failed = new Map() // coll:id:kind → 실패한 시점의 값(같은 값이면 다시 보내지 않음)
let kUser = null // 보조 저장소의 사용자 상태 JSON
let kProfile = null // { name, theme, avatar, onboarding }

function resetKnown() {
  for (const m of [sidMap, kServer, kDeleted, kMeta, kMetaKey, failed, commons, commonAsked]) m.clear()
  kUser = null
  kProfile = null
}

const J = (v) => JSON.stringify(v ?? null)
const keyOf = (coll, item) => `${coll}:${item.id}`

// ── 브랜드 공통 작업 공간 (화면 브랜드 id → 백엔드 공통 프로젝트 id) ──
const commons = new Map()
const commonAsked = new Map()
export function brandOfItem(state, item) {
  const project = item?.projectId ? state.projects.find((p) => p.id === item.projectId) : null
  return project?.brandId || item?.brandId || state.currentBrandId || null
}
async function fetchCommon(brand) {
  const r = await api(`/brands/${brand._sid}/common`, { method: 'POST' })
  commons.set(brand.id, r.id)
  return r.id
}
// 아직 공통 공간을 모르는 브랜드면 받아 온다(한 번만). 받으면 저장을 다시 돌린다.
function askCommon(brand) {
  if (!brand?._sid || commons.has(brand.id) || commonAsked.has(brand.id)) return
  commonAsked.set(brand.id, true)
  fetchCommon(brand)
    .then(() => schedule(10))
    .catch((e) => {
      console.warn('[sync] common', e)
      commonAsked.delete(brand.id)
    })
}
// 항목이 저장되는 백엔드 프로젝트: 자기 프로젝트, 없으면 브랜드 공통 공간
export function spaceSid(state, item) {
  if (!item) return null
  if (item.projectId) return state.projects.find((p) => p.id === item.projectId)?._sid || null
  return commons.get(brandOfItem(state, item)) || null
}
const commonFor = (coll, item, state) =>
  adapters[coll]?.scope === 'project' && item && !item.projectId ? commons.get(brandOfItem(state, item)) || null : null

function ctxFor(item, state = getState(), coll = null) {
  const project = item?.projectId ? state.projects.find((p) => p.id === item.projectId) : null
  const brandId = brandOfItem(state, item)
  const brand = state.brands.find((b) => b.id === brandId)
  return {
    state,
    item,
    sid,
    project,
    projectSid: project?._sid || commonFor(coll, item, state),
    brandSid: brand?._sid || null,
  }
}

function isLocal(coll, item, state) {
  const a = adapters[coll]
  if (item._local || !a.create) return true
  if (a.local?.(item, state)) return true
  if (a.scope === 'project') {
    const p = state.projects.find((x) => x.id === item.projectId)
    // 프로젝트 없는 항목은 브랜드 공통으로 저장한다(브랜드도 없으면 보조 저장소에만)
    if (!p) return !item.projectId ? !brandOfItem(state, item) : true
    if (p._local || isLocal('projects', p, state)) return true
  }
  return false
}

// 부모(프로젝트)가 아직 만들어지는 중이면 기다린다
function waiting(coll, item, state) {
  if (adapters[coll].scope !== 'project') return false
  if (!item.projectId) {
    const brand = state.brands.find((b) => b.id === brandOfItem(state, item))
    if (commons.has(brand?.id)) return false
    askCommon(brand)
    return true
  }
  const p = state.projects.find((x) => x.id === item.projectId)
  return !p?._sid
}

function metaData(coll, item, state) {
  return { item: translate(item), srv: !!item._sid, local: isLocal(coll, item, state), fallback: !!item._local }
}

// 화면이 들고 있는 data: 이미지(브라우저에서 줄인 사진)는 파일로 올리고 주소로 바꾼다
function findDataUrl(v) {
  if (typeof v === 'string') return v.startsWith('data:image/') && v.length > 2000 ? v : null
  if (Array.isArray(v)) {
    for (const x of v) {
      const f = findDataUrl(x)
      if (f) return f
    }
  } else if (v && typeof v === 'object') {
    for (const k in v) {
      if (k.startsWith('_')) continue
      const f = findDataUrl(v[k])
      if (f) return f
    }
  }
  return null
}
const uploadFailed = new Set()
const uploaded = new Map()

function replaceString(v, from, to) {
  if (v === from) return to
  if (Array.isArray(v)) return v.map((x) => replaceString(x, from, to))
  if (v && typeof v === 'object') {
    const o = {}
    for (const k in v) o[k] = replaceString(v[k], from, to)
    return o
  }
  return v
}

async function dataUrlToBlob(url) {
  const res = await fetch(url)
  return res.blob()
}

export async function uploadImage(dataUrl, { projectSid, brandSid, type = 'product_image' }) {
  if (uploaded.has(dataUrl)) return uploaded.get(dataUrl)
  const blob = await dataUrlToBlob(dataUrl)
  const ext = blob.type === 'image/png' ? 'png' : blob.type === 'image/webp' ? 'webp' : 'jpg'
  const form = new FormData()
  form.append('file', blob, `image.${ext}`)
  form.append('asset_type', type)
  if (projectSid) form.append('project_id', projectSid)
  else if (brandSid) form.append('brand_id', brandSid)
  const asset = await api('/assets', { method: 'POST', body: form })
  const url = `${BASE}${asset.file_url}`
  uploaded.set(dataUrl, url)
  return url
}

// 주소에서 자산 id 꺼내기 (/api/assets/<id>/file)
export const assetIdOf = (url) => (typeof url === 'string' ? url.match(/\/assets\/([0-9a-f]{24})\/file/)?.[1] || null : null)

// ── 다음에 할 일 찾기 ──
function nextOp() {
  const s = getState()
  if (!s.session?.signedIn || s.sync?.status !== 'ready') return null
  const skip = (k, kind, sig) => failed.get(`${k}:${kind}`) === sig

  // 프로필
  if (kProfile) {
    const u = s.user || {}
    if ((u.name || '') !== kProfile.name && u.name?.trim() && !skip('user', 'name', u.name)) return { kind: 'profile', field: 'name', sig: u.name }
    const theme = s.settings?.theme
    if (theme && theme !== kProfile.theme && ['light', 'dark', 'system'].includes(theme) && !skip('user', 'theme', theme))
      return { kind: 'profile', field: 'theme', sig: theme }
    if ((u.avatar || null) !== kProfile.avatar && !skip('user', 'avatar', u.avatar || '')) return { kind: 'profile', field: 'avatar', sig: u.avatar || '' }
    const onb = onboardingBody(s.session?.onboarding)
    if (onb && J(onb) !== kProfile.onboarding && !skip('user', 'onboarding', J(onb))) return { kind: 'profile', field: 'onboarding', sig: J(onb) }
  }

  for (const coll of ORDER) {
    const a = adapters[coll]
    const list = s[coll] || []
    for (const item of list) {
      const k = keyOf(coll, item)
      const local = isLocal(coll, item, s)
      const url = findDataUrl(item)
      if (url && !a.keepImages && !uploadFailed.has(url)) {
        const ctx = ctxFor(item, s, coll)
        if (ctx.projectSid || ctx.brandSid || (coll === 'brands' && item._sid)) return { kind: 'upload', coll, item, url }
      }
      if (!local) {
        if (!item._sid) {
          if (waiting(coll, item, s) || a.wait?.(item, s)) continue
          const sig = J(a.view(item, ctxFor(item, s, coll)))
          if (skip(k, 'create', sig)) continue
          return { kind: 'create', coll, item, sig }
        }
        if (a.remove && !!item.deletedAt !== !!kDeleted.get(k)) {
          const kind = item.deletedAt ? 'remove' : 'restore'
          if (!skip(k, kind, String(item.deletedAt))) return { kind, coll, item, sig: String(item.deletedAt) }
        }
        if (a.update) {
          const view = J(a.view(item, ctxFor(item, s, coll)))
          if (view !== kServer.get(k) && !skip(k, 'update', view)) return { kind: 'update', coll, item, sig: view }
        }
      } else if (item._sid) {
        if (!skip(k, 'unserve', '1')) return { kind: 'unserve', coll, item, sig: '1' }
      }
      const data = metaData(coll, item, s)
      const metaKey = item._sid || item.id
      const mj = J(data)
      if ((mj !== kMeta.get(k) || metaKey !== kMetaKey.get(k)) && !skip(k, 'meta', mj)) {
        if (isTmp(item.projectId) && !local && !s.projects.find((p) => p.id === item.projectId)?._sid) continue
        return { kind: 'meta', coll, item, data, metaKey, sig: mj }
      }
    }
    // 화면에서 완전히 지운 항목
    const ids = new Set(list.map((x) => x.id))
    for (const [k, metaKey] of kMetaKey) {
      if (!k.startsWith(`${coll}:`)) continue
      const id = k.slice(coll.length + 1)
      if (!ids.has(id) && !skip(k, 'purge', metaKey)) return { kind: 'purge', coll, id, metaKey, sig: metaKey }
    }
  }

  // 사용자 상태(설정·온보딩·지금 고른 프로젝트·최근 작업)
  const us = J(userState(s))
  if (us !== kUser && !skip('user', 'state', us)) return { kind: 'userState', sig: us }
  return null
}

function userState(s) {
  return translate({
    settings: s.settings,
    onboarding: s.session?.onboarding || null,
    currentProjectId: s.currentProjectId,
    currentBrandId: s.currentBrandId,
    recent: s.recent || [],
    phone: s.user?.phone || '',
    // 예시 프로필 이미지(preset:01 등)는 서버 사진이 아니라 여기에 남긴다
    avatarPreset: s.user?.avatar?.startsWith('preset:') ? s.user.avatar : null,
  })
}

function patchItem(coll, id, fn) {
  applyServer((d) => {
    d[coll] = (d[coll] || []).map((x) => (x.id === id ? { ...x, ...fn(x) } : x))
  })
}
const findItem = (coll, id) => (getState()[coll] || []).find((x) => x.id === id)

async function execute(op) {
  const s = getState()
  if (op.kind === 'profile') return execProfile(op)
  if (op.kind === 'userState') {
    await api('/ui-meta/_user/state', { method: 'PUT', body: { data: JSON.parse(op.sig) } })
    kUser = op.sig
    return
  }
  const a = adapters[op.coll]
  if (op.kind === 'purge') {
    const k = `${op.coll}:${op.id}`
    if (kServer.has(k)) {
      const sidOf = sidMap.get(op.id) || op.id
      if (a.purge) {
        await a.purge({ id: op.id, _sid: sidOf, ...(JSON.parse(kMeta.get(k) || '{}').item || {}) }, ctxFor(null, s))
        await api(`/ui-meta/${op.coll}/${op.metaKey}`, { method: 'DELETE' })
      } else {
        await api(`/ui-meta/${op.coll}/${op.metaKey}`, { method: 'PUT', body: { data: { purged: true } } })
      }
    } else {
      await api(`/ui-meta/${op.coll}/${op.metaKey}`, { method: 'DELETE' })
    }
    for (const m of [kServer, kDeleted, kMeta, kMetaKey]) m.delete(k)
    return
  }
  const item = findItem(op.coll, op.item.id) || op.item
  const k = keyOf(op.coll, item)
  const ctx = ctxFor(item, s, op.coll)
  if (op.kind === 'upload') {
    try {
      const url = await uploadImage(op.url, { projectSid: ctx.projectSid, brandSid: op.coll === 'brands' ? item._sid : ctx.brandSid, type: a.imageType || 'product_image' })
      applyServer((d) => {
        d[op.coll] = (d[op.coll] || []).map((x) => (x.id === item.id ? replaceString(x, op.url, url) : x))
      })
    } catch (e) {
      uploadFailed.add(op.url)
      console.warn('[sync] upload', e)
      reportFailure(e, `사진을 올리지 못했어요. ${e.message || ''} 다른 사진으로 다시 올려 주세요.`.trim())
    }
    return
  }
  if (op.kind === 'create') {
    let res
    try {
      res = await a.create(item, ctx)
    } catch (e) {
      if (e instanceof ApiError && e.status >= 400 && e.status < 500 && e.status !== 401 && e.status !== 409) {
        // 백엔드가 받을 수 없는 값이면 이 항목은 보조 저장소에만 둔다
        console.warn('[sync] create → 보조 저장소에만', op.coll, e.code, e.message)
        patchItem(op.coll, item.id, () => ({ _local: true }))
        reportFailure(e, `서버에 저장하지 못해 계정 보조 저장소에만 두었어요. ${e.message || ''}`.trim())
        return
      }
      throw e
    }
    sidMap.set(item.id, res.sid)
    saveAlias(item.id, res.sid)
    patchItem(op.coll, item.id, () => ({ ...(res.patch || {}), _sid: res.sid }))
    const now = findItem(op.coll, item.id)
    kServer.set(k, res.view ?? J(a.view(now, ctxFor(now, getState(), op.coll))))
    kDeleted.set(k, false)
    return
  }
  if (op.kind === 'unserve') {
    try {
      if (a.purge) await a.purge(item, ctx)
      else if (a.remove && !kDeleted.get(k)) await a.remove(item, ctx)
    } catch (e) {
      if (!(e instanceof ApiError && e.status === 404)) throw e
    }
    sidMap.delete(item.id)
    patchItem(op.coll, item.id, () => ({ _sid: undefined, _rev: undefined }))
    kServer.delete(k)
    kDeleted.delete(k)
    return
  }
  if (op.kind === 'remove' || op.kind === 'restore') {
    const patch = await a[op.kind](item, ctx)
    kDeleted.set(k, op.kind === 'remove')
    if (patch) patchItem(op.coll, item.id, () => patch)
    const now = findItem(op.coll, item.id)
    if (now) kServer.set(k, J(a.view(now, ctxFor(now, getState(), op.coll))))
    return
  }
  if (op.kind === 'update') {
    const patch = await a.update(item, ctx)
    if (patch) patchItem(op.coll, item.id, () => patch)
    kServer.set(k, op.sig)
    return
  }
  if (op.kind === 'meta') {
    const oldKey = kMetaKey.get(k)
    if (oldKey && oldKey !== op.metaKey) await api(`/ui-meta/${op.coll}/${oldKey}`, { method: 'DELETE' })
    await api(`/ui-meta/${op.coll}/${op.metaKey}`, { method: 'PUT', body: { data: op.data } })
    kMetaKey.set(k, op.metaKey)
    // 뒤따르는 저장(판매 입금 등)이 실패하면 표시를 남기지 않아 다음에 다시 보낸다
    if (a.afterMeta) await a.afterMeta(findItem(op.coll, item.id) || item, ctxFor(item, getState(), op.coll))
    kMeta.set(k, op.sig)
  }
}

// 시작하기에서 고른 값(창작 분야·활동 단계·처음 할 일)은 계정 정보에 저장한다
function onboardingBody(o) {
  if (!o) return null
  const pick = (v, n) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, n) : null)
  const body = { field: pick(o.field, 40), status: pick(o.status, 40), goal: pick(o.goal, 60) }
  return body.field || body.status || body.goal ? body : null
}

async function execProfile(op) {
  const u = getState().user
  if (op.field === 'name') {
    await api('/profile', { method: 'PATCH', body: { creator_name: u.name.trim() } })
    kProfile.name = u.name
  } else if (op.field === 'theme') {
    const theme = getState().settings.theme
    await api('/profile', { method: 'PATCH', body: { theme } })
    kProfile.theme = theme
  } else if (op.field === 'onboarding') {
    await api('/profile', { method: 'PATCH', body: { onboarding: JSON.parse(op.sig) } })
    kProfile.onboarding = op.sig
  } else if (op.field === 'avatar') {
    const v = u.avatar || null
    if (!v) {
      await api('/profile/photo', { method: 'DELETE' })
      kProfile.avatar = null
    } else if (v.startsWith('data:')) {
      const form = new FormData()
      const blob = await dataUrlToBlob(v)
      form.append('file', blob, blob.type === 'image/png' ? 'photo.png' : 'photo.jpg')
      const me = await api('/profile/photo', { method: 'PUT', body: form })
      const url = me.photo_url ? `${BASE}${me.photo_url}` : null
      kProfile.avatar = url
      applyServer((d) => void (d.user = { ...d.user, avatar: url }))
    } else {
      // 예시 이미지를 고르면 예전에 올린 사진을 지워 다시 로그인해도 예시 이미지가 보이게 한다
      if (kProfile.avatar && !kProfile.avatar.startsWith('preset:')) await api('/profile/photo', { method: 'DELETE' })
      kProfile.avatar = v
    }
  }
}

// ── 쓰기 줄 ──
let running = false
let timer = null
let retryTimer = null
let errorSeq = 0
let lastError = null
let offlineToast = false
const idleWaiters = []
let lastToast = { text: '', at: 0 }

// 다시 보내도 소용없는 실패(서버가 거절함): 화면에 알리고, 기다리던 저장(flush)도 실패로 끝낸다
function reportFailure(err, text) {
  errorSeq += 1
  lastError = err
  const now = Date.now()
  if (text === lastToast.text && now - lastToast.at < 4000) return
  lastToast = { text, at: now }
  toast(text, { tone: 'error' })
}

// 저장 버튼 뒤: 실제로 저장될 때까지 기다렸다가 성공일 때만 완료 안내를 띄운다.
// 실패 안내는 쓰기 줄이 이미 띄웠으므로 여기서는 false만 돌려준다.
export async function settle(okText) {
  try {
    await flush()
  } catch {
    return false
  }
  if (okText) toast(okText)
  return true
}

function schedule(delay = 350) {
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    timer = null
    pump()
  }, delay)
}

function setPending(n) {
  const cur = getState().sync
  if (cur && cur.pending !== n) applyServer((d) => void (d.sync = { ...d.sync, pending: n }))
}

async function pump() {
  if (running) return
  running = true
  let steps = 0
  try {
    for (;;) {
      const op = nextOp()
      if (!op) break
      if (++steps > 2000) break
      setPending(1)
      try {
        await execute(op)
        offlineToast = false
      } catch (err) {
        if (err instanceof ApiError && err.status === 401) break
        const k = op.item ? keyOf(op.coll, op.item) : op.coll ? `${op.coll}:${op.id}` : 'user'
        if (err instanceof ApiError && err.status > 0 && err.status < 500) {
          failed.set(op.kind === 'profile' ? `user:${op.field}` : `${k}:${op.kind}`, op.sig)
          console.warn('[sync]', op.kind, op.coll || op.field, err.code, err.message)
          if (err.status === 409 && op.coll) {
            reloadColl(op.coll).catch(() => {})
            reportFailure(err, '다른 곳에서 먼저 바뀐 내용이 있어 최신 내용으로 다시 불러왔어요. 확인하고 다시 저장해 주세요.')
          } else if (op.kind !== 'meta' || err.surface) {
            reportFailure(err, `저장하지 못했어요. ${err.message || ''}`.trim())
          }
          continue
        }
        // 연결이 끊겼거나 서버 오류: 잠시 뒤 다시 보낸다
        errorSeq += 1
        lastError = err
        if (!offlineToast) toast('저장하지 못한 내용이 있어요. 연결되면 자동으로 다시 저장해요.', { tone: 'error' })
        offlineToast = true
        if (retryTimer) clearTimeout(retryTimer)
        retryTimer = setTimeout(() => {
          retryTimer = null
          pump()
        }, 5000)
        break
      }
    }
  } finally {
    running = false
    setPending(0)
    if (!timer) while (idleWaiters.length) idleWaiters.shift()()
  }
}

setFlusher(() => {
  const start = errorSeq
  return new Promise((resolve, reject) => {
    const done = () => (errorSeq > start ? reject(lastError) : resolve())
    if (MODE === 'demo') return resolve()
    idleWaiters.push(done)
    if (timer) clearTimeout(timer)
    timer = null
    if (!running) pump()
  })
})

function onWrite() {
  if (getState().sync?.status === 'ready') schedule()
}

// ── 불러오기 ──
async function loadMeta() {
  const rows = await api('/ui-meta')
  const out = {}
  for (const r of rows) (out[r.coll] ||= {})[r.key] = { data: r.data, at: Date.parse(r.updated_at) || 0 }
  return out
}

async function loadCollection(coll, state, meta, failures = []) {
  const a = adapters[coll]
  let entries = []
  if (a.load) {
    const ctxBase = { state, sid }
    try {
      if (a.scope === 'project') {
        // 브랜드 공통 공간은 projectId 없이 brandId만 둔 항목으로 담는다
        const spaces = [
          ...state.projects.filter((p) => p._sid).map((p) => ({ project: p, projectSid: p._sid, brandId: null })),
          ...[...commons].map(([brandId, psid]) => ({ project: { id: null, _sid: psid, brandId, common: true }, projectSid: psid, brandId })),
        ]
        const lists = await Promise.all(
          spaces.map((sp) =>
            a
              .load({ ...ctxBase, project: sp.project, projectSid: sp.projectSid })
              .then((rows) => (sp.brandId ? rows.map((e) => ({ ...e, item: { ...e.item, projectId: null, brandId: sp.brandId } })) : rows))
              .catch((e) => {
                console.warn('[sync] load', coll, sp.projectSid, e)
                if (!(e instanceof ApiError && e.status === 404)) failures.push(e)
                return []
              }),
          ),
        )
        const seen = new Set()
        entries = lists.flat().filter((e) => (seen.has(e.sid) ? false : seen.add(e.sid)))
      } else entries = await a.load(ctxBase)
    } catch (e) {
      console.warn('[sync] load', coll, e)
      failures.push(e)
    }
  }
  const metas = meta[coll] || {}
  const items = []
  const used = new Set()
  for (const e of entries) {
    const m = metas[e.sid]
    used.add(e.sid)
    if (m?.data?.purged) continue
    if (m?.data?.local && !m.data.srv) continue // 같은 id 의 보조 저장소 항목이 우선
    let item
    const metaItem = m?.data?.item
    const defaults = a.defaults ? a.defaults() : {}
    if (metaItem && m.at >= (e.updatedAt || 0) - 2000) {
      const meta_ = Object.fromEntries(Object.entries(e.item).filter(([k]) => k.startsWith('_')))
      item = { ...defaults, ...e.item, ...metaItem, ...meta_ }
    } else if (a.merge) item = { ...defaults, ...a.merge(e.item, metaItem || null) }
    else item = { ...defaults, ...(metaItem || {}), ...e.item }
    item.id = e.sid
    item._sid = e.sid
    const serverSide = { ...item, ...e.item }
    items.push({ item, serverSide, metaKey: m ? e.sid : null, metaJson: null })
  }
  for (const [key, m] of Object.entries(metas)) {
    if (used.has(key) || m.data?.purged || !m.data?.item) continue
    if (m.data.srv && !m.data.local) {
      // 다른 곳에서 백엔드 항목을 지웠다
      if (a.load) continue
    }
    const item = { ...m.data.item, id: key }
    if (m.data.fallback) item._local = true
    items.push({ item, serverSide: null, metaKey: key })
  }
  return items
}

function rememberLoaded(coll, rows) {
  const a = adapters[coll]
  for (const r of rows) {
    const k = keyOf(coll, r.item)
    if (r.item._sid) {
      sidMap.set(r.item.id, r.item._sid)
      kServer.set(k, J(a.view(r.serverSide, { state: getState(), sid, item: r.serverSide })))
      kDeleted.set(k, !!r.serverSide.deletedAt)
    }
    if (r.metaKey) kMetaKey.set(k, r.metaKey)
  }
}

function rememberMeta(coll, items, state) {
  for (const item of items) {
    const k = keyOf(coll, item)
    if (kMetaKey.has(k)) kMeta.set(k, J(metaData(coll, item, state)))
  }
}

export async function reloadColl(coll) {
  const s = getState()
  const meta = await loadMeta()
  const rows = await loadCollection(coll, s, meta)
  rememberLoaded(coll, rows)
  applyServer((d) => void (d[coll] = rows.map((r) => r.item)))
  rememberMeta(coll, getState()[coll], getState())
}

const mapUser = (u, extra = {}) => ({
  id: u.id,
  name: u.creator_name || '',
  email: u.email,
  avatar: u.photo_url ? `${BASE}${u.photo_url}` : null,
  phone: extra.phone || '',
})

let lastRawUser = null

// 불러오기가 실패해 멈춘 화면에서 '다시 불러오기'
export function retryLoad() {
  if (lastRawUser) return startSession(lastRawUser)
}

export async function startSession(rawUser) {
  lastRawUser = rawUser
  resetKnown()
  const failures = []
  const base = emptySeed({})
  const user = mapUser(rawUser)
  replaceState({
    ...base,
    user,
    session: { signedIn: true, email: user.email, checking: false },
    sync: { status: 'loading', pending: 0, error: null },
  })
  let meta = {}
  try {
    meta = await loadMeta()
  } catch (e) {
    console.warn('[sync] ui-meta', e)
    failures.push(e)
  }
  const us = meta._user?.state?.data || {}
  let state = getState()
  const loaded = {}
  for (const coll of ORDER.filter((c) => adapters[c].scope !== 'project')) {
    const rows = await loadCollection(coll, state, meta, failures)
    loaded[coll] = rows
    state = { ...state, [coll]: rows.map((r) => r.item) }
  }
  // 브랜드마다 공통 작업 공간을 먼저 알아 둔다(프로젝트 없는 문서·일정·정산·제품을 함께 불러오게)
  await Promise.all(
    (state.brands || [])
      .filter((b) => b._sid)
      .map((b) =>
        fetchCommon(b).catch((e) => {
          console.warn('[sync] common', b._sid, e)
          failures.push(e)
        }),
      ),
  )
  await Promise.all(
    ORDER.filter((c) => adapters[c].scope === 'project').map(async (coll) => {
      loaded[coll] = await loadCollection(coll, state, meta, failures)
    }),
  )
  for (const coll of ORDER) {
    const a = adapters[coll]
    if (a.finalize && loaded[coll]) a.finalize(loaded[coll].map((r) => r.item), { ...state, ...Object.fromEntries(Object.entries(loaded).map(([c, rows]) => [c, rows.map((r) => r.item)])) })
  }
  // 일부라도 못 불러왔으면 빈 화면으로 시작하지 않는다(빈 값이 저장돼 있던 내용을 덮어쓰지 않게)
  if (failures.length) {
    if (failures.some((e) => e instanceof ApiError && e.status === 401)) return
    applyServer((d) => void (d.sync = { status: 'failed', pending: 0, error: failures[0]?.message || null }))
    return
  }
  for (const [coll, rows] of Object.entries(loaded)) rememberLoaded(coll, rows)
  applyServer((d) => {
    for (const [coll, rows] of Object.entries(loaded)) d[coll] = rows.map((r) => r.item)
    d.user = { ...d.user, phone: us.phone || '', avatar: d.user.avatar || us.avatarPreset || null }
    if (us.settings) d.settings = { ...d.settings, ...us.settings }
    if (rawUser.theme) d.settings = { ...d.settings, theme: rawUser.theme }
    d.session = { ...d.session, onboarding: rawUser.onboarding || us.onboarding || undefined }
    d.recent = us.recent || []
    const projects = d.projects.filter((p) => !p.deletedAt)
    d.currentProjectId = projects.some((p) => p.id === us.currentProjectId) ? us.currentProjectId : null
    const proj = projects.find((p) => p.id === d.currentProjectId)
    d.currentBrandId = proj?.brandId || (d.brands.some((b) => b.id === us.currentBrandId) ? us.currentBrandId : d.brands[0]?.id || null)
    d.sync = { status: 'ready', pending: 0, error: null }
  })
  const now = getState()
  for (const coll of ORDER) rememberMeta(coll, now[coll] || [], now)
  kUser = meta._user?.state ? J(userState(now)) : null
  const savedOnb = onboardingBody(rawUser.onboarding)
  kProfile = { name: now.user.name, theme: rawUser.theme || 'system', avatar: now.user.avatar, onboarding: savedOnb ? J(savedOnb) : null }
  schedule(50)
}

export function endSession() {
  resetKnown()
  if (timer) clearTimeout(timer)
  if (retryTimer) clearTimeout(retryTimer)
  timer = retryTimer = null
  replaceState(freshSignedOut())
}

let booted = false
export async function boot() {
  if (MODE === 'demo' || booted) return
  booted = true
  fixHash() // 화면이 주소를 읽기 전에
  if (import.meta.env.DEV) window.__axState = getState // 개발 중 확인용
  setWriteHook(onWrite)
  window.addEventListener('ax:unauthorized', () => {
    if (getState().session?.signedIn) {
      endSession()
      toast('로그인이 만료됐어요. 다시 로그인해 주세요.', { tone: 'error' })
    }
  })
  window.addEventListener('online', () => pump())
  try {
    const me = await api('/auth/me')
    await startSession(me)
  } catch {
    endSession()
  }
}

// 로그인·회원가입·로그아웃 (api 방식)
export async function signIn(email, password) {
  const me = await api('/auth/login', { method: 'POST', body: { email, password } })
  await startSession(me)
  return me
}
// 가입 전에 이메일로 6자리 인증번호를 보낸다(60초에 한 번).
export async function sendSignupCode(email) {
  await api('/auth/signup/code', { method: 'POST', body: { email } })
}
// 비밀번호 재설정: 번호 받기 → 번호 확인 → 새 비밀번호. 없는 이메일이어도 서버는 똑같이 성공으로 답한다.
export async function sendResetCode(email) {
  await api('/auth/password/code', { method: 'POST', body: { email } })
}
export async function checkResetCode(email, code) {
  await api('/auth/password/verify', { method: 'POST', body: { email, code } })
}
export async function resetPassword({ email, code, password }) {
  await api('/auth/password/reset', { method: 'POST', body: { email, code, password } })
}
// 인증번호가 맞아야 계정이 만들어진다.
export async function signUp({ name, email, password, code }) {
  const me = await api('/auth/signup', { method: 'POST', body: { email, password, creator_name: name, code } })
  await startSession(me)
  return me
}
export async function signInGoogle(credential) {
  const me = await api('/auth/google', { method: 'POST', body: { credential } })
  await startSession(me)
  return me
}
export async function signOut() {
  try {
    await new Promise((resolve) => {
      idleWaiters.push(resolve)
      pump()
      setTimeout(resolve, 3000)
    })
    await api('/auth/logout', { method: 'POST' })
  } catch {
    /* 로그아웃은 실패해도 화면에서는 나간다 */
  }
  endSession()
}

// 모든 데이터를 백엔드에서 다시 불러온다 (설정 > 데이터 관리)
export async function reloadAll() {
  await new Promise((resolve) => {
    idleWaiters.push(resolve)
    pump()
  })
  const me = await api('/auth/me')
  await startSession(me)
}
