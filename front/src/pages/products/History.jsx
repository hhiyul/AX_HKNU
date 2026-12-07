// 수량 변동 이력 (PRD-14 · PRD14 OPTION MENU)
import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { AppShell } from '../../ui/Shell.jsx'
import { IconButton, Select, dot, num, won } from '../../ui/kit.jsx'
import { alive, useCurrent, useStore } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { Metric } from './parts.jsx'
import { HistoryCells, HistoryHead, NotFound } from './Detail.jsx'
import { baseLine, historyRows, productStats } from './model.js'
import './products.css'

const TABS = [
  { value: 'all', label: '전체' },
  { value: 'make', label: '제작' },
  { value: 'sell', label: '판매' },
  { value: 'adjust', label: '조정' },
]

export default function History({ params }) {
  const { project } = useCurrent()
  const product = useStore((s) => alive(s.products).find((p) => p.id === params.id))
  const records = useStore((s) => s.productRecords)
  const ledger = useStore((s) => s.ledger)
  const [tab, setTab] = useState('all')
  const [opt, setOpt] = useState('all')
  const [open, setOpen] = useState(undefined)

  if (!project) return null
  if (!product || product.status !== 'registered') return <NotFound />

  const s = productStats(product, records)
  const all = historyRows(product, records, ledger || [])
  const rows = all.filter((r) => (tab === 'all' || r.rec.type === tab) && (opt === 'all' || r.rec.optionId === opt))
  // 처음에는 맨 위 판매 기록의 연결 정보를 펼쳐 둔다
  const openId = open === undefined ? rows.find((r, i) => i === 0 && r.rec.type === 'sell')?.rec.id : open

  // 최근 판매: 가장 최근 판매일의 판매 수량
  const sales = all.filter((r) => r.rec.type === 'sell')
  const lastDate = sales[0]?.rec.date
  const lastQty = sales.filter((r) => r.rec.date === lastDate).reduce((a, r) => a + r.rec.quantity, 0)

  return (
    <AppShell
      nav="products"
      width="wide"
      head={
        <header className="prd-wide-head" style={{ alignItems: 'flex-start', gap: 24 }}>
          <IconButton label="제품 정보로 돌아가기" icon={ArrowLeft} onClick={() => go(`/products/${product.id}`)} style={{ marginTop: 0 }} />
          <div className="prd-wide-head__text">
            <h1 className="hf-head__title">수량 변동 이력</h1>
            <p className="hf-head__sub c-secondary">{product.name}의 제작·판매·재고 조정 내역을 확인하세요.</p>
          </div>
        </header>
      }
    >
      <div className="prd-page">
        <div className="prd-metrics prd-metrics--24">
          <Metric lg label="최근 판매 수량" value={`${num(lastQty)}개`} sub={lastDate ? `${dot(lastDate)} 판매 기록` : '기초 수량 이후 판매 기록이 없어요.'} />
          <Metric lg label="누적 판매 수량" value={`${num(s.sold)}개`} sub={`기초 ${num(s.baseSold)}개 + 이후 기록 ${num(s.sold - s.baseSold)}개`} />
          <Metric
            lg
            label="현재 재고"
            value={`${num(s.stock)}개`}
            sub={`제작 ${num(s.made)}개 − 누적 판매 ${num(s.sold)}개${s.adjust ? ` ${s.adjust < 0 ? '−' : '+'} 조정 ${num(Math.abs(s.adjust))}개` : ''}`}
          />
        </div>

        <div className="prd-hist">
          <div className="prd-hist__bar">
            <div className="prd-hist__tabs" role="group" aria-label="기록 유형">
              {TABS.map((t) => (
                <button key={t.value} type="button" aria-pressed={tab === t.value} onClick={() => setTab(t.value)}>
                  {t.label}
                </button>
              ))}
            </div>
            <Select
              className="prd-hist__select"
              aria-label="옵션 선택"
              value={opt}
              onChange={(e) => setOpt(e.target.value)}
              options={[{ value: 'all', label: '전체 옵션' }, ...s.options.map((o) => ({ value: o.id, label: o.label }))]}
            />
          </div>
          <HistoryHead />
          {rows.map((r) =>
            r.rec.type === 'sell' ? (
              <div key={r.rec.id}>
                <button
                  type="button"
                  className={`prd-hrow prd-hrow--rec ${openId === r.rec.id ? 'prd-hrow--open' : ''}`}
                  aria-expanded={openId === r.rec.id}
                  onClick={() => setOpen(openId === r.rec.id ? null : r.rec.id)}
                >
                  <HistoryCells r={r} />
                </button>
                {openId === r.rec.id && <Linked r={r} />}
              </div>
            ) : (
              <div key={r.rec.id} className="prd-hrow prd-hrow--rec">
                <HistoryCells r={r} />
              </div>
            ),
          )}
          {!rows.length && (
            <p className="prd-hrow prd-hrow--rec prd-c2">{all.length ? '선택한 조건의 기록이 없어요.' : '아직 남긴 기록이 없어요. 제품 정보에서 제작·판매·재고 조정을 기록해보세요.'}</p>
          )}
          <div className="prd-hist__foot">
            <p className="prd-note prd-note--muted">기초 수량 · {baseLine(product, records)}</p>
            <p className="prd-note prd-note--muted">잘못 남긴 수량은 원기록을 보존하고 정정해요. 판매 취소·환불은 해당 판매 내역에서 처리해주세요.</p>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

function Linked({ r }) {
  const amount = r.rec.quantity * (r.rec.unitPrice || 0)
  return (
    <div className="prd-linked" style={{ background: 'var(--ax-bg-canvas)' }}>
      <div className="prd-linked__id">
        <strong className="prd-section__title">연결된 판매·정산 기록</strong>
        <span className="prd-c2">
          판매 {r.rec.code || '—'}  ↔  정산 {r.ledger ? <a href={`#/accounting/${r.ledger.id}`}>{r.ledger.code || '보기'}</a> : '—'}
        </span>
      </div>
      <div className="prd-linked__vals">
        <div>
          <span>판매일</span>
          <strong>{dot(r.rec.date)}</strong>
        </div>
        <div>
          <span>판매 수량</span>
          <strong>{num(r.rec.quantity)}개</strong>
        </div>
        <div>
          <span>단가</span>
          <strong>{won(r.rec.unitPrice)}</strong>
        </div>
        <div>
          <span>판매 금액</span>
          <strong>{won(amount)}</strong>
        </div>
        <div>
          <span>입금</span>
          <strong>{won(r.pay.paid)}</strong>
        </div>
        <div>
          <span>미입금</span>
          <strong>{won(r.ledger ? r.pay.unpaid : amount)}</strong>
        </div>
      </div>
      <p className="prd-c2 prd-text-16">입금이 추가돼도 판매 수량은 다시 차감하지 않습니다.</p>
    </div>
  )
}
