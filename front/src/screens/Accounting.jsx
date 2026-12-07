// AC-01 정산 · AC-02~06 기타 수입·지출 기록(확인·저장 중·저장·실패) · AC-07/11/12 판매 내역 · AC-08~10 입금 추가 · AC-13 수정 완료
// 정산 내역(/ledger)과 제품(/products)을 실제 데이터로 보여준다. 제품 판매 입금은 product_id가 붙은 수입 내역이다.
import { useState } from 'react'
import { go } from '../lib/router.js'
import { useProject } from '../lib/session.jsx'
import { useLoad } from '../api/client.js'
import { createEntry, deleteEntry, getLedger, updateEntry } from '../api/ledger.js'
import { listProducts } from '../api/products.js'
import { today } from '../api/tasks.js'
import { AppShell } from '../components/Shell.jsx'
import { Button, Choice, FormField, Toast } from '../components/ui.jsx'

const won = (n) => `${n < 0 ? '−' : n > 0 ? '+' : ''}${Math.abs(n).toLocaleString('ko-KR')}원`
const plain = (n) => `${(n || 0).toLocaleString('ko-KR')}원`
const dotted = (d) => (d ? d.replaceAll('-', '.') : '')
const signed = (e) => `${e.type === 'expense' ? '−' : '+'}${e.amount.toLocaleString('ko-KR')}원`
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
// '20,000' → 20000. 숫자가 아니면 NaN
const toAmount = (s) => (/^[0-9,]+$/.test(String(s).trim()) ? Number(String(s).replaceAll(',', '')) : NaN)
const amountOk = (s) => Number.isInteger(toAmount(s)) && toAmount(s) >= 1 && toAmount(s) <= 1_000_000_000_000
const withCommas = (n) => (n ? n.toLocaleString('ko-KR') : '')
const errorText = (e) => (e.status === 409 ? '다른 곳에서 이 기록이 바뀌었어요. 새로 불러온 뒤 다시 시도해 주세요.' : e.message)

// 등록 완료 제품의 판매 금액(판매 수량 × 옵션 판매가)과 받은 금액(그 제품에 연결한 수입)
function salesOf(products, entries) {
  return products
    .filter((p) => p.status === 'registered')
    .map((p) => {
      const options = p.options || []
      const sold = options.reduce((s, o) => s + (o.sold_quantity || 0), 0)
      const total = options.reduce((s, o) => s + (o.sold_quantity || 0) * (o.sale_price ?? p.sale_price ?? 0), 0)
      const deposits = entries.filter((e) => e.type === 'income' && e.product_id === p.id)
      const paid = deposits.reduce((s, e) => s + e.amount, 0)
      return { product: p, sold, total, paid, left: Math.max(0, total - paid), deposits, options: options.filter((o) => o.sold_quantity) }
    })
}

function AcLayout({ title, sub, children, overlay }) {
  return (
    <AppShell scope="project" active="accounting" overlay={overlay}>
      <div className="work-scroll" style={{ alignItems: 'center', padding: '32px clamp(24px, 4.5vw, 88px) 48px' }}>
        <div className="col g24" style={{ width: '100%', maxWidth: overlay ? 960 : 1080 }}>
          <div className="col g16">
            <h1 className="t-30b">{title}</h1>
            {sub && <p className="t-13r">{sub}</p>}
          </div>
          {children}
        </div>
      </div>
    </AppShell>
  )
}

function Loading({ title }) {
  return (
    <AcLayout title={title}>
      <div className="card">
        <p className="t-14r">불러오는 중이에요…</p>
      </div>
    </AcLayout>
  )
}

function Failed({ title, message, onRetry }) {
  return (
    <AcLayout title={title}>
      <div className="alert">
        <p className="t-14m">{message}</p>
      </div>
      <div className="row g12">
        {onRetry && (
          <Button size="sm" variant="secondary" onClick={onRetry}>
            다시 불러오기
          </Button>
        )}
        <Button variant="text" size="sm" onClick={() => go('/accounting')}>
          정산으로 돌아가기
        </Button>
      </div>
    </AcLayout>
  )
}

const useAccounting = (projectId) =>
  useLoad(() => Promise.all([getLedger(projectId), listProducts(projectId)]).then(([ledger, products]) => ({ ledger, products })), [projectId])

/* AC-01 */
export function Accounting() {
  const project = useProject()
  const { data, error, loading, reload } = useAccounting(project.id)
  const title = '실제로 오간 금액을 확인해요.'
  if (loading && !data) return <Loading title={title} />
  if (error) return <Failed title={title} message={error.message} onRetry={reload} />
  const { ledger, products } = data
  const sales = salesOf(products, ledger.entries).filter((s) => s.total > 0 || s.paid > 0)
  const saleTotal = sales.reduce((s, x) => s + x.total, 0)
  const left = sales.reduce((s, x) => s + x.left, 0)
  const rows = [
    ...sales.map((s) => [s.product.id, `${s.product.name} 판매`, `${won(s.paid)} 입금`, `남은 금액 ${plain(s.left)}`, `/accounting/sale?product=${s.product.id}`]),
    // 판매 행에 묶이지 않은 입금(제품이 지워졌거나 등록 전)은 따로 보여준다.
    ...ledger.entries.filter((e) => !sales.some((x) => x.product.id === e.product_id)).map((e) => [e.id, e.title, signed(e), dotted(e.date), `/accounting/record?id=${e.id}`]),
  ]
  const firstProduct = products.find((p) => p.status === 'registered')
  return (
    <AcLayout title={title} sub="제품 판매는 판매 내역과 연결해 집계해요. 그 외 거래만 기타 수입·지출로 추가해주세요.">
      <div className="row g16">
        {[
          ['받은 금액', won(ledger.income), saleTotal ? `판매금액 ${plain(saleTotal)}을 포함한 전체 수입` : '기록한 수입 합계', false],
          ['지출', won(-ledger.expense), '실제로 사용한 금액', true],
          ['아직 받을 금액', plain(left), '입금 대기 중인 판매금액', false],
        ].map(([t, n, b, red]) => (
          <div key={t} className="metric" style={{ minHeight: 132, gap: 12 }}>
            <p className="t-13r">{t}</p>
            <p className={`t-24sb ${red ? 'c-brand' : ''}`}>{n}</p>
            <p className="t-12r">{b}</p>
          </div>
        ))}
      </div>
      {rows.length === 0 && (
        <div className="card">
          <p className="t-14r">아직 기록한 수입·지출이 없어요. 판매나 지출이 생기면 여기에 모여요.</p>
        </div>
      )}
      {rows.map(([id, t, a, b, to]) => (
        <button key={id} type="button" className="ac-row" onClick={() => go(to)}>
          <span className="t-14m grow">{t}</span>
          <span className="t-14r" style={{ width: 216 }}>
            {a}
          </span>
          <span className="t-14r" style={{ width: 200 }}>
            {b}
          </span>
          <span className="t-13r">내역 보기</span>
        </button>
      ))}
      <div className="row g12">
        <Button size="sm" onClick={() => go('/accounting/new')}>
          기타 수입·지출 추가
        </Button>
        <Button variant="secondary" size="sm" onClick={() => go(firstProduct ? `/products/${firstProduct.id}?dialog=sale` : '/products')}>
          제품 판매 기록
        </Button>
      </div>
    </AcLayout>
  )
}

// 작성 중인 기록은 다른 화면에 다녀와도 남는다(같은 탭 안에서).
const draftKey = (projectId) => `ax.accountingDraft:${projectId}`
const blank = () => ({ kind: '지출', item: '', amount: '', date: today(), memo: '' })
function readDraft(projectId) {
  try {
    return JSON.parse(sessionStorage.getItem(draftKey(projectId)) || 'null')
  } catch {
    return null
  }
}
function writeDraft(projectId, form) {
  try {
    if (form) sessionStorage.setItem(draftKey(projectId), JSON.stringify(form))
    else sessionStorage.removeItem(draftKey(projectId))
  } catch {
    /* 저장소를 못 쓰는 브라우저 */
  }
}

/* AC-02 ~ AC-06 */
export function AccountingNew() {
  const project = useProject()
  const [f, setF] = useState(() => readDraft(project.id) || blank())
  const [state, setState] = useState('edit')
  const [saved, setSaved] = useState(null)
  const [saveError, setSaveError] = useState(null)
  const set = (k) => (v) =>
    setF((o) => {
      const next = { ...o, [k]: v }
      writeDraft(project.id, next)
      return next
    })
  const amountBad = !amountOk(f.amount)
  const dateBad = !DATE_RE.test(f.date || '')
  const saveRecord = async () => {
    if (amountBad || dateBad || !f.item.trim()) return setState('check')
    setState('saving')
    setSaveError(null)
    try {
      const entry = await createEntry(project.id, {
        type: f.kind === '수입' ? 'income' : 'expense',
        title: f.item.trim(),
        amount: toAmount(f.amount),
        date: f.date,
        note: f.memo.trim(),
      })
      writeDraft(project.id, null)
      setSaved(entry)
      setState('saved')
    } catch (e) {
      setSaveError(e.message)
      setState('failed')
    }
  }
  if (state === 'saved' && saved)
    return (
      <AcLayout title="기록을 저장했어요." sub={`${saved.type === 'expense' ? '지출' : '수입'} · ${saved.title} · ${dotted(saved.date)}`}>
        <div className="card">
          <p className="t-18sb">{signed(saved)}</p>
          <p className="t-14r">{saved.note || '메모 없음'}</p>
        </div>
        <div className="row g12">
          <Button size="sm" onClick={() => go('/accounting')}>
            정산으로 돌아가기
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setF(blank())
              setSaved(null)
              setState('edit')
            }}
          >
            새 기록 추가
          </Button>
        </div>
      </AcLayout>
    )
  const check = state === 'check'
  return (
    <AcLayout title={state === 'failed' ? '기록을 저장하지 못했어요.' : '기타 수입·지출을 기록해요.'}>
      {state === 'failed' && (
        <div className="alert">
          <p className="t-14m">{`${saveError} 입력한 내용은 그대로 남아 있어요.`}</p>
        </div>
      )}
      <div className="col g16" style={{ width: '100%', maxWidth: 900 }}>
        <div className="col g8">
          <p className="t-14m">구분</p>
          <div className="row g12">
            {['지출', '수입'].map((k) => (
              <Choice key={k} selected={f.kind === k} onClick={() => set('kind')(k)}>
                {k}
              </Choice>
            ))}
          </div>
        </div>
        <FormField
          label="내역(필수)"
          placeholder={f.kind === '지출' ? '예: 포장재 추가 구입' : '예: 플리마켓 참가 지원금'}
          value={f.item}
          onChange={set('item')}
          invalid={check && !f.item.trim()}
          hint={check && !f.item.trim() ? '내역을 입력해주세요.' : undefined}
        />
        <FormField
          label="금액(필수)"
          placeholder="예: 20,000"
          value={f.amount}
          onChange={set('amount')}
          invalid={check && amountBad}
          hint={check && amountBad ? '1원 이상, 숫자로 된 금액을 입력해주세요.' : undefined}
        />
        <FormField label="날짜(필수)" type="date" value={f.date} onChange={set('date')} invalid={check && dateBad} hint={check && dateBad ? '날짜를 골라주세요.' : undefined} />
        <FormField label="메모" placeholder="메모를 입력하세요." value={f.memo} onChange={set('memo')} />
        <div className="row g12">
          <Button size="sm" disabled={state === 'saving'} onClick={saveRecord}>
            {state === 'saving' ? '저장 중…' : state === 'failed' ? '다시 저장' : '기록 저장'}
          </Button>
          <Button
            variant="text"
            size="sm"
            onClick={() => {
              writeDraft(project.id, null)
              go('/accounting')
            }}
          >
            취소
          </Button>
        </div>
      </div>
    </AcLayout>
  )
}

/* AC-07 · 08 · 09 · 10 · 11 · 12 · 13 판매 내역과 입금 · /accounting/sale?product=제품id */
export function AccountingSale({ query }) {
  const project = useProject()
  const { data, error, loading, reload, setData } = useAccounting(project.id)
  const [adding, setAdding] = useState(query.add === '1')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(today)
  const [busy, setBusy] = useState(false)
  const [saveError, setSaveError] = useState(null)
  const [toast, setToast] = useState(null)
  const title = '판매 내역'
  if (loading && !data) return <Loading title={title} />
  if (error) return <Failed title={title} message={error.message} onRetry={reload} />
  const sale = salesOf(data.products, data.ledger.entries).find((s) => s.product.id === query.product)
  if (!sale) return <Failed title={title} message="판매 내역을 찾을 수 없어요. 등록을 완료한 제품의 판매만 볼 수 있어요." />
  const { product, total, paid, left } = sale
  const n = toAmount(amount)
  const over = !amountOk(amount) || (total > 0 && n > left)
  const saveDeposit = async () => {
    setBusy(true)
    setSaveError(null)
    try {
      const entry = await createEntry(project.id, { type: 'income', title: `${product.name} 판매 입금`, amount: n, date, note: '', product_id: product.id })
      setData((d) => ({ ...d, ledger: { ...d.ledger, income: d.ledger.income + entry.amount, entries: [entry, ...d.ledger.entries] } }))
      setAdding(false)
      setAmount('')
      setToast('입금을 저장했어요.')
    } catch (e) {
      setSaveError(e.message)
    } finally {
      setBusy(false)
    }
  }
  const optionText = sale.options.map((o) => `${[o.color, o.size].filter(Boolean).join(' / ') || o.name} ${o.sold_quantity}개`).join(', ')
  return (
    <AcLayout title={`${product.name} 판매`} sub="판매 금액은 제품에 기록한 판매 수량과 판매가로 계산해요. 입금을 추가해도 판매 수량은 다시 차감하지 않아요.">
      <div className="row g16">
        {[
          ['판매 금액', plain(total)],
          ['받은 금액', won(paid)],
          ['남은 금액', plain(left)],
        ].map(([t, v]) => (
          <div key={t} className="metric">
            <p className="t-13r">{t}</p>
            <p className="t-24sb">{v}</p>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding: 0, gap: 0 }}>
        {[
          ['판매 수량', `${sale.sold}개${optionText ? ` · ${optionText}` : ''}`],
          ['입금 상태', total > 0 && left === 0 ? '입금 완료' : paid > 0 ? '일부 입금' : '미입금'],
          ...sale.deposits.map((e) => [`입금 ${dotted(e.date)}`, `${won(e.amount)}${e.note ? ` · ${e.note}` : ''}`]),
        ].map(([l, v], i) => (
          <div key={`${l}-${i}`} className="row g24" style={{ padding: '16px 24px', borderBottom: '1px solid var(--ax-border-subtle)' }}>
            <p className="t-14r c-secondary" style={{ width: 120 }}>
              {l}
            </p>
            <p className="t-14r">{v}</p>
          </div>
        ))}
      </div>
      {adding ? (
        <div className="card">
          <p className="t-18sb">입금 추가</p>
          {saveError && <p className="field__error">{saveError}</p>}
          <div className="row-top g16">
            <FormField
              label="입금액(필수)"
              placeholder={left ? withCommas(left) : '예: 50,000'}
              value={amount}
              onChange={setAmount}
              invalid={!!amount && over}
              hint={amount && over ? (total > 0 ? `1원 이상, 남은 금액 ${plain(left)} 이하로 입력해주세요.` : '1원 이상, 숫자로 된 금액을 입력해주세요.') : undefined}
              style={{ flex: 1 }}
            />
            <FormField label="입금일(필수)" type="date" value={date} onChange={setDate} style={{ flex: 1 }} />
          </div>
          <div className="row g12">
            <Button size="sm" disabled={over || !DATE_RE.test(date) || busy} onClick={saveDeposit}>
              {busy ? '저장 중…' : '입금 저장'}
            </Button>
            <Button variant="text" size="sm" onClick={() => setAdding(false)}>
              취소
            </Button>
          </div>
        </div>
      ) : (
        <div className="row g12">
          <Button size="sm" disabled={total > 0 && left === 0} onClick={() => setAdding(true)}>
            입금 추가
          </Button>
          <Button variant="secondary" size="sm" onClick={() => go(`/products/${product.id}/history`)}>
            판매 기록 보기
          </Button>
          <Button variant="text" size="sm" onClick={() => go('/accounting')}>
            정산으로 돌아가기
          </Button>
        </div>
      )}
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AcLayout>
  )
}

/* /accounting/record?id=내역id */
export function AccountingRecord({ query }) {
  const project = useProject()
  const { data, error, loading, reload, setData } = useLoad(() => getLedger(project.id), [project.id])
  const [edit, setEdit] = useState(false)
  const [f, setF] = useState(null)
  const [busy, setBusy] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [saveError, setSaveError] = useState(null)
  const [toast, setToast] = useState(null)
  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }))
  const title = '정산 기록'
  if (loading && !data) return <Loading title={title} />
  if (error) return <Failed title={title} message={error.message} onRetry={reload} />
  const entry = data.entries.find((e) => e.id === query.id)
  if (!entry) return <Failed title={title} message="기록을 찾을 수 없어요. 이미 삭제됐을 수 있어요." />
  const form = edit && f ? f : { item: entry.title, amount: withCommas(entry.amount), date: entry.date, memo: entry.note || '' }
  const bad = !form.item.trim() ? '내역을 입력해주세요.' : !amountOk(form.amount) ? '1원 이상, 숫자로 된 금액을 입력해주세요.' : !DATE_RE.test(form.date) ? '날짜를 골라주세요.' : null
  const save = async () => {
    if (bad) return setSaveError(bad)
    setBusy(true)
    setSaveError(null)
    try {
      const updated = await updateEntry(project.id, entry.id, {
        title: form.item.trim(),
        amount: toAmount(form.amount),
        date: form.date,
        note: form.memo.trim(),
        revision: entry.revision,
      })
      setData((d) => ({ ...d, entries: d.entries.map((e) => (e.id === updated.id ? updated : e)) }))
      setEdit(false)
      setToast('기록을 수정했어요.')
    } catch (e) {
      setSaveError(errorText(e))
    } finally {
      setBusy(false)
    }
  }
  const remove = async () => {
    setBusy(true)
    setSaveError(null)
    try {
      await deleteEntry(project.id, entry.id)
      go(entry.product_id ? `/accounting/sale?product=${entry.product_id}` : '/accounting')
    } catch (e) {
      setSaveError(errorText(e))
      setBusy(false)
    }
  }
  const kind = entry.type === 'expense' ? '지출' : entry.product_id ? '판매 입금' : '수입'
  return (
    <AcLayout title={entry.title} sub={`${kind} · ${dotted(entry.date)} · ${signed(entry)}`}>
      <div key={edit ? 'edit' : 'view'} className="col g16" style={{ width: '100%', maxWidth: 900 }}>
        <FormField label="내역" value={form.item} onChange={edit ? set('item') : undefined} />
        <FormField label="금액" value={form.amount} onChange={edit ? set('amount') : undefined} />
        <FormField label="날짜" type={edit ? 'date' : 'text'} value={edit ? form.date : dotted(form.date)} onChange={edit ? set('date') : undefined} />
        <FormField label="메모" value={form.memo} onChange={edit ? set('memo') : undefined} />
        {saveError && <p className="field__error">{saveError}</p>}
        {confirm && (
          <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
            <p className="t-16sb">이 기록을 삭제할까요?</p>
            <p className="t-13r">삭제하면 정산 합계에서 빠져요.</p>
            <div className="row g8">
              <Button variant="secondary" size="sm" onClick={() => setConfirm(false)}>
                취소
              </Button>
              <Button size="sm" disabled={busy} onClick={remove}>
                {busy ? '삭제 중…' : '삭제'}
              </Button>
            </div>
          </div>
        )}
        <div className="row g12">
          {edit ? (
            <>
              <Button size="sm" disabled={busy} onClick={save}>
                {busy ? '저장 중…' : '수정 저장'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setEdit(false)
                  setSaveError(null)
                }}
              >
                수정 취소
              </Button>
            </>
          ) : (
            <>
              <Button
                size="sm"
                onClick={() => {
                  setF(form)
                  setEdit(true)
                  setConfirm(false)
                }}
              >
                기록 수정
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setConfirm(true)}>
                삭제
              </Button>
            </>
          )}
          <Button variant="text" size="sm" onClick={() => go(entry.product_id ? `/accounting/sale?product=${entry.product_id}` : '/accounting')}>
            {entry.product_id ? '판매 내역으로 돌아가기' : '정산으로 돌아가기'}
          </Button>
        </div>
      </div>
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AcLayout>
  )
}
