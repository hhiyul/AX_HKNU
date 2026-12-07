// PRD-04 · 04A · 05 제품 목록 · PRD-06 ~ 09 첫 제품 등록 · GL / ADD PRODUCT PHOTO
// 등록은 단계를 넘길 때마다 작성 중(draft)으로 저장하고 ?id= 로 이어서 연다. 마지막 단계에서 등록(registered)한다.
import { useRef, useState } from 'react'
import { go } from '../lib/router.js'
import { useProject, useSession } from '../lib/session.jsx'
import { useLoad } from '../api/client.js'
import {
  combos,
  comma,
  createProduct,
  formBody,
  getProduct,
  listProducts,
  listStockRecords,
  num,
  optionLabel,
  recordQty,
  stockOf,
  photoUrl,
  summarize,
  todayIso,
  toForm,
  updateProduct,
  uploadPhoto,
} from '../api/products.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, ChipGroup, FormField, Icon, Modal } from '../components/ui.jsx'

const STATUS_LABEL = { registered: '등록 완료', low: '보충 필요', draft: '입력 필요' }
const BASIC_FIELDS = ['name', 'intent', 'material', 'process']

// 상태 문구 (불러오는 중 · 오류 · 비어 있음) — 카드 모양 그대로
export function StateCard({ title, children, action }) {
  return (
    <div className="card card--r8">
      <p className="t-20sb" style={{ letterSpacing: '-0.4px' }}>
        {title}
      </p>
      {children && <p className="t-14r">{children}</p>}
      {action && <div>{action}</div>}
    </div>
  )
}

/* ── 제품 사진 칸 (등록·수정 공용) ── */
export function PhotoTiles({ ids, onRemove, onMain, height }) {
  if (!ids.length) {
    return (
      <div className="row-top g16">
        <div className="col g8 grow">
          <div
            className="photo-tile row jcenter"
            style={{ background: 'var(--ax-bg-subtle)', alignItems: 'center', height, justifyContent: 'center' }}
            role="img"
            aria-label="사진 없음"
          >
            <Icon name="image-plus" size={32} />
          </div>
          <p className="t-14r">아직 등록한 사진이 없어요.</p>
        </div>
      </div>
    )
  }
  return (
    <div className="row-top g16 wrap">
      {ids.map((pid, i) => (
        <div key={pid} className="col g8 grow" style={{ minWidth: 200, flexBasis: 0 }}>
          <img className="photo-tile" src={photoUrl(pid)} alt={i === 0 ? '대표 이미지' : '상세 이미지'} style={height ? { height } : undefined} />
          <div className="row g8">
            <p className="t-14r grow">{i === 0 ? '대표 이미지' : '상세 이미지'}</p>
            {onMain && i > 0 && (
              <Button variant="text" size="sm" onClick={() => onMain(pid)}>
                대표로
              </Button>
            )}
            {onRemove && (
              <Button variant="text" size="sm" onClick={() => onRemove(pid)}>
                삭제
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ── 목록 ── */
function FilterTabs({ tabs, value, onChange }) {
  return (
    <div className="row g16">
      {tabs.map(([key, label]) => (
        <button
          key={key}
          type="button"
          className="btn"
          style={{ height: 40, color: value === key ? 'var(--ax-button-fg-accent)' : 'var(--ax-text-primary)' }}
          onClick={() => onChange(key)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

function ProductRow({ p, raw, today }) {
  const low = p.status === 'low'
  const draft = p.status === 'draft'
  const resume = () => {
    const basicDone = BASIC_FIELDS.every((k) => (raw[k] || '').trim())
    go(`/products/new/${basicDone ? 2 : 1}?id=${p.id}`)
  }
  return (
    <div className="table-row table-row--line" style={{ height: 88 }}>
      <div className="col g8 grow">
        <p className="t-18sb">{p.name}</p>
        <p className="t-14r">{p.summary}</p>
      </div>
      <p className="t-16r" style={{ width: 104 }}>
        {draft ? '—' : `${today || 0}개`}
      </p>
      <p className="t-16r" style={{ width: 120 }}>
        {draft ? '—' : `${p.sold}개`}
      </p>
      <p className={`t-16r ${low ? 'c-brand' : ''}`} style={{ width: 104 }}>
        {draft ? '—' : `${p.stock}개`}
      </p>
      <div className="row jcenter" style={{ width: 120 }}>
        <span className="badge" style={low ? { background: 'var(--ax-bg-brand-subtle)', color: 'var(--ax-color-brand-700)' } : undefined}>
          {STATUS_LABEL[p.status]}
        </span>
      </div>
      <Button variant="secondary" size="sm" style={{ width: 96 }} onClick={draft ? resume : () => go(`/products/${p.id}`)}>
        {draft ? '이어서 입력' : '제품 정보'}
      </Button>
    </div>
  )
}

export function ProductList() {
  const project = useProject()
  const { data, error, loading } = useLoad(async () => {
    const [products, sales] = await Promise.all([listProducts(project.id), listStockRecords(project.id, { type: 'sale' })])
    // 오늘 날짜 판매 기록의 수량을 제품별로 더한다.
    const day = todayIso()
    const today = {}
    for (const r of sales) if (r.date === day) today[r.product_id] = (today[r.product_id] || 0) + recordQty(r)
    return { products, today }
  }, [project.id])
  const [tab, setTab] = useState('all')
  const [q, setQ] = useState('')
  const items = (data?.products || []).map((raw) => ({ raw, p: summarize(raw) }))
  const count = (f) => items.filter(({ p }) => f(p.status)).length
  const tabs = [
    ['all', `전체 ${items.length}`],
    ['registered', `등록 완료 ${count((s) => s !== 'draft')}`],
    ['draft', `작성 중 ${count((s) => s === 'draft')}`],
  ]
  const term = q.trim()
  const shown = items.filter(
    ({ raw, p }) =>
      (tab === 'all' || (tab === 'draft' ? p.status === 'draft' : p.status !== 'draft')) &&
      (!term || p.name.includes(term) || (raw.material || '').includes(term)),
  )
  const lows = items.filter(({ p }) => p.status === 'low')
  const empty = !loading && !error && items.length === 0
  return (
    <AppShell scope="project" active="products">
      <Page
        title="제품 목록"
        sub={empty ? `${project.name} · 첫 제품을 등록해보세요.` : `${project.name} · 제품 정보와 판매·재고를 관리하세요.`}
      >
        <div className="row g16" style={{ alignItems: 'flex-end' }}>
          <FormField label="제품 검색" placeholder="제품명이나 소재를 입력하세요." value={q} onChange={setQ} style={{ flex: 1 }} />
          <Button onClick={() => go('/products/new/1')}>제품 등록</Button>
        </div>
        <div className="row g16">
          <FilterTabs tabs={tabs} value={tab} onChange={setTab} />
          <p className="t-14r grow right">최근 수정순</p>
        </div>
        {lows.length > 0 && (
          <div className="alert">
            <p className="t-14m">
              {`재고 보충이 필요해요 · ${lows
                .map(({ p }) => p.low.map((o) => `${p.name} ${optionLabel(o)} ${stockOf(o)}개 / 보충 기준 ${o.replenishment_threshold}개`).join(', '))
                .join(', ')}`}
            </p>
          </div>
        )}
        {loading ? (
          <StateCard title="불러오는 중이에요…" />
        ) : error ? (
          <StateCard title="제품 목록을 불러오지 못했어요.">{error.message}</StateCard>
        ) : empty ? (
          <StateCard title="아직 등록한 제품이 없어요." action={<Button onClick={() => go('/products/new/1')}>첫 제품 등록</Button>}>
            제품의 사진과 정보를 기록하고 판매·재고를 관리해보세요.
          </StateCard>
        ) : (
          <div className="table">
            <div className="table-row t-14m table-head" style={{ height: 44 }}>
              <p className="grow">제품</p>
              <p style={{ width: 104 }}>오늘 판매량</p>
              <p style={{ width: 120 }}>누적 판매량</p>
              <p style={{ width: 104 }}>현재 재고</p>
              <p className="center" style={{ width: 120 }}>
                상태
              </p>
              <p style={{ width: 96 }} />
            </div>
            {shown.length === 0 && (
              <p className="t-14r c-secondary" style={{ padding: 24 }}>
                조건에 맞는 제품이 없어요.
              </p>
            )}
            {shown.map(({ raw, p }) => (
              <ProductRow key={p.id} p={p} raw={raw} today={data.today[p.id]} />
            ))}
          </div>
        )}
        {!loading && !error && !empty && (
          <div className="col g24">
            <p className="t-13r">판매를 기록하면 판매량과 재고가 함께 갱신돼요. 오늘 판매량은 오늘 날짜의 판매 기록으로 집계해요.</p>
            {count((s) => s === 'draft') > 0 && <p className="t-13r">입력 중인 제품은 판매·재고 집계에서 제외돼요.</p>}
          </div>
        )}
      </Page>
    </AppShell>
  )
}

/* ── 등록 단계 ── */
const STEP_LABELS = ['기본 정보', '옵션·가격', '수량·확인']

function RegisterSteps({ current, onStep }) {
  return (
    <div className="row g16 wfull">
      {STEP_LABELS.map((l, i) => (
        <button
          key={l}
          type="button"
          className="reg-step"
          aria-current={i === current ? 'step' : undefined}
          disabled={!onStep}
          onClick={() => i !== current && onStep?.(i + 1)}
        >
          <span className="t-18sb" style={{ width: 28, letterSpacing: 0 }}>
            {i + 1}
          </span>
          <span className="col grow" style={{ textAlign: 'left' }}>
            <span className="t-16r">{l}</span>
            {i < current && <span className="t-14r">입력 완료</span>}
          </span>
        </button>
      ))}
    </div>
  )
}

function RegisterLayout({ step, title, sub, footer, children, overlay, onStep }) {
  return (
    <AppShell scope="project" active="products" overlay={overlay}>
      <Page title={title} sub={sub} headExtra={<RegisterSteps current={step} onStep={onStep} />} footer={footer} footerSurface>
        {children}
      </Page>
    </AppShell>
  )
}

// 작성 중인 제품을 불러온다. id가 없으면 1단계는 새 제품, 2·3단계는 가장 최근의 작성 중 제품을 연다.
function DraftLoader({ id, step, children }) {
  const project = useProject()
  const { data, error, loading } = useLoad(async () => {
    if (id) return getProduct(project.id, id)
    if (step === 0) return null
    const list = await listProducts(project.id)
    return list.find((p) => p.status === 'draft') || null
  }, [project.id, id, step])
  if (loading || error || (step > 0 && !data)) {
    return (
      <RegisterLayout step={step} title="제품 등록" sub={project.name}>
        {loading ? (
          <StateCard title="불러오는 중이에요…" />
        ) : error ? (
          <StateCard title="제품을 불러오지 못했어요." action={<Button onClick={() => go('/products')}>제품 목록</Button>}>
            {error.message}
          </StateCard>
        ) : (
          <StateCard title="작성 중인 제품이 없어요." action={<Button onClick={() => go('/products/new/1')}>기본 정보부터 입력</Button>}>
            기본 정보를 먼저 입력하면 작성 중인 제품으로 보관돼요.
          </StateCard>
        )}
      </RegisterLayout>
    )
  }
  return children(data)
}

// 입력 상태 + 작성 중 저장
function useDraft(product) {
  const project = useProject()
  const [f, setF] = useState(() => toForm(product))
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const update = (fn) => {
    setF(fn)
    setDirty(true)
  }
  const set = (k) => (v) => update((o) => ({ ...o, [k]: v }))
  const save = async (status) => {
    setSaving(true)
    setError('')
    try {
      const body = formBody(f, status)
      const saved = f.id ? await updateProduct(project.id, f.id, body) : await createProduct(project.id, body)
      setF(toForm(saved))
      setDirty(false)
      return saved
    } catch (err) {
      setError(err.message)
      return null
    } finally {
      setSaving(false)
    }
  }
  // 바뀐 내용이 있으면 저장하고 이동한다. 실패하면 머문다.
  const move = async (path) => {
    if (!dirty && f.id) return go(typeof path === 'function' ? path(f.id) : path)
    const saved = await save()
    if (saved) go(typeof path === 'function' ? path(saved.id) : path)
  }
  const statusText = saving
    ? '저장하는 중이에요…'
    : error
      ? error
      : f.id && !dirty
        ? '작성 중 · 내용 저장됨'
        : '작성 중 · 다음 단계로 넘어가면 저장돼요'
  return { f, set, update, saving, error, dirty, save, move, statusText }
}

/* GL / ADD PRODUCT PHOTO · PRODUCT PHOTO READY — 고른 사진을 올리고 onAdd(asset) 를 부른다 */
export function PhotoDialog({ onClose, onAdd }) {
  const { project, projectBrand } = useSession()
  const ref = useRef(null)
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const pick = (f) => {
    if (!f) return
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(f.type)) {
      setError('JPG, PNG, WebP 이미지만 올릴 수 있어요.')
      return
    }
    setError('')
    setFile({ file: f, name: f.name, url: URL.createObjectURL(f) })
  }
  const add = async () => {
    setBusy(true)
    setError('')
    try {
      const asset = await uploadPhoto(file.file, { projectId: project?.id, brandId: projectBrand?.id })
      onAdd?.(asset)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <Modal width={560} onClose={busy ? undefined : onClose}>
      {file ? (
        <>
          <h2 className="t-24sb">추가할 사진을 확인하세요.</h2>
          <div className="col g8">
            <img src={file.url} alt="" style={{ width: '100%', height: 248, objectFit: 'cover', borderRadius: 12 }} />
            <p className="t-14r">{`${file.name} · 1개 선택됨`}</p>
            {error && <p className="field__error">{error}</p>}
          </div>
          <div className="row g16" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" className="btn--regular" disabled={busy} onClick={() => setFile(null)}>
              다시 고르기
            </Button>
            <Button disabled={busy} onClick={add}>
              {busy ? '올리는 중이에요…' : '사진 추가'}
            </Button>
          </div>
        </>
      ) : (
        <>
          <h2 className="t-24sb">제품 사진 추가</h2>
          <p className="t-16r">대표 사진과 상세 사진을 함께 보관하고 작업에 활용해요.</p>
          <div
            className="drop-zone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              pick(e.dataTransfer.files?.[0])
            }}
          >
            <p className="t-16r">이미지를 끌어 놓거나 파일을 선택하세요.</p>
            <Button variant="secondary" className="btn--regular" onClick={() => ref.current?.click()}>
              파일 선택
            </Button>
            <p className="t-14r">JPG, PNG, WebP 이미지</p>
            <input ref={ref} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={(e) => pick(e.target.files?.[0])} />
          </div>
          {error && <p className="field__error">{error}</p>}
          <div className="row" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" className="btn--regular" onClick={onClose}>
              취소
            </Button>
          </div>
        </>
      )}
    </Modal>
  )
}

const stepPath = (n) => (id) => `/products/new/${n}?id=${id}`

/* PRD-06 · PRD-09 */
export function RegisterBasic({ query }) {
  return (
    <DraftLoader id={query?.id} step={0}>
      {(product) => <BasicForm product={product} />}
    </DraftLoader>
  )
}

function BasicForm({ product }) {
  const project = useProject()
  const d = useDraft(product)
  const { f, set } = d
  const [dialog, setDialog] = useState(false)
  const LABELS = { name: '제품명', intent: '제작 의도', material: '소재', process: '제작 과정' }
  const missing = Object.keys(LABELS).filter((k) => !f[k].trim())
  const blocked = missing.length > 0
  const josa = (k) => (k === 'process' || k === 'intent' ? '을' : '를')
  const hintOf = (k, base) => (blocked && !f[k].trim() ? `입력 필요 · ${LABELS[k]}${josa(k)} 적어주세요.` : base)
  const anything = BASIC_FIELDS.some((k) => f[k].trim()) || f.photo_ids.length > 0
  const exit = () => (d.dirty && anything ? d.move('/home') : go('/home'))

  return (
    <RegisterLayout
      step={0}
      onStep={blocked ? undefined : (n) => d.move(stepPath(n))}
      title="제품의 기본 정보를 기록하세요"
      sub={blocked ? `${project.name} · 입력할 항목을 확인해주세요.` : `${project.name} · 내용을 입력하면 작성 중인 제품으로 보관해요.`}
      footer={
        <>
          <p className={`t-14r grow ${d.error ? 'field__error' : ''}`}>
            {d.error || (blocked ? `입력 필요 · ${missing.map((k) => LABELS[k]).join('·')}` : d.statusText)}
          </p>
          <Button variant="secondary" disabled={d.saving} onClick={exit}>
            나가기
          </Button>
          <Button disabled={blocked || d.saving} onClick={() => d.move(stepPath(2))}>
            {d.saving ? '저장하는 중이에요…' : '다음: 옵션·가격'}
          </Button>
        </>
      }
    >
      <div className="col g24">
        <div className="col g16">
          <p className="t-14m">제품 사진</p>
          <PhotoTiles ids={f.photo_ids} onRemove={(pid) => set('photo_ids')(f.photo_ids.filter((x) => x !== pid))} />
          <div>
            <Button variant="secondary" icon="image-plus" onClick={() => setDialog(true)}>
              사진 추가
            </Button>
          </div>
        </div>
        <FormField label="제품명(필수)" value={f.name} onChange={set('name')} hint={hintOf('name')} invalid={blocked && !f.name.trim()} />
        <FormField
          multiline
          label="제작 의도(필수)"
          placeholder="제작 의도를 입력하세요."
          value={f.intent}
          onChange={set('intent')}
          hint={hintOf('intent')}
          invalid={blocked && !f.intent.trim()}
        />
        <FormField label="소재(필수)" value={f.material} onChange={set('material')} hint={hintOf('material')} invalid={blocked && !f.material.trim()} />
        <FormField
          multiline
          label="제작 과정(필수)"
          placeholder="제작 과정을 입력하세요."
          value={f.process}
          onChange={set('process')}
          hint={hintOf('process', '순서대로 정리하면 제작 계획에 활용할 수 있어요.')}
          invalid={blocked && !f.process.trim()}
        />
      </div>
      <div className="col g24">
        <div className="card card--r8">
          <p className="t-16sb">제품 등록</p>
          <span className="hr" style={{ background: 'var(--ax-bg-subtle)' }} />
          {f.id && <p className="t-14r">{d.dirty ? '작성 중 · 바뀐 내용은 다음 단계로 넘어갈 때 저장돼요' : '작성 중 · 내용 저장됨'}</p>}
          <p className="t-16r">중간에 나가도 제품 목록에서 이어서 입력할 수 있어요.</p>
        </div>
        {blocked && (
          <div className="card card--r8" style={{ borderWidth: 2 }}>
            <p className="t-16sb">입력할 정보가 남아 있어요.</p>
            <p className="t-16r">{missing.map((k) => LABELS[k]).join(' · ')}</p>
            <p className="t-13r">입력을 마치면 다음 단계로 이동할 수 있어요.</p>
          </div>
        )}
      </div>
      {dialog && (
        <PhotoDialog
          onClose={() => setDialog(false)}
          onAdd={(asset) => {
            set('photo_ids')([...f.photo_ids, asset.id])
            setDialog(false)
          }}
        />
      )}
    </RegisterLayout>
  )
}

function OptionValues({ label, values, onRemove, onAdd, placeholder, addLabel, radius = 6 }) {
  const [draft, setDraft] = useState('')
  const add = () => {
    if (!draft.trim()) return
    onAdd(draft.trim())
    setDraft('')
  }
  return (
    <div className="col g16 grow">
      <p className="t-14m">{label}</p>
      <div className="row wrap" style={{ gap: '8px 16px' }}>
        {values.map((v) => (
          <span key={v} className="option-value" style={{ borderRadius: radius }}>
            <span className="t-16r">{v}</span>
            <button type="button" className="icon-btn icon-btn--48" aria-label={`${v} 삭제`} onClick={() => onRemove(v)}>
              <Icon name="x" />
            </button>
          </span>
        ))}
      </div>
      <div className="row g16">
        <input
          className="memo-input grow"
          aria-label={placeholder}
          placeholder={placeholder}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.nativeEvent.isComposing && add()}
        />
        <Button variant="secondary" onClick={add}>
          {addLabel}
        </Button>
      </div>
    </div>
  )
}

/* PRD-07 */
export function RegisterOptions({ query }) {
  return (
    <DraftLoader id={query?.id} step={1}>
      {(product) => <OptionsForm product={product} />}
    </DraftLoader>
  )
}

function OptionsForm({ product }) {
  const d = useDraft(product)
  const { f, set, update } = d
  const options = combos(f)
  const missing = [f.sale_price === '' && '기본 판매가', !f.colors.length && '컬러', !f.sizes.length && '크기·규격'].filter(Boolean)
  const blocked = missing.length > 0
  const setPrice = (key) => (e) => update((o) => ({ ...o, prices: { ...o.prices, [key]: comma(e.target.value) } }))
  const basePrice = f.sale_price === '' ? '—' : `${f.sale_price}원`
  return (
    <RegisterLayout
      step={1}
      onStep={(n) => d.move(stepPath(n))}
      title="컬러·크기별 옵션과 가격을 정리하세요"
      sub={`${f.name || '이름 없는 제품'} · 기본 금액을 적용하고 필요한 옵션만 수정할 수 있어요.`}
      footer={
        <>
          <p className={`t-14r grow ${d.error ? 'field__error' : ''}`}>{d.error || (blocked ? `입력 필요 · ${missing.join('·')}` : d.statusText)}</p>
          <Button variant="secondary" disabled={d.saving} onClick={() => (d.dirty ? d.move('/home') : go('/home'))}>
            나가기
          </Button>
          <Button variant="secondary" disabled={d.saving} onClick={() => d.move(stepPath(1))}>
            이전: 기본 정보
          </Button>
          <Button disabled={blocked || d.saving} onClick={() => d.move(stepPath(3))}>
            {d.saving ? '저장하는 중이에요…' : '다음: 수량·확인'}
          </Button>
        </>
      }
    >
      <section className="col g24">
        <p className="t-16sb">기본 가격</p>
        <div className="row-top g16">
          <FormField label="기본 제작원가" placeholder="예: 12,000" value={f.cost} onChange={(v) => set('cost')(comma(v))} hint="원 단위로 입력해요." style={{ flex: 1 }} />
          <FormField label="기본 판매가(필수)" placeholder="예: 30,000" value={f.sale_price} onChange={(v) => set('sale_price')(comma(v))} hint="원 단위로 입력해요." style={{ flex: 1 }} />
          <div className="col g8 grow">
            <p className="t-14m">가격 정보 기준(필수)</p>
            <ChipGroup
              options={['실제 기록', '예상값']}
              value={[f.price_estimated ? '예상값' : '실제 기록']}
              onChange={(v) => set('price_estimated')((Array.isArray(v) ? v[0] : v) === '예상값')}
              multiple={false}
            />
            <p className="t-13r">제작 전이라면 예상 가격으로 기록할 수 있어요.</p>
          </div>
        </div>
      </section>
      <section className="col g24">
        <p className="t-16sb">옵션 구성</p>
        <div className="row-top g16">
          <OptionValues
            label="컬러(필수)"
            values={f.colors}
            onRemove={(v) => set('colors')(f.colors.filter((x) => x !== v))}
            onAdd={(v) => set('colors')(f.colors.includes(v) ? f.colors : [...f.colors, v])}
            placeholder="컬러 이름 입력"
            addLabel="컬러 추가"
          />
          <OptionValues
            label="크기·규격(필수)"
            values={f.sizes}
            radius={8}
            onRemove={(v) => set('sizes')(f.sizes.filter((x) => x !== v))}
            onAdd={(v) => set('sizes')(f.sizes.includes(v) ? f.sizes : [...f.sizes, v])}
            placeholder="규격명·치수 입력"
            addLabel="크기·규격 추가"
          />
        </div>
        <p className="t-14r" style={{ lineHeight: '22px', height: 44, display: 'flex', alignItems: 'center' }}>
          {`컬러 ${f.colors.length}개 × 크기 ${f.sizes.length}개 = 옵션 ${options.length}개 · 아래에서 조합과 가격을 확인하세요.`}
        </p>
        <p className="t-14r">값을 추가하면 조합이 생성됩니다.</p>
      </section>
      <section className="col g24">
        <p className="t-16sb">옵션별 가격</p>
        <div className="col">
          <div className="table-row t-14m">
            <p className="grow">옵션</p>
            <p className="grow">제작원가</p>
            <p className="grow">판매가</p>
            <p style={{ width: 168 }}>금액 기준</p>
          </div>
          {options.length === 0 && (
            <p className="t-14r c-secondary" style={{ padding: '16px 0' }}>
              컬러와 크기를 추가하면 옵션이 여기에 표시돼요.
            </p>
          )}
          {options.map(({ key }) => (
            <div key={key} className="table-row table-row--line" style={{ height: 80 }}>
              <p className="t-16r" style={{ width: 321 }}>
                {key}
              </p>
              <p className="t-16r grow">{f.cost === '' ? '—' : `${f.cost}원`}</p>
              <input className="cell-input grow" aria-label={`${key} 판매가`} placeholder={basePrice} value={f.prices[key] || ''} onChange={setPrice(key)} />
              <p className="t-14r" style={{ width: 168 }}>
                {f.prices[key] ? '개별 금액' : '기본 금액 적용'}
              </p>
            </div>
          ))}
        </div>
        <p className="t-14r">판매가를 비워 두면 기본 판매가를 적용해요. 제작원가는 기본 제작원가를 함께 써요.</p>
      </section>
    </RegisterLayout>
  )
}

/* PRD-08 */
export function RegisterQuantity({ query }) {
  return (
    <DraftLoader id={query?.id} step={2}>
      {(product) => <QuantityForm product={product} />}
    </DraftLoader>
  )
}

function QuantityForm({ product }) {
  const d = useDraft(product.quantity_date ? product : { ...product, quantity_date: todayIso() })
  const { f, set, update } = d
  const locked = product.status === 'registered'
  const options = combos(f)
  const q = (key) => f.qty[key] || { made: '', sold: '', min: '' }
  const setRow = (key, k) => (e) => update((o) => ({ ...o, qty: { ...o.qty, [key]: { ...q(key), [k]: e.target.value.replace(/[^0-9]/g, '') } } }))
  const made = options.reduce((s, { key }) => s + (num(q(key).made) || 0), 0)
  const sold = options.reduce((s, { key }) => s + (num(q(key).sold) || 0), 0)
  const over = options.filter(({ key }) => (num(q(key).sold) || 0) > (num(q(key).made) || 0)).map(({ key }) => key)
  const incomplete = options.some(({ key }) => ['made', 'sold', 'min'].some((k) => q(key)[k] === ''))
  const blocked = !f.quantity_date || incomplete || over.length > 0 || !options.length
  const register = async () => {
    const saved = await d.save('registered')
    if (saved) go(`/chat/start?product=${saved.id}`)
  }
  return (
    <RegisterLayout
      step={2}
      onStep={(n) => d.move(stepPath(n))}
      title="제작 수량과 판매량을 확인하세요"
      sub={`${f.name || '이름 없는 제품'} · 실제 제작 수량과 현재까지 판매한 수량을 입력해주세요.`}
      footer={
        <>
          <p className={`t-14r grow ${d.error ? 'field__error' : ''}`}>
            {d.error ||
              (over.length
                ? `판매량이 제작 수량보다 많아요 · ${over.join(', ')}`
                : !options.length
                  ? '옵션이 없어요 · 이전 단계에서 컬러와 크기를 추가해주세요.'
                  : blocked
                    ? '입력 필요 · 기준일과 옵션별 수량을 모두 입력해주세요.'
                    : d.statusText)}
          </p>
          <Button variant="secondary" disabled={d.saving} onClick={() => (d.dirty ? d.move('/home') : go('/home'))}>
            나가기
          </Button>
          <Button variant="secondary" disabled={d.saving} onClick={() => d.move(stepPath(2))}>
            이전: 옵션·가격
          </Button>
          <Button disabled={blocked || d.saving} onClick={register}>
            {d.saving ? '등록하는 중이에요…' : '등록하고 AI로 이어가기'}
          </Button>
        </>
      }
    >
      <div className="row g16">
        <FormField label="기초 수량 기준일(필수)" type="date" value={f.quantity_date} onChange={set('quantity_date')} style={{ flex: 1 }} />
        <p className="t-14r grow">
          이미 보유한 수량과 기존 누적 판매량을 등록합니다.
          <br />
          {locked ? '등록한 제품의 기초 수량과 기준일은 바꿀 수 없어요.' : '등록한 뒤에는 기초 수량과 기준일을 다시 바꿀 수 없어요.'}
        </p>
      </div>
      <div className="row g16">
        {[
          [`제작 수량 ${made}개`, '실제로 제작한 수량'],
          [`누적 판매량 ${sold}개`, '현재까지 판매한 수량'],
          [`현재 재고 ${made - sold}개`, `제작 수량 ${made} − 누적 판매량 ${sold}`],
        ].map(([t, b]) => (
          <div key={b} className="metric">
            <p className="t-18sb">{t}</p>
            <p className="t-14r">{b}</p>
          </div>
        ))}
      </div>
      <section className="col g24">
        <p className="t-16sb">옵션별 수량</p>
        <div className="col">
          <div className="table-row t-14m">
            <p style={{ width: 200 }}>옵션</p>
            <p className="grow">제작 수량</p>
            <p className="grow">누적 판매량</p>
            <p className="grow">현재 재고</p>
            <p className="grow">보충 기준</p>
          </div>
          {options.map(({ key }) => {
            const r = q(key)
            return (
              <div key={key} className="table-row table-row--line" style={{ height: 80 }}>
                <p className="t-16r" style={{ width: 200 }}>
                  {key}
                </p>
                <input className="cell-input cell-input--num grow" inputMode="numeric" aria-label={`${key} 제작 수량`} value={r.made} onChange={setRow(key, 'made')} />
                <input className="cell-input cell-input--num grow" inputMode="numeric" aria-label={`${key} 누적 판매량`} value={r.sold} onChange={setRow(key, 'sold')} />
                <p className="cell-input cell-input--num grow" style={{ borderColor: 'transparent' }}>
                  {(num(r.made) || 0) - (num(r.sold) || 0)}
                </p>
                <input className="cell-input cell-input--num grow" inputMode="numeric" aria-label={`${key} 보충 기준`} value={r.min} onChange={setRow(key, 'min')} />
              </div>
            )
          })}
        </div>
        <p className="t-14r">현재 재고는 제작 수량과 누적 판매량을 기준으로 계산해요.</p>
        <p className="t-14r">보충 기준은 재고가 이 수량 이하로 줄면 제품 목록에서 알려드리는 기준이에요.</p>
      </section>
      <div className="card card--r8">
        <div className="row g16">
          <p className="t-18sb grow">등록할 정보 확인</p>
          <p className="t-14r" style={{ width: 180 }}>
            {blocked ? '입력할 정보가 남아 있어요' : '필수 정보 입력 완료'}
          </p>
        </div>
        <p className="t-16r">
          {`사진 ${f.photo_ids.length}장 · 제작 의도·소재·제작 과정 ${BASIC_FIELDS.every((k) => f[k].trim()) ? '입력 완료' : '입력 필요'}`}
          <br />
          {`컬러 ${f.colors.length}개 · 크기 ${f.sizes.length}개 · 옵션 ${options.length}개 · 기본 판매가 ${f.sale_price === '' ? '입력 필요' : `${f.sale_price}원`}`}
        </p>
        <p className="t-14r">등록 후 AI에서 제품을 확인하고 다음 작업을 선택할 수 있어요.</p>
      </div>
    </RegisterLayout>
  )
}
