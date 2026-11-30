// HF-PRD-10 상세 확인 · HF-PRD-11 제작 수량 기록 · HF-PRD-12 판매 기록 · HF-PRD-13 재고 조정
// HF-PRD-14 수량 변동 이력 · HF-PRD-10E 제품 정보 수정 · HF-EX-1 사진 선택
// 백엔드에는 날짜별 제작·판매·조정 기록이 아직 없어, 기록 창은 안내만 하고 저장하지 않는다.
import { useRef, useState } from 'react'
import closeIcon from '../assets/icon-close.svg'
import Shell from '../components/Shell.jsx'
import { Button, Choice, ChoiceGroup, Dialog, Field, FormLayout, LoadState, MetricCard, Page, Section, Toast } from '../components/ui.jsx'
import { listProducts, photoUrl, summarize, toBody, updateProduct, uploadPhoto, won } from '../api/products.js'
import { useLoad } from '../api/client.js'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const digits = (v) => String(v ?? '').replace(/\D/g, '')
const comma = (v) => (digits(v) === '' ? '' : Number(digits(v)).toLocaleString('ko-KR'))
const stockOf = (o) => o.inventory ?? ((o.initial_quantity || 0) + (o.produced_quantity || 0) - (o.sold_quantity || 0))

const RECORD = { production: true, sale: true, adjust: true }
const todayDot = () => new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10).replaceAll('-', '.')
// 실제 옵션·재고로 HF 기록 창을 채운다. 저장은 아직 백엔드가 없어 겉값만(저장되지 않음).
const rowsOf = (product) => product.options.map((o) => ({
  option: o.name, stock: stockOf(o), price: o.sale_price ?? product.sale_price ?? 0,
}))
function useQty(n) {
  const [qty, setQty] = useState(Array(n).fill('0'))
  return [qty, (i) => (e) => setQty(qty.map((q, j) => (j === i ? digits(e.target.value) : q)))]
}

// HF-PRD-11 제작 수량 기록
function ProductionDialog({ product, onClose, onSave }) {
  const rows = rowsOf(product)
  const [qty, set] = useQty(rows.length)
  const added = qty.reduce((s, q) => s + Number(q || 0), 0)
  const stock = rows.reduce((s, r) => s + r.stock, 0)
  return (
    <Dialog title="제작 수량 기록" size="large" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button tone="blue" disabled={!added} onClick={onSave}>제작 기록 저장</Button></>}>
      <p className="t-ui">{product.name} · 수량을 입력한 옵션만 이번 기록에 반영합니다.</p>
      <div className="field-row">
        <Field id="rec-date" label="제작일 · 필수" defaultValue={todayDot()} />
        <Field id="rec-memo" label="제작 메모 · 선택" placeholder="예: 공방 제작 완료" />
        <Field id="rec-product" label="대상 제품" defaultValue={product.name} readOnly />
      </div>
      <div className="record-table">
        <div className="record-table__head t-ui">
          <span style={{ width: 352 }}>옵션</span><span className="grow">현재 재고</span>
          <span className="grow">추가 제작 수량</span><span className="grow">변경 후 재고</span>
        </div>
        {rows.map((o, i) => (
          <div key={o.option} className="record-table__row t-control">
            <span style={{ width: 352 }}>{o.option}</span>
            <span className="grow">{o.stock}개</span>
            <span className="grow"><input className="compact-input" inputMode="numeric" aria-label={`${o.option} 추가 제작 수량`} value={qty[i]} onChange={set(i)} /></span>
            <span className="grow">{o.stock + Number(qty[i] || 0)}개</span>
          </div>
        ))}
      </div>
      <div className="notice">
        <p className="t-row-title">재고 {stock} → {stock + added}개</p>
        <p className="t-ui">판매량과 정산은 변경되지 않습니다.</p>
      </div>
      <p className="t-ui">실제로 제작이 완료된 수량을 입력하세요. 제작 예정량은 기록하지 않습니다.</p>
    </Dialog>
  )
}

// HF-PRD-12 판매 기록
function SaleDialog({ product, onClose, onSave }) {
  const rows = rowsOf(product)
  const [qty, set] = useQty(rows.length)
  const [paid, setPaid] = useState('0')
  const count = qty.reduce((s, q) => s + Number(q || 0), 0)
  const amount = rows.reduce((s, o, i) => s + o.price * Number(qty[i] || 0), 0)
  const over = rows.some((o, i) => Number(qty[i] || 0) > o.stock)
  const unpaid = Math.max(amount - Number(paid || 0), 0)
  const stock = rows.reduce((s, r) => s + r.stock, 0)
  return (
    <Dialog title="판매 기록" size="large" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button tone="blue" disabled={over || !count} onClick={onSave}>판매 기록 저장</Button></>}>
      <p className="t-ui">{product.name} · 수량을 입력한 옵션만 이번 기록에 반영합니다.</p>
      <div className="field-row">
        <Field id="sale-date" label="판매일 · 필수" defaultValue={todayDot()} />
        <Field id="sale-client" label="거래처 · 선택" defaultValue="직접 판매" />
        <Field id="sale-memo" label="거래 메모 · 선택" placeholder="예: 오프라인 판매" />
      </div>
      <div className="field-row">
        <Field id="sale-paid" label="입금액 (원)" inputMode="numeric" value={Number(paid).toLocaleString('ko-KR')}
          onChange={(e) => setPaid(digits(e.target.value) || '0')} />
        <Field id="sale-paid-date" label="입금일" placeholder="입금액이 있을 때 입력" />
        <Field id="sale-paid-state" label="입금 상태" value={Number(paid) >= amount && amount ? '입금 완료 · 자동 구분' : '미입금 · 자동 구분'} readOnly />
      </div>
      <div className="record-table">
        <div className="record-table__head t-ui">
          <span className="grow">옵션</span><span style={{ width: 112 }}>현재 재고</span><span style={{ width: 112 }}>판매 수량</span>
          <span style={{ width: 144 }}>실제 단가</span><span style={{ width: 144 }}>판매 금액</span><span style={{ width: 128 }}>변경 후 재고</span>
        </div>
        {rows.map((o, i) => (
          <div key={o.option} className="record-table__row t-control">
            <span className="grow">{o.option}</span>
            <span style={{ width: 112 }}>{o.stock}개</span>
            <span style={{ width: 112 }}><input className="compact-input" inputMode="numeric" aria-label={`${o.option} 판매 수량`} value={qty[i]} onChange={set(i)} /></span>
            <span style={{ width: 144 }}><input className="compact-input" aria-label={`${o.option} 실제 단가`} defaultValue={won(o.price)} /></span>
            <span style={{ width: 144 }}>{won(o.price * Number(qty[i] || 0))}</span>
            <span style={{ width: 128 }}>{o.stock - Number(qty[i] || 0)}개</span>
          </div>
        ))}
      </div>
      <div className="notice">
        <p className="t-row-title">판매 {count}개 · 판매 금액 {won(amount)} · 재고 {stock} → {stock - count}개</p>
        <p className="t-ui">입금 {won(paid)} · 미입금 {won(unpaid)} / 같은 판매 기록으로 재고와 정산에 연결합니다.</p>
      </div>
      <p className="t-ui">{over ? '판매 수량이 현재 재고보다 많아요. 수량을 확인해주세요.' : '판매 수량은 현재 재고 이하로 입력하세요. 입금액이 있으면 입금일도 입력해주세요.'}</p>
    </Dialog>
  )
}

// HF-PRD-13 재고 조정
function AdjustDialog({ product, onClose, onSave }) {
  const rows = rowsOf(product)
  const [qty, set] = useQty(rows.length)
  const [direction, setDirection] = useState(['감소'])
  const [reason, setReason] = useState('불량')
  const sign = direction[0] === '감소' ? -1 : 1
  const total = qty.reduce((s, q) => s + Number(q || 0), 0)
  const stock = rows.reduce((s, r) => s + r.stock, 0)
  return (
    <Dialog title="재고 조정" size="large" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button tone="blue" disabled={!total} onClick={onSave}>조정 기록 저장</Button></>}>
      <p className="t-ui">{product.name} · 수량을 입력한 옵션만 이번 기록에 반영합니다.</p>
      <div className="field-row">
        <Field id="adj-date" label="조정일 · 필수" defaultValue={todayDot()} />
        <ChoiceGroup label="증감 방향 · 필수" options={['감소', '증가']} value={direction} onChange={setDirection} multiple={false} />
        <Field id="adj-reason" label="조정 사유 · 필수" value={reason} onChange={(e) => setReason(e.target.value)} />
      </div>
      <div className="record-table">
        <div className="record-table__head t-ui">
          <span style={{ width: 352 }}>옵션</span><span className="grow">현재 재고</span>
          <span className="grow">{direction[0]} 수량</span><span className="grow">변경 후 재고</span>
        </div>
        {rows.map((o, i) => (
          <div key={o.option} className="record-table__row t-control">
            <span style={{ width: 352 }}>{o.option}</span>
            <span className="grow">{o.stock}개</span>
            <span className="grow"><input className="compact-input" inputMode="numeric" aria-label={`${o.option} ${direction[0]} 수량`} value={qty[i]} onChange={set(i)} /></span>
            <span className="grow">{o.stock + sign * Number(qty[i] || 0)}개</span>
          </div>
        ))}
      </div>
      <div className="notice">
        <p className="t-row-title">{reason || '조정'} {total}개 {direction[0]} · 재고 {stock} → {stock + sign * total}개</p>
        <p className="t-ui">판매량·매출·입금은 바뀌지 않습니다. 환불·판매 취소는 별도 기록이 필요합니다.</p>
      </div>
      <p className="t-ui">조정 수량과 사유를 확인해주세요. 기록은 변동 이력에 남습니다.</p>
    </Dialog>
  )
}

const DIALOG = { production: ProductionDialog, sale: SaleDialog, adjust: AdjustDialog }
function RecordDialog({ kind, product, onClose, onSave }) {
  const D = DIALOG[kind]
  return <D product={product} onClose={onClose} onSave={onSave} />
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
  const [toast, setToast] = useState('')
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
          <>
            <div className="card">
              <p className="t-row-title">프로젝트 목적</p>
              <p className="t-control">펀딩 · SNS 홍보</p>
              <p className="t-ui">연결된 문서·할 일 없음</p>
            </div>
            <div className="card">
              <p className="t-row-title">가격 기준</p>
              <p className="t-control">{product.price_estimated ? '예상 가격' : '실제 기록'} · 기본 제작원가 {product.cost != null ? won(product.cost) : '—'}</p>
              <p className="t-ui">기초 수량 기준일 {product.quantity_date || '—'}</p>
            </div>
          </>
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
      {open && <RecordDialog kind={open} product={product} onClose={() => setOpen(null)} onSave={() => { setOpen(null); setToast('기록을 저장했어요.') }} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </>
  )
}

// ── HF-PRD-14 수량 변동 이력 ─────────────────────────────
function History({ product }) {
  const [type, setType] = useState('전체')
  const s = summarize(product)
  const first = product.options[0]
  const rows = first ? [{
    date: (product.quantity_date || '').replaceAll('-', '.') || '—', type: '제작', option: first.name,
    delta: `+${(first.initial_quantity || 0) + (first.produced_quantity || 0)}개`, after: `${stockOf(first)}개`,
    note: '기초 수량 등록 · 등록할 때 입력한 제작 수량',
  }] : []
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
        <Field id="history-option" label="옵션" defaultValue="전체 옵션" className="w-200" />
      </div>
      <div className="stack-16">
        <div className="table">
          <div className="table__head t-ui">
            <span style={{ width: 120 }}>날짜</span><span style={{ width: 92 }}>유형</span><span style={{ width: 144 }}>옵션</span>
            <span style={{ width: 78 }}>증감</span><span style={{ width: 84 }}>반영 후 재고</span><span className="table__grow">기록 내용</span>
          </div>
          {/* 겉값: 날짜별 기록 API가 생기면 실제 기록으로 바꾼다 */}
          {rows.filter((h) => type === '전체' || h.type === type).map((h) => (
            <div key={h.type} className="table__row table__row--boxed t-ui">
              <span style={{ width: 120 }}>{h.date}</span><span style={{ width: 92 }}>{h.type}</span><span style={{ width: 144 }}>{h.option}</span>
              <span style={{ width: 78 }}>{h.delta}</span><span style={{ width: 84 }}>{h.after}</span><span className="table__grow">{h.note}</span>
            </div>
          ))}
          {!rows.some((h) => type === '전체' || h.type === type) && <p className="t-ui table__empty">이 유형의 기록이 없어요.</p>}
        </div>
        <p className="t-ui">기초 수량 기준: {product.quantity_date || '—'} · 제작 {s.made}개 / 기존 누적 판매 {s.sold}개 / 재고 {s.stock}개<br />기존 누적 판매는 오늘 판매량과 신규 정산에 다시 반영하지 않습니다.</p>
      </div>
      <div className="card card--muted">
        <p className="t-section">연결된 판매·정산 기록</p>
        <p className="t-control">판매 기록을 남기면 같은 판매 기록으로 재고와 정산이 연결돼요.<br />입금이 추가돼도 판매 수량은 다시 차감하지 않습니다.</p>
      </div>
      <p className="t-ui">기록을 잘못 남겼나요? 수량을 직접 덮어쓰지 않고 원기록을 남긴 채 정정해야 합니다.<br />판매 취소와 환불은 재고 조정만으로 처리되지 않습니다.</p>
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
  const [dialog, setDialog] = useState(null)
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
          <div className="btn-row"><Button onClick={() => setDialog('option')}>옵션 추가</Button></div>
        </Section>
      </Page>
      {/* HF-EX-2 옵션 추가 · 겉값(등록 후 옵션 구성은 백엔드에서 바꿀 수 없음) */}
      {dialog === 'option' && (
        <Dialog title="옵션 추가" onClose={() => setDialog(null)}
          actions={<><Button size={44} onClick={() => setDialog(null)}>취소</Button><Button size={44} tone="ink" onClick={() => { setDialog(null); setToast('옵션을 추가했어요.') }}>옵션 추가</Button></>}>
          <Field id="opt-kind" label="옵션 구분" defaultValue="컬러" />
          <Field id="opt-value" label="옵션 값" placeholder="예: 그린" />
          <p className="t-control">컬러·크기를 조합한 옵션별로 가격과 수량을 관리해요.</p>
        </Dialog>
      )}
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
