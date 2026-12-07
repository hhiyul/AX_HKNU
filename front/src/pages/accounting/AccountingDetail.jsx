// AC-07 판매·입금 상세 · AC-10 입금 완료 상세 · AC-11/12 지출 상세
import { useState } from 'react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, Empty } from '../../ui/kit.jsx'
import { alive, useCurrent, useStore } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { Datum, Metric, Metrics } from './parts.jsx'
import RecordModal from './RecordModal.jsx'
import PaymentModal from './PaymentModal.jsx'
import { dot, received, remaining, saleOption, won } from './ledger.js'
import './accounting.css'

const toList = () => go('/accounting')

export default function AccountingDetail({ params }) {
  const { project } = useCurrent()
  const entry = useStore((s) => alive(s.ledger).find((e) => e.id === params.id))
  const product = useStore((s) => (entry?.productId ? s.products.find((p) => p.id === entry.productId) : null))
  const projectName = useStore((s) => s.projects.find((p) => p.id === entry?.projectId)?.name) || project?.name || ''

  if (!entry) {
    return (
      <AppShell className="ac-main" nav="accounting" title="정산 관리">
        <Empty title="기록을 찾을 수 없어요." body="지워졌거나 다른 프로젝트의 기록이에요." action={<Button onClick={toList}>정산 목록</Button>} />
      </AppShell>
    )
  }
  if (entry.type === 'sale') return <SaleDetail sale={entry} productName={product?.name || entry.title.replace(/ 판매$/, '')} projectName={projectName} />
  return <RecordDetail entry={entry} projectName={projectName} />
}

function SaleDetail({ sale, productName, projectName }) {
  const [paying, setPaying] = useState(false)
  const got = received(sale)
  const left = remaining(sale)
  const option = saleOption(sale)
  const heading = [productName, option].filter(Boolean).join(' · ')
  const qty = Number(sale.quantity) || 0
  const deposits = sale.deposits || []

  return (
    <AppShell className="ac-main"
      nav="accounting"
      title="판매·입금 상세"
      subtitle={heading}
      actions={
        <>
          <Button onClick={toList}>정산 목록</Button>
          {left > 0 && (
            <Button variant="primary" onClick={() => setPaying(true)}>
              입금 추가
            </Button>
          )}
        </>
      }
    >
      <div className="ac-page">
        <Metrics>
          <Metric label="판매금액" value={won(sale.amount)} note={qty ? `${won(Math.round(sale.amount / qty))} × ${qty}개` : '판매 기록의 금액'} />
          <Metric label="받은 금액" value={won(got)} note="이 판매에 기록한 입금" />
          <Metric label="남은 금액" value={won(left)} note={left > 0 ? '입금 확인 후 추가해 주세요.' : '입금을 모두 확인했어요.'} />
        </Metrics>

        <section className="ac-box">
          <h2 className="ac-box__title">연결된 판매 기록</h2>
          <div className="ac-data">
            <Datum label="제품">{productName}</Datum>
            <Datum label="옵션·수량">{option || '—'}</Datum>
            <Datum label="프로젝트">{projectName || '—'}</Datum>
          </div>
        </section>

        <section className="ac-box ac-box--square">
          <h2 className="ac-box__title">입금 내역</h2>
          {deposits.length ? (
            <div className="ac-data">
              {deposits.map((d) => (
                <Datum key={d.id} label={d.date ? dot(d.date) : '기존 입금'}>
                  {d.date ? `+${won(d.amount)}` : won(d.amount)}
                </Datum>
              ))}
            </div>
          ) : (
            <p className="ac-box__label">아직 기록한 입금이 없어요.</p>
          )}
        </section>
      </div>

      {paying && <PaymentModal sale={sale} heading={heading} onClose={() => setPaying(false)} />}
    </AppShell>
  )
}

function RecordDetail({ entry, projectName }) {
  const [editing, setEditing] = useState(false)
  const kind = entry.type === 'income' ? '수입' : '지출'
  return (
    <AppShell className="ac-main"
      nav="accounting"
      title={entry.title}
      subtitle="정산 관리 / 기타 거래 상세"
      actions={
        <>
          <Button onClick={toList}>정산 목록</Button>
          <Button variant="primary" onClick={() => setEditing(true)}>
            기록 수정
          </Button>
        </>
      }
    >
      <div className="ac-page">
        <section className="ac-box">
          <p className="ac-box__label">{kind}</p>
          <p className="ac-box__big">{won(entry.amount)}</p>
        </section>
        <section className="ac-box" aria-label="기록 내용">
          <div className="ac-data">
            <Datum label="거래 구분">기타 {kind}</Datum>
            <Datum label="날짜">{dot(entry.date)}</Datum>
            <Datum label="소속">{projectName || '—'}</Datum>
            <Datum label="메모">{entry.memo || '—'}</Datum>
          </div>
        </section>
      </div>
      {editing && <RecordModal entry={entry} projectId={entry.projectId} onClose={() => setEditing(false)} />}
    </AppShell>
  )
}
