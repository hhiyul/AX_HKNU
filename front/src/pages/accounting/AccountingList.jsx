// AC-01 정산 관리 목록 · AC-05 저장 완료 · AC-13 입금 반영 목록
import { useState } from 'react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, today } from '../../ui/kit.jsx'
import { alive, useCurrent, useStore } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { Metric, Metrics } from './parts.jsx'
import RecordModal from './RecordModal.jsx'
import { MINUS, dot, received, remaining, saleOption, summarize, won } from './ledger.js'
import './accounting.css'

const KIND = { sale: '판매', income: '수입', expense: '지출' }

export default function AccountingList() {
  const { project } = useCurrent()
  const all = useStore((s) => alive(s.ledger).filter((e) => e.projectId === project?.id))
  const [tab, setTab] = useState('all')
  const [adding, setAdding] = useState(false)

  const sales = all.filter((e) => e.type === 'sale')
  const others = all.filter((e) => e.type !== 'sale')
  const list = tab === 'sale' ? sales : tab === 'other' ? others : all
  const sum = summarize(all)
  const [y, m] = today().split('-')
  const firstSale = sales.find((e) => e.productId)

  return (
    <AppShell className="ac-main"
      nav="accounting"
      title="정산 관리"
      subtitle="받은 금액과 지출, 아직 받지 못한 판매금액을 확인해요."
      actions={
        <Button variant="primary" onClick={() => setAdding(true)}>
          기타 수입·지출 추가
        </Button>
      }
    >
      <div className="ac-page">
        <Metrics>
          <Metric label="받은 금액" value={won(sum.got)} note="판매 기록과 연결한 실제 입금" />
          <Metric label="지출" value={won(sum.spent)} note="기타 지출로 기록한 금액" />
          <Metric label="아직 받을 금액" value={won(sum.due)} note="판매금액 중 입금 대기 금액" />
        </Metrics>

        <section className="ac-ledger" aria-label="정산 기록">
          <div className="ac-filters" role="tablist">
            {[
              ['all', `전체 ${all.length}`],
              ['sale', `제품 판매 ${sales.length}`],
              ['other', `기타 거래 ${others.length}`],
            ].map(([v, l]) => (
              <button key={v} type="button" role="tab" className="ac-filter" aria-selected={tab === v} onClick={() => setTab(v)}>
                {l}
              </button>
            ))}
            <span className="ac-month">
              {Number(y)}년 {Number(m)}월
            </span>
          </div>

          <div className="ac-table" role="table">
            <div className="ac-tr ac-tr--head" role="row">
              <span role="columnheader">내역</span>
              <span role="columnheader">구분</span>
              <span role="columnheader" className="ac-right">
                금액
              </span>
              <span role="columnheader">날짜</span>
              <span role="columnheader">상태</span>
            </div>
            {list.map((e) => (
              <LedgerRow key={e.id} entry={e} projectName={project?.name} />
            ))}
            {list.length === 0 && (
              <p className="ac-table__empty">
                {tab === 'sale' ? '연결된 판매 기록이 없어요.' : '아직 기록한 거래가 없어요. 기타 수입·지출 추가로 기록해 보세요.'}
              </p>
            )}
          </div>
        </section>

        <div className="ac-actions">
          <Button onClick={() => go(firstSale ? `/products/${firstSale.productId}/history` : '/products')}>제품 판매 기록 보기</Button>
          <p>제품 판매는 판매 기록과 연결해 집계돼요.</p>
        </div>
      </div>

      {adding && <RecordModal projectId={project?.id} onClose={() => setAdding(false)} />}
    </AppShell>
  )
}

// HF / Accounting ledger row
function LedgerRow({ entry: e, projectName }) {
  const sale = e.type === 'sale'
  const due = sale ? remaining(e) : 0
  const sub = sale
    ? [saleOption(e), `판매금액 ${won(e.amount)}`].filter(Boolean).join(' · ')
    : e.memo || projectName || ''
  const amount = sale ? `+${won(received(e))}` : `${e.type === 'expense' ? MINUS : '+'}${won(e.amount)}`
  return (
    <button type="button" role="row" className="ac-tr ac-tr--row" onClick={() => go(`/accounting/${e.id}`)}>
      <span className="ac-id" role="cell">
        <span className="ac-id__title">{e.title}</span>
        <span className="ac-id__sub">{sub}</span>
      </span>
      <span role="cell" className="ac-kind">{KIND[e.type]}</span>
      <span role="cell" className="ac-amount">
        {amount}
      </span>
      <span role="cell" className="ac-date">{dot(e.date)}</span>
      <span role="cell" className={`ac-state ${due > 0 ? 'ac-state--due' : ''}`}>
        {sale ? (due > 0 ? `${won(due)} 미수` : '입금 완료') : '기록 완료'}
      </span>
    </button>
  )
}
