// 기타 수입·지출 추가(AC-02~06) / 수정(AC-14·15) 팝업
import { useRef, useState } from 'react'
import { Button, Input, today } from '../../ui/kit.jsx'
import { Modal } from '../../ui/overlay.jsx'
import { add, patch, simulate } from '../../data/store.js'
import { AcField, InlineStatus, TypeChoice } from './parts.jsx'
import { amountText, dot, parseAmount, parseDate, won } from './ledger.js'
import { InlineAi } from '../../ui/ContextAi.jsx'
import { settle } from '../../data/sync.js'

export default function RecordModal({ entry, projectId, onClose }) {
  const editing = !!entry
  const [type, setType] = useState(entry?.type === 'income' ? 'income' : 'expense')
  const [title, setTitle] = useState(entry?.title || '')
  const [amount, setAmount] = useState(entry ? amountText(entry.amount) : '')
  const [date, setDate] = useState(dot(entry?.date || today()))
  const [memo, setMemo] = useState(entry?.memo || '')
  const [errors, setErrors] = useState({})
  // idle | saving | failed
  const [phase, setPhase] = useState('idle')
  const amountRef = useRef(null)
  const saving = phase === 'saving'

  const clear = (k) => errors[k] && setErrors((e) => ({ ...e, [k]: undefined }))

  function check() {
    const e = {}
    if (!title.trim()) e.title = '내역을 입력해 주세요.'
    const n = parseAmount(amount)
    if (!amount.trim()) e.amount = { top: '금액을 입력해 주세요.', hint: '숫자로 입력해 주세요. 예: 20,000' }
    else if (Number.isNaN(n)) e.amount = { top: '금액은 숫자로 입력해 주세요.', hint: '숫자로 입력해 주세요. 예: 20,000' }
    else if (n <= 0) e.amount = { top: '금액은 0원보다 크게 입력해 주세요.', hint: '1원 이상으로 입력해 주세요. 예: 20,000' }
    if (!parseDate(date)) e.date = date.trim() ? '날짜는 2026.12.04처럼 입력해 주세요.' : '날짜를 입력해 주세요.'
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
    const data = { type, title: title.trim(), amount: n, date: parseDate(date), memo: memo.trim() }
    if (editing) {
      patch('ledger', entry.id, data)
    } else {
      add('ledger', { projectId, productId: null, optionLabel: '', deposits: [], ...data })
    }
    onClose()
    settle(editing ? '기록을 저장했어요.' : `${type === 'income' ? '기타 수입' : '기타 지출'} ${won(n)}을 저장했어요.`)
  }

  const top = errors.amount?.top || (!errors.amount && (errors.title || errors.date))
  const label = saving ? '저장 중…' : phase === 'failed' ? '다시 저장' : errors.amount ? '금액 수정' : editing ? '수정 저장' : '기록 저장'

  return (
    <Modal
      title={editing ? '수입·지출 수정' : '기타 수입·지출 추가'}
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
      {saving && <InlineStatus>기록을 저장하고 있어요.</InlineStatus>}
      {phase === 'failed' && <InlineStatus tone="error">저장하지 못했어요. 입력한 내용은 그대로 유지돼요.</InlineStatus>}
      <form
        className="ac-form"
        onSubmit={(ev) => {
          ev.preventDefault()
          save()
        }}
      >
        <TypeChoice value={type} onChange={setType} disabled={saving} />
        <AcField label="내역(필수)" error={errors.title}>
          {({ id, invalid, describedBy }) => (
            <Input
              id={id}
              invalid={invalid}
              aria-describedby={describedBy}
              value={title}
              readOnly={saving}
              placeholder="예: 포장재 구입"
              onChange={(ev) => (setTitle(ev.target.value), clear('title'))}
            />
          )}
        </AcField>
        <InlineAi
          kind="accounting"
          field="내역"
          label="AI로 내역 이름 정리"
          text={title}
          projectId={entry?.projectId || projectId}
          disabled={saving || (!title.trim() && !memo.trim())}
          context={[
            { label: '구분', value: type === 'income' ? '기타 수입' : '기타 지출' },
            { label: '금액', value: amount },
            { label: '메모', value: memo },
          ]}
          onApply={(t) => (setTitle(t), clear('title'))}
        />
        <AcField label="금액(원, 필수)" error={errors.amount?.hint}>
          {({ id, invalid, describedBy }) => (
            <Input
              id={id}
              ref={amountRef}
              invalid={invalid}
              aria-describedby={describedBy}
              inputMode="numeric"
              value={amount}
              readOnly={saving}
              placeholder="예: 20,000"
              onChange={(ev) => (setAmount(ev.target.value), clear('amount'))}
              onBlur={() => {
                const n = parseAmount(amount)
                if (!Number.isNaN(n) && n > 0) setAmount(amountText(n))
              }}
            />
          )}
        </AcField>
        <AcField label="날짜(필수)" error={errors.date}>
          {({ id, invalid, describedBy }) => (
            <Input
              id={id}
              invalid={invalid}
              aria-describedby={describedBy}
              value={date}
              readOnly={saving}
              placeholder="예: 2026.12.04"
              onChange={(ev) => (setDate(ev.target.value), clear('date'))}
            />
          )}
        </AcField>
        <AcField label="메모(선택)">
          {({ id }) => <Input id={id} value={memo} readOnly={saving} onChange={(ev) => setMemo(ev.target.value)} />}
        </AcField>
        <button type="submit" hidden aria-hidden tabIndex={-1} />
      </form>
    </Modal>
  )
}
