// HF-PRD-06 기본 정보 / HF-PRD-07 옵션과 가격 / HF-PRD-08 수량과 등록 확인 / HF-PRD-09 필수 입력 안내
// 단계를 넘길 때마다 작성 중(draft)으로 저장하고 ?id= 로 이어서 연다. 마지막 단계에서 등록(registered)한다.
import { useRef, useState } from 'react'
import closeIcon from '../assets/icon-close.svg'
import Shell from '../components/Shell.jsx'
import { Button, ChoiceGroup, Field, FormLayout, InfoCard, LabelText, LoadState, PinnedFooter, Section, Toast } from '../components/ui.jsx'
import { createProduct, listProducts, photoUrl, updateProduct, uploadPhoto } from '../api/products.js'
import { useLoad } from '../api/client.js'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const STEPS = ['기본 정보', '옵션·가격', '수량·확인']
const digits = (v) => String(v ?? '').replace(/\D/g, '')
const num = (v) => (digits(v) === '' ? null : Number(digits(v)))
const comma = (v) => (digits(v) === '' ? '' : Number(digits(v)).toLocaleString('ko-KR'))
const uniq = (a) => [...new Set(a.filter(Boolean))]

// 저장된 제품 → 입력 상태
function fromProduct(p) {
  const options = p?.options || []
  return {
    id: p?.id, revision: p?.revision,
    name: p?.name || '', intent: p?.intent || '', material: p?.material || '', process: p?.process || '',
    photo_ids: p?.photo_ids || [],
    cost: p?.cost ?? '', sale_price: p?.sale_price ?? '', price_estimated: p?.price_estimated ?? false,
    colors: uniq(options.map((o) => o.color)), sizes: uniq(options.map((o) => o.size)),
    prices: Object.fromEntries(options.map((o) => [o.name, o.sale_price ?? ''])),
    quantity_date: p?.quantity_date || '',
    qty: Object.fromEntries(options.map((o) => [o.name, {
      made: o.initial_quantity == null && o.produced_quantity == null ? '' : (o.initial_quantity || 0) + (o.produced_quantity || 0),
      sold: o.sold_quantity ?? '', min: o.replenishment_threshold ?? '',
    }])),
  }
}

// 컬러 × 크기 조합. 한쪽만 있으면 그쪽만으로 옵션을 만든다(등록 때 빠진 값을 안내받음).
function combos(f) {
  const colors = f.colors.length ? f.colors : ['']
  const sizes = f.sizes.length ? f.sizes : ['']
  if (!f.colors.length && !f.sizes.length) return []
  return colors.flatMap((color) => sizes.map((size) => ({ name: [color, size].filter(Boolean).join(' / '), color, size })))
}

// 입력 상태 → 저장 요청
function toBody(f, status) {
  const body = {
    name: f.name.trim(), intent: f.intent.trim(), material: f.material.trim(), process: f.process.trim(),
    photo_ids: f.photo_ids, cost: num(f.cost), sale_price: num(f.sale_price), price_estimated: f.price_estimated,
    quantity_date: f.quantity_date || null, status,
    options: combos(f).map((o) => {
      const q = f.qty[o.name] || {}
      return {
        ...o, sale_price: num(f.prices[o.name]),
        initial_quantity: q.made === '' || q.made == null ? null : 0,
        produced_quantity: num(q.made), sold_quantity: num(q.sold), replenishment_threshold: num(q.min),
      }
    }),
  }
  if (f.revision) body.revision = f.revision
  return body
}

function Steps({ current }) {
  return (
    <ol className="steps">
      {STEPS.map((title, i) => {
        const n = i + 1
        const state = n < current ? '입력 완료' : n === current ? '작성 중' : '다음 단계'
        return (
          <li key={title} className="step" aria-current={n === current ? 'step' : undefined}>
            <span className="t-row-title step__num">{n}</span>
            <span className="step__label">
              <span className="t-control">{title}</span>
              <span className="t-ui">{state}</span>
            </span>
          </li>
        )
      })}
    </ol>
  )
}

function Heading({ title, subtitle, step }) {
  return (
    <header className="page-heading container">
      <h1 className="t-page">{title}</h1>
      <p className="t-control page-heading__sub">{subtitle}</p>
      <Steps current={step} />
    </header>
  )
}

// 필수 입력칸: 비어 있으면 진한 테두리와 안내 문구 (HF-PRD-09)
function RequiredField({ id, label, value, onChange, multiline, missing, placeholder, help }) {
  return (
    <Field id={id} label={label} multiline={multiline} value={value} onChange={onChange}
      className={missing ? 'field--missing' : undefined} placeholder={placeholder}
      aria-invalid={missing || undefined}
      help={missing ? `입력 필요 · ${label.replace(' · 필수', '')}를 적어주세요.` : help} />
  )
}

// 제품 사진: 올리면 바로 /assets 에 저장하고 id만 제품에 담는다.
function Photos({ ids, onChange, onError }) {
  const { project, brand } = useWorkspace()
  const input = useRef(null)
  const [busy, setBusy] = useState(false)
  const add = async (e) => {
    const files = [...e.target.files]
    e.target.value = ''
    if (!files.length) return
    setBusy(true)
    try {
      const added = []
      for (const file of files) added.push((await uploadPhoto(file, { projectId: project.id, brandId: brand?.id })).id)
      onChange([...ids, ...added])
    } catch (err) {
      onError(err.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="field">
      <p className="t-control">제품 사진 · 선택</p>
      {ids.length > 0 && (
        <div className="row">
          {ids.map((pid, i) => (
            <figure key={pid} className="photo photo--thumb">
              <img src={photoUrl(pid)} alt={i === 0 ? '대표 사진' : `상세 이미지 ${i}`} />
              <button type="button" className="icon-btn photo__remove" aria-label="사진 삭제"
                onClick={() => onChange(ids.filter((x) => x !== pid))}>
                <img src={closeIcon} width="24" height="24" alt="" />
              </button>
              <figcaption className="t-ui">{i === 0 ? '대표 사진' : '상세 이미지'}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <input ref={input} type="file" accept="image/png,image/jpeg,image/webp" multiple hidden onChange={add} />
      <div className="btn-row"><Button disabled={busy} onClick={() => input.current.click()}>{busy ? '올리는 중…' : '사진 추가'}</Button></div>
      <p className="t-ui">PNG·JPEG·WebP 사진을 올릴 수 있어요.</p>
    </div>
  )
}

function BasicStep({ f, set, setF, save, busy, onError }) {
  const names = { name: '제품명', intent: '제작 의도', material: '소재', process: '제작 과정' }
  const missing = Object.keys(names).filter((k) => !f[k].trim())
  const ok = missing.length === 0
  const { project } = useWorkspace()
  // HF-PRD-06 처음엔 안내 없이, 다음을 눌렀을 때 비어 있으면 HF-PRD-09 필수 입력 안내
  const [tried, setTried] = useState(false)
  const warn = tried && !ok
  return (
    <>
      <Heading step={1} title="제품의 기본 정보를 기록하세요"
        subtitle={`${project.name} · ${warn ? '입력할 항목을 확인해주세요.' : '내용을 입력하면 작성 중인 제품으로 보관해요.'}`} />
      <div className="viewport">
        <div className="container stack-32">
          <FormLayout aside={
            <>
              <div className="card card--muted">
                <p className="t-row-title">제품 등록</p>
                <p className="t-ui">1 / 3 · 기본 정보</p>
                <p className="t-control">다음 단계에서 컬러·크기별 옵션과 가격을 입력해요.</p>
                <div className="divider" />
                <p className="t-ui">{f.id ? '작성 중 · 저장됨' : '아직 저장 전'}</p>
                <p className="t-control">나중에 제품 목록에서 이어서 입력할 수 있어요.</p>
              </div>
              {warn && (
                <div className="card">
                  <p className="t-row-title">입력할 정보가 남아 있어요.</p>
                  <p className="t-control">{missing.map((k) => names[k]).join(' · ')}</p>
                  <p className="t-ui c-body">입력을 마치면 다음 단계로 이동할 수 있어요.</p>
                </div>
              )}
            </>
          }>
            <Photos ids={f.photo_ids} onChange={(ids) => setF({ ...f, photo_ids: ids })} onError={onError} />
            <RequiredField id="p-name" label="제품명 · 필수" value={f.name} onChange={set('name')} missing={tried && !f.name.trim()} />
            <RequiredField id="p-intent" multiline label="제작 의도 · 필수" value={f.intent} onChange={set('intent')}
              missing={tried && !f.intent.trim()} placeholder="제작 의도를 입력하세요." />
            <RequiredField id="p-material" label="소재 · 필수" value={f.material} onChange={set('material')} missing={tried && !f.material.trim()} />
            <RequiredField id="p-process" multiline label="제작 과정 · 필수" value={f.process} onChange={set('process')}
              missing={tried && !f.process.trim()} placeholder="제작 과정을 입력하세요."
              help="순서대로 정리하면 제작 계획에 활용할 수 있어요." />
          </FormLayout>
        </div>
      </div>
      <PinnedFooter note={warn ? `입력 필요 · ${missing.map((k) => names[k]).join('·')}` : f.id ? '작성 중 · 내용 저장됨' : ''}>
        <div className="btn-row btn-row--tight">
          <Button href={paths.products}>나가기</Button>
          <Button disabled={busy || !f.name.trim()} onClick={() => save('draft')}>임시 저장</Button>
          <Button tone="ink" disabled={busy} onClick={() => (ok ? save('draft', 2) : setTried(true))}>다음: 옵션·가격</Button>
        </div>
      </PinnedFooter>
    </>
  )
}

function OptionValue({ label, onRemove }) {
  return (
    <span className="option-value">
      <span className="t-control">{label}</span>
      <button type="button" className="icon-btn" aria-label={`${label} 삭제`} onClick={onRemove}>
        <img src={closeIcon} width="24" height="24" alt="" />
      </button>
    </span>
  )
}

function OptionDimension({ label, values, setValues, placeholder, addLabel }) {
  const [draft, setDraft] = useState('')
  const add = () => {
    const v = draft.trim()
    if (!v || values.includes(v)) return
    setValues([...values, v])
    setDraft('')
  }
  return (
    <div className="option-dim">
      <p className="t-control"><LabelText>{label}</LabelText></p>
      <div className="choice-row">
        {values.map((v) => <OptionValue key={v} label={v} onRemove={() => setValues(values.filter((x) => x !== v))} />)}
      </div>
      <div className="row">
        <input className="compact-input" aria-label={placeholder} placeholder={placeholder} value={draft} maxLength={100}
          onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} />
        <Button onClick={add}>{addLabel}</Button>
      </div>
    </div>
  )
}

function OptionStep({ f, setF, save, busy }) {
  const list = combos(f)
  const ok = f.colors.length && f.sizes.length && digits(f.cost) !== '' && digits(f.sale_price) !== ''
  return (
    <>
      <Heading step={2} title="컬러·크기별 옵션과 가격을 정리하세요"
        subtitle={`${f.name ? `${f.name} · ` : ''}기본 금액을 적용하고 필요한 옵션만 수정할 수 있어요.`} />
      <div className="viewport">
        <div className="container stack-32">
          <Section title="기본 가격">
            <div className="field-row">
              <Field id="p-cost" label="기본 제작원가 (원) · 필수" inputMode="numeric" value={comma(f.cost)}
                onChange={(e) => setF({ ...f, cost: digits(e.target.value) })} />
              <Field id="p-price" label="기본 판매가 (원) · 필수" inputMode="numeric" value={comma(f.sale_price)}
                onChange={(e) => setF({ ...f, sale_price: digits(e.target.value) })} />
              <ChoiceGroup label="가격 정보 기준 · 필수" help="제작 전이라면 예상 가격으로 기록할 수 있어요."
                options={['실제 기록', '예상값']} value={[f.price_estimated ? '예상값' : '실제 기록']}
                onChange={([v]) => setF({ ...f, price_estimated: v === '예상값' })} multiple={false} />
            </div>
          </Section>
          <Section title="옵션 구성">
            <div className="field-row">
              <OptionDimension label="컬러 · 필수" values={f.colors} setValues={(colors) => setF({ ...f, colors })} placeholder="컬러 이름 입력" addLabel="컬러 추가" />
              <OptionDimension label="크기·규격 · 필수" values={f.sizes} setValues={(sizes) => setF({ ...f, sizes })} placeholder="규격명·치수 입력" addLabel="크기·규격 추가" />
            </div>
            <p className="t-control">컬러 {f.colors.length}개 × 크기 {f.sizes.length}개 = 옵션 {f.colors.length * f.sizes.length}개 · 아래에서 조합과 가격을 확인하세요.</p>
            <p className="t-ui">값을 추가하면 조합이 생성됩니다.</p>
          </Section>
          <Section title="옵션별 판매가">
            <div className="table">
              <div className="table__head t-ui">
                <span className="table__grow">옵션</span>
                <span className="table__grow">판매가</span>
                <span style={{ width: 168 }}>금액 기준</span>
              </div>
              {list.map((o) => {
                const own = digits(f.prices[o.name]) !== ''
                return (
                  <div key={o.name} className="table__row table__row--input">
                    <span className="table__grow t-control">{o.name}</span>
                    <input className="table__grow compact-input" inputMode="numeric" aria-label={`${o.name} 판매가`}
                      placeholder={f.sale_price ? `${comma(f.sale_price)}원 (기본)` : '기본 판매가 적용'}
                      value={comma(f.prices[o.name])}
                      onChange={(e) => setF({ ...f, prices: { ...f.prices, [o.name]: digits(e.target.value) } })} />
                    <span className="t-ui" style={{ width: 168 }}>{own ? '개별 금액' : '기본 금액 적용'}</span>
                  </div>
                )
              })}
            </div>
            <p className="t-ui">비워 두면 기본 판매가를 적용해요. 제작원가는 제품 기본값 하나로 관리해요.</p>
          </Section>
        </div>
      </div>
      <PinnedFooter note={ok ? '다음 단계로 넘어가면 저장해요.' : '기본 가격과 컬러·크기를 입력해주세요.'}>
        <div className="btn-row btn-row--tight">
          <Button href={paths.products}>나가기</Button>
          <Button disabled={busy} onClick={() => save('draft', 1)}>이전: 기본 정보</Button>
          <Button tone="ink" disabled={!ok || busy} onClick={() => save('draft', 3)}>다음: 수량·확인</Button>
        </div>
      </PinnedFooter>
    </>
  )
}

function QuantityStep({ f, setF, save, busy }) {
  const list = combos(f)
  const q = (name) => f.qty[name] || { made: '', sold: '', min: '' }
  const update = (name, key) => (e) => setF({ ...f, qty: { ...f.qty, [name]: { ...q(name), [key]: digits(e.target.value) } } })
  const made = list.reduce((s, o) => s + (num(q(o.name).made) || 0), 0)
  const sold = list.reduce((s, o) => s + (num(q(o.name).sold) || 0), 0)
  const filled = list.every((o) => ['made', 'sold', 'min'].every((k) => digits(q(o.name)[k]) !== ''))
  const over = list.some((o) => (num(q(o.name).sold) || 0) > (num(q(o.name).made) || 0))
  const ok = f.quantity_date && filled && !over
  return (
    <>
      <Heading step={3} title="제작 수량과 판매량을 확인하세요"
        subtitle={`${f.name ? `${f.name} · ` : ''}실제 제작 수량과 현재까지 판매한 수량을 입력해주세요.`} />
      <div className="viewport">
        <div className="container stack-32">
          <div className="row row--top">
            <Field id="p-basis-date" type="date" label="기초 수량 기준일 · 필수" value={f.quantity_date} className="w-400"
              onChange={(e) => setF({ ...f, quantity_date: e.target.value })} />
            <p className="t-ui">이미 보유한 수량과 기존 누적 판매량을 등록합니다.<br />등록한 뒤에는 기초 수량과 기준일을 다시 바꿀 수 없어요.</p>
          </div>
          <div className="cols-3">
            <InfoCard title={`제작 수량 ${made}개`} body="실제로 제작한 수량" />
            <InfoCard title={`누적 판매량 ${sold}개`} body="현재까지 판매한 수량" />
            <InfoCard title={`현재 재고 ${made - sold}개`} body={`제작 수량 ${made} − 누적 판매량 ${sold}`} />
          </div>
          <Section title="옵션별 수량">
            <div className="table">
              <div className="table__head t-ui">
                <span style={{ width: 200 }}>옵션</span>
                <span className="table__grow">제작 수량</span>
                <span className="table__grow">누적 판매량</span>
                <span className="table__grow">현재 재고</span>
                <span className="table__grow">보충 기준</span>
              </div>
              {list.map((o) => (
                <div key={o.name} className="table__row table__row--input">
                  <span className="t-control" style={{ width: 200 }}>{o.name}</span>
                  <input className="table__grow compact-input" inputMode="numeric" aria-label={`${o.name} 제작 수량`} value={q(o.name).made} onChange={update(o.name, 'made')} />
                  <input className="table__grow compact-input" inputMode="numeric" aria-label={`${o.name} 누적 판매량`} value={q(o.name).sold} onChange={update(o.name, 'sold')} />
                  <output className="table__grow compact-input compact-input--readonly">{(num(q(o.name).made) || 0) - (num(q(o.name).sold) || 0)}</output>
                  <input className="table__grow compact-input" inputMode="numeric" aria-label={`${o.name} 보충 기준`} value={q(o.name).min} onChange={update(o.name, 'min')} />
                </div>
              ))}
            </div>
            {over && <p className="t-ui auth-field__error">누적 판매량이 제작 수량보다 많은 옵션이 있어요.</p>}
            <p className="t-ui">보충 기준은 재고가 줄었을 때 확인할 기준이에요.</p>
          </Section>
          <div className="card card--muted">
            <div className="status-row">
              <p className="t-row-title">등록할 정보 확인</p>
              <p className="t-ui" style={{ width: 180 }}>{ok ? '필수 정보 입력 완료' : '입력할 정보가 남아 있어요'}</p>
            </div>
            <p className="t-control">{f.photo_ids.length ? `사진 ${f.photo_ids.length}장` : "사진 없음(선택)"} · 제작 의도·소재·제작 과정 입력 완료<br />컬러·크기 {list.length}개 옵션 · 판매가·수량 {filled ? '입력 완료' : '입력 중'}</p>
            <p className="t-ui">등록 후 AI에서 제품을 확인하고 다음 작업을 선택할 수 있어요.</p>
          </div>
        </div>
      </div>
      <PinnedFooter note={ok ? '필수 정보 입력 완료 · 등록할 수 있어요.' : '기준일과 옵션별 수량을 입력해주세요.'}>
        <div className="btn-row btn-row--tight">
          <Button href={paths.products}>나가기</Button>
          <Button disabled={busy} onClick={() => save('draft', 2)}>이전: 옵션·가격</Button>
          <Button disabled={busy} onClick={() => save('draft')}>임시 저장</Button>
          <Button tone="ink" disabled={!ok || busy} onClick={() => save('registered')}>등록하고 AI로 이어가기</Button>
        </div>
      </PinnedFooter>
    </>
  )
}

function Form({ initial, step }) {
  const { project } = useWorkspace()
  const [f, setF] = useState(() => fromProduct(initial))
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })

  // nextStep이 있으면 그 단계로, registered면 AI 채팅으로 이동한다.
  const save = async (status, nextStep) => {
    setBusy(true)
    try {
      const body = toBody(f, status)
      const saved = f.id ? await updateProduct(project.id, f.id, body) : await createProduct(project.id, body)
      setF((prev) => ({ ...prev, id: saved.id, revision: saved.revision }))
      if (status === 'registered') go(paths.chat)
      else if (nextStep) go(`${paths.productNew}?step=${nextStep}&id=${saved.id}`)
      else { setToast('작성 중인 제품을 저장했어요.'); if (!f.id) go(`${paths.productNew}?step=${step}&id=${saved.id}`) }
    } catch (err) {
      setToast(err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 수정했어요. 새로고침 후 다시 저장해주세요.' : err.message)
    } finally {
      setBusy(false)
    }
  }

  const props = { f, setF, set, save, busy, onError: setToast }
  return (
    <>
      {step === '2' ? <OptionStep {...props} /> : step === '3' ? <QuantityStep {...props} /> : <BasicStep {...props} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </>
  )
}

export default function ProductNew({ step = '1', id }) {
  const { project } = useWorkspace()
  const res = useLoad(() => (id ? listProducts(project.id).then((l) => l.find((p) => p.id === id) || null) : Promise.resolve(null)), [id, project.id])
  return (
    <Shell section="products">
      {res.loading ? null : (
        <LoadState res={res}>
          <Form key={`${id}-${step}`} initial={res.data} step={step} />
        </LoadState>
      )}
    </Shell>
  )
}
