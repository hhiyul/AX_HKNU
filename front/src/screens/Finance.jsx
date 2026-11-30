// 14 정산 — 백엔드 /projects/{id}/ledger
// HF-FN-01 프로젝트 정산 · FN-02 지출 기록 후 · FN-03 수입 상세 · FN-04 수입·지출 기록 · FN-05 필터
// FN-06 증빙 · FN-07 지출 필터 결과 · FN-08 판매·미입금 · FN-09 입금 기록 저장 · FN-10 거래 상세
// 내역마다 증빙 파일(저장함 파일·새로 올린 파일)과 거래처를 연결한다.
// 판매·미입금은 제품의 판매 기록(/sales)에서 읽고, 입금을 적으면 정산 수입 내역으로 남는다.
import { useLayoutEffect, useRef, useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Choice, Dialog, Field, InfoCard, LoadState, MetricCard, Page, Toast } from '../components/ui.jsx'
import { addPayment, createEntry, deleteEntry, getLedger, listSales, restoreEntry, updateEntry } from '../api/ledger.js'
import { fileUrl, listContacts, listFiles, uploadFile } from '../api/library.js'
import TrashDialog from '../components/TrashDialog.jsx'
import { today } from '../api/tasks.js'
import { useLoad } from '../api/client.js'
import { paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const won = (n) => `${Number(n || 0).toLocaleString('ko-KR')}원`
const signed = (e) => `${e.type === 'income' ? '+' : '−'}${Number(e.amount).toLocaleString('ko-KR')}원`
const KIND = { income: '수입', expense: '지출' }
const dotted = (iso) => iso.replaceAll('-', '.')

// HF-FN 금액 01~18 · 금액 입력 규칙
// - 빈칸에서 시작, 숫자(쉼표 포함)만 쓰면 3자리마다 쉼표를 붙이고 커서는 고치던 자리 근처에 둔다.
// - 빈칸과 0을 따로 안내하고, 30만원·1.5 같은 값은 그대로 둔 채 안내만 한다(숫자만 남기지 않음).
// - 서버에는 쉼표 없는 숫자를 보낸다.
const MONEY_HINT = {
  empty: '금액을 입력해주세요.',
  zero: '금액을 1원 이상 입력해주세요.',
  invalid: '금액은 숫자로 써주세요. 300000처럼 입력할 수 있어요.',
  decimal: '소수점 없이 원 단위로 입력해주세요.',
}

export function parseMoney(raw) {
  const t = String(raw ?? '').trim()
  if (!t) return { state: 'empty' }
  if (/^[\d,]+$/.test(t)) {
    const n = Number(t.replace(/,/g, ''))
    return n === 0 ? { state: 'zero', value: 0 } : { state: 'ok', value: n }
  }
  if (/^[\d,]*\.\d*$/.test(t)) return { state: 'decimal' }
  return { state: 'invalid' }
}

const withComma = (digits) => (digits === '' ? '' : Number(digits).toLocaleString('ko-KR'))

function MoneyField({ id, label, value, onChange, touched, disabled }) {
  const parsed = parseMoney(value)
  const warn = parsed.state !== 'ok' && (parsed.state !== 'empty' || touched)
  const input = useRef(null)
  const caretAt = useRef(null)
  // 쉼표가 붙어도 커서를 같은 숫자 뒤에 둔다(화면이 그려진 직후에 맞춘다).
  useLayoutEffect(() => {
    if (caretAt.current == null || !input.current) return
    try { input.current.setSelectionRange(caretAt.current, caretAt.current) } catch { /* 포커스가 없으면 무시 */ }
    caretAt.current = null
  }, [value])
  const change = (e) => {
    const raw = e.target.value
    if (!/^[\d,]*$/.test(raw)) { onChange(raw); return } // 숫자가 아닌 값은 그대로 두고 안내만
    const caret = e.target.selectionStart ?? raw.length
    const digitsBefore = raw.slice(0, caret).replace(/,/g, '').length
    const digits = raw.replace(/,/g, '').replace(/^0+(?=\d)/, '').slice(0, 13)
    const next = withComma(digits)
    let pos = 0
    let seen = 0
    while (pos < next.length && seen < digitsBefore) { if (next[pos] !== ',') seen += 1; pos += 1 }
    caretAt.current = pos
    onChange(next)
  }
  return (
    <div className="field">
      <label className="t-control" htmlFor={id}>{label}</label>
      <div className={`money${warn ? ' money--warn' : ''}`}>
        <input ref={input} id={id} className="field__input field__input--line" type="text" inputMode="numeric" autoComplete="off"
          value={value} disabled={disabled} aria-invalid={warn || undefined} aria-describedby={`${id}-hint`} onChange={change} />
        <span className="money__unit t-control c-body">원</span>
      </div>
      <p id={`${id}-hint`} className={warn ? 't-ui field__hint--warn' : 't-ui c-body'}>
        {warn ? MONEY_HINT[parsed.state] : '숫자를 입력하면 쉼표가 자동으로 붙어요.'}
      </p>
    </div>
  )
}

const Req = () => <span className="req-badge">필수</span>

// FN-04 기록 · 상세에서 수정 — 저장은 한 번만, 실패하면 쓴 내용을 그대로 두고 다시 기록할 수 있다.
function RecordDialog({ initial, busy, onClose, onSave, onDelete }) {
  const { project, brand } = useWorkspace()
  const files = useLoad(() => listFiles(project.id), [project.id])
  const contacts = useLoad(() => listContacts(project.id), [project.id])
  const [evidence, setEvidence] = useState((initial?.evidence || []).map((f) => f.id))
  const [contactId, setContactId] = useState(initial?.contact?.id || '')
  const [uploading, setUploading] = useState(false)
  const upload = useRef(null)
  const [type, setType] = useState(initial?.type || 'expense')
  const [title, setTitle] = useState(initial?.title || '')
  const [amount, setAmount] = useState(initial ? withComma(String(initial.amount)) : '')
  const [date, setDate] = useState(initial?.date || today())
  const [note, setNote] = useState(initial?.note || '')
  const [touched, setTouched] = useState(false)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)
  const money = parseMoney(amount)
  const ok = title.trim() && money.state === 'ok' && date
  const lock = saving || busy

  const submit = async () => {
    setTouched(true)
    if (!ok || lock) return
    setSaving(true)
    setFailed(false)
    try {
      await onSave({ type, title: title.trim(), amount: money.value, date, note: note.trim(), evidence_ids: evidence, contact_id: contactId || null })
    } catch {
      setSaving(false)
      setFailed(true)
    }
  }

  return (
    <Dialog title={initial ? '수입·지출 수정' : '수입·지출 기록'} onClose={lock ? undefined : onClose}
      actions={<>
        {initial && <Button onClick={onDelete} disabled={lock}>삭제</Button>}
        <Button onClick={onClose} disabled={lock}>취소</Button>
        <Button tone={ok && !lock ? 'blue' : undefined} disabled={lock} aria-busy={saving}
          onClick={submit}>{saving ? '기록 중…' : failed ? '다시 기록하기' : initial ? '변경 저장' : '기록하기'}</Button>
      </>}>
      <div className="field">
        <label className="t-control" htmlFor="fin-kind">구분</label>
        <select id="fin-kind" className="field__input field__input--line" value={type} disabled={lock} onChange={(e) => setType(e.target.value)}>
          <option value="expense">지출</option><option value="income">수입</option>
        </select>
      </div>
      <Field id="fin-title" label={<>내역 <Req /></>} value={title} maxLength={100} placeholder="예: 포장재 구매" disabled={lock}
        onChange={(e) => setTitle(e.target.value)} help={touched && !title.trim() ? '내역을 입력해주세요.' : undefined} />
      <MoneyField id="fin-amount" label={<>금액 (원) <Req /></>} value={amount} onChange={setAmount} touched={touched} disabled={lock} />
      <Field id="fin-date" type="date" label={<>날짜 <Req /></>} value={date} disabled={lock} onChange={(e) => setDate(e.target.value)} />
      <Field id="fin-memo" label="메모" value={note} maxLength={200} disabled={lock} onChange={(e) => setNote(e.target.value)} />
      <div className="field">
        <label className="t-control" htmlFor="fin-contact">거래처</label>
        <select id="fin-contact" className="field__input field__input--line" value={contactId} disabled={lock} onChange={(e) => setContactId(e.target.value)}>
          <option value="">연결 안 함</option>
          {(contacts.data || []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <div className="field">
        <p className="t-control">증빙 파일 · {evidence.length}개 연결</p>
        <div className="choice-row">
          {(files.data || []).map((f) => (
            <Choice key={f.id} selected={evidence.includes(f.id)}
              onClick={() => setEvidence(evidence.includes(f.id) ? evidence.filter((x) => x !== f.id) : [...evidence, f.id])}>{f.file_name}</Choice>
          ))}
        </div>
        <input ref={upload} type="file" hidden onChange={async (e) => {
          const file = e.target.files[0]
          e.target.value = ''
          if (!file) return
          setUploading(true)
          try {
            const saved = await uploadFile(file, { projectId: project.id, brandId: brand?.id })
            files.setData((list) => [saved, ...(list || [])])
            setEvidence((cur) => [...cur, saved.id])
          } catch { /* 올리지 못하면 연결하지 않는다 */ } finally { setUploading(false) }
        }} />
        <div className="btn-row"><Button disabled={lock || uploading} onClick={() => upload.current.click()}>{uploading ? '올리는 중…' : '영수증·견적서 올리기'}</Button></div>
      </div>
      {failed && (
        <div className="notice" role="alert">
          <p className="t-row-title c-warning">{KIND[type]}을 기록하지 못했어요.</p>
          <p className="t-ui">쓴 내용은 그대로 있어요. 다시 기록할 수 있어요.</p>
        </div>
      )}
    </Dialog>
  )
}

function FilterDialog({ value, onClose, onApply }) {
  const [v, setV] = useState(value)
  const opts = [['전체', '수입과 지출 함께 보기'], ['지출', '실제 지출한 내역만 보기'], ['수입', '실제 입금된 내역만 보기']]
  return (
    <Dialog title="거래 내역 필터" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button size={44} tone="ink" onClick={() => onApply(v)}>적용하기</Button></>}>
      <Field id="fin-period" label="기간" defaultValue="전체 기간" />
      {opts.map(([k, d]) => (
        <label key={k} className="radio-row">
          <input type="radio" name="fin-kind-filter" checked={v === k} onChange={() => setV(k)} />
          <span className="stack-8"><span className="t-row-title" style={{ fontSize: 16 }}>{k}</span><span className="t-ui">{d}</span></span>
        </label>
      ))}
    </Dialog>
  )
}

// HF-FN-03 수입 내역 · FN-06 증빙 · FN-10 거래 상세 — 연결한 증빙 파일·거래처·판매 기록
function DetailDialog({ entry, onClose, onEdit }) {
  const income = entry.type === 'income'
  return (
    <Dialog title={income ? '수입 내역' : `${entry.title} · 거래 상세`} size={income ? 'income' : 'small'} onClose={onClose}
      actions={<><Button size={44} onClick={onEdit}>수정</Button><Button size={44} tone="ink" onClick={onClose}>확인</Button></>}>
      <p className="t-row-title" style={{ fontSize: 16 }}>{entry.title}</p>
      <p className="t-control">{income ? '입금일' : '지출일'}  {dotted(entry.date)}</p>
      <p className="t-heading">{income ? '수입' : '지출'}  {signed(entry)}</p>
      {entry.note && <p className="t-control">{entry.note}</p>}
      {entry.contact && <p className="t-control">거래처 · {entry.contact.name}</p>}
      {entry.sale_id && <p className="t-control">판매 기록에서 받은 입금이에요.</p>}
      {entry.evidence.length ? (
        <div className="stack-8">
          <p className="t-control">연결 자료 {entry.evidence.length}개</p>
          {entry.evidence.map((f) => (
            <button key={f.id} type="button" className="link-btn link-btn--ink" onClick={() => window.open(fileUrl(f.id), '_blank', 'noopener')}>{f.file_name}</button>
          ))}
        </div>
      ) : <p className="t-control">연결 자료: 아직 연결한 증빙이 없어요. 수정에서 연결할 수 있어요.</p>}
      <div className="btn-row"><Button size={44} href={paths.library}>저장함에서 보기</Button></div>
      <p className="t-ui">{income ? '실제 입금 내역' : '실제 지출 내역'}</p>
    </Dialog>
  )
}

export default function Finance({ dialog, filter: initialFilter }) {
  const { project } = useWorkspace()
  const res = useLoad(() => getLedger(project.id), [project.id])
  const ledger = res.data || { income: 0, expense: 0, entries: [] }
  const [filter, setFilter] = useState(initialFilter || '전체')
  const [open, setOpen] = useState(dialog === 'record' || dialog === 'filter' ? { type: dialog } : null)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const [success, setSuccess] = useState('')
  const entries = [...ledger.entries].sort((a, b) => b.date.localeCompare(a.date))
  const shown = entries.filter((e) => filter === '전체' || KIND[e.type] === filter)
  const current = open?.id && entries.find((e) => e.id === open.id)

  // FN-14~18: 새 기록은 한 번만 요청하고, 응답이 모호하면 이미 저장됐는지 확인한 뒤에만 목록·합계를 갱신한다.
  const record = async (body) => {
    try {
      await createEntry(project.id, body)
    } catch (err) {
      if (err.status !== 0 && err.status < 500) throw err
      const fresh = await getLedger(project.id).catch(() => null)
      const saved = fresh?.entries.some((e) => e.type === body.type && e.title === body.title && e.amount === body.amount && e.date === body.date
        && !ledger.entries.some((old) => old.id === e.id))
      if (!saved) throw err
    }
    res.reload()
    setOpen(null)
    setSuccess(`${KIND[body.type]} ${won(body.amount)}을 기록했어요.`)
  }

  const run = async (job, message) => {
    setBusy(true)
    try {
      await job()
      res.reload() // 합계는 백엔드가 계산하므로 다시 받는다
      setOpen(null)
      setToast(message)
    } catch (err) {
      setToast(err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 수정했어요. 새로고침 후 다시 시도해주세요.' : err.message)
    } finally { setBusy(false) }
  }

  return (
    <Shell section="finance">
      <Page title="정산" subtitle={`${project.name} · 실제 입출금과 예상 비용을 구분해 확인하세요.`}
        actions={<><Button onClick={() => setOpen({ type: 'trash' })}>휴지통</Button><Button tone="soft" href={paths.chatFrom('finance')}>AI로 정산 살펴보기</Button><Button tone="blue" onClick={() => setOpen({ type: 'record' })}>수입·지출 기록</Button></>}>
        <LoadState res={res}>
          <div className="cols-3">
            <InfoCard title={`실제 수입 ${won(ledger.income)}`} body="입금된 금액" />
            <InfoCard title={`실제 지출 ${won(ledger.expense)}`} body="지출한 금액" />
            {/* 결과 금액이 빼기 기호와 헷갈리지 않게 ':'로 나누고, 마이너스는 '−'로 붙인다 */}
            <InfoCard title={`수입 − 지출 : ${ledger.income - ledger.expense < 0 ? '−' : ''}${won(Math.abs(ledger.income - ledger.expense))}`} body="전체 원가를 반영한 최종 이익과 구분" />
          </div>
          <div className="stack-16">
            <div className="row">
              <p className="t-section" style={{ flex: 1, fontSize: 22 }}>거래 내역 · {shown.length}건</p>
              <Button tone="ghost" onClick={() => setOpen({ type: 'filter' })}>전체 기간</Button>
              <Button tone="ghost" onClick={() => setOpen({ type: 'filter' })}>{filter === '전체' ? '전체 구분' : filter}</Button>
              <Button href={paths.unpaid}>미입금 {won(ledger.unpaid || 0)}</Button>
            </div>
            <div className="table">
              <div className="table__head t-ui">
                <span style={{ width: 128 }}>날짜</span><span style={{ width: 60 }}>구분</span><span className="table__grow">내용</span>
                <span style={{ width: 140, textAlign: 'right' }}>금액</span><span style={{ width: 160 }}>연결 자료</span><span style={{ width: 80 }}>상세</span>
              </div>
              {shown.map((e) => (
                <div key={e.id} className="table__row t-control" style={{ minHeight: 87 }}>
                  <span style={{ width: 128 }}>{dotted(e.date)}</span><span style={{ width: 60 }}>{KIND[e.type]}</span>
                  <span className="table__grow t-row-title" style={{ fontSize: 16 }}>{e.title}</span>
                  <span style={{ width: 140, textAlign: 'right' }}>{signed(e)}</span>
                  <span className="t-ui" style={{ width: 160 }}>{e.evidence.length ? `증빙 ${e.evidence.length}개` : e.sale_id ? '판매 입금' : '증빙 미연결'}{e.contact ? ` · ${e.contact.name}` : ''}</span>
                  <button type="button" className="link-btn link-btn--ink" style={{ width: 80 }} onClick={() => setOpen({ type: 'detail', id: e.id })}>{e.type === 'income' ? '내역 보기' : '증빙 보기'}</button>
                </div>
              ))}
              {!shown.length && (
                <p className="t-control table__empty">{entries.length ? '조건에 맞는 거래가 없어요.' : '아직 기록한 수입·지출이 없어요. 오른쪽 위에서 기록해보세요.'}</p>
              )}
            </div>
          </div>
        </LoadState>
        <div className="notice notice--roomy">
          <p className="t-section" style={{ fontSize: 22 }}>예상 비용</p>
          <p className="t-control c-body">시제품 제작 견적 0원 · 실제 지출에 포함되지 않아요.</p>
          <div className="btn-row">
            <Button tone="ghost" href={paths.library}>견적서 열기</Button>
            <Button tone="ghost" href={paths.docs}>문서 예산 항목</Button>
          </div>
        </div>
      </Page>
      {open?.type === 'record' && (
        <RecordDialog busy={busy} onClose={() => setOpen(null)} onSave={record} />
      )}
      {open?.type === 'edit' && current && (
        <RecordDialog initial={current} busy={busy} onClose={() => setOpen(null)}
          onSave={(b) => run(() => updateEntry(project.id, current.id, { ...b, revision: current.revision }), '변경 내용을 저장했어요.')}
          onDelete={() => run(() => deleteEntry(project.id, current.id), '내역을 휴지통으로 옮겼어요.')} />
      )}
      {open?.type === 'detail' && current && (
        <DetailDialog entry={current} onClose={() => setOpen(null)} onEdit={() => setOpen({ type: 'edit', id: current.id })} />
      )}
      {open?.type === 'filter' && <FilterDialog value={filter} onClose={() => setOpen(null)} onApply={(v) => { setFilter(v); setOpen(null) }} />}
      {open?.type === 'trash' && (
        <TrashDialog title="정산 휴지통" onClose={() => setOpen(null)} onRestored={res.reload}
          load={() => getLedger(project.id, 'trash').then((l) => l.entries)}
          describe={(e) => ({ title: `${e.title} · ${won(e.amount)}`, meta: `${e.type === 'income' ? '수입' : '지출'} · ${e.date.replaceAll('-', '.')}` })}
          restore={(e) => restoreEntry(project.id, e.id)} />
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
      {success && <Toast tone="success" message={success} onDone={() => setSuccess('')} />}
    </Shell>
  )
}

// HF-FN-08 판매·미입금 내역 · FN-09 입금 기록을 저장했어요
// 판매 기록(제품 상세의 판매 기록)마다 판매 금액·입금액·미입금액을 보여주고, 입금을 적으면 정산 수입으로 남긴다.
function PaymentDialog({ sale, onClose, onSaved }) {
  const { project } = useWorkspace()
  const [amount, setAmount] = useState(withComma(String(sale.unpaid_amount)))
  const [date, setDate] = useState(today())
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const money = parseMoney(amount)
  const over = money.state === 'ok' && money.value > sale.unpaid_amount
  const save = async () => {
    setBusy(true)
    try {
      onSaved(await addPayment(project.id, sale.id, { amount: money.value, date }), money.value, date)
    } catch (err) { setBusy(false); setError(err.message) }
  }
  return (
    <Dialog title="입금 기록" onClose={busy ? undefined : onClose}
      actions={<><Button onClick={onClose} disabled={busy}>취소</Button><Button tone="blue" disabled={money.state !== 'ok' || over || !date || busy} onClick={save}>입금 기록 저장</Button></>}>
      <p className="t-control">{sale.product_name} · 판매일 {dotted(sale.date)} · 미입금 {won(sale.unpaid_amount)}</p>
      <p className="t-control">입금을 기록해도 판매 수량과 재고는 다시 변경되지 않아요.</p>
      <MoneyField id="paid-amount" label="입금액 (원)" value={amount} onChange={setAmount} />
      <Field id="paid-date" type="date" label="입금일" value={date} onChange={(e) => setDate(e.target.value)} />
      {(over || error) && <p className="t-ui c-warning" role="alert">{error || '입금액이 미입금액보다 많아요.'}</p>}
    </Dialog>
  )
}

export function Unpaid() {
  const { project } = useWorkspace()
  const res = useLoad(() => listSales(project.id), [project.id])
  const [onlyUnpaid, setOnlyUnpaid] = useState(true)
  const [paying, setPaying] = useState(null)
  const [done, setDone] = useState(null)
  const sales = res.data?.sales || []
  const shown = onlyUnpaid ? sales.filter((x) => x.unpaid_amount > 0) : sales
  const count = sales.reduce((n, x) => n + x.lines.reduce((m, l) => m + l.quantity, 0), 0)
  const amount = sales.reduce((n, x) => n + x.amount, 0)
  const paid = sales.reduce((n, x) => n + x.paid_amount, 0)
  return (
    <Shell section="finance">
      <Page title="판매·미입금 내역" subtitle="판매 수량과 실제 입금은 구분해서 관리해요.">
        <LoadState res={res}>
          <div className="cols-4">
            <MetricCard label="판매 수량" value={`${count}개`} note="재고에 반영됨" />
            <MetricCard label="판매 금액" value={won(amount)} note="판매 당시 단가 기준" />
            <MetricCard label="입금액" value={won(paid)} note="정산 수입으로 남은 입금" />
            <MetricCard label="미입금액" value={won(res.data?.unpaid || 0)} note="판매 금액 − 누적 입금액" />
          </div>
          {done && (
            <div className="notice notice--roomy">
              <p className="t-row-title">입금 기록을 저장했어요.</p>
              <p className="t-control">입금 {won(done.amount)} · {dotted(done.date)} · 남은 미입금 {won(done.sale.unpaid_amount)}<br />판매 수량과 재고는 다시 변경되지 않았어요.</p>
              <div className="btn-row btn-row--tight">
                <Button href={paths.finance}>정산으로 돌아가기</Button>
                <Button href={paths.productHistory(done.sale.product_id)}>제품 변동 이력</Button>
              </div>
            </div>
          )}
          <div className="row">
            <p className="t-section" style={{ flex: 1, fontSize: 22 }}>판매 기록 · {shown.length}건</p>
            <Choice selected={onlyUnpaid} onClick={() => setOnlyUnpaid(true)}>미입금만</Choice>
            <Choice selected={!onlyUnpaid} onClick={() => setOnlyUnpaid(false)}>전체</Choice>
          </div>
          <div className="table">
            <div className="table__head t-ui">
              <span style={{ width: 120 }}>판매일</span><span className="table__grow">제품 · 옵션 · 수량</span>
              <span style={{ width: 120, textAlign: 'right' }}>판매 금액</span><span style={{ width: 120, textAlign: 'right' }}>미입금</span><span style={{ width: 120 }} />
            </div>
            {shown.map((x) => (
              <div key={x.id} className="table__row t-control">
                <span style={{ width: 120 }}>{dotted(x.date)}</span>
                <span className="table__grow">{x.product_name} · {x.lines.map((l) => `${l.option_name} ${l.quantity}개`).join(', ')}{x.contact_name ? ` · ${x.contact_name}` : ''}</span>
                <span style={{ width: 120, textAlign: 'right' }}>{won(x.amount)}</span>
                <span style={{ width: 120, textAlign: 'right' }}>{won(x.unpaid_amount)}</span>
                <span style={{ width: 120 }}>{x.unpaid_amount > 0 ? <Button onClick={() => setPaying(x)}>입금 기록</Button> : <span className="t-ui">입금 완료</span>}</span>
              </div>
            ))}
            {!shown.length && (
              <p className="t-control table__empty">{sales.length ? '미입금 판매가 없어요.' : '아직 판매 기록이 없어요. 제품 상세에서 판매를 기록하면 여기에 모여요.'}</p>
            )}
          </div>
          <div className="btn-row"><Button href={paths.finance}>정산으로 돌아가기</Button><Button href={paths.products}>제품 목록</Button></div>
        </LoadState>
      </Page>
      {paying && (
        <PaymentDialog sale={paying} onClose={() => setPaying(null)}
          onSaved={(sale, amount, date) => { setPaying(null); setDone({ sale, amount, date }); res.reload() }} />
      )}
    </Shell>
  )
}
