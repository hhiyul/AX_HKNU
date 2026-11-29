// HF-PRD-10 상세 확인 · HF-PRD-11 제작 수량 기록 · HF-PRD-12 판매 기록 · HF-PRD-13 재고 조정
// HF-PRD-14 수량 변동 이력 · HF-PRD-10E 제품 정보 수정 · HF-EX-1 사진 선택
// 백엔드에는 날짜별 제작·판매·조정 기록이 아직 없어, 기록 창은 안내만 하고 저장하지 않는다.
import { useRef, useState } from 'react'
import closeIcon from '../assets/icon-close.svg'
import Shell from '../components/Shell.jsx'
import { Button, Choice, Dialog, Field, FormLayout, LoadState, MetricCard, Page, Section, Toast } from '../components/ui.jsx'
import { listProducts, photoUrl, summarize, toBody, updateProduct, uploadPhoto, won } from '../api/products.js'
import { useLoad } from '../api/client.js'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const digits = (v) => String(v ?? '').replace(/\D/g, '')
const comma = (v) => (digits(v) === '' ? '' : Number(digits(v)).toLocaleString('ko-KR'))
const stockOf = (o) => o.inventory ?? ((o.initial_quantity || 0) + (o.produced_quantity || 0) - (o.sold_quantity || 0))

const RECORD = {
  production: ['제작 수량 기록', '제작 수량'],
  sale: ['판매 기록', '판매 수량'],
  adjust: ['재고 조정', '조정 수량'],
}

// 기록 창: 화면 구성은 HF와 같게 두고, 저장은 백엔드 기능이 생기면 연결한다.
function RecordDialog({ kind, product, onClose }) {
  const [title, qtyLabel] = RECORD[kind]
  return (
    <Dialog title={title} size="large" onClose={onClose}
      actions={<><Button onClick={onClose}>닫기</Button><Button tone="blue" disabled>{title} 저장</Button></>}>
      <p className="t-ui">{product.name} · 수량을 입력한 옵션만 이번 기록에 반영합니다.</p>
      <div className="record-table">
        <div className="record-table__head t-ui">
          <span style={{ width: 352 }}>옵션</span><span className="grow">현재 재고</span><span className="grow">{qtyLabel}</span>
        </div>
        {product.options.map((o) => (
          <div key={o.name} className="record-table__row t-control">
            <span style={{ width: 352 }}>{o.name}</span>
            <span className="grow">{stockOf(o)}개</span>
            <span className="grow"><input className="compact-input" inputMode="numeric" aria-label={`${o.name} ${qtyLabel}`} disabled /></span>
          </div>
        ))}
      </div>
      <div className="notice">
        <p className="t-row-title">날짜별 {title}은 아직 저장할 수 없어요.</p>
        <p className="t-ui">백엔드에 기록 기능이 생기면 이 창에서 바로 저장하고, 재고와 정산에 반영돼요.</p>
      </div>
    </Dialog>
  )
}

function OptionTable({ options }) {
  return (
    <div className="table">
      <div className="table__head t-ui">
        <span style={{ width: 200 }}>옵션</span><span className="table__grow">제작 수량</span>
        <span className="table__grow">누적 판매량</span><span className="table__grow">현재 재고</span><span className="table__grow">보충 기준</span>
      </div>
      {options.map((o) => (
        <div key={o.name} className="table__row table__row--input">
          <span className="t-control" style={{ width: 200 }}>{o.name}</span>
          {[(o.initial_quantity || 0) + (o.produced_quantity || 0), o.sold_quantity ?? 0, stockOf(o), o.replenishment_threshold ?? '—'].map((v, i) => (
            <output key={i} className="table__grow compact-input compact-input--readonly">{v}</output>
          ))}
        </div>
      ))}
    </div>
  )
}

function PriceTable({ product }) {
  return (
    <div className="table">
      <div className="table__head t-ui">
        <span className="table__grow">옵션</span><span className="table__grow">판매가</span><span style={{ width: 168 }}>금액 기준</span>
      </div>
      {product.options.map((o) => (
        <div key={o.name} className="table__row table__row--input">
          <span className="table__grow t-control">{o.name}</span>
          <output className="table__grow compact-input">{won(o.sale_price ?? product.sale_price)}</output>
          <span className="t-ui" style={{ width: 168 }}>{o.sale_price == null ? '기본 금액 적용' : '개별 금액'}</span>
        </div>
      ))}
    </div>
  )
}

function Gallery({ ids, size = 240 }) {
  if (!ids?.length) return <p className="t-ui c-body">등록한 사진이 없어요.</p>
  return (
    <div className="row row--top">
      {ids.map((pid, i) => (
        <figure key={pid} className="photo photo--thumb" style={{ width: size }}>
          <img src={photoUrl(pid)} alt={i === 0 ? '대표 사진' : '상세 이미지'} style={{ width: size, height: size }} />
          <figcaption className="t-ui">{i === 0 ? '대표 사진' : '상세 이미지'}</figcaption>
        </figure>
      ))}
    </div>
  )
}

// ── HF-PRD-10 상세 ───────────────────────────────
function Detail({ product, dialog }) {
  const { brand, project } = useWorkspace()
  const [open, setOpen] = useState(RECORD[dialog] ? dialog : null)
  const s = summarize(product)
  const colors = [...new Set(product.options.map((o) => o.color).filter(Boolean))]
  const sizes = [...new Set(product.options.map((o) => o.size).filter(Boolean))]
  const draft = product.status === 'draft'

  return (
    <>
      <Page title={s.name} subtitle={`${brand?.name} · ${project.name} · ${draft ? '작성 중' : '등록 완료'}`}
        footer={{
          note: '수량 변경은 제작·판매·재고 조정으로 기록합니다.',
          children: (
            <div className="btn-row btn-row--tight">
              <Button href={paths.products}>제품 목록</Button>
              {draft
                ? <Button href={`${paths.productNew}?id=${product.id}`}>이어서 입력</Button>
                : <Button href={paths.productEdit(product.id)}>제품 정보 수정</Button>}
              <Button href={paths.chat}>AI에서 활용하기</Button>
            </div>
          ),
        }}>
        <div className="stack-16">
          <div className="cols-3">
            <MetricCard label="오늘 판매량" value="—" note="날짜별 판매 기록이 생기면 집계" />
            <MetricCard label="누적 판매량" value={`${s.sold}개`} note="옵션별 누적 판매량 합계" />
            <MetricCard label="현재 재고" value={`${s.stock}개`} note={`제작 ${s.made} − 판매 ${s.sold}`} />
          </div>
          {s.low.length > 0 && (
            <div className="notice">
              <p className="t-heading">재고를 보충해 주세요</p>
              <p className="t-control">{s.low.map((o) => `${o.name} 재고 ${stockOf(o)}개 · 보충 기준 ${o.replenishment_threshold}개`).join(' / ')}</p>
            </div>
          )}
          {!draft && (
            <div className="btn-row">
              <Button onClick={() => setOpen('production')}>제작 수량 기록</Button>
              <Button tone="ink" onClick={() => setOpen('sale')}>판매 기록</Button>
              <Button onClick={() => setOpen('adjust')}>재고 조정</Button>
              <Button href={paths.productHistory(product.id)}>변동 이력 보기</Button>
            </div>
          )}
        </div>
        {product.options.length > 0 && <Section title="옵션별 수량"><OptionTable options={product.options} /></Section>}
        <FormLayout aside={
          <div className="card">
            <p className="t-row-title">가격 기준</p>
            <p className="t-control">{product.price_estimated ? '예상 가격' : '실제 기록'} · 기본 제작원가 {product.cost != null ? won(product.cost) : '—'}</p>
            <p className="t-ui">기초 수량 기준일 {product.quantity_date || '—'}</p>
          </div>
        }>
          <Gallery ids={product.photo_ids} />
          <Section title="제품 정보">
            {[
              ['제작 의도', product.intent],
              ['소재', product.material],
              ['제작 과정', product.process],
              ['컬러·크기', [colors.join('·'), sizes.join(', ')].filter(Boolean).join(' / ')],
            ].map(([k, v]) => <p key={k} className="t-control">{k}<br />{v || '—'}</p>)}
          </Section>
        </FormLayout>
        {product.options.length > 0 && <Section title="옵션별 가격"><PriceTable product={product} /></Section>}
      </Page>
      {open && <RecordDialog kind={open} product={product} onClose={() => setOpen(null)} />}
    </>
  )
}

// ── HF-PRD-14 수량 변동 이력 ─────────────────────────────
function History({ product }) {
  const [type, setType] = useState('전체')
  const s = summarize(product)
  return (
    <Page title={`${s.name} · 변동 이력`} subtitle="수량이 바뀐 근거와 연결된 판매·정산 기록을 확인하세요."
      footer={{
        note: '수량 변동 이력 · 같은 제품의 기록',
        children: (
          <div className="btn-row btn-row--tight">
            <Button href={paths.product(product.id)}>제품 정보로 돌아가기</Button>
            <Button href={paths.home}>프로젝트 홈</Button>
          </div>
        ),
      }}>
      <div className="cols-3">
        <MetricCard label="오늘 판매량" value="—" note="판매일 기준" />
        <MetricCard label="누적 판매량" value={`${s.sold}개`} note="옵션별 합계" />
        <MetricCard label="현재 재고" value={`${s.stock}개`} note="제작 − 판매" />
      </div>
      <div className="choice-row choice-row--bar choice-row--end">
        {['전체', '제작', '판매', '조정'].map((t) => <Choice key={t} selected={type === t} onClick={() => setType(t)}>{t}</Choice>)}
      </div>
      <div className="stack-16">
        <div className="table">
          <div className="table__head t-ui">
            <span style={{ width: 120 }}>날짜</span><span style={{ width: 92 }}>유형</span><span style={{ width: 144 }}>옵션</span>
            <span style={{ width: 78 }}>증감</span><span style={{ width: 84 }}>반영 후 재고</span><span className="table__grow">기록 내용</span>
          </div>
          <p className="t-ui table__empty">아직 기록이 없어요. 날짜별 제작·판매·조정 기록은 준비 중이에요.</p>
        </div>
        <p className="t-ui">기초 수량 기준: {product.quantity_date || '—'} · 제작 {s.made}개 / 기존 누적 판매 {s.sold}개 / 재고 {s.stock}개</p>
      </div>
    </Page>
  )
}

// ── HF-PRD-10E 제품 정보 수정 ─────────────
// 등록 후에는 옵션 구성·수량을 바꿀 수 없어(백엔드 규칙) 설명·사진·가격만 고친다.
function Edit({ product, onSaved }) {
  const { project, brand } = useWorkspace()
  const [f, setF] = useState({
    name: product.name || '', material: product.material || '', intent: product.intent || '', process: product.process || '',
    cost: product.cost ?? '', sale_price: product.sale_price ?? '', price_estimated: !!product.price_estimated,
    photo_ids: product.photo_ids || [],
  })
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const input = useRef(null)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const ok = f.name.trim() && f.material.trim() && f.intent.trim() && f.process.trim()

  const addPhotos = async (e) => {
    const files = [...e.target.files]
    e.target.value = ''
    setBusy(true)
    try {
      const ids = []
      for (const file of files) ids.push((await uploadPhoto(file, { projectId: project.id, brandId: brand?.id })).id)
      setF((cur) => ({ ...cur, photo_ids: [...cur.photo_ids, ...ids] }))
    } catch (err) { setToast(err.message) } finally { setBusy(false) }
  }

  const save = async () => {
    setBusy(true)
    try {
      const body = toBody(product, {
        name: f.name.trim(), material: f.material.trim(), intent: f.intent.trim(), process: f.process.trim(),
        cost: digits(f.cost) === '' ? null : Number(digits(f.cost)),
        sale_price: digits(f.sale_price) === '' ? null : Number(digits(f.sale_price)),
        price_estimated: f.price_estimated, photo_ids: f.photo_ids,
      })
      onSaved(await updateProduct(project.id, product.id, body))
      go(paths.product(product.id))
    } catch (err) {
      setBusy(false)
      setToast(err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 수정했어요. 새로고침 후 다시 저장해주세요.' : err.message)
    }
  }

  return (
    <>
      <Page title={`${product.name} · 제품 정보 수정`} subtitle="설명·사진·가격을 수정합니다. 재고 수량은 개별 기록으로 관리합니다."
        footer={{
          note: '기존 제품 정보를 수정합니다. 옵션 구성과 수량은 유지됩니다.',
          children: (
            <div className="btn-row btn-row--tight">
              <Button href={paths.product(product.id)}>취소</Button>
              <Button tone="blue" disabled={!ok || busy} onClick={save}>변경 사항 저장</Button>
            </div>
          ),
        }}>
        <Section title="제품 기본 정보">
          <div className="field-row">
            <Field id="edit-name" label="제품명 · 필수" value={f.name} onChange={set('name')} />
            <Field id="edit-material" label="소재 · 필수" value={f.material} onChange={set('material')} />
          </div>
          <Field id="edit-intent" multiline label="제작 의도 · 필수" value={f.intent} onChange={set('intent')} />
          <Field id="edit-process" label="제작 과정 · 필수" value={f.process} onChange={set('process')} />
          <div className="row row--top">
            {f.photo_ids.map((pid) => (
              <figure key={pid} className="photo photo--thumb">
                <img src={photoUrl(pid)} alt="제품 사진" />
                <button type="button" className="icon-btn photo__remove" aria-label="사진 삭제"
                  onClick={() => setF({ ...f, photo_ids: f.photo_ids.filter((x) => x !== pid) })}>
                  <img src={closeIcon} width="24" height="24" alt="" />
                </button>
              </figure>
            ))}
            <input ref={input} type="file" accept="image/png,image/jpeg,image/webp" multiple hidden onChange={addPhotos} />
            <Button disabled={busy} onClick={() => input.current.click()}>사진 추가</Button>
          </div>
        </Section>
        <Section title="기본 가격">
          <div className="field-row">
            <Field id="edit-cost" label="기본 제작원가 (원)" inputMode="numeric" value={comma(f.cost)} onChange={(e) => setF({ ...f, cost: digits(e.target.value) })} />
            <Field id="edit-price" label="기본 판매가 (원)" inputMode="numeric" value={comma(f.sale_price)} onChange={(e) => setF({ ...f, sale_price: digits(e.target.value) })} />
          </div>
          <p className="t-ui">기본 판매가를 바꾸면 기본 금액 적용 옵션의 판매가가 함께 바뀌어요.</p>
          <div className="choice-row">
            {['실제 기록', '예상 가격'].map((b) => (
              <Choice key={b} selected={(b === '예상 가격') === f.price_estimated} onClick={() => setF({ ...f, price_estimated: b === '예상 가격' })}>{b}</Choice>
            ))}
          </div>
        </Section>
      </Page>
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </>
  )
}

export default function ProductDetail({ id, view, dialog }) {
  const { project } = useWorkspace()
  const res = useLoad(() => listProducts(project.id).then((l) => l.find((p) => p.id === id) || null), [id, project.id])
  const product = res.data
  return (
    <Shell section="products">
      <LoadState res={res}>
        {!res.loading && !product ? (
          <Page title="제품을 찾을 수 없어요" subtitle="삭제됐거나 다른 프로젝트의 제품이에요."
            actions={<Button href={paths.products}>제품 목록</Button>} />
        ) : product && (
          view === 'history' ? <History product={product} />
            : view === 'edit' ? <Edit product={product} onSaved={res.setData} />
              : <Detail product={product} dialog={dialog} />
        )}
      </LoadState>
    </Shell>
  )
}
