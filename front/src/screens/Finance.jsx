// 14 정산 — 백엔드 /projects/{id}/ledger
// HF-FN-01 프로젝트 정산 · FN-02 지출 기록 후 · FN-03 수입 상세 · FN-04 수입·지출 기록 · FN-05 필터
// FN-06 증빙 · FN-07 지출 필터 결과 · FN-08 판매·미입금 · FN-09 입금 기록 저장 · FN-10 거래 상세
// 증빙 파일 연결과 판매·미입금은 백엔드에 아직 없어 안내만 한다.
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Dialog, Field, InfoCard, LoadState, Page, Toast } from '../components/ui.jsx'
import { createEntry, deleteEntry, getLedger, updateEntry } from '../api/ledger.js'
import { today } from '../api/tasks.js'
import { useLoad } from '../api/client.js'
import { paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const won = (n) => `${Number(n || 0).toLocaleString('ko-KR')}원`
const signed = (e) => `${e.type === 'income' ? '+' : '−'}${Number(e.amount).toLocaleString('ko-KR')}원`
const KIND = { income: '수입', expense: '지출' }
const dotted = (iso) => iso.replaceAll('-', '.')

// 금액 입력: 3자리마다 쉼표, 원 단위는 입력값과 분리
function MoneyField({ id, label, value, onChange }) {
  return (
    <div className="field">
      <label className="t-control" htmlFor={id}>{label}</label>
      <div className="money">
        <input id={id} className="field__input field__input--line" inputMode="numeric" value={value ? Number(value).toLocaleString('ko-KR') : ''}
          placeholder="금액을 입력해주세요." onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, 13))} />
        <span className="money__unit t-control c-body">원</span>
      </div>
    </div>
  )
}

// FN-04 기록 · 상세에서 수정
function RecordDialog({ initial, busy, onClose, onSave, onDelete }) {
  const [type, setType] = useState(initial?.type || 'expense')
  const [title, setTitle] = useState(initial?.title || '')
  const [amount, setAmount] = useState(initial ? String(initial.amount) : '')
  const [date, setDate] = useState(initial?.date || today())
  const [note, setNote] = useState(initial?.note || '')
  const ok = title.trim() && Number(amount) >= 1 && date
  return (
    <Dialog title={initial ? '수입·지출 수정' : '수입·지출 기록'} onClose={onClose}
      actions={<>
        {initial && <Button onClick={onDelete} disabled={busy}>삭제</Button>}
        <Button onClick={onClose}>취소</Button>
        <Button tone="blue" disabled={!ok || busy} onClick={() => onSave({ type, title: title.trim(), amount: Number(amount), date, note: note.trim() })}>{initial ? '변경 저장' : '기록하기'}</Button>
      </>}>
      <div className="field">
        <label className="t-control" htmlFor="fin-kind">구분</label>
        <select id="fin-kind" className="field__input field__input--line" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="expense">지출</option><option value="income">수입</option>
        </select>
      </div>
      <Field id="fin-title" label="내역 · 필수" value={title} maxLength={100} placeholder="예: 포장재 구매" onChange={(e) => setTitle(e.target.value)} />
      <MoneyField id="fin-amount" label="금액 (원) · 필수" value={amount} onChange={setAmount} />
      <Field id="fin-date" type="date" label="날짜 · 필수" value={date} onChange={(e) => setDate(e.target.value)} />
      <Field id="fin-memo" label="메모 · 선택" value={note} maxLength={200} onChange={(e) => setNote(e.target.value)} />
      <p className="t-ui c-body">증빙 파일 연결은 아직 지원하지 않아요.</p>
    </Dialog>
  )
}

function FilterDialog({ value, onClose, onApply }) {
  const [v, setV] = useState(value)
  const opts = [['전체', '수입과 지출 함께 보기'], ['지출', '실제 지출한 내역만 보기'], ['수입', '실제 입금된 내역만 보기']]
  return (
    <Dialog title="거래 내역 필터" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button size={44} tone="ink" onClick={() => onApply(v)}>적용하기</Button></>}>
      {opts.map(([k, d]) => (
        <label key={k} className="radio-row">
          <input type="radio" name="fin-kind-filter" checked={v === k} onChange={() => setV(k)} />
          <span className="stack-8"><span className="t-row-title" style={{ fontSize: 16 }}>{k}</span><span className="t-ui">{d}</span></span>
        </label>
      ))}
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
  const entries = [...ledger.entries].sort((a, b) => b.date.localeCompare(a.date))
  const shown = entries.filter((e) => filter === '전체' || KIND[e.type] === filter)
  const current = open?.id && entries.find((e) => e.id === open.id)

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
            <InfoCard title={`수입 − 지출 ${won(ledger.income - ledger.expense)}`} body="전체 원가를 반영한 최종 이익과 구분" />
          </div>
          <div className="stack-16">
            <div className="row">
              <p className="t-section" style={{ flex: 1, fontSize: 22 }}>거래 내역 · {shown.length}건</p>
              <Button tone="ghost" onClick={() => setOpen({ type: 'filter' })}>{filter === '전체' ? '전체 구분' : filter}</Button>
              <Button href={paths.unpaid}>판매·미입금</Button>
            </div>
            <div className="table">
              <div className="table__head t-ui">
                <span style={{ width: 128 }}>날짜</span><span style={{ width: 60 }}>구분</span><span className="table__grow">내용</span>
                <span style={{ width: 140, textAlign: 'right' }}>금액</span><span style={{ width: 160 }}>메모</span><span style={{ width: 80 }}>상세</span>
              </div>
              {shown.map((e) => (
                <div key={e.id} className="table__row t-control" style={{ minHeight: 87 }}>
                  <span style={{ width: 128 }}>{dotted(e.date)}</span><span style={{ width: 60 }}>{KIND[e.type]}</span>
                  <span className="table__grow t-row-title" style={{ fontSize: 16 }}>{e.title}</span>
                  <span style={{ width: 140, textAlign: 'right' }}>{signed(e)}</span>
                  <span className="t-ui" style={{ width: 160 }}>{e.note || '—'}</span>
                  <button type="button" className="link-btn link-btn--ink" style={{ width: 80 }} onClick={() => setOpen({ type: 'edit', id: e.id })}>내역 보기</button>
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
          <p className="t-control c-body">견적·예산은 실제 지출에 포함되지 않아요. 문서의 예산 항목에서 정리해보세요.</p>
          <div className="btn-row">
            <Button tone="ghost" href={paths.library}>참고 자료</Button>
            <Button tone="ghost" href={paths.docs}>문서 예산 항목</Button>
          </div>
        </div>
      </Page>
      {open?.type === 'record' && (
        <RecordDialog busy={busy} onClose={() => setOpen(null)}
          onSave={(b) => run(() => createEntry(project.id, b), `${KIND[b.type]}을 기록했어요.`)} />
      )}
      {open?.type === 'edit' && current && (
        <RecordDialog initial={current} busy={busy} onClose={() => setOpen(null)}
          onSave={(b) => run(() => updateEntry(project.id, current.id, { ...b, revision: current.revision }), '변경 내용을 저장했어요.')}
          onDelete={() => run(() => deleteEntry(project.id, current.id), '내역을 삭제했어요.')} />
      )}
      {open?.type === 'filter' && <FilterDialog value={filter} onClose={() => setOpen(null)} onApply={(v) => { setFilter(v); setOpen(null) }} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

// HF-FN-08 판매·미입금 내역 — 판매 기록과 입금 연결은 백엔드에 아직 없다.
export function Unpaid() {
  return (
    <Shell section="finance">
      <Page title="판매·미입금 내역" subtitle="판매 수량과 실제 입금은 구분해서 관리해요.">
        <div className="notice notice--roomy">
          <p className="t-row-title">판매·미입금 기록은 아직 준비 중이에요.</p>
          <p className="t-control">제품의 판매 기록과 입금 기록이 생기면 여기에서 판매 금액·입금액·미입금액을 확인할 수 있어요.<br />지금은 정산에서 실제 입금된 수입을 기록해주세요.</p>
          <div className="btn-row"><Button href={paths.finance}>정산으로 돌아가기</Button></div>
        </div>
      </Page>
    </Shell>
  )
}
