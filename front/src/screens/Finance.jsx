// 14 정산 — 백엔드 /projects/{id}/ledger
// HF-FN-01 프로젝트 정산 · FN-02 지출 기록 후 · FN-03 수입 상세 · FN-04 수입·지출 기록 · FN-05 필터
// FN-06 증빙 · FN-07 지출 필터 결과 · FN-08 판매·미입금 · FN-09 입금 기록 저장 · FN-10 거래 상세
// 증빙 파일 연결과 판매·미입금은 백엔드에 아직 없어 안내만 한다.
import { useLayoutEffect, useRef, useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Dialog, Field, InfoCard, LoadState, MetricCard, Page, Toast } from '../components/ui.jsx'
import { createEntry, deleteEntry, getLedger, updateEntry } from '../api/ledger.js'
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
      await onSave({ type, title: title.trim(), amount: money.value, date, note: note.trim() })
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

// HF-FN-03 수입 내역 · FN-06 증빙 · FN-10 거래 상세 — 증빙·거래처 연결은 겉값
function DetailDialog({ entry, onClose, onEdit }) {
  const income = entry.type === 'income'
  return (
    <Dialog title={income ? '수입 내역' : `${entry.title} · 거래 상세`} size={income ? 'income' : 'small'} onClose={onClose}
      actions={<><Button size={44} onClick={onEdit}>수정</Button><Button size={44} tone="ink" onClick={onClose}>확인</Button></>}>
      <p className="t-row-title" style={{ fontSize: 16 }}>{entry.title}</p>
      <p className="t-control">{income ? '입금일' : '지출일'}  {dotted(entry.date)}</p>
      <p className="t-heading">{income ? '수입' : '지출'}  {signed(entry)}</p>
      {entry.note && <p className="t-control">{entry.note}</p>}
      {!income && (
        <>
          <p className="t-control">연결 자료: 아직 연결한 증빙이 없어요.</p>
          <div className="btn-row"><Button size={44} href={paths.library}>저장함에서 보기</Button></div>
        </>
      )}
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
        actions={<><Button tone="soft" href={paths.chatFrom('finance')}>AI로 정산 살펴보기</Button><Button tone="blue" onClick={() => setOpen({ type: 'record' })}>수입·지출 기록</Button></>}>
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
              <Button href={paths.unpaid}>미입금 0원</Button>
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
                  <span className="t-ui" style={{ width: 160 }}>{e.type === 'income' ? '판매 대금' : '증빙 미연결'}{e.note ? ` · ${e.note}` : ''}</span>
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
          onSave={async (b) => {
            await updateEntry(project.id, current.id, { ...b, revision: current.revision })
            res.reload(); setOpen(null); setToast('변경 내용을 저장했어요.')
          }}
          onDelete={() => run(() => deleteEntry(project.id, current.id), '내역을 삭제했어요.')} />
      )}
      {open?.type === 'detail' && current && (
        <DetailDialog entry={current} onClose={() => setOpen(null)} onEdit={() => setOpen({ type: 'edit', id: current.id })} />
      )}
      {open?.type === 'filter' && <FilterDialog value={filter} onClose={() => setOpen(null)} onApply={(v) => { setFilter(v); setOpen(null) }} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
      {success && <Toast tone="success" message={success} onDone={() => setSuccess('')} />}
    </Shell>
  )
}

// HF-FN-08 판매·미입금 내역 · FN-09 입금 기록을 저장했어요
// 판매·입금 연결 API가 아직 없어 HF 화면 그대로 겉값만 보여준다(저장되지 않음).
export function Unpaid({ state }) {
  const [paid, setPaid] = useState(state === 'saved' ? 150000 : 0)
  const [amount, setAmount] = useState('150000')
  const [date, setDate] = useState('2026.11.26')
  const [toast, setToast] = useState('')
  const total = 150000
  const saved = paid > 0
  return (
    <Shell section="finance">
      <Page title="판매·미입금 내역" subtitle="판매 수량과 실제 입금은 구분해서 관리해요.">
        <div className="cols-4">
          <MetricCard label="판매 수량" value="5개" note="재고에 반영됨" />
          <MetricCard label="판매 금액" value="150,000원" note="판매 당시 단가 30,000원" />
          <MetricCard label="입금액" value={won(paid)} note={saved ? '입금일 2026.11.26' : '아직 입금되지 않았어요'} />
          <MetricCard label="미입금액" value={won(total - paid)} note="판매 금액 − 누적 입금액" />
        </div>
        <div className="card">
          <p className="t-heading">제품 · 옵션 · 판매 수량</p>
          <p className="t-ui c-body">판매일 2026.11.25 · 판매 S-1125-01 · 정산 A-1125-01</p>
        </div>
        {saved ? (
          <div className="notice notice--roomy">
            <p className="t-row-title">입금 기록을 저장했어요.</p>
            <p className="t-control">입금 150,000원 · 2026.11.26 · 미입금 0원<br />판매 수량과 재고는 다시 변경되지 않았어요.</p>
            <div className="btn-row btn-row--tight">
              <Button href={paths.finance}>정산으로 돌아가기</Button>
              <Button href={paths.products}>제품 변동 이력</Button>
            </div>
          </div>
        ) : (
          <div className="stack-16" style={{ width: 538 }}>
            <p className="t-control">입금을 기록해도 판매 수량과 재고는 다시 변경되지 않아요.</p>
            <MoneyField id="paid-amount" label="입금액 (원)" value={amount} onChange={setAmount} />
            <Field id="paid-date" label="입금일" value={date} onChange={(e) => setDate(e.target.value)} />
            <div className="row row--end">
              <Button href={paths.finance}>정산으로 돌아가기</Button>
              <Button tone="blue" disabled={!amount || !date.trim()} onClick={() => { setPaid(Math.min(Number(amount), total)); setToast('입금 기록을 저장했어요.') }}>입금 기록 저장</Button>
            </div>
          </div>
        )}
      </Page>
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}
