// 14 정산 · 판매와 입금 구분
// HF-FN-01 프로젝트 정산 · FN-02 지출 기록 후 · FN-03 수입 상세 · FN-04 수입·지출 기록 · FN-05 필터
// FN-06 포장재 구매 증빙 · FN-07 지출 필터 결과 · FN-08 판매·미입금 · FN-09 입금 기록 저장 · FN-10 제작 재료 상세
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Dialog, Field, InfoCard, MetricCard, Page, Toast } from '../components/ui.jsx'
import { paths } from '../router.js'

const won = (n) => `${n.toLocaleString('ko-KR')}원`
const signed = (n) => `${n > 0 ? '+' : '−'}${Math.abs(n).toLocaleString('ko-KR')}원`

const SEED = [
  { id: 't3', date: '2026.11.24', kind: '지출', title: '포장재 구매', amount: -60000, link: '증빙 자료 1개', action: '증빙 보기', detail: 'receipt' },
  { id: 't2', date: '2026.11.23', kind: '지출', title: '제작 재료 구매', amount: -215000, link: '공방 거래 기록', action: '관련 기록', detail: 'material' },
  { id: 't1', date: '2026.11.22', kind: '수입', title: '판매 대금 입금', amount: 430000, link: '판매 대금', action: '내역 보기', detail: 'income' },
]

// 금액 입력: 3자리마다 쉼표, 원 단위는 입력값과 분리 (10 HF 실제 서비스 연동 기준)
function MoneyField({ id, label, value, onChange }) {
  return (
    <div className="field">
      <label className="t-control" htmlFor={id}>{label}</label>
      <div className="money">
        <input id={id} className="field__input field__input--line" inputMode="numeric" value={value ? Number(value).toLocaleString('ko-KR') : ''}
          placeholder="금액을 입력해주세요." onChange={(e) => onChange(e.target.value.replace(/\D/g, ''))} />
        <span className="money__unit t-control c-body">원</span>
      </div>
    </div>
  )
}

function RecordDialog({ onClose, onSave }) {
  const [kind, setKind] = useState('지출')
  const [title, setTitle] = useState('제품 사진 촬영 소품')
  const [amount, setAmount] = useState('25000')
  const [date, setDate] = useState('2026.11.24')
  const ok = title.trim() && amount && date.trim()
  return (
    <Dialog title="수입·지출 기록" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button tone="blue" disabled={!ok} onClick={() => onSave({ kind, title, amount: Number(amount) * (kind === '지출' ? -1 : 1), date })}>기록하기</Button></>}>
      <div className="field">
        <label className="t-control" htmlFor="fin-kind">구분</label>
        <select id="fin-kind" className="field__input field__input--line" value={kind} onChange={(e) => setKind(e.target.value)}>
          <option>지출</option><option>수입</option>
        </select>
      </div>
      <Field id="fin-title" label="내역 · 필수" value={title} onChange={(e) => setTitle(e.target.value)} />
      <MoneyField id="fin-amount" label="금액 (원) · 필수" value={amount} onChange={setAmount} />
      <Field id="fin-date" label="날짜 · 필수" value={date} onChange={(e) => setDate(e.target.value)} />
      <Field id="fin-memo" label="메모 · 선택" defaultValue="제품 촬영에 사용할 소품 구매" />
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

function DetailDialog({ tx, onClose }) {
  if (tx.detail === 'income') {
    return (
      <Dialog title="수입 내역" size="income" onClose={onClose} actions={<Button size={44} tone="ink" onClick={onClose}>확인</Button>}>
        <p className="t-row-title" style={{ fontSize: 16 }}>{tx.title}</p>
        <p className="t-control">입금일  {tx.date}</p>
        <p className="t-heading">수입  {signed(tx.amount)}</p>
        <p className="t-ui">칠보 팔찌 프로젝트 · 실제 입금 내역</p>
      </Dialog>
    )
  }
  const receipt = tx.detail === 'receipt'
  return (
    <Dialog title={receipt ? '포장재 구매 증빙' : '제작 재료 구매'} onClose={onClose}>
      <p className="t-heading">지출 {signed(tx.amount)}</p>
      <p className="t-control">{tx.date} · {tx.title}</p>
      <p className="t-control">{receipt ? '연결 자료: 포장재 구매 영수증.pdf' : '연결 기록: 칠보 제작 공방 · 은 체인·칠보 재료 구매'}</p>
      <div className="btn-row"><Button size={44} href={receipt ? paths.library : paths.libraryContact}>{receipt ? '저장함에서 보기' : '거래처 기록 보기'}</Button></div>
    </Dialog>
  )
}

export default function Finance({ dialog, filter: initialFilter }) {
  const [txs, setTxs] = useState(SEED)
  const [filter, setFilter] = useState(initialFilter || '전체')
  const [open, setOpen] = useState(dialog ? { type: dialog, id: dialog === 'receipt' ? 't3' : dialog === 'material' ? 't2' : dialog === 'income' ? 't1' : undefined } : null)
  const [toast, setToast] = useState('')
  const income = txs.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0)
  const expense = -txs.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0)
  const shown = txs.filter((t) => filter === '전체' || t.kind === filter)
  const tx = open?.id && txs.find((t) => t.id === open.id)

  return (
    <Shell section="finance">
      <Page title="정산" subtitle="칠보 팔찌 프로젝트 · 실제 입출금과 예상 비용을 구분해 확인하세요."
        actions={<><Button tone="soft" href={paths.chatFrom('finance')}>AI로 정산 살펴보기</Button><Button tone="blue" onClick={() => setOpen({ type: 'record' })}>수입·지출 기록</Button></>}>
        <div className="cols-3">
          <InfoCard title={`실제 수입 ${won(income)}`} body="입금된 금액" />
          <InfoCard title={`실제 지출 ${won(expense)}`} body="지출한 금액" />
          <InfoCard title={`수입 − 지출 ${won(income - expense)}`} body="전체 원가를 반영한 최종 이익과 구분" />
        </div>
        <div className="stack-16">
          <div className="row">
            <p className="t-section" style={{ flex: 1, fontSize: 22 }}>거래 내역 · {shown.length}건</p>
            <Button tone="ghost" onClick={() => setOpen({ type: 'filter' })}>전체 기간</Button>
            <Button tone="ghost" onClick={() => setOpen({ type: 'filter' })}>{filter === '전체' ? '전체 구분' : filter}</Button>
            <Button href={paths.unpaid}>미입금 150,000원</Button>
          </div>
          <div className="table">
            <div className="table__head t-ui">
              <span style={{ width: 128 }}>날짜</span><span style={{ width: 60 }}>구분</span><span className="table__grow">내용</span>
              <span style={{ width: 120, textAlign: 'right' }}>금액</span><span style={{ width: 140 }}>연결 자료</span><span style={{ width: 80 }}>상세</span>
            </div>
            {shown.map((t) => (
              <div key={t.id} className="table__row t-control" style={{ minHeight: 87 }}>
                <span style={{ width: 128 }}>{t.date}</span><span style={{ width: 60 }}>{t.kind}</span>
                <span className="table__grow t-row-title" style={{ fontSize: 16 }}>{t.title}</span>
                <span style={{ width: 120, textAlign: 'right' }}>{signed(t.amount)}</span>
                <span className="t-ui" style={{ width: 140 }}>{t.link}</span>
                <button type="button" className="link-btn link-btn--ink" style={{ width: 80 }} onClick={() => setOpen({ type: 'detail', id: t.id })}>{t.action}</button>
              </div>
            ))}
            {!shown.length && <p className="t-control table__empty">조건에 맞는 거래가 없어요.</p>}
          </div>
        </div>
        <div className="notice notice--roomy">
          <p className="t-section" style={{ fontSize: 22 }}>예상 비용</p>
          <p className="t-control c-body">시제품 제작 견적 300,000원 · 실제 지출에 포함되지 않아요.</p>
          <div className="btn-row">
            <Button tone="ghost" href={paths.libraryFile}>견적서 열기</Button>
            <Button tone="ghost" href={paths.doc('fund', 'f05')}>문서 예산 항목</Button>
          </div>
        </div>
      </Page>
      {open?.type === 'record' && (
        <RecordDialog onClose={() => setOpen(null)}
          onSave={(r) => {
            setTxs([{ id: `t${Date.now()}`, ...r, link: '메모', action: '내역 보기', detail: r.amount > 0 ? 'income' : 'receipt' }, ...txs])
            setOpen(null)
            setToast(`${r.kind}을 기록했어요.`)
          }} />
      )}
      {open?.type === 'filter' && <FilterDialog value={filter} onClose={() => setOpen(null)} onApply={(v) => { setFilter(v); setOpen(null) }} />}
      {(open?.type === 'detail' || ['income', 'receipt', 'material'].includes(open?.type)) && tx && <DetailDialog tx={tx} onClose={() => setOpen(null)} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

// HF-FN-08 판매·미입금 내역 · FN-09 입금 기록을 저장했어요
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
          <p className="t-heading">칠보 컬러 팔찌 · 레드 / S · 5개</p>
          <p className="t-ui c-body">판매일 2026.11.25 · 판매 S-1125-01 · 정산 A-1125-01</p>
        </div>
        {saved ? (
          <div className="notice notice--roomy">
            <p className="t-row-title">입금 기록을 저장했어요.</p>
            <p className="t-control">입금 150,000원 · 2026.11.26 · 미입금 0원<br />판매 수량과 재고는 다시 변경되지 않았어요.</p>
            <div className="btn-row btn-row--tight">
              <Button href={paths.finance}>정산으로 돌아가기</Button>
              <Button href={paths.productHistory('p1')}>제품 변동 이력</Button>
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
