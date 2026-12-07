// PRD-10 상세 · PRD-11/12/13 기록 대화상자 · PRD-11S/13S 저장 완료 · PRD-14 변동 이력 · PRD-10E 수정
// 날짜별 제작·판매·재고 조정 기록은 백엔드에 아직 없다. 수량은 제품 등록 때 입력한 기초 수량을 보여준다.
import { useState } from 'react'
import { go } from '../lib/router.js'
import { useProject, useSession } from '../lib/session.jsx'
import { useLoad } from '../api/client.js'
import {
  comma,
  createRecord,
  getProduct,
  listStockRecords,
  madeOf,
  num,
  optionLabel,
  payState,
  recordQty,
  soldOf,
  stockOf,
  summarize,
  toBody,
  todayIso,
  updateProduct,
  won,
} from '../api/products.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, ChipGroup, Choice, FormField, Icon, Modal } from '../components/ui.jsx'
import { PhotoDialog, PhotoTiles, StateCard } from './Products.jsx'

const dot = (iso) => (iso ? iso.replaceAll('-', '.') : '미정')
const priceOf = (p, o) => o.sale_price ?? p.sale_price

// 제품과 그 제작·판매·조정 기록을 불러와 children(product, records, setProduct) 로 넘긴다. 불러오는 중·오류는 같은 틀 안에서 보여준다.
function ProductLoader({ id, title = '제품 정보', children }) {
  const project = useProject()
  const { data, error, loading, setData } = useLoad(async () => {
    const [product, records] = await Promise.all([getProduct(project.id, id), listStockRecords(project.id, { productId: id })])
    return { product, records }
  }, [project.id, id])
  if (loading || error) {
    return (
      <AppShell scope="project" active="products">
        <Page title={title} sub={project.name}>
          {loading ? (
            <StateCard title="불러오는 중이에요…" />
          ) : (
            <StateCard title="제품을 불러오지 못했어요." action={<Button onClick={() => go('/products')}>제품 목록</Button>}>
              {error.message}
            </StateCard>
          )}
        </Page>
      </AppShell>
    )
  }
  return children(data.product, data.records, (product) => setData((d) => ({ ...d, product })))
}

function Metrics({ items }) {
  return (
    <div className="row g16">
      {items.map(([t, n, b]) => (
        <div key={t} className="metric">
          <p className="t-16-title">{t}</p>
          <p className="t-24sb">{n}</p>
          <p className="t-13r">{b}</p>
        </div>
      ))}
    </div>
  )
}

// 오늘 날짜의 판매 기록 수량
const todaySold = (records) => records.filter((r) => r.type === 'sale' && r.date === todayIso()).reduce((n, r) => n + recordQty(r), 0)

function productMetrics(p, records, first = ['오늘 판매량', `${todaySold(records)}개`, '오늘 날짜의 판매 기록']) {
  const s = summarize(p)
  const adjusted = s.adjusted ? ` ${s.adjusted > 0 ? '+' : '−'} 조정 ${Math.abs(s.adjusted)}` : ''
  return [first, ['누적 판매량', `${s.sold}개`, '기존 판매 수량 + 판매 기록'], ['현재 재고', `${s.stock}개`, `제작 ${s.made} − 판매 ${s.sold}${adjusted}`]]
}

function PriceTable({ product }) {
  const options = product.options || []
  return (
    <div className="col">
      <div className="table-row t-14r">
        <p className="grow">옵션</p>
        <p className="grow">제작원가</p>
        <p className="grow">판매가</p>
        <p style={{ width: 168 }}>금액 기준</p>
      </div>
      {options.length === 0 && (
        <p className="t-14r c-secondary" style={{ padding: '16px 0' }}>
          등록한 옵션이 없어요.
        </p>
      )}
      {options.map((o) => (
        <div key={o.name} className="table-row table-row--line" style={{ height: 80 }}>
          <p className="t-16r" style={{ width: 321 }}>
            {optionLabel(o)}
          </p>
          <p className="t-16r grow">{product.cost == null ? '—' : won(product.cost)}</p>
          <p className="t-16r grow">{priceOf(product, o) == null ? '—' : won(priceOf(product, o))}</p>
          <p className="t-14r" style={{ width: 168 }}>
            {o.sale_price == null ? '기본 금액 적용' : '개별 금액'}
          </p>
        </div>
      ))}
    </div>
  )
}

/* ── PRD-11 · 12 · 13 기록 대화상자 ── */
// 날짜별 기록을 저장할 곳이 아직 없어서, 현재 수량만 보여주고 저장은 막아 둔다.
const RECORD = {
  production: { title: '제작 수량 기록', date: '제작일(필수)', qtyLabel: '추가 제작 수량', save: '제작 기록 저장' },
  sale: { title: '판매 기록', date: '판매일(필수)', qtyLabel: '판매 수량', save: '판매 기록 저장' },
  adjust: { title: '재고 조정', date: '조정일(필수)', qtyLabel: '조정 수량', save: '조정 기록 저장' },
}
const RECORD_ERRORS = {
  NOT_ENOUGH_STOCK: '재고보다 많이 줄일 수 없어요. 수량을 확인해 주세요.',
  STOCK_CHANGED: '그 사이 재고가 바뀌었어요. 화면을 새로 고친 뒤 다시 기록해 주세요.',
}

function RecordDialog({ kind, product, projectId, onClose }) {
  const c = RECORD[kind]
  const options = product.options || []
  const [qty, setQty] = useState(() => options.map(() => 0))
  const [date, setDate] = useState(todayIso)
  const [direction, setDirection] = useState('decrease')
  const [reason, setReason] = useState('')
  const [note, setNote] = useState('')
  const [contact, setContact] = useState('')
  const [paid, setPaid] = useState('')
  const [paidDate, setPaidDate] = useState(todayIso)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const total = qty.reduce((s, q) => s + q, 0)
  const stock = options.reduce((s, o) => s + stockOf(o), 0)
  const sale = kind === 'sale'
  const sign = kind === 'production' || (kind === 'adjust' && direction === 'increase') ? 1 : -1
  const setQ = (i) => (e) => {
    const v = Number(e.target.value.replace(/[^0-9]/g, '')) || 0
    setQty((a) => a.map((x, j) => (j === i ? v : x)))
  }
  const saleAmount = options.reduce((s, o, i) => s + qty[i] * (priceOf(product, o) || 0), 0)
  const paidAmount = num(paid) || 0
  const save = async () => {
    const lines = qty.map((quantity, option_index) => ({ option_index, quantity })).filter((l) => l.quantity > 0)
    if (!date) return setError(`${c.date.replace('(필수)', '')}을 입력해 주세요.`)
    if (!lines.length) return setError('수량을 1개 이상 입력해 주세요.')
    if (kind === 'adjust' && !reason.trim()) return setError('조정 사유를 입력해 주세요.')
    if (sale && paidAmount > saleAmount) return setError('받은 금액이 판매 금액보다 많아요.')
    const body = { type: kind, date, lines, note: note.trim() }
    if (kind === 'adjust') Object.assign(body, { direction, reason: reason.trim() })
    if (sale) Object.assign(body, { contact_name: contact.trim(), paid_amount: paidAmount, paid_date: paidAmount ? paidDate || date : null })
    setSaving(true)
    setError('')
    try {
      const { record } = await createRecord(projectId, product.id, body)
      go(`/products/${product.id}/saved?record=${record.id}`)
    } catch (err) {
      setError(RECORD_ERRORS[err.code] || err.message)
      setSaving(false)
    }
  }
  return (
    <Modal width={960} radius={8} onClose={onClose} style={{ borderColor: 'var(--ax-border-subtle)' }}>
      <div className="col g8">
        <div className="row g16" style={{ minHeight: 48 }}>
          <h2 className="t-24sb grow">{c.title}</h2>
          <button type="button" className="icon-btn icon-btn--44" aria-label="닫기" onClick={onClose}>
            <Icon name="x" size={20} />
          </button>
        </div>
        <p className="t-16r">{`${product.name} · 수량을 입력한 옵션만 이번 기록에 반영합니다. 저장한 기록은 고치거나 지울 수 없어요.`}</p>
      </div>
      <div className="row g16" style={{ alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <label className="field" style={{ width: 288 }}>
          <span className="field__label">{c.date}</span>
          <input className="input input--r8" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        {kind === 'adjust' && (
          <div className="col g8">
            <span className="field__label">증감</span>
            <div className="row g12" style={{ height: 48, alignItems: 'center' }}>
              <Choice selected={direction === 'decrease'} onClick={() => setDirection('decrease')}>
                감소
              </Choice>
              <Choice selected={direction === 'increase'} onClick={() => setDirection('increase')}>
                증가
              </Choice>
            </div>
          </div>
        )}
        {kind === 'adjust' && (
          <label className="field grow">
            <span className="field__label">조정 사유(필수)</span>
            <input className="input input--r8" value={reason} maxLength={200} placeholder="예: 파손, 샘플 증정, 실사 차이" onChange={(e) => setReason(e.target.value)} />
          </label>
        )}
        {sale && (
          <label className="field" style={{ width: 288 }}>
            <span className="field__label">판매처·구매자(선택)</span>
            <input className="input input--r8" value={contact} maxLength={200} placeholder="예: 플리마켓 현장 판매" onChange={(e) => setContact(e.target.value)} />
          </label>
        )}
      </div>
      <div className="preview-box">
        {sale ? (
          <p className="t-16sb">{`판매 ${total}개 · ${won(saleAmount)} · 재고 ${stock} → ${stock - total}개`}</p>
        ) : (
          <p className="t-16sb">{`재고 ${stock} → ${stock + sign * total}개`}</p>
        )}
      </div>
      <div className="record-table">
        <div className="row g16 t-14m" style={{ height: 40, padding: '0 16px' }}>
          <p className="grow">옵션</p>
          <p style={{ width: 144 }}>현재 재고</p>
          <p style={{ width: 144 }}>{c.qtyLabel}</p>
          {sale && <p style={{ width: 144 }}>판매 금액</p>}
          <p style={{ width: 136 }}>변경 후 재고</p>
        </div>
        {options.map((o, i) => (
          <div key={o.name + i} className="row g16 record-table__row">
            <p className="t-14r grow">{optionLabel(o)}</p>
            <p className="t-14r" style={{ width: 144 }}>{`${stockOf(o)}개`}</p>
            <input
              className="cell-input cell-input--num"
              inputMode="numeric"
              aria-label={`${optionLabel(o)} ${c.qtyLabel}`}
              style={{ width: 144, height: 44, background: 'var(--ax-bg-surface)' }}
              value={qty[i]}
              onChange={setQ(i)}
            />
            {sale && (
              <p className="t-14r" style={{ width: 144 }}>
                {won(qty[i] * (priceOf(product, o) || 0))}
              </p>
            )}
            <p className={`t-14r ${stockOf(o) + sign * qty[i] < 0 ? 'c-brand' : ''}`} style={{ width: 136 }}>{`${stockOf(o) + sign * qty[i]}개`}</p>
          </div>
        ))}
      </div>
      {sale && (
        <div className="row g16">
          <label className="field" style={{ width: 288 }}>
            <span className="field__label">판매하면서 받은 금액(선택)</span>
            <input className="input input--r8" inputMode="numeric" value={comma(paid)} placeholder="0" onChange={(e) => setPaid(e.target.value)} />
          </label>
          {paidAmount > 0 && (
            <label className="field" style={{ width: 288 }}>
              <span className="field__label">입금일</span>
              <input className="input input--r8" type="date" value={paidDate} onChange={(e) => setPaidDate(e.target.value)} />
            </label>
          )}
          <p className="t-13r c-secondary" style={{ alignSelf: 'flex-end', paddingBottom: 14 }}>
            받은 금액은 정산 수입으로 남고, 나머지는 정산의 ‘아직 받을 금액’에 표시돼요.
          </p>
        </div>
      )}
      <label className="field">
        <span className="field__label">메모(선택)</span>
        <input className="input input--r8" value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} />
      </label>
      {error && (
        <p className="t-14r c-brand" role="alert">
          {error}
        </p>
      )}
      <div className="row g16" style={{ justifyContent: 'flex-end' }}>
        <Button variant="text" disabled={saving} onClick={onClose}>
          닫기
        </Button>
        <Button disabled={saving} onClick={save}>
          {saving ? '저장하는 중…' : c.save}
        </Button>
      </div>
    </Modal>
  )
}

/* ── PRD-10 제품 상세 ── */
export function ProductDetail({ id, query }) {
  return <ProductLoader id={id}>{(p, records) => <DetailView p={p} records={records} initialDialog={query?.dialog} />}</ProductLoader>
}

function DetailView({ p, records, initialDialog }) {
  const { project, projectBrand } = useSession()
  const [dialog, setDialog] = useState(RECORD[initialDialog] ? initialDialog : null)
  const draft = p.status === 'draft'
  const options = p.options || []
  const colors = [...new Set(options.map((o) => o.color).filter(Boolean))]
  const sizes = [...new Set(options.map((o) => o.size).filter(Boolean))]
  return (
    <AppShell scope="project" active="products" overlay={dialog && <RecordDialog kind={dialog} product={p} projectId={project.id} onClose={() => setDialog(null)} />}>
      <Page
        title={p.name || '이름 없는 제품'}
        sub={[projectBrand?.name, project.name, draft ? '작성 중' : '등록 완료'].filter(Boolean).join(' · ')}
        headExtra={
          !draft && (
            <div className="row g16">
              <Button variant="secondary" onClick={() => setDialog('production')}>
                제작 수량 기록
              </Button>
              <Button onClick={() => setDialog('sale')}>판매 기록</Button>
              <Button variant="secondary" onClick={() => setDialog('adjust')}>
                재고 조정
              </Button>
              <Button variant="secondary" onClick={() => go(`/products/${p.id}/history`)}>
                변동 이력 보기
              </Button>
            </div>
          )
        }
        footerSurface
        footer={
          <>
            <p className="t-14r grow">{draft ? '입력을 마치면 등록할 수 있어요.' : '수량 변경은 제작·판매·재고 조정으로 기록합니다.'}</p>
            <Button variant="secondary" onClick={() => go('/products')}>
              제품 목록
            </Button>
            {draft ? (
              <Button onClick={() => go(`/products/new/1?id=${p.id}`)}>이어서 입력</Button>
            ) : (
              <>
                <Button variant="secondary" onClick={() => go(`/products/${p.id}/edit`)}>
                  제품 정보 수정
                </Button>
                <Button variant="secondary" onClick={() => go(`/chat/start?product=${p.id}`)}>
                  AI에서 활용하기
                </Button>
              </>
            )}
          </>
        }
      >
        <div className="col g16">
          <Metrics items={productMetrics(p, records)} />
          <p className="t-14r">제품별 수량은 옵션별 수량을 합산합니다.</p>
        </div>
        <section className="col g24">
          <p className="t-16sb">옵션별 수량</p>
          <div className="col">
            <div className="table-row t-14r">
              <p style={{ width: 200 }}>옵션</p>
              <p className="grow">제작 수량</p>
              <p className="grow">누적 판매량</p>
              <p className="grow">현재 재고</p>
              <p className="grow">보충 기준</p>
            </div>
            {options.length === 0 && (
              <p className="t-14r c-secondary" style={{ padding: '16px 0' }}>
                등록한 옵션이 없어요.
              </p>
            )}
            {options.map((o) => (
              <div key={o.name} className="table-row table-row--line t-16sb" style={{ height: 80, letterSpacing: '0.32px' }}>
                <p className="t-16r" style={{ width: 200 }}>
                  {optionLabel(o)}
                </p>
                <p className="grow" style={{ paddingLeft: 16 }}>
                  {madeOf(o)}
                </p>
                <p className="grow" style={{ paddingLeft: 16 }}>
                  {soldOf(o)}
                </p>
                <p className={`grow ${o.replenishment_threshold != null && stockOf(o) <= o.replenishment_threshold ? 'c-brand' : ''}`} style={{ paddingLeft: 16 }}>
                  {stockOf(o)}
                </p>
                <p className="grow" style={{ paddingLeft: 16 }}>
                  {o.replenishment_threshold ?? '—'}
                </p>
              </div>
            ))}
          </div>
        </section>
        <div className="col g24">
          <PhotoTiles ids={p.photo_ids || []} />
          <section className="col g24">
            <p className="t-16sb">제품 정보</p>
            {[
              ['제작 의도', p.intent],
              ['소재', p.material],
              ['제작 과정', p.process],
              ['컬러·크기', `${colors.join('·') || '—'} / ${sizes.join(', ') || '—'}`],
            ].map(([l, v]) => (
              <p key={l} className="t-16r pre">
                {l}
                <br />
                {v || '—'}
              </p>
            ))}
          </section>
          <div className="card card--r8">
            <p className="t-16sb">프로젝트 목적</p>
            <p className="t-16r">{project.purposes?.length ? project.purposes.join(' · ') : '아직 정하지 않았어요.'}</p>
          </div>
        </div>
        <section className="col g24">
          <p className="t-16sb">{`옵션별 가격${p.price_estimated ? ' · 예상값' : ''}`}</p>
          <PriceTable product={p} />
        </section>
      </Page>
    </AppShell>
  )
}

function HistoryHead() {
  return (
    <div className="history-row history-row--head t-14r">
      <p style={{ width: 140 }}>날짜</p>
      <p style={{ width: 80 }}>유형</p>
      <p className="grow">옵션</p>
      <p className="right" style={{ width: 80 }}>
        증감
      </p>
      <p className="right" style={{ width: 120 }}>
        반영 후 재고
      </p>
      <p style={{ width: 600 }}>기록 내용</p>
    </div>
  )
}

function HistoryRow({ date, type, option, delta, after, text, bold }) {
  return (
    <div className="history-row t-16r">
      <p style={{ width: 140 }}>{date}</p>
      <p style={{ width: 80 }}>{type}</p>
      <p className="grow">{option}</p>
      <p className={`right ${bold ? 't-16sb' : ''}`} style={{ width: 80 }}>
        {delta}
      </p>
      <p className={`right ${bold ? 't-16sb' : ''}`} style={{ width: 120 }}>
        {after}
      </p>
      <p style={{ width: 600 }}>{text}</p>
    </div>
  )
}

const baseLine = (p) => {
  const base = (p.options || []).reduce(
    (t, o) => ({ made: t.made + (o.initial_quantity || 0) + (o.produced_quantity || 0), sold: t.sold + (o.sold_quantity || 0) }),
    { made: 0, sold: 0 },
  )
  return `기초 수량 기준: ${dot(p.quantity_date)} · 제작 ${base.made}개 / 기존 누적 판매 ${base.sold}개 / 재고 ${base.made - base.sold}개`
}

const TYPE_LABEL = { production: '제작', sale: '판매', adjust: '조정' }
const recordSign = (r) => (r.type === 'production' || (r.type === 'adjust' && r.direction === 'increase') ? 1 : -1)
function recordText(r) {
  const qty = recordQty(r)
  const parts =
    r.type === 'sale'
      ? [`판매 ${qty}개 · ${won(r.amount)}`, payState(r), r.contact_name]
      : r.type === 'adjust'
        ? [`${r.direction === 'increase' ? '증가' : '감소'} ${qty}개`, r.reason]
        : [`추가 제작 ${qty}개`]
  return [...parts, r.note].filter(Boolean).join(' · ')
}
// 기록 한 건을 옵션별 이력 줄로 나눈다.
const recordRows = (r) =>
  (r.lines || []).map((l, i) => ({
    key: `${r.id}-${i}`,
    date: dot(r.date),
    type: TYPE_LABEL[r.type],
    option: l.option_name,
    delta: `${recordSign(r) > 0 ? '+' : '−'}${l.quantity}개`,
    after: `${l.stock_after}개`,
    text: recordText(r),
  }))

/* ── PRD-11S · PRD-13S 저장 완료 ── */
export function RecordSaved({ id, query }) {
  return (
    <ProductLoader id={id} title="기록 확인">
      {(p, records) => {
        const record = records.find((r) => r.id === query?.record)
        return (
          <AppShell scope="project" active="products">
            <Page
              title={record ? `${TYPE_LABEL[record.type]} 기록을 저장했어요` : '기록을 찾지 못했어요'}
              sub={p.name}
              width={1440}
              actions={
                <div className="row g12">
                  <Button variant="secondary" size="sm" onClick={() => go(`/products/${p.id}/history`)}>
                    변동 이력 보기
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => go(`/products/${p.id}`)}>
                    제품 정보로 돌아가기
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => go('/home')}>
                    프로젝트 홈
                  </Button>
                </div>
              }
            >
              <Metrics items={productMetrics(p, records)} />
              {record ? (
                <div className="card" style={{ padding: 0, gap: 0 }}>
                  <HistoryHead />
                  {recordRows(record).map(({ key, ...h }) => (
                    <HistoryRow key={key} {...h} bold />
                  ))}
                  {record.type === 'sale' && (
                    <p className="t-14r" style={{ padding: 24 }}>
                      {`판매 금액 ${won(record.amount)} 중 받은 금액 ${won(record.paid_amount)} · 남은 금액 ${won(record.unpaid_amount)}`}
                      {record.unpaid_amount > 0 && ' — 남은 금액은 정산 관리에서 입금을 추가할 수 있어요.'}
                    </p>
                  )}
                </div>
              ) : (
                <StateCard title="이 기록을 찾지 못했어요.">변동 이력에서 저장한 기록을 확인해 주세요.</StateCard>
              )}
            </Page>
          </AppShell>
        )
      }}
    </ProductLoader>
  )
}

/* ── PRD-14 수량 변동 이력 ── */
export function ProductHistory({ id }) {
  return <ProductLoader id={id} title="수량 변동 이력">{(p, records) => <HistoryView p={p} records={records} />}</ProductLoader>
}

const TABS = { 전체: null, 제작: 'production', 판매: 'sale', 조정: 'adjust' }

function HistoryView({ p, records }) {
  const [tab, setTab] = useState('전체')
  const registered = p.status === 'registered'
  const base = registered
    ? (p.options || []).map((o, i) => {
        const made = (o.initial_quantity || 0) + (o.produced_quantity || 0)
        return {
          key: `base-${i}`,
          date: dot(p.quantity_date),
          type: '기초',
          option: optionLabel(o),
          delta: `+${made}개`,
          after: `${made - (o.sold_quantity || 0)}개`,
          text: `기초 수량 등록 · 제작 ${made}개 / 기존 판매 ${o.sold_quantity ?? 0}개`,
        }
      })
    : []
  const kind = TABS[tab]
  const rows = [...records.filter((r) => !kind || r.type === kind).flatMap(recordRows), ...(kind ? [] : base)]
  return (
    <AppShell scope="project" active="products">
      <Page
        width={1440}
        title={
          <span className="row g24">
            <button type="button" className="icon-btn" aria-label="뒤로" onClick={() => go(`/products/${p.id}`)}>
              <Icon name="arrow-left" size={20} />
            </button>
            수량 변동 이력
          </span>
        }
        sub={`${p.name}의 제작·판매·재고 조정 내역을 확인하세요.`}
      >
        <Metrics items={productMetrics(p, records)} />
        <div className="card" style={{ padding: 0, gap: 0 }}>
          <div className="row between" style={{ padding: '16px 24px' }}>
            <div className="row g8">
              {Object.keys(TABS).map((t) => (
                <button key={t} type="button" className="tab-pill" aria-pressed={tab === t} onClick={() => setTab(t)}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <HistoryHead />
          {rows.length === 0 && (
            <p className="t-14r c-secondary" style={{ padding: 24 }}>
              {tab === '전체' ? '아직 남은 수량 기록이 없어요.' : '이 유형의 기록이 아직 없어요.'}
            </p>
          )}
          {rows.map(({ key, ...h }) => (
            <HistoryRow key={key} {...h} />
          ))}
          {registered && (
            <div className="col g12 t-13r c-secondary" style={{ padding: 24 }}>
              <p>{baseLine(p)}</p>
            </div>
          )}
        </div>
      </Page>
    </AppShell>
  )
}

/* ── PRD-10E 제품 정보 수정 ── */
export function ProductEdit({ id }) {
  return (
    <ProductLoader id={id} title="제품 정보 수정">
      {(p) => <EditForm p={p} />}
    </ProductLoader>
  )
}

function EditForm({ p }) {
  const project = useProject()
  const [dialog, setDialog] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const options = p.options || []
  const [f, setF] = useState({
    name: p.name || '',
    material: p.material || '',
    intent: p.intent || '',
    process: p.process || '',
    photo_ids: p.photo_ids || [],
    cost: comma(p.cost),
    price: comma(p.sale_price),
    estimated: p.price_estimated,
    mins: options.map((o) => (o.replenishment_threshold == null ? '' : String(o.replenishment_threshold))),
  })
  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }))
  const s = summarize(p)
  const baseOpts = options.filter((o) => o.sale_price == null).map(optionLabel)
  const ownOpts = options.filter((o) => o.sale_price != null).map((o) => `${optionLabel(o)} ${won(o.sale_price)}`)
  const save = async () => {
    setSaving(true)
    setError('')
    try {
      const body = toBody(p, {
        name: f.name.trim(),
        material: f.material.trim(),
        intent: f.intent.trim(),
        process: f.process.trim(),
        photo_ids: f.photo_ids,
        cost: num(f.cost),
        sale_price: num(f.price),
        price_estimated: f.estimated,
      })
      body.options = body.options.map((o, i) => ({ ...o, replenishment_threshold: num(f.mins[i]) }))
      await updateProduct(project.id, p.id, body)
      go(`/products/${p.id}`)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }
  const actions = (
    <>
      <Button variant="text" disabled={saving} onClick={() => go(`/products/${p.id}`)}>
        취소
      </Button>
      <Button disabled={saving} onClick={save}>
        {saving ? '저장하는 중이에요…' : '변경 사항 저장'}
      </Button>
    </>
  )
  return (
    <AppShell
      scope="project"
      active="products"
      overlay={
        dialog && (
          <PhotoDialog
            onClose={() => setDialog(false)}
            onAdd={(asset) => {
              set('photo_ids')([...f.photo_ids, asset.id])
              setDialog(false)
            }}
          />
        )
      }
    >
      <Page
        title={`${p.name || '이름 없는 제품'} · 제품 정보 수정`}
        sub="설명·사진·가격을 수정합니다. 재고 수량은 개별 기록으로 관리합니다."
        footerSurface
        footer={
          <>
            <p className={`t-14r ${error ? 'field__error' : ''}`}>{error || '기존 제품 정보를 수정합니다. 수량 이력은 유지됩니다.'}</p>
            {actions}
          </>
        }
      >
        <section className="col g16">
          <p className="t-20sb">제품 기본 정보</p>
          <div className="row-top g16">
            <FormField label="제품명(필수)" value={f.name} onChange={set('name')} style={{ flex: 1 }} />
            <FormField label="소재(필수)" value={f.material} onChange={set('material')} style={{ flex: 1 }} />
          </div>
          <FormField multiline label="제작 의도(필수)" value={f.intent} onChange={set('intent')} />
          <FormField multiline label="제작 과정(필수)" hint="작업 순서대로 적어주세요. 단계마다 줄을 바꿔도 좋아요." value={f.process} onChange={set('process')} />
          <div className="col g16">
            <PhotoTiles
              ids={f.photo_ids}
              onRemove={(pid) => set('photo_ids')(f.photo_ids.filter((x) => x !== pid))}
              onMain={(pid) => set('photo_ids')([pid, ...f.photo_ids.filter((x) => x !== pid)])}
            />
            <div>
              <Button variant="secondary" icon="image-plus" onClick={() => setDialog(true)}>
                사진 추가
              </Button>
            </div>
          </div>
        </section>
        <section className="col g16">
          <p className="t-20sb">기본 가격과 옵션별 적용</p>
          <div className="row-top g16">
            <FormField label="기본 제작원가" placeholder="예: 12,000" value={f.cost} onChange={(v) => set('cost')(comma(v))} style={{ flex: 1 }} />
            <FormField label="기본 판매가" placeholder="예: 30,000" value={f.price} onChange={(v) => set('price')(comma(v))} style={{ flex: 1 }} />
          </div>
          <p className="t-14r">
            {`기본 금액 적용: ${baseOpts.join(' · ') || '없음'} / 개별 금액: ${ownOpts.join(' · ') || '없음'}`}
            <br />
            기본 가격을 바꾸면 기본 금액 적용 옵션만 변경됩니다.
          </p>
          <ChipGroup options={['실제 기록', '예상 가격']} value={[f.estimated ? '예상 가격' : '실제 기록']} onChange={(v) => set('estimated')(v[0] === '예상 가격')} multiple={false} />
        </section>
        <section className="col g16">
          <p className="t-20sb">수량 정보 · 읽기 전용</p>
          <Metrics
            items={[
              ['제작 수량', `${s.made}개`, '등록 때 입력한 수량'],
              ['누적 판매량', `${s.sold}개`, '등록 때 입력한 수량'],
              ['현재 재고', `${s.stock}개`, `제작 ${s.made} − 판매 ${s.sold}`],
            ]}
          />
          <p className="t-14r">등록한 기초 수량과 기준일은 바꿀 수 없어요. 보충 기준은 여기서 바꿀 수 있어요.</p>
          <div className="row-top g16 wrap">
            {options.map((o, i) => (
              <FormField
                key={o.name}
                label={`${optionLabel(o)} · 보충 기준`}
                value={f.mins[i]}
                onChange={(v) => set('mins')(f.mins.map((x, j) => (j === i ? v.replace(/[^0-9]/g, '') : x)))}
                style={{ flex: 1, minWidth: 200 }}
              />
            ))}
          </div>
        </section>
        <div className="card" style={{ borderRadius: 0, border: 0 }}>
          <p className="t-16r">연결된 문서는 현재 내용을 유지합니다. 제품 정보 변경을 확인한 뒤 문서에서 반영할 수 있습니다.</p>
        </div>
        <div className="row g16" style={{ justifyContent: 'flex-end' }}>
          {actions}
        </div>
      </Page>
    </AppShell>
  )
}
