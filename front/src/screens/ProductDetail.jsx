// HF-PRD-10 상세 확인 · HF-PRD-11 제작 수량 기록 · HF-PRD-12 판매 기록 · HF-PRD-13 재고 조정
// HF-PRD-14 수량 변동 이력 · HF-PRD-10E 제품 정보 수정 · HF-EX-1 사진 선택 · HF-EX-2 옵션 추가
// 기록은 /projects/{id}/products/{id}/records 로 남기고(재고가 함께 바뀜), 이력은 /stock-records 에서 읽는다.
// 판매 기록의 입금은 정산 수입 내역으로 이어진다. 기록은 고치지 않고 반대 방향 재고 조정으로 정정한다.
import { useRef, useState } from 'react'
import closeIcon from '../assets/icon-close.svg'
import Shell from '../components/Shell.jsx'
import { Button, Choice, ChoiceGroup, Dialog, Field, FormLayout, LoadState, MetricCard, Page, Section, Toast } from '../components/ui.jsx'
import {
  createRecord, listProducts, listRecords, madeOf, photoUrl, soldOf, stockOf, summarize, toBody, updateProduct, uploadPhoto, won,
} from '../api/products.js'
import { listContacts } from '../api/library.js'
import { today } from '../api/tasks.js'
import { useLoad } from '../api/client.js'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const digits = (v) => String(v ?? '').replace(/\D/g, '')
const comma = (v) => (digits(v) === '' ? '' : Number(digits(v)).toLocaleString('ko-KR'))
const dotted = (iso) => (iso || '').replaceAll('-', '.')

const RECORD = { production: true, sale: true, adjust: true }
const TYPE_LABEL = { production: '제작', sale: '판매', adjust: '조정' }
const rowsOf = (product) => product.options.map((o, index) => ({
  index, option: o.name, stock: stockOf(o), price: o.sale_price ?? product.sale_price ?? 0,
}))
function useQty(n) {
  const [qty, setQty] = useState(Array(n).fill('0'))
  return [qty, (i) => (e) => setQty(qty.map((q, j) => (j === i ? digits(e.target.value) : q)))]
}
const linesOf = (qty, extra = () => ({})) => qty
  .map((q, i) => ({ option_index: i, quantity: Number(q || 0), ...extra(i) }))
  .filter((l) => l.quantity > 0)

// 기록 창 공통: 저장 중 잠금, 실패하면 입력값을 그대로 두고 오류를 보여준다.
function useSubmit(onSave) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const submit = async (body) => {
    setBusy(true)
    setError('')
    try {
      await onSave(body)
    } catch (err) {
      setBusy(false)
      setError(err.code === 'STOCK_CHANGED' ? '그 사이 재고가 바뀌었어요. 창을 닫고 다시 기록해주세요.' : err.message)
    }
  }
  return { busy, error, submit }
}

function Hint({ error, warn, children }) {
  return <p className={`t-ui${error || warn ? ' c-warning' : ''}`} role={error ? 'alert' : undefined}>{error || children}</p>
}

// HF-PRD-11 제작 수량 기록
function ProductionDialog({ product, onClose, onSave }) {
  const rows = rowsOf(product)
  const [qty, set] = useQty(rows.length)
  const [date, setDate] = useState(today())
  const [note, setNote] = useState('')
  const { busy, error, submit } = useSubmit(onSave)
  const added = qty.reduce((s, q) => s + Number(q || 0), 0)
  const stock = rows.reduce((s, r) => s + r.stock, 0)
  return (
    <Dialog title="제작 수량 기록" size="large" onClose={busy ? undefined : onClose}
      actions={<><Button onClick={onClose} disabled={busy}>취소</Button><Button tone="blue" disabled={!added || !date || busy}
        onClick={() => submit({ type: 'production', date, note: note.trim(), lines: linesOf(qty) })}>제작 기록 저장</Button></>}>
      <p className="t-ui">{product.name} · 수량을 입력한 옵션만 이번 기록에 반영합니다.</p>
      <div className="field-row">
        <Field id="rec-date" type="date" label="제작일 · 필수" value={date} onChange={(e) => setDate(e.target.value)} />
        <Field id="rec-memo" label="제작 메모 · 선택" placeholder="예: 공방 제작 완료" value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} />
        <Field id="rec-product" label="대상 제품" defaultValue={product.name} readOnly />
      </div>
      <div className="record-table">
        <div className="record-table__head t-ui">
          <span style={{ width: 352 }}>옵션</span><span className="grow">현재 재고</span>
          <span className="grow">추가 제작 수량</span><span className="grow">변경 후 재고</span>
        </div>
        {rows.map((o, i) => (
          <div key={o.index} className="record-table__row t-control">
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
      <Hint error={error}>실제로 제작이 완료된 수량을 입력하세요. 제작 예정량은 기록하지 않습니다.</Hint>
    </Dialog>
  )
}

// HF-PRD-12 판매 기록
function SaleDialog({ product, onClose, onSave }) {
  const { project } = useWorkspace()
  const contacts = useLoad(() => listContacts(project.id), [project.id])
  const rows = rowsOf(product)
  const [qty, set] = useQty(rows.length)
  const [prices, setPrices] = useState(rows.map((r) => String(r.price)))
  const [date, setDate] = useState(today())
  const [contactId, setContactId] = useState('')
  const [contactName, setContactName] = useState('직접 판매')
  const [note, setNote] = useState('')
  const [paid, setPaid] = useState('0')
  const [paidDate, setPaidDate] = useState(today())
  const { busy, error, submit } = useSubmit(onSave)
  const price = (i) => Number(prices[i] || 0)
  const count = qty.reduce((s, q) => s + Number(q || 0), 0)
  const amount = rows.reduce((s, o, i) => s + price(i) * Number(qty[i] || 0), 0)
  const over = rows.some((o, i) => Number(qty[i] || 0) > o.stock)
  const overpaid = Number(paid || 0) > amount
  const unpaid = Math.max(amount - Number(paid || 0), 0)
  const stock = rows.reduce((s, r) => s + r.stock, 0)
  const ok = count && !over && !overpaid && date && (!Number(paid) || paidDate)
  const save = () => submit({
    type: 'sale', date, note: note.trim(),
    contact_id: contactId || null, contact_name: contactId ? '' : contactName.trim(),
    paid_amount: Number(paid || 0), paid_date: Number(paid) ? paidDate : null,
    lines: linesOf(qty, (i) => ({ unit_price: price(i) })),
  })
  return (
    <Dialog title="판매 기록" size="large" onClose={busy ? undefined : onClose}
      actions={<><Button onClick={onClose} disabled={busy}>취소</Button><Button tone="blue" disabled={!ok || busy} onClick={save}>판매 기록 저장</Button></>}>
      <p className="t-ui">{product.name} · 수량을 입력한 옵션만 이번 기록에 반영합니다.</p>
      <div className="field-row">
        <Field id="sale-date" type="date" label="판매일 · 필수" value={date} onChange={(e) => setDate(e.target.value)} />
        <div className="field">
          <label className="t-control" htmlFor="sale-contact">거래처 · 선택</label>
          <select id="sale-contact" className="field__input field__input--line" value={contactId} onChange={(e) => setContactId(e.target.value)}>
            <option value="">직접 입력</option>
            {(contacts.data || []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        {!contactId && <Field id="sale-client" label="판매처" value={contactName} maxLength={200} onChange={(e) => setContactName(e.target.value)} />}
        <Field id="sale-memo" label="거래 메모 · 선택" placeholder="예: 오프라인 판매" value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} />
      </div>
      <div className="field-row">
        <Field id="sale-paid" label="입금액 (원)" inputMode="numeric" value={Number(paid || 0).toLocaleString('ko-KR')}
          onChange={(e) => setPaid(digits(e.target.value) || '0')} />
        <Field id="sale-paid-date" type="date" label="입금일" value={paidDate} onChange={(e) => setPaidDate(e.target.value)} />
        <Field id="sale-paid-state" label="입금 상태" value={Number(paid) >= amount && amount ? '입금 완료 · 자동 구분' : '미입금 · 자동 구분'} readOnly />
      </div>
      <div className="record-table">
        <div className="record-table__head t-ui">
          <span className="grow">옵션</span><span style={{ width: 112 }}>현재 재고</span><span style={{ width: 112 }}>판매 수량</span>
          <span style={{ width: 144 }}>실제 단가</span><span style={{ width: 144 }}>판매 금액</span><span style={{ width: 128 }}>변경 후 재고</span>
        </div>
        {rows.map((o, i) => (
          <div key={o.index} className="record-table__row t-control">
            <span className="grow">{o.option}</span>
            <span style={{ width: 112 }}>{o.stock}개</span>
            <span style={{ width: 112 }}><input className="compact-input" inputMode="numeric" aria-label={`${o.option} 판매 수량`} value={qty[i]} onChange={set(i)} /></span>
            <span style={{ width: 144 }}><input className="compact-input" inputMode="numeric" aria-label={`${o.option} 실제 단가`} value={comma(prices[i])}
              onChange={(e) => setPrices(prices.map((p, j) => (j === i ? digits(e.target.value) : p)))} /></span>
            <span style={{ width: 144 }}>{won(price(i) * Number(qty[i] || 0))}</span>
            <span style={{ width: 128 }}>{o.stock - Number(qty[i] || 0)}개</span>
          </div>
        ))}
      </div>
      <div className="notice">
        <p className="t-row-title">판매 {count}개 · 판매 금액 {won(amount)} · 재고 {stock} → {stock - count}개</p>
        <p className="t-ui">입금 {won(paid)} · 미입금 {won(unpaid)} / 같은 판매 기록으로 재고와 정산에 연결합니다.</p>
      </div>
      <Hint error={error} warn={over || overpaid}>
        {over ? '판매 수량이 현재 재고보다 많아요. 수량을 확인해주세요.'
          : overpaid ? '입금액이 판매 금액보다 많아요.'
            : '판매 수량은 현재 재고 이하로 입력하세요. 입금액이 있으면 입금일도 입력해주세요.'}
      </Hint>
    </Dialog>
  )
}

// HF-PRD-13 재고 조정
function AdjustDialog({ product, onClose, onSave }) {
  const rows = rowsOf(product)
  const [qty, set] = useQty(rows.length)
  const [direction, setDirection] = useState(['감소'])
  const [reason, setReason] = useState('불량')
  const [date, setDate] = useState(today())
  const { busy, error, submit } = useSubmit(onSave)
  const sign = direction[0] === '감소' ? -1 : 1
  const total = qty.reduce((s, q) => s + Number(q || 0), 0)
  const stock = rows.reduce((s, r) => s + r.stock, 0)
  const under = sign < 0 && rows.some((o, i) => Number(qty[i] || 0) > o.stock)
  return (
    <Dialog title="재고 조정" size="large" onClose={busy ? undefined : onClose}
      actions={<><Button onClick={onClose} disabled={busy}>취소</Button><Button tone="blue" disabled={!total || !reason.trim() || !date || under || busy}
        onClick={() => submit({ type: 'adjust', date, direction: sign < 0 ? 'decrease' : 'increase', reason: reason.trim(), lines: linesOf(qty) })}>조정 기록 저장</Button></>}>
      <p className="t-ui">{product.name} · 수량을 입력한 옵션만 이번 기록에 반영합니다.</p>
      <div className="field-row">
        <Field id="adj-date" type="date" label="조정일 · 필수" value={date} onChange={(e) => setDate(e.target.value)} />
        <ChoiceGroup label="증감 방향 · 필수" options={['감소', '증가']} value={direction} onChange={setDirection} multiple={false} />
        <Field id="adj-reason" label="조정 사유 · 필수" value={reason} maxLength={200} onChange={(e) => setReason(e.target.value)} />
      </div>
      <div className="record-table">
        <div className="record-table__head t-ui">
          <span style={{ width: 352 }}>옵션</span><span className="grow">현재 재고</span>
          <span className="grow">{direction[0]} 수량</span><span className="grow">변경 후 재고</span>
        </div>
        {rows.map((o, i) => (
          <div key={o.index} className="record-table__row t-control">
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
      <Hint error={error} warn={under}>{under ? '현재 재고보다 많이 줄일 수 없어요.' : '조정 수량과 사유를 확인해주세요. 기록은 변동 이력에 남습니다.'}</Hint>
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
      {options.map((o, n) => (
        <div key={n} className="table__row table__row--input">
          <span className="t-control" style={{ width: 200 }}>{o.name}</span>
          {[madeOf(o), soldOf(o), stockOf(o), o.replenishment_threshold ?? '—'].map((v, i) => (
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
      {product.options.map((o, n) => (
        <div key={n} className="table__row table__row--input">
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
// 오늘(한국 날짜) 판매 기록의 판매 수량 합
const soldToday = (records) => records.filter((r) => r.type === 'sale' && r.date === today())
  .reduce((n, r) => n + r.lines.reduce((m, l) => m + l.quantity, 0), 0)

function Detail({ product, dialog, onSaved }) {
  const { brand, project } = useWorkspace()
  const [open, setOpen] = useState(RECORD[dialog] ? dialog : null)
  const [toast, setToast] = useState('')
  const records = useLoad(() => listRecords(project.id, product.id), [project.id, product.id])
  const s = summarize(product)
  const record = async (body) => {
    const saved = await createRecord(project.id, product.id, body)
    onSaved(saved.product)
    records.reload()
    setOpen(null)
    setToast(`${TYPE_LABEL[body.type]} 기록을 저장했어요.`)
  }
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
            <MetricCard label="오늘 판매량" value={records.data ? `${soldToday(records.data)}개` : '—'} note="오늘 날짜의 판매 기록" />
            <MetricCard label="누적 판매량" value={`${s.sold}개`} note="기존 판매 + 이후 판매 기록" />
            <MetricCard label="현재 재고" value={`${s.stock}개`} note={`제작 ${s.made} − 판매 ${s.sold} ± 조정`} />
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
          {!draft && <p className="t-ui c-body">제품별 수량은 옵션별 기록을 합산합니다. 반품·불량·증정은 재고 조정에 사유를 남겨주세요.</p>}
        </div>
        {product.options.length > 0 && <Section title="옵션별 수량"><OptionTable options={product.options} /></Section>}
        <FormLayout aside={
          <>
            <div className="card">
              <p className="t-row-title">프로젝트 목적</p>
              <p className="t-control">{project.purposes.join(' · ') || '정하지 않음'}</p>
              <p className="t-ui">{records.data?.length ? `수량 기록 ${records.data.length}건` : '아직 수량 기록이 없어요.'}</p>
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
      {open && <RecordDialog kind={open} product={product} onClose={() => setOpen(null)} onSave={record} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </>
  )
}

// ── HF-PRD-14 수량 변동 이력 ─────────────────────────────
// 기초 수량(등록할 때 입력) 한 줄과 등록 후 남긴 제작·판매·조정 기록을 옵션별로 보여준다.
function historyRows(product, records) {
  const rows = []
  for (const r of records) {
    const sign = r.type === 'sale' || (r.type === 'adjust' && r.direction === 'decrease') ? -1 : 1
    for (const l of r.lines) {
      const note = r.type === 'sale'
        ? [r.contact_name, `${won(l.amount)}`, r.unpaid_amount ? `미입금 ${won(r.unpaid_amount)}` : '입금 완료', r.note].filter(Boolean).join(' · ')
        : [r.reason, r.note].filter(Boolean).join(' · ') || (r.type === 'production' ? '제작 완료' : '재고 조정')
      rows.push({ key: `${r.id}-${l.option_index}`, date: r.date, type: TYPE_LABEL[r.type], option: l.option_name,
        delta: `${sign > 0 ? '+' : '−'}${l.quantity}개`, after: `${l.stock_after}개`, note })
    }
  }
  product.options.forEach((o, i) => {
    rows.push({ key: `base-${i}`, date: product.quantity_date, type: '제작', option: o.name,
      delta: `+${(o.initial_quantity || 0) + (o.produced_quantity || 0)}개`, after: '—',
      note: `기초 수량 등록 · 기존 판매 ${o.sold_quantity || 0}개` })
  })
  return rows
}

function History({ product }) {
  const { project } = useWorkspace()
  const [type, setType] = useState('전체')
  const [option, setOption] = useState('전체 옵션')
  const res = useLoad(() => listRecords(project.id, product.id), [project.id, product.id])
  const s = summarize(product)
  const rows = res.data ? historyRows(product, res.data) : []
  const shown = rows.filter((h) => (type === '전체' || h.type === type) && (option === '전체 옵션' || h.option === option))
  const sales = (res.data || []).filter((r) => r.type === 'sale')
  const unpaid = sales.reduce((n, r) => n + r.unpaid_amount, 0)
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
        <MetricCard label="오늘 판매량" value={res.data ? `${soldToday(res.data)}개` : '—'} note="판매일 기준" />
        <MetricCard label="누적 판매량" value={`${s.sold}개`} note="옵션별 합계" />
        <MetricCard label="현재 재고" value={`${s.stock}개`} note="제작 − 판매 ± 조정" />
      </div>
      <div className="choice-row choice-row--bar choice-row--end">
        {['전체', '제작', '판매', '조정'].map((t) => <Choice key={t} selected={type === t} onClick={() => setType(t)}>{t}</Choice>)}
        <div className="field w-200">
          <label className="t-control" htmlFor="history-option">옵션</label>
          <select id="history-option" className="field__input field__input--line" value={option} onChange={(e) => setOption(e.target.value)}>
            {['전체 옵션', ...product.options.map((o) => o.name)].map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <LoadState res={res}>
        <div className="stack-16">
          <div className="table">
            <div className="table__head t-ui">
              <span style={{ width: 120 }}>날짜</span><span style={{ width: 92 }}>유형</span><span style={{ width: 144 }}>옵션</span>
              <span style={{ width: 78 }}>증감</span><span style={{ width: 84 }}>반영 후 재고</span><span className="table__grow">기록 내용</span>
            </div>
            {shown.map((h) => (
              <div key={h.key} className="table__row table__row--boxed t-ui">
                <span style={{ width: 120 }}>{dotted(h.date) || '—'}</span><span style={{ width: 92 }}>{h.type}</span><span style={{ width: 144 }}>{h.option}</span>
                <span style={{ width: 78 }}>{h.delta}</span><span style={{ width: 84 }}>{h.after}</span><span className="table__grow">{h.note}</span>
              </div>
            ))}
            {!shown.length && <p className="t-ui table__empty">{rows.length ? '이 조건의 기록이 없어요.' : '등록 후 남긴 제작·판매·조정 기록이 아직 없어요.'}</p>}
          </div>
          <p className="t-ui">기초 수량 기준: {product.quantity_date || '—'} · 제작 {s.made}개 / 누적 판매 {s.sold}개 / 재고 {s.stock}개<br />기존 누적 판매는 오늘 판매량과 신규 정산에 다시 반영하지 않습니다.</p>
        </div>
      </LoadState>
      <div className="card card--muted">
        <p className="t-section">연결된 판매·정산 기록</p>
        <p className="t-control">판매 기록 {sales.length}건 · 미입금 {won(unpaid)}<br />입금이 추가돼도 판매 수량은 다시 차감하지 않습니다.</p>
        <div className="btn-row"><Button href={paths.unpaid}>판매·미입금 내역</Button><Button href={paths.finance}>정산</Button></div>
      </div>
      <p className="t-ui">기록을 잘못 남겼나요? 수량을 직접 덮어쓰지 않고 원기록을 남긴 채 재고 조정으로 정정해야 합니다.<br />판매 취소와 환불은 재고 조정만으로 처리되지 않습니다.</p>
    </Page>
  )
}

// 옵션 판매가가 비어 있으면 기본 판매가를 따른다(백엔드 규칙)
function priceSplit(product) {
  const base = product.options.filter((o) => o.sale_price == null).map((o) => o.name)
  const own = product.options.filter((o) => o.sale_price != null)
  return [
    base.length ? `기본 금액 적용: ${base.join(' · ')}` : '기본 금액 적용 옵션 없음',
    own.length ? `개별 금액: ${own.map((o) => `${o.name} ${won(o.sale_price)}`).join(' · ')}` : '',
  ].filter(Boolean).join(' / ')
}

// ── HF-PRD-10E 제품 정보 수정 ─────────────
// 등록 후에는 기존 옵션의 수량을 바꿀 수 없어(백엔드 규칙) 설명·사진·가격을 고치고, 새 옵션은 뒤에 덧붙인다.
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
  const [added, setAdded] = useState([])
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
      body.options = [...body.options, ...added]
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
        <Section title="기본 가격과 옵션별 적용">
          <div className="field-row">
            <Field id="edit-cost" label="기본 제작원가 (원)" inputMode="numeric" value={comma(f.cost)} onChange={(e) => setF({ ...f, cost: digits(e.target.value) })} />
            <Field id="edit-price" label="기본 판매가 (원)" inputMode="numeric" value={comma(f.sale_price)} onChange={(e) => setF({ ...f, sale_price: digits(e.target.value) })} />
          </div>
          <p className="t-ui">
            {priceSplit(product)}
            <br />기본 가격을 바꾸면 기본 금액 적용 옵션만 변경됩니다. 기존 판매 금액은 유지됩니다.
          </p>
          <div className="choice-row">
            {['실제 기록', '예상 가격'].map((b) => (
              <Choice key={b} selected={(b === '예상 가격') === f.price_estimated} onClick={() => setF({ ...f, price_estimated: b === '예상 가격' })}>{b}</Choice>
            ))}
          </div>
          {added.length > 0 && (
            <p className="t-control">추가할 옵션 · {added.map((o) => `${o.name} ${o.initial_quantity}개`).join(' / ')} (저장하면 반영돼요)</p>
          )}
          <div className="btn-row"><Button onClick={() => setDialog('option')}>옵션 추가</Button></div>
        </Section>
      </Page>
      {dialog === 'option' && (
        <OptionDialog product={product} onClose={() => setDialog(null)}
          onAdd={(o) => { setAdded([...added, o]); setDialog(null); setToast('옵션을 추가했어요. 변경 사항을 저장하면 반영돼요.') }} />
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </>
  )
}

// HF-EX-2 옵션 추가: 크기·색상·판매가·기존 수량·보충 기준. 저장하면 기존 옵션 뒤에 덧붙는다.
function OptionDialog({ product, onClose, onAdd }) {
  const [o, setO] = useState({ size: '', color: '', price: '', qty: '0', threshold: '1' })
  const set = (k, num) => (e) => setO({ ...o, [k]: num ? digits(e.target.value) : e.target.value })
  const name = [o.color.trim(), o.size.trim()].filter(Boolean).join(' ')
  const dup = product.options.some((x) => x.name === name)
  const ok = o.size.trim() && o.color.trim() && !dup
  return (
    <Dialog title="옵션 추가" onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>취소</Button><Button size={44} tone="ink" disabled={!ok} onClick={() => onAdd({
        name, size: o.size.trim(), color: o.color.trim(), sale_price: o.price === '' ? null : Number(o.price),
        initial_quantity: Number(o.qty || 0), produced_quantity: 0, sold_quantity: 0, replenishment_threshold: Number(o.threshold || 0),
      })}>옵션 추가</Button></>}>
      <div className="field-row">
        <Field id="opt-color" label="색상 · 필수" placeholder="예: 그린" value={o.color} onChange={set('color')} />
        <Field id="opt-size" label="크기 · 필수" placeholder="예: S" value={o.size} onChange={set('size')} />
      </div>
      <div className="field-row">
        <Field id="opt-price" label="판매가 (원)" inputMode="numeric" placeholder="비우면 기본 판매가" value={comma(o.price)} onChange={set('price', true)} />
        <Field id="opt-qty" label="지금 수량" inputMode="numeric" value={o.qty} onChange={set('qty', true)} />
        <Field id="opt-threshold" label="보충 기준" inputMode="numeric" value={o.threshold} onChange={set('threshold', true)} />
      </div>
      <p className={`t-control${dup ? ' c-warning' : ''}`}>{dup ? '같은 이름의 옵션이 이미 있어요.' : `옵션명 · ${name || '색상과 크기를 입력하세요'}. 등록한 옵션의 수량은 이후 제작·판매·조정 기록으로 관리해요.`}</p>
    </Dialog>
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
              : <Detail product={product} dialog={dialog} onSaved={res.setData} />
        )}
      </LoadState>
    </Shell>
  )
}
