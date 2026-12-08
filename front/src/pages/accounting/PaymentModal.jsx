// 입금 추가(AC-08) · 입금액 오류(AC-09) 팝업
import { useRef, useState } from 'react'
import { Button, Input, today } from '../../ui/kit.jsx'
import { Modal } from '../../ui/overlay.jsx'
import { patch, simulate, uid } from '../../data/store.js'
import { AcField, InlineStatus } from './parts.jsx'
import { amountText, dot, parseAmount, parseDate, received, remaining, won } from './ledger.js'
import { settle } from '../../data/sync.js'

export default function PaymentModal({ sale, heading, onClose }) {
  const left = remaining(sale)
  const [amount, setAmount] = useState(amountText(left))
  const [date, setDate] = useState(dot(today()))
  const [errors, setErrors] = useState({})
  const [phase, setPhase] = useState('idle')
  const amountRef = useRef(null)
  const saving = phase === 'saving'

  function check() {
    const e = {}
    const n = parseAmount(amount)
    const over = `남은 금액 ${won(left)} 이하로 입력해 주세요.`
    if (!amount.trim()) e.amount = { top: '이번 입금액을 입력해 주세요.', hint: '숫자로 입력해 주세요. 예: 50,000' }
    else if (Number.isNaN(n)) e.amount = { top: '입금액은 숫자로 입력해 주세요.', hint: '숫자로 입력해 주세요. 예: 50,000' }
    else if (n <= 0) e.amount = { top: '입금액은 0원보다 크게 입력해 주세요.', hint: over }
    else if (n > left) e.amount = { top: over, hint: over }
    if (!parseDate(date)) e.date = date.trim() ? '입금일은 2026.12.04처럼 입력해 주세요.' : '입금일을 입력해 주세요.'
    return { e, n }
  }

  async function save() {
    if (saving) return
    if (errors.amount) {
      amountRef.current?.focus()
      return
    }
    const { e, n } = check()
    setErrors(e)
    if (Object.keys(e).length) {
      if (e.amount) amountRef.current?.focus()
      return
    }
    setPhase('saving')
    try {
      await simulate()
    } catch {
      setPhase('failed')
      return
    }
    patch('ledger', sale.id, (x) => ({
      deposits: [...(x.deposits || []), { id: uid('dep'), amount: n, date: parseDate(date), memo: '' }],
    }))
    onClose()
    settle(`입금 ${won(n)}을 추가했어요.`)
  }

  const top = errors.amount?.top || (!errors.amount && errors.date)
  const label = saving ? '저장 중…' : phase === 'failed' ? '다시 저장' : errors.amount ? '입금액 수정' : '입금 저장'

  return (
    <Modal
      title="입금 추가"
      onClose={saving ? undefined : onClose}
      className="ac-modal"
      actions={
        <>
          <Button onClick={onClose} disabled={saving}>
            취소
          </Button>
          <Button variant="primary" onClick={save} disabled={saving} aria-busy={saving || undefined}>
            {label}
          </Button>
        </>
      }
    >
      {top && <InlineStatus tone="error">{top}</InlineStatus>}
      {saving && <InlineStatus>입금을 저장하고 있어요.</InlineStatus>}
      {phase === 'failed' && <InlineStatus tone="error">저장하지 못했어요. 입력한 내용은 그대로 유지돼요.</InlineStatus>}
      <div className="ac-sale">
        <p className="ac-sale__title">{heading}</p>
        <p className="ac-sale__meta">
          판매금액 {won(sale.amount)} · 받은 금액 {won(received(sale))}
        </p>
        <p className="ac-sale__due">남은 금액 {won(left)}</p>
      </div>
      <form
        className="ac-form"
        onSubmit={(ev) => {
          ev.preventDefault()
          save()
        }}
      >
        <AcField label="이번 입금액(원, 필수)" error={errors.amount?.hint}>
          {({ id, invalid, describedBy }) => (
            <Input
              id={id}
              ref={amountRef}
              invalid={invalid}
              aria-describedby={describedBy}
              inputMode="numeric"
              value={amount}
              readOnly={saving}
              onChange={(ev) => {
                setAmount(ev.target.value)
                if (errors.amount) setErrors((x) => ({ ...x, amount: undefined }))
              }}
              onBlur={() => {
                const n = parseAmount(amount)
                if (!Number.isNaN(n) && n > 0) setAmount(amountText(n))
              }}
            />
          )}
        </AcField>
        <AcField label="입금일(필수)" error={errors.date}>
          {({ id, invalid, describedBy }) => (
            <Input
              id={id}
              invalid={invalid}
              aria-describedby={describedBy}
              value={date}
              readOnly={saving}
              placeholder="예: 2026.12.04"
              onChange={(ev) => {
                setDate(ev.target.value)
                if (errors.date) setErrors((x) => ({ ...x, date: undefined }))
              }}
            />
          )}
        </AcField>
        <button type="submit" hidden aria-hidden tabIndex={-1} />
      </form>
    </Modal>
  )
}
