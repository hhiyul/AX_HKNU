// 화면 모양 ↔ 백엔드(FastAPI) 모양. 모음마다 data/sync.js 에 등록한다.
// 백엔드 모델에 없는 필드와 백엔드가 받을 수 없는 항목은 sync.js 가 화면 보조 저장소(/ui-meta)에 둔다.
import { api, BASE } from '../api/client.js'
import { DOC_STEPS } from './docSteps.js'
import { stepBlocks } from '../pages/docs/lib.js'
import { applyServer } from './store.js'
import { toast } from '../ui/overlay.jsx'
import { anyProjectId, assetIdOf, register, sid } from './sync.js'

const ts = (iso) => Date.parse(iso || '') || 0
// 같은 항목을 다시 보내도(연결이 끊겨 재시도) 한 번만 저장되게, 항목의 화면 id로 키를 만든다.
const idem = (key) => ({ 'Idempotency-Key': key ? `ax:${key}`.slice(0, 100) : crypto.randomUUID() })
// 목록은 한 번에 100개까지 오므로, 모자랄 때까지 이어서 받는다(101번째부터 안 보이던 문제)
async function allPages(path) {
  const out = []
  for (let skip = 0; skip < 10000; skip += 100) {
    const page = await api(`${path}${path.includes('?') ? '&' : '?'}limit=100&skip=${skip}`)
    out.push(...page)
    if (page.length < 100) break
  }
  return out
}
const str = (v, max) => String(v ?? '').trim().slice(0, max)
const DATE = /^\d{4}-\d{2}-\d{2}$/
const isDate = (v) => typeof v === 'string' && DATE.test(v)
const real = (id) => {
  const s = sid(id)
  return typeof s === 'string' && /^[0-9a-f]{24}$/.test(s) ? s : null
}
function intOrNull(v) {
  if (v == null || v === '') return null
  if (typeof v === 'number') return Number.isFinite(v) ? Math.max(0, Math.round(v)) : null
  const d = String(v).replace(/\D/g, '')
  return d === '' ? null : Number(d)
}
const uniq = (a) => [...new Set(a.filter(Boolean))]
const P = (ctx) => `/projects/${ctx.projectSid}`
const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const assetUrl = (id) => `${BASE}/assets/${id}/file`
const trashedAt = (x) => (x.status === 'trash' ? x.deleted_at || x.updated_at : null)
const strings = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string' && x.trim()).map((x) => x.trim()) : [])

/* ── 브랜드 ── */
function brandBody(b) {
  return {
    brand_type: 'new',
    name: str(b.name, 200) || null,
    artist_name: str(b.artist, 200) || null,
    categories: strings(b.fields),
    description: str(b.intro, 2000) || null,
    value: str(b.story, 2000) || null,
    target_customer: str(b.customer, 2000) || null,
    keywords: strings(b.keywords).slice(0, 20),
    colors: strings(b.colors).slice(0, 20),
    expression_example: str(b.voiceExample, 2000) || null,
    avoid_expressions: str(b.voiceAvoid ?? b.avoid, 2000) || null,
    sns_url: str(b.sns, 500) || null,
    website: str(b.website, 500) || null,
    contact: str(b.contact, 500) || null,
  }
}
register('brands', {
  scope: 'user',
  imageType: 'logo',
  defaults: () => ({ artist: '', fields: [], intro: '', story: '', customer: '', voice: '', keywords: [], logo: null, images: [], colors: [], channels: [], contact: '' }),
  async load() {
    const list = await allPages('/brands')
    return list.map((b) => ({
      sid: b.id,
      updatedAt: ts(b.updated_at),
      item: {
        name: b.name || '',
        artist: b.artist_name || '',
        fields: b.categories || [],
        intro: b.description || '',
        story: b.value || '',
        customer: b.target_customer || '',
        keywords: b.keywords || [],
        colors: b.colors || [],
        voiceExample: b.expression_example || '',
        voiceAvoid: b.avoid_expressions || '',
        sns: b.sns_url || '',
        website: b.website || '',
        contact: b.contact || '',
        channels: [b.sns_url, b.website].filter(Boolean),
        createdAt: b.created_at,
        updatedAt: b.updated_at,
      },
    }))
  },
  view: (b) => brandBody(b),
  async create(b) {
    const r = await api('/brands', { method: 'POST', body: brandBody(b), headers: idem(`brand:${b.id}`) })
    await api(`/brands/${r.id}`, { method: 'PATCH', body: { status: 'completed' } })
    return { sid: r.id }
  },
  async update(b) {
    await api(`/brands/${b._sid}`, { method: 'PATCH', body: { ...brandBody(b), status: 'completed' } })
  },
})

/* ── 프로젝트 ── */
function projectBody(p) {
  return {
    name: str(p.name, 200) || '새 프로젝트',
    brand_id: real(p.brandId),
    description: str(p.description, 2000) || null,
    goal: str(p.goal, 2000) || null,
    target_date: isDate(p.targetDate) ? p.targetDate : null,
    purposes: uniq(strings(p.outputs).map((x) => x.slice(0, 50))).slice(0, 10),
    deliverables: uniq(strings(p.results).map((x) => x.slice(0, 50))).slice(0, 10),
  }
}
register('projects', {
  scope: 'user',
  defaults: () => ({ goal: '', description: '', outputs: [], results: [], targetDate: null, productIds: [] }),
  wait: (p, s) => {
    const b = s.brands.find((x) => x.id === p.brandId)
    return !!b && !b._sid && !b._local
  },
  async load() {
    const list = await allPages('/projects')
    return list.map((p) => ({
      sid: p.id,
      updatedAt: ts(p.updated_at),
      item: {
        brandId: p.brand_id,
        name: p.name || '',
        goal: p.goal || '',
        description: p.description || '',
        outputs: p.purposes || [],
        results: p.deliverables || [],
        targetDate: p.target_date || null,
        createdAt: p.created_at,
        updatedAt: p.updated_at,
        _rev: p.revision,
      },
    }))
  },
  view: (p) => projectBody(p),
  async create(p) {
    const r = await api('/projects', { method: 'POST', body: projectBody(p), headers: idem(`project:${p.id}`) })
    return { sid: r.id, patch: { _rev: r.revision } }
  },
  async update(p) {
    const r = await api(`/projects/${p._sid}`, { method: 'PATCH', body: { ...projectBody(p), revision: p._rev } })
    return { _rev: r.revision }
  },
})

/* ── 제품 ── */
const optLabel = (o) => [o.color, o.size].filter(Boolean).join(' / ') || o.name || '기본'
function productBody(p) {
  return {
    name: str(p.name, 2000),
    intent: str(p.summary, 2000),
    material: str(p.material, 2000),
    process: str(p.process, 2000),
    photo_ids: uniq((p.photos || []).map((x) => assetIdOf(typeof x === 'string' ? x : x?.src))).slice(0, 20),
    cost: intOrNull(p.cost),
    sale_price: intOrNull(p.price),
    price_estimated: p.priceBasis === 'expected',
    quantity_date: isDate(p.baseDate) ? p.baseDate : null,
    status: p.status === 'registered' ? 'registered' : 'draft',
    options: (p.options || []).slice(0, 100).map((o) => ({
      name: str(optLabel(o), 2000),
      color: str(o.color, 2000),
      size: str(o.size, 2000),
      sale_price: intOrNull(o.price),
      // 기본 제작원가와 같으면 비워 두어 기본값을 따르게 한다
      cost: intOrNull(o.cost) === intOrNull(p.cost) ? null : intOrNull(o.cost),
      initial_quantity: 0,
      produced_quantity: intOrNull(o.baseMade) ?? 0,
      sold_quantity: intOrNull(o.baseSold) ?? 0,
      replenishment_threshold: intOrNull(o.min),
    })),
  }
}
async function putProduct(ctx, id, body, revision) {
  try {
    return await api(`${P(ctx)}/products/${id}`, { method: 'PUT', body: { ...body, revision } })
  } catch (e) {
    // 백엔드의 등록 조건(재료·제작 과정·기본 판매가)이 모자라면 백엔드에는 작성 중으로 둔다
    // 화면에도 알린다: 문서에 고를 수 있는 '등록 완료' 제품이 되려면 빠진 정보를 채워야 한다.
    if (e.code === 'PRODUCT_INCOMPLETE' && body.status === 'registered') {
      const r = await api(`${P(ctx)}/products/${id}`, { method: 'PUT', body: { ...body, status: 'draft', revision } })
      toast(`작성 중으로 저장했어요. ${e.message}`, { tone: 'error' })
      return { ...r, downgraded: true }
    }
    throw e
  }
}
function productFrom(p, project) {
  const options = (p.options || []).map((o, i) => ({
    id: `${p.id}-o${i}`,
    color: o.color || '',
    size: o.size || '',
    price: o.sale_price,
    cost: o.cost ?? p.cost,
    custom: (o.sale_price != null && o.sale_price !== p.sale_price) || (o.cost != null && o.cost !== p.cost),
    min: o.replenishment_threshold,
    baseMade: (o.initial_quantity || 0) + (o.produced_quantity || 0),
    baseSold: o.sold_quantity || 0,
    quantity: o.inventory ?? 0,
  }))
  const made = (p.options || []).reduce((a, o) => a + (o.initial_quantity || 0) + (o.produced_quantity || 0) + (o.recorded_produced || 0), 0)
  const sold = (p.options || []).reduce((a, o) => a + (o.sold_quantity || 0) + (o.recorded_sold || 0), 0)
  return {
    projectId: project.id,
    name: p.name || '',
    summary: p.intent || '',
    material: p.material || '',
    process: p.process || '',
    cost: p.cost,
    price: p.sale_price,
    priceBasis: p.price_estimated ? 'expected' : 'actual',
    baseDate: p.quantity_date || null,
    status: p.status,
    photos: (p.photo_ids || []).map(assetUrl),
    options,
    colors: uniq(options.map((o) => o.color)),
    sizes: uniq(options.map((o) => o.size)),
    made,
    sold,
    stock: options.reduce((a, o) => a + (o.quantity || 0), 0),
    restockAt: (p.options || []).reduce((a, o) => a + (o.replenishment_threshold || 0), 0),
    step: p.status === 'registered' ? 3 : 1,
    createdAt: p.created_at,
    updatedAt: p.updated_at,
    _rev: p.revision,
  }
}
register('products', {
  scope: 'project',
  defaults: () => ({ summary: '', category: '', colors: [], sizes: [], options: [], photos: [], memo: '', made: 0, sold: 0, stock: 0, restockAt: 0 }),
  async load(ctx) {
    const list = await api(`${P(ctx)}/products`)
    return list.filter((p) => !p.deleted_at).map((p) => ({ sid: p.id, updatedAt: ts(p.updated_at), item: productFrom(p, ctx.project) }))
  },
  // 다른 곳에서 백엔드 제품을 고쳤을 때: 옵션 id 와 화면 전용 값은 사본의 것을 지킨다
  merge(server, meta) {
    if (!meta) return server
    const options = server.options.map((o, i) => ({ ...(meta.options?.[i] || {}), ...o, id: meta.options?.[i]?.id || o.id }))
    return { ...meta, ...server, options, status: meta.status === 'registered' ? 'registered' : server.status, step: meta.step ?? server.step }
  },
  view: (p) => productBody(p),
  async create(p, ctx) {
    const body = productBody(p)
    let r = await api(`${P(ctx)}/products`, { method: 'POST', body: { ...body, status: 'draft' }, headers: idem(`product:${p.id}`) })
    if (body.status === 'registered') r = await putProduct(ctx, r.id, body, r.revision)
    return { sid: r.id, patch: { _rev: r.revision, ...(r.downgraded ? { status: 'draft' } : {}) } }
  },
  async update(p, ctx) {
    const r = await putProduct(ctx, p._sid, productBody(p), p._rev)
    return { _rev: r.revision, ...(r.downgraded ? { status: 'draft' } : {}) }
  },
})

/* ── 제품 수량 기록 (제작·판매·재고 조정). 고치거나 지우지 않는다 ── */
const REC_TYPE = { make: 'production', sell: 'sale', adjust: 'adjust' }
const REC_FROM = { production: 'make', sale: 'sell', adjust: 'adjust' }
const productOf = (r, s) => s.products.find((p) => p.id === r.productId)
register('productRecords', {
  scope: 'project',
  allowNoProject: true,
  local(r, s) {
    if (r.base || !REC_TYPE[r.type] || !isDate(r.date) || !Number(r.quantity)) return true
    const p = productOf(r, s)
    if (!p || p._local || p.status !== 'registered') return true
    return !(p.options || []).some((o) => o.id === r.optionId)
  },
  wait: (r, s) => !productOf(r, s)?._sid,
  async load(ctx) {
    const list = await api(`${P(ctx)}/stock-records`)
    return list.flatMap((rec) =>
      (rec.lines || []).map((line, i) => ({
        sid: rec.lines.length > 1 ? `${rec.id}~${i}` : rec.id,
        updatedAt: ts(rec.created_at),
        item: {
          productId: rec.product_id,
          optionId: `${rec.product_id}-o${line.option_index}`,
          _optIndex: line.option_index,
          type: REC_FROM[rec.type] || rec.type,
          quantity: rec.type === 'adjust' && rec.direction === 'decrease' ? -line.quantity : line.quantity,
          date: rec.date,
          memo: rec.note || '',
          reason: rec.reason || '',
          unitPrice: line.unit_price ?? undefined,
          partner: rec.contact_name || '',
          createdAt: rec.created_at,
          updatedAt: rec.created_at,
        },
      })),
    )
  },
  // 다른 곳에서 남긴 기록: 옵션 순서로 화면의 옵션 id 를 찾는다
  finalize(items, s) {
    for (const r of items) {
      if (r._optIndex == null) continue
      const p = (s.products || []).find((x) => x.id === r.productId)
      const o = p?.options?.[r._optIndex]
      if (o && !p.options.some((x) => x.id === r.optionId)) r.optionId = o.id
      if (!r.projectId && p) r.projectId = p.projectId
    }
  },
  view: (r) => ({ type: r.type, productId: sid(r.productId), optionId: r.optionId, quantity: r.quantity, date: r.date }),
  async create(r, ctx) {
    const s = ctx.state
    const p = productOf(r, s)
    const project = s.projects.find((x) => x.id === p.projectId)
    const index = p.options.findIndex((o) => o.id === r.optionId)
    const q = Math.abs(Math.round(Number(r.quantity)))
    const entry = r.type === 'sell' ? (s.ledger || []).find((l) => l.recordId === r.id) : null
    const amount = q * (intOrNull(r.unitPrice) || 0)
    const paid = Math.min(amount, (entry?.deposits || []).reduce((a, d) => a + (Number(d.amount) || 0), 0))
    const body = {
      type: REC_TYPE[r.type],
      date: r.date,
      lines: [{ option_index: index, quantity: q, ...(r.type === 'sell' ? { unit_price: intOrNull(r.unitPrice) ?? 0 } : {}) }],
      note: str(r.memo, 500),
      direction: r.type === 'adjust' ? (Number(r.quantity) < 0 ? 'decrease' : 'increase') : null,
      reason: r.type === 'adjust' ? str(r.reason, 500) : '',
      contact_name: str(r.partner, 200),
      paid_amount: paid,
      paid_date: paid ? r.date : null,
    }
    const res = await api(`/projects/${project._sid}/products/${p._sid}/records`, { method: 'POST', body, headers: idem(`rec:${r.id}`) })
    if (entry) applyServer((d) => void (d.ledger = d.ledger.map((l) => (l.id === entry.id ? { ...l, syncedDeposits: (l.deposits || []).map((x) => x.id) } : l))))
    if (res.product) applyServer((d) => void (d.products = d.products.map((x) => (x.id === p.id ? { ...x, _rev: res.product.revision } : x))))
    return { sid: res.record.id }
  },
})

/* ── 정산 (기타 수입·지출). 판매는 제품 기록이 백엔드의 판매·입금이 된다 ── */
const ledgerView = (e) => ({ type: e.type, title: str(e.title, 100), amount: Math.round(Number(e.amount) || 0), date: e.date, note: str(e.memo, 200) })
register('ledger', {
  scope: 'project',
  defaults: () => ({ memo: '', productId: null, optionLabel: '', deposits: [] }),
  local: (e) => !['income', 'expense'].includes(e.type) || !isDate(e.date) || !(Number(e.amount) >= 1) || !str(e.title, 100),
  async load(ctx) {
    const [active, trash] = await Promise.all([api(`${P(ctx)}/ledger`), api(`${P(ctx)}/ledger?status=trash`)])
    return [...active.entries, ...trash.entries]
      .filter((x) => !x.sale_id)
      .map((x) => ({
        sid: x.id,
        updatedAt: ts(x.updated_at),
        item: {
          projectId: ctx.project.id,
          type: x.type,
          title: x.title,
          amount: x.amount,
          date: x.date,
          memo: x.note || '',
          deletedAt: trashedAt(x),
          createdAt: x.created_at,
          updatedAt: x.updated_at,
          _rev: x.revision,
        },
      }))
  },
  view: ledgerView,
  async create(e, ctx) {
    const r = await api(`${P(ctx)}/ledger`, { method: 'POST', body: ledgerView(e), headers: idem(`ledger:${e.id}`) })
    return { sid: r.id, patch: { _rev: r.revision } }
  },
  async update(e, ctx) {
    const r = await api(`${P(ctx)}/ledger/${e._sid}`, { method: 'PATCH', body: { ...ledgerView(e), revision: e._rev } })
    return { _rev: r.revision }
  },
  async remove(e, ctx) {
    await api(`${P(ctx)}/ledger/${e._sid}`, { method: 'DELETE' })
    return { _rev: (e._rev || 0) + 1 }
  },
  async restore(e, ctx) {
    const r = await api(`${P(ctx)}/ledger/${e._sid}/restore`, { method: 'POST' })
    return { _rev: r.revision }
  },
  // 판매 입금: 정산에서 더한 입금은 그 판매 기록에 입금으로 남긴다
  async afterMeta(e, ctx) {
    if (e.type !== 'sale' || !e.recordId) return
    const rec = (ctx.state.productRecords || []).find((r) => r.id === e.recordId)
    if (!rec?._sid || rec._sid.includes('~')) return
    const synced = new Set(e.syncedDeposits || [])
    let failure = null
    const todo = (e.deposits || []).filter((d) => !synced.has(d.id) && Number(d.amount) >= 1)
    if (!todo.length) return
    const project = ctx.state.projects.find((p) => p.id === (e.projectId || rec.projectId))
    if (!project?._sid) return
    for (const d of todo) {
      await api(`/projects/${project._sid}/sales/${rec._sid}/payments`, {
        method: 'POST',
        body: { amount: Math.round(Number(d.amount)), date: isDate(d.date) ? d.date : today(), note: str(d.memo, 500) },
        headers: idem(`pay:${d.id}`),
      }).then(
        () => synced.add(d.id),
        (err) => (failure ||= err),
      )
    }
    applyServer((dd) => void (dd.ledger = dd.ledger.map((l) => (l.id === e.id ? { ...l, syncedDeposits: [...synced] } : l))))
    if (failure) throw Object.assign(failure, { surface: true })
  },
})

/* ── 할 일. 날짜 미정·브랜드 공통 할 일은 백엔드에 자리가 없어 보조 저장소에만 둔다 ── */
const taskView = (t) => ({ title: str(t.title, 200), date: t.date, note: String(t.memo || '').slice(0, 1000), done: t.status === 'done' })
register('tasks', {
  scope: 'project',
  defaults: () => ({ memo: '', status: 'todo', color: null, source: { kind: 'manual', id: null }, repeat: 'none', deletedAt: null }),
  local: (t) => !t.projectId || !isDate(t.date) || !str(t.title, 200),
  async load(ctx) {
    const [active, trash] = await Promise.all([api(`${P(ctx)}/tasks`), api(`${P(ctx)}/tasks?status=trash`)])
    return [...active, ...trash].map((t) => ({
      sid: t.id,
      updatedAt: ts(t.updated_at),
      item: {
        projectId: ctx.project.id,
        title: t.title,
        date: t.date,
        memo: t.note || '',
        status: t.done ? 'done' : 'todo',
        source: t.source?.doc_id ? { kind: 'doc', id: t.source.doc_id } : { kind: 'manual', id: null },
        deletedAt: trashedAt(t),
        createdAt: t.created_at,
        updatedAt: t.updated_at,
        _rev: t.revision,
      },
    }))
  },
  merge: (server, meta) => ({ ...(meta || {}), ...server, source: meta?.source || server.source, status: server.status === 'done' ? 'done' : meta?.status === 'doing' ? 'doing' : 'todo' }),
  view: taskView,
  async create(t, ctx) {
    const v = taskView(t)
    let r = await api(`${P(ctx)}/tasks`, { method: 'POST', body: { title: v.title, date: v.date, note: v.note, repeat: 'none' }, headers: idem(`task:${t.id}`) })
    if (v.done) r = await api(`${P(ctx)}/tasks/${r.id}`, { method: 'PATCH', body: { done: true, revision: r.revision } })
    return { sid: r.id, patch: { _rev: r.revision } }
  },
  async update(t, ctx) {
    const r = await api(`${P(ctx)}/tasks/${t._sid}`, { method: 'PATCH', body: { ...taskView(t), revision: t._rev } })
    return { _rev: r.revision }
  },
  async remove(t, ctx) {
    await api(`${P(ctx)}/tasks/${t._sid}`, { method: 'DELETE' })
    return { _rev: (t._rev || 0) + 1 }
  },
  async restore(t, ctx) {
    const r = await api(`${P(ctx)}/tasks/${t._sid}/restore`, { method: 'POST' })
    return { _rev: r.revision }
  },
})

/* ── 참고 자료: 기록 → 정리 기록(items/record), 거래처 → 연락처(contacts). 파일은 보조 저장소에만 ── */
const projectSidFor = (r, s) => s.projects.find((p) => p.id === (r.projectId || anyProjectId(s, r)))?._sid || null
const refView = (r) =>
  r.kind === 'record'
    ? { kind: 'record', title: str(r.title, 200), content: String(r.body || '') }
    : {
        kind: 'contact',
        name: str(r.title || r.contact?.name, 200),
        category: str(r.contact?.role || r.label, 2000),
        contact: str([r.contact?.phone, r.contact?.email].filter(Boolean).join(' / '), 2000),
        note: str(r.body, 2000),
        scope: r.projectId ? 'project' : 'brand',
      }
register('references', {
  scope: 'project',
  allowNoProject: true,
  defaults: () => ({ body: '', fileName: '', fileType: '', size: 0, contact: null, label: '', docIds: [], deletedAt: null }),
  local: (r) => (r.kind === 'record' ? !r.projectId || !str(r.title, 200) : r.kind === 'contact' ? !str(r.title || r.contact?.name, 200) : true),
  async load(ctx) {
    const [records, contacts] = await Promise.all([allPages(`${P(ctx)}/items/record`), api(`${P(ctx)}/contacts`)])
    return [
      ...records.map((x) => ({
        sid: x.key,
        updatedAt: ts(x.updated_at),
        item: { projectId: ctx.project.id, kind: 'record', title: x.title || '', body: x.content || '', label: '기록', updatedAt: x.updated_at, createdAt: x.updated_at, _rev: x.revision, _psid: ctx.projectSid },
      })),
      ...contacts
        .filter((c) => !c.deleted_at)
        .map((c) => ({
          sid: c.id,
          updatedAt: ts(c.updated_at),
          item: {
            projectId: c.project_id ? ctx.project.id : null,
            kind: 'contact',
            title: c.name,
            body: c.note || '',
            contact: { name: c.name, phone: (c.contact || '').includes('@') ? '' : c.contact || '', email: (c.contact || '').includes('@') ? c.contact : '', role: c.category || '' },
            label: '담당자·연락처',
            createdAt: c.created_at,
            updatedAt: c.updated_at,
            _rev: c.revision,
            _psid: c.project_id || ctx.projectSid,
          },
        })),
    ]
  },
  view: refView,
  async create(r, ctx) {
    const psid = projectSidFor(r, ctx.state)
    const v = refView(r)
    if (v.kind === 'record') {
      const x = await api(`/projects/${psid}/items/record`, { method: 'POST', body: { title: v.title, content: v.content }, headers: idem(`ref:${r.id}`) })
      return { sid: x.key, patch: { _rev: x.revision, _psid: psid } }
    }
    const { kind, ...body } = v
    void kind
    const c = await api(`/projects/${psid}/contacts`, { method: 'POST', body, headers: idem(`contact:${r.id}`) })
    return { sid: c.id, patch: { _rev: c.revision, _psid: psid } }
  },
  async update(r) {
    const v = refView(r)
    if (v.kind === 'record') {
      const x = await api(`/projects/${r._psid}/items/record/${r._sid}`, { method: 'PUT', body: { title: v.title, content: v.content, as_draft: false, revision: r._rev } })
      return { _rev: x.revision }
    }
    const { kind, ...body } = v
    void kind
    const c = await api(`/projects/${r._psid}/contacts/${r._sid}`, { method: 'PUT', body: { ...body, revision: r._rev } })
    return { _rev: c.revision }
  },
  async purge(r) {
    if (r.kind === 'record' && r._psid) await api(`/projects/${r._psid}/items/record/${r._sid}?revision=${r._rev}`, { method: 'DELETE' })
  },
})

/* ── 문서: 펀딩·사업계획서 → 문서(docs, 단계마다 섹션 글), SNS 글 → SNS 게시물(sns-posts) ── */
const TEMPLATE = { funding: 'funding', story: 'funding', projectPlan: 'business_plan', brandPlan: 'business_plan' }
const KIND_OF = { funding: 'funding', business_plan: 'projectPlan' }

function blocksText(blocks) {
  const out = []
  for (const b of blocks) {
    if (b.t === 'h4') out.push(`### ${b.text}`)
    else if (b.t === 'p') out.push(b.text)
    else if (b.t === 'ul') out.push(b.items.map((x) => `- ${x}`).join('\n'))
    else if (b.t === 'table') {
      out.push([`| ${b.head.join(' | ')} |`, `| ${b.head.map(() => '---').join(' | ')} |`, ...b.rows.map((r) => `| ${r.join(' | ')} |`)].join('\n'))
    }
  }
  return out.join('\n\n').slice(0, 20000)
}
// 단계별 글 (단계 순서 = 백엔드 섹션 순서)
function sectionTexts(d) {
  return (DOC_STEPS[d.kind] || []).map((step) => blocksText(stepBlocks(step, d.steps?.[step.key], null)))
}
const snsBody = (d) => ({
  title: str(d.title, 200) || 'SNS 글',
  body: String(d.steps?.body?.caption || '').slice(0, 5000),
  hashtags: str(d.steps?.body?.hashtags, 500),
  status: d.status === 'done' ? 'saved' : 'draft',
  images: (d.images || [])
    .filter((x) => x && !x.deletedAt)
    .map((x) => ({ asset_id: assetIdOf(typeof x === 'string' ? x : x.src), memo: str(x.memo, 200) }))
    .filter((x) => x.asset_id)
    .slice(0, 20),
})
const docView = (d) =>
  d.kind === 'sns'
    ? { sns: snsBody(d) }
    : { title: str(d.title, 200) || '새 문서', texts: sectionTexts(d), reviewed: (DOC_STEPS[d.kind] || []).map((s) => !!d.review?.[s.key]), deleted: undefined }

const sectionsOf = (doc) => Object.fromEntries((doc.sections || []).map((x) => [x.section_id, { rev: x.revision, text: x.text || '', reviewed: x.reviewed_revision != null && x.reviewed_revision === x.revision }]))
const order = (doc) => (doc.sections || []).map((x) => x.section_id)

async function syncDocSections(d, ctx, state) {
  const v = docView(d)
  const secs = { ...state.sections }
  const ids = state.order
  let rev = state.rev
  let title = state.title
  if (v.title !== title) {
    const r = await api(`${P(ctx)}/docs/${d._sid}`, { method: 'PATCH', body: { title: v.title, revision: rev } })
    rev = r.revision
    title = r.title
  }
  for (let i = 0; i < ids.length && i < v.texts.length; i++) {
    const id = ids[i]
    const cur = secs[id]
    if (!cur) continue
    if (v.texts[i] !== cur.text) {
      const r = await api(`${P(ctx)}/docs/${d._sid}/sections/${id}`, { method: 'PUT', body: { text: v.texts[i], revision: cur.rev } })
      secs[id] = { rev: r.revision, text: r.text, reviewed: r.reviewed_revision != null && r.reviewed_revision === r.revision }
    }
    if (v.reviewed[i] && !secs[id].reviewed && secs[id].text.trim()) {
      const r = await api(`${P(ctx)}/docs/${d._sid}/sections/${id}/review`, { method: 'POST', body: { revision: secs[id].rev } })
      secs[id] = { rev: r.revision, text: r.text, reviewed: true }
    }
  }
  return { _rev: rev, _title: title, _sections: secs, _order: ids }
}

function firstTextField(kind, i) {
  const step = (DOC_STEPS[kind] || [])[i]
  const f = step?.fields?.find((x) => x.type === 'textarea' || x.type === 'text')
  return step && f ? [step.key, f.key] : null
}

register('docs', {
  scope: 'project',
  defaults: () => ({ purpose: '', productIds: [], steps: {}, step: 1, status: 'draft', review: {}, images: [], deletedAt: null }),
  local: (d) => !TEMPLATE[d.kind] && d.kind !== 'sns',
  async load(ctx) {
    // 문서 목록과 항목 내용을 한 번에 받는다(문서마다 상세를 따로 부르지 않음)
    const [list, trash, sns, snsTrash] = await Promise.all([
      api(`${P(ctx)}/docs/with-sections`),
      api(`${P(ctx)}/docs/with-sections?status=trash`).catch(() => []),
      api(`${P(ctx)}/sns-posts`),
      api(`${P(ctx)}/sns-posts?status=trash`).catch(() => []),
    ])
    const full = [...list, ...trash]
    const docs = full.map((doc) => {
      const kind = KIND_OF[doc.template_id] || 'funding'
      const steps = {}
      ;(doc.sections || []).forEach((s, i) => {
        const at = firstTextField(kind, i)
        if (at && s.text) steps[at[0]] = { [at[1]]: s.text }
      })
      return {
        sid: doc.id,
        updatedAt: ts(doc.updated_at),
        item: {
          projectId: ctx.project.id,
          kind,
          title: doc.title,
          steps,
          status: doc.status === 'done' ? 'done' : 'draft',
          productIds: [],
          deletedAt: doc.deleted_at || null,
          createdAt: doc.created_at,
          updatedAt: doc.updated_at,
          _rev: doc.revision,
          _title: doc.title,
          _sections: sectionsOf(doc),
          _order: order(doc),
        },
      }
    })
    const posts = [...sns, ...snsTrash].map((x) => ({
      sid: x.id,
      updatedAt: ts(x.updated_at),
      item: {
        projectId: ctx.project.id,
        kind: 'sns',
        title: x.title || 'SNS 글',
        purpose: 'SNS 홍보',
        productIds: x.product_ids || [],
        steps: { body: { caption: x.body || '', hashtags: x.hashtags || '' } },
        status: x.status === 'saved' ? 'done' : 'draft',
        images: (x.images || []).map((im) => ({ id: im.asset_id, src: assetUrl(im.asset_id), original: assetUrl(im.asset_id), edit: null, memo: im.memo || '' })),
        convId: x.conversation_id || null,
        deletedAt: x.deleted_at || null,
        createdAt: x.created_at,
        updatedAt: x.updated_at,
        _rev: x.revision,
      },
    }))
    return [...docs, ...posts]
  },
  merge: (server, meta) => (meta ? { ...meta, title: server.title, deletedAt: server.deletedAt, ...Object.fromEntries(Object.entries(server).filter(([k]) => k.startsWith('_'))) } : server),
  view: docView,
  async create(d, ctx) {
    if (d.kind === 'sns') {
      const r = await api(`${P(ctx)}/sns-posts`, {
        method: 'POST',
        body: { product_ids: (d.productIds || []).map(real).filter(Boolean), purpose: '제품 소개', generate: false, conversation_id: real(d.convId) },
        headers: idem(`sns:${d.id}`),
      })
      const s = await api(`${P(ctx)}/sns-posts/${r.id}`, { method: 'PUT', body: { ...snsBody(d), revision: r.revision } })
      return { sid: r.id, patch: { _rev: s.revision } }
    }
    const doc = await api(`${P(ctx)}/docs`, {
      method: 'POST',
      body: { template_id: TEMPLATE[d.kind], title: str(d.title, 200) || '새 문서', product_ids: (d.productIds || []).map(real).filter(Boolean) },
      headers: idem(`doc:${d.id}`),
    })
    const base = { _rev: doc.revision, _title: doc.title, _sections: sectionsOf(doc), _order: order(doc) }
    const patch = await syncDocSections({ ...d, _sid: doc.id }, ctx, { sections: base._sections, order: base._order, rev: base._rev, title: base._title })
    return { sid: doc.id, patch }
  },
  async update(d, ctx) {
    if (d.kind === 'sns') {
      const s = await api(`${P(ctx)}/sns-posts/${d._sid}`, { method: 'PUT', body: { ...snsBody(d), revision: d._rev } })
      return { _rev: s.revision }
    }
    return syncDocSections(d, ctx, { sections: d._sections || {}, order: d._order || [], rev: d._rev, title: d._title })
  },
  async remove(d, ctx) {
    await api(`${P(ctx)}/${d.kind === 'sns' ? 'sns-posts' : 'docs'}/${d._sid}`, { method: 'DELETE' })
    return { _rev: (d._rev || 0) + 1 }
  },
  async restore(d, ctx) {
    const r = await api(`${P(ctx)}/${d.kind === 'sns' ? 'sns-posts' : 'docs'}/${d._sid}/restore`, { method: 'POST' })
    return { _rev: r.revision }
  },
})

/* ── AI 대화: 대화 목록·제목은 백엔드, 대화 내용(예시 답변)은 보조 저장소 ── */
const convTitle = (c) => str(c.title, 100) || '새 대화'
register('conversations', {
  scope: 'project',
  // 채팅 사진은 프로젝트 파일 수(20개)를 쓰지 않게 대화 내용과 함께 보조 저장소에 둔다
  keepImages: true,
  defaults: () => ({ messages: [], scope: ['brand', 'product', 'docs', 'refs', 'tasks'], summary: '', topic: '' }),
  async load(ctx) {
    const [active, trash] = await Promise.all([api(`${P(ctx)}/conversations`), api(`${P(ctx)}/conversations?status=trash`).catch(() => [])])
    return [...active, ...trash].map((c) => ({
      sid: c.id,
      updatedAt: ts(c.updated_at),
      item: { projectId: ctx.project.id, title: c.title || '새 대화', deletedAt: trashedAt(c), createdAt: c.created_at, updatedAt: c.updated_at, _rev: c.revision },
    }))
  },
  view: (c) => ({ title: convTitle(c) }),
  async create(c, ctx) {
    const r = await api(`${P(ctx)}/conversations`, { method: 'POST', body: { title: convTitle(c) }, headers: idem(`conv:${c.id}`) })
    return { sid: r.id, patch: { _rev: r.revision } }
  },
  async update(c, ctx) {
    const r = await api(`${P(ctx)}/conversations/${c._sid}`, { method: 'PATCH', body: { title: convTitle(c), revision: c._rev } })
    return { _rev: r.revision }
  },
  async remove(c, ctx) {
    await api(`${P(ctx)}/conversations/${c._sid}`, { method: 'DELETE' })
    return { _rev: (c._rev || 0) + 1 }
  },
  async restore(c, ctx) {
    const r = await api(`${P(ctx)}/conversations/${c._sid}/restore`, { method: 'POST' })
    return { _rev: r.revision }
  },
})

/* ── 화면 전용: 메모 보드·알림 읽음 표시 ── */
register('memos', { scope: 'user' })
register('notifications', { scope: 'user' })
