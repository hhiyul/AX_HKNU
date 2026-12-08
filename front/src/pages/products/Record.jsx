// 제작 수량 기록 (PRD-11) · 판매 기록 (PRD-12) · 재고 조정 (PRD-13) 창
import { useState } from 'react'
import { Button, Field, Input, Select, num, today, won } from '../../ui/kit.jsx'
import { Modal, toast } from '../../ui/overlay.jsx'
import { simulate, useStore } from '../../data/store.js'
import { replace } from '../../lib/router.js'
import { WonInput, NumInput } from './Register.jsx'
import { productStats, saveRecords, toNum } from './model.js'
import { settle } from '../../data/sync.js'

const COPY = {
  make: {
    title: '제작 수량 기록',
    intro: '수량을 입력한 옵션만 이번 기록에 반영합니다.',
    date: '제작일',
    qty: '추가 제작 수량',
    note: '실제로 제작이 완료된 수량을 입력하세요. 제작 예정량은 기록하지 않습니다.',
    save: '제작 기록 저장',
  },
  sell: {
    title: '판매 기록',
    intro: '판매 수량과 실제 판매가를 한 번만 기록해요.',
    date: '판매일',
    qty: '판매 수량',
    note: '판매 수량은 현재 재고 이하로 입력해주세요.',
    save: '판매 기록 저장',
  },
  adjust: {
    title: '재고 조정',
    intro: '수량을 입력한 옵션만 이번 기록에 반영합니다.',
    date: '조정일',
    qty: '감소 수량',
    note: '조정 수량과 사유를 확인해주세요. 기록은 변동 이력에 남습니다.',
    save: '조정 기록 저장',
  },
}

const REASONS = ['불량', '반품', '증정', '분실', '실사 차이', '기타']
const PAY = [
  { value: 'unpaid', label: '미입금' },
  { value: 'partial', label: '일부 입금' },
  { value: 'paid', label: '입금 완료' },
]

export default function RecordModal({ product, type, onClose }) {
  const records = useStore((s) => s.productRecords)
  const s = productStats(product, records)
  const c = COPY[type]
  const [date, setDate] = useState(today())
  const [memo, setMemo] = useState('')
  const [partner, setPartner] = useState('')
  const [payment, setPayment] = useState('unpaid')
  const [paid, setPaid] = useState('')
  const [direction, setDirection] = useState('down')
  const [reason, setReason] = useState('불량')
  const [qty, setQty] = useState({})
  const [price, setPrice] = useState(() => Object.fromEntries(product.options.map((o) => [o.id, toNum(o.price)])))
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const sign = type === 'make' ? 1 : type === 'sell' ? -1 : direction === 'down' ? -1 : 1
  const rows = s.options.map((o) => {
    const q = toNum(qty[o.id])
    return { o, q, unit: toNum(price[o.id]), after: o.stock + sign * q }
  })
  const total = rows.reduce((a, r) => a + r.q, 0)
  const amount = rows.reduce((a, r) => a + r.q * r.unit, 0)
  const after = s.stock + sign * total
  const over = rows.filter((r) => r.after < 0)
  const paidNum = Math.min(toNum(paid), amount)

  const preview = () => {
    if (type === 'make') return [`재고 ${num(s.stock)} → ${num(after)}개`, `제작 완료 ${num(total)}개 추가 · 누적 제작 ${num(s.made)} → ${num(s.made + total)}개`]
    if (type === 'adjust')
      return [`재고 ${num(s.stock)} → ${num(after)}개`, `${reason} ${num(total)}개 ${direction === 'down' ? '차감' : '추가'} · 판매량과 입금액은 유지돼요.`]
    const pay =
      payment === 'paid'
        ? `입금 완료 ${won(amount)} · 정산에 판매 입금으로 함께 남아요.`
        : payment === 'partial'
          ? `입금 ${won(paidNum)} · 미입금 ${won(amount - paidNum)} · 남은 금액은 이 판매 내역에서 입금을 추가하세요.`
          : `미입금 ${won(amount)} · 입금되면 이 판매 내역의 상태만 바꾸세요.`
    return [`판매 ${num(total)}개 · ${won(amount)} · 재고 ${num(s.stock)} → ${num(after)}개`, pay]
  }
  const [head, sub] = preview()

  const save = async () => {
    if (!date) return setError(`${c.date}을 선택해주세요.`)
    if (!total) return setError('수량을 입력한 옵션이 없어요. 하나 이상 입력해주세요.')
    if (over.length) return setError(`${over.map((r) => r.o.label).join(', ')} · 현재 재고보다 많이 줄일 수 없어요.`)
    if (type === 'sell' && rows.some((r) => r.q > 0 && r.unit <= 0)) return setError('판매 수량을 입력한 옵션의 실제 단가를 적어주세요.')
    if (type === 'sell' && payment === 'partial' && (toNum(paid) <= 0 || toNum(paid) >= amount)) return setError('일부 입금액은 0원보다 크고 판매 금액보다 작게 입력해주세요.')
    setError('')
    setBusy(true)
    try {
      await simulate(600)
      const groupId = saveRecords(product, type, {
        date,
        memo: memo.trim(),
        partner: partner.trim(),
        payment,
        paid: paidNum,
        direction,
        reason,
        rows: rows.filter((r) => r.q > 0).map((r) => ({ optionId: r.o.id, quantity: r.q, unitPrice: r.unit })),
      })
      await settle()
      replace(`/products/${product.id}/record/${type}?saved=${groupId}`)
    } catch (e) {
      setBusy(false)
      toast(e.message, { tone: 'error' })
      setError('저장하지 못했어요. 입력한 내용은 그대로 있어요. 다시 저장해 주세요.')
    }
  }

  return (
    <Modal
      title={c.title}
      onClose={onClose}
      width={960}
      className="prd-dlg"
      actions={
        <>
          <Button variant="ghost" onClick={onClose}>
            취소
          </Button>
          <Button variant="primary" loading={busy} onClick={save}>
            {c.save}
          </Button>
        </>
      }
    >
      <p className="prd-dlg__intro">
        {product.name} · {c.intro}
      </p>

      <div className="prd-fields3">
        <Field label={c.date} required>
          {({ id }) => <Input id={id} type="date" value={date} max={today()} onChange={(e) => setDate(e.target.value)} />}
        </Field>
        {type === 'make' && (
          <>
            <Field label="제작 메모">{({ id }) => <Input id={id} value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="예: 공방 제작 완료" />}</Field>
            <Field label="대상 제품">{({ id }) => <Input id={id} value={product.name} readOnly />}</Field>
          </>
        )}
        {type === 'sell' && (
          <>
            <Field label="거래처">{({ id }) => <Input id={id} value={partner} onChange={(e) => setPartner(e.target.value)} placeholder="예: 직접 판매" />}</Field>
            <Field label="거래 메모">{({ id }) => <Input id={id} value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="예: 오프라인 판매" />}</Field>
          </>
        )}
        {type === 'adjust' && (
          <>
            <Field label="증감 방향" required>
              {({ id }) => (
                <Select
                  id={id}
                  value={direction}
                  onChange={(e) => setDirection(e.target.value)}
                  options={[
                    { value: 'down', label: '감소' },
                    { value: 'up', label: '증가' },
                  ]}
                />
              )}
            </Field>
            <Field label="조정 사유" required>
              {({ id }) => <Select id={id} value={reason} onChange={(e) => setReason(e.target.value)} options={REASONS} />}
            </Field>
          </>
        )}
      </div>

      {type === 'sell' && (
        <div className="hf-field">
          <p className="hf-label">입금 상태</p>
          <div className="prd-pay" role="group" aria-label="입금 상태">
            {PAY.map((p) => (
              <button key={p.value} type="button" aria-pressed={payment === p.value} onClick={() => setPayment(p.value)}>
                {p.label}
              </button>
            ))}
          </div>
          {payment === 'partial' ? (
            <div style={{ maxWidth: 288, marginTop: 8 }}>
              <Field label="입금한 금액" required>
                {({ id }) => <WonInput id={id} value={paid} onChange={setPaid} placeholder="예: 50,000원" />}
              </Field>
            </div>
          ) : (
            <p className="hf-hint">입금되면 이 판매 내역에서 상태를 바꿀 수 있어요.</p>
          )}
        </div>
      )}

      <div className="prd-preview" aria-live="polite">
        <strong>{head}</strong>
        <span>{sub}</span>
      </div>

      <div className="prd-rtable">
        <div className="prd-rrow prd-rrow--head">
          <span className="prd-r-name">옵션</span>
          {type === 'sell' ? (
            <>
              <span className="prd-r-88">현재 재고</span>
              <span className="prd-r-96">판매 수량</span>
              <span className="prd-r-136">실제 단가</span>
              <span className="prd-r-152">판매 금액</span>
              <span className="prd-r-112">변경 후 재고</span>
            </>
          ) : (
            <>
              <span className="prd-r-144">현재 재고</span>
              <span className="prd-r-144">{type === 'adjust' && direction === 'up' ? '증가 수량' : c.qty}</span>
              <span className="prd-r-136">변경 후 재고</span>
            </>
          )}
        </div>
        {rows.map(({ o, q, unit, after: a }) => (
          <div key={o.id} className="prd-rrow">
            <span className="prd-r-name">{o.label}</span>
            <span className={type === 'sell' ? 'prd-r-88' : 'prd-r-144'}>{num(o.stock)}개</span>
            <span className={type === 'sell' ? 'prd-r-96' : 'prd-r-144'}>
              <NumInput aria-label={`${o.label} ${type === 'sell' ? '판매 수량' : c.qty}`} invalid={a < 0} value={qty[o.id] ?? 0} onChange={(v) => setQty({ ...qty, [o.id]: v })} onFocus={(e) => e.target.select()} />
            </span>
            {type === 'sell' && (
              <>
                <span className="prd-r-136">
                  <WonInput aria-label={`${o.label} 실제 단가`} className="prd-unit" value={price[o.id]} onChange={(v) => setPrice({ ...price, [o.id]: v })} />
                </span>
                <span className="prd-r-152">{won(q * unit)}</span>
              </>
            )}
            <span className={`${type === 'sell' ? 'prd-r-112' : 'prd-r-136'} ${a < 0 ? 'prd-low' : ''}`}>{num(a)}개</span>
          </div>
        ))}
      </div>

      {error ? (
        <p className="prd-text" role="alert" style={{ color: 'var(--ax-color-brand-700)' }}>
          {error}
        </p>
      ) : (
        <p className="prd-text">{c.note}</p>
      )}
    </Modal>
  )
}
