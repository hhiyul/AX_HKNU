// 등록한 제품 상세 (PRD-10) · 기록 창 열림 (PRD-11/12/13) · 기록 저장 완료 (PRD-11S/13S)
import { useEffect } from 'react'
import { AppShell, PageHead } from '../../ui/Shell.jsx'
import { Button, num, won } from '../../ui/kit.jsx'
import { alive, useCurrent, useStore } from '../../data/store.js'
import { go, replace } from '../../lib/router.js'
import { Footer, Metric, Photo, photoCaption } from './parts.jsx'
import RecordModal from './Record.jsx'
import { TYPE_LABEL, baseLine, draftLink, historyRows, productStats, signed, stockFormula, toNum } from './model.js'
import './products.css'

const PURPOSE_KINDS = { 펀딩: ['funding', 'story'], 'SNS 홍보': ['sns'], 사업계획서: ['projectPlan', 'brandPlan'] }

export function NotFound() {
  return (
    <AppShell nav="products" title="제품을 찾을 수 없어요" subtitle="휴지통으로 옮겼거나 다른 프로젝트의 제품일 수 있어요.">
      <div className="prd-row-actions">
        <Button onClick={() => go('/products')}>제품 목록으로</Button>
        <Button onClick={() => go('/products/trash')}>휴지통 보기</Button>
      </div>
    </AppShell>
  )
}

// 'S · 둘레 16cm' → 'S: 둘레 16cm'
const sizeText = (s) => String(s).replace(' · ', ': ')

export default function ProductDetail({ params, query }) {
  const { brand, project } = useCurrent()
  const product = useStore((s) => alive(s.products).find((p) => p.id === params.id))
  const records = useStore((s) => s.productRecords)
  const docs = useStore((s) => alive(s.docs).filter((d) => d.projectId === project?.id))
  const tasks = useStore((s) => alive(s.tasks))
  const isDraft = product?.status === 'draft'
  useEffect(() => {
    if (isDraft) replace(draftLink(product))
  }, [isDraft]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!project) return null
  if (!product) return <NotFound />
  if (isDraft) return null
  const type = TYPE_LABEL[params.type] ? params.type : null
  if (type && query.saved) return <SavedScreen product={product} type={type} groupId={query.saved} />

  const s = productStats(product, records)
  const purposes = project.outputs || []
  const linkedDocs = docs.filter((d) => purposes.some((n) => (PURPOSE_KINDS[n] || []).includes(d.kind)))
  const linkedTasks = tasks.filter((t) => t.source?.kind === 'doc' && linkedDocs.some((d) => d.id === t.source.id))
  const photos = product.photos || []

  return (
    <AppShell
      nav="products"
      head={
        <PageHead title={product.name} subtitle={`${brand?.name || ''} · ${project.name} · 등록 완료`}>
          <div className="prd-row-actions">
            <Button onClick={() => go(`/products/${product.id}/record/make`)}>제작 수량 기록</Button>
            <Button variant="primary" onClick={() => go(`/products/${product.id}/record/sell`)}>
              판매 기록
            </Button>
            <Button onClick={() => go(`/products/${product.id}/record/adjust`)}>재고 조정</Button>
            <Button onClick={() => go(`/products/${product.id}/history`)}>변동 이력 보기</Button>
          </div>
        </PageHead>
      }
    >
      <div className="prd-page">
        <div className="prd-stack prd-stack--16">
          <div className="prd-metrics">
            <Metric label="오늘 판매량" value={`${num(s.today)}개`} sub="오늘 날짜의 판매 기록" />
            <Metric label="누적 판매량" value={`${num(s.sold)}개`} sub="기존 판매 + 이후 판매 기록" />
            <Metric label="현재 재고" value={`${num(s.stock)}개`} sub={stockFormula(s)} />
          </div>
          <p className="prd-text">제품별 수량은 옵션별 기록을 합산합니다. 반품·불량·증정은 재고 조정에 사유를 남겨주세요.</p>
        </div>

        <section className="prd-section">
          <h2 className="prd-section__title">옵션별 수량</h2>
          <div className="prd-otable">
            <div className="prd-orow prd-orow--head prd-orow--head-r">
              <span className="prd-o-200">옵션</span>
              <span className="prd-o-196">제작 수량</span>
              <span className="prd-o-196">누적 판매량</span>
              <span className="prd-o-196">현재 재고</span>
              <span className="prd-o-196">보충 기준</span>
            </div>
            {s.options.map((o) => {
              const low = o.stock <= toNum(o.min)
              return (
                <div key={o.id} className="prd-orow">
                  <span className="prd-o-200">{o.label}</span>
                  <span className="prd-o-196 prd-o-val">{num(o.made)}</span>
                  <span className="prd-o-196 prd-o-val">{num(o.sold)}</span>
                  <span className={`prd-o-196 prd-o-val ${low ? 'prd-low' : ''}`}>
                    {num(o.stock)}
                    {low && <span className="prd-badge prd-badge--low" style={{ marginLeft: 8 }}>보충 필요</span>}
                  </span>
                  <span className="prd-o-196 prd-o-val">{num(o.min)}</span>
                </div>
              )
            })}
          </div>
        </section>

        <div className="prd-photos">
          {(photos.length ? photos : [null]).slice(0, 2).map((src, i) => (
            <div key={i} className="prd-photo-item">
              <Photo src={src} alt={`${product.name} ${photoCaption(i)}`} />
              <span>{photoCaption(i)}</span>
            </div>
          ))}
        </div>

        <section className="prd-section">
          <h2 className="prd-section__title">제품 정보</h2>
          <div className="prd-info">
            <p>{`제작 의도\n${product.summary}`}</p>
            <p>{`소재\n${product.material}`}</p>
            <p>{`제작 과정\n${product.process}`}</p>
            <p>{`컬러·크기\n${(product.colors || []).join('·')} / ${(product.sizes || []).map(sizeText).join(', ')}`}</p>
          </div>
        </section>

        <div className="prd-box">
          <p className="prd-box__title">프로젝트 목적</p>
          <p className="prd-text-16">{purposes.length ? purposes.join(' · ') : '정한 목적이 없어요.'}</p>
          <p className="prd-text">{linkedDocs.length || linkedTasks.length ? `문서 ${linkedDocs.length}개 · 할 일 ${linkedTasks.length}개` : '연결된 문서·할 일 없음'}</p>
        </div>

        <section className="prd-section">
          <h2 className="prd-section__title">옵션별 가격</h2>
          <div className="prd-otable">
            <div className="prd-orow prd-orow--head prd-orow--head-r">
              <span className="prd-o-name">옵션</span>
              <span className="prd-o-255">제작원가</span>
              <span className="prd-o-255">판매가</span>
              <span className="prd-o-168">금액 기준</span>
            </div>
            {s.options.map((o) => (
              <div key={o.id} className="prd-orow prd-orow--64">
                <span className="prd-o-name">{o.label}</span>
                <span className="prd-o-255">{won(o.cost)}</span>
                <span className="prd-o-255">{won(o.price)}</span>
                <span className="prd-o-168">{o.custom ? '개별 금액' : '기본 금액 적용'}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer text="수량 변경은 제작·판매·재고 조정으로 기록합니다.">
        <Button onClick={() => go('/products')}>제품 목록</Button>
        <Button onClick={() => go(`/products/${product.id}/edit`)}>제품 정보 수정</Button>
        <Button onClick={() => go(`/chat?product=${product.id}`)}>AI에서 활용하기</Button>
      </Footer>

      {type && <RecordModal product={product} type={type} onClose={() => go(`/products/${product.id}`)} />}
    </AppShell>
  )
}

const SAVED = {
  make: ['제작 기록을 저장했어요', '저장한 제작 기록'],
  sell: ['판매 기록을 저장했어요', '저장한 판매 기록'],
  adjust: ['재고 조정을 저장했어요', '저장한 재고 조정 기록'],
}

function SavedScreen({ product, type, groupId }) {
  const records = useStore((s) => s.productRecords)
  const ledger = useStore((s) => s.ledger)
  const s = productStats(product, records)
  const rows = historyRows(product, records, ledger || []).filter((r) => r.rec.groupId === groupId)
  const labels = [...new Set(rows.map((r) => r.label))].join(', ')
  return (
    <AppShell
      nav="products"
      width="wide"
      title={SAVED[type][0]}
      subtitle={`${product.name}${labels ? ` · ${labels}` : ''}`}
      actions={
        <>
          <Button onClick={() => go(`/products/${product.id}`)}>제품 정보로 돌아가기</Button>
          <Button onClick={() => go('/home')}>프로젝트 홈</Button>
        </>
      }
    >
      <div className="prd-page prd-page--24">
        <div className="prd-metrics prd-metrics--24">
          <Metric lg label="최근 판매량" value={`${num(s.today)}개`} sub="판매일 기준" />
          <Metric lg label="누적 판매량" value={`${num(s.sold)}개`} sub="기존 판매 + 이후 기록" />
          <Metric lg label="현재 재고" value={`${num(s.stock)}개`} sub={stockFormula(s, { always: false })} />
        </div>

        <div className="prd-hist prd-saved" style={{ borderRadius: 8 }}>
          <div className="prd-hist__bar">
            <h2 className="prd-section__title prd-section__title--20">{SAVED[type][1]}</h2>
          </div>
          <HistoryHead />
          {rows.map((r) => (
            <div key={r.rec.id} className="prd-hrow prd-hrow--rec" style={{ borderTop: '1px solid var(--ax-border-subtle)' }}>
              <HistoryCells r={r} />
            </div>
          ))}
          {!rows.length && <p className="prd-hrow prd-c2">저장한 기록을 찾을 수 없어요.</p>}
        </div>

        <p className="prd-text prd-pre" style={{ lineHeight: '22px' }}>
          {`기초 수량 기준: ${baseLine(product, records).replace('기존 판매', '기존 누적 판매')}\n기존 누적 판매는 오늘 판매량과 신규 정산에 다시 반영하지 않습니다.`}
        </p>
        <p className="prd-text prd-pre" style={{ lineHeight: '22px' }}>
          {'기록을 잘못 남겼나요? 수량을 직접 덮어쓰지 않고 원기록을 남긴 채 정정해야 합니다.\n판매 취소와 환불은 재고 조정만으로 처리되지 않습니다.'}
        </p>
      </div>
    </AppShell>
  )
}

export function HistoryHead() {
  return (
    <div className="prd-hrow prd-hrow--head">
      <span className="prd-h-date">날짜</span>
      <span className="prd-h-type">유형</span>
      <span className="prd-h-opt">옵션</span>
      <span className="prd-h-delta">증감</span>
      <span className="prd-h-after">반영 후 재고</span>
      <span className="prd-h-memo">기록 내용</span>
    </div>
  )
}

export function HistoryCells({ r }) {
  return (
    <>
      <span className="prd-h-date">{String(r.rec.date || '').replaceAll('-', '.')}</span>
      <span className="prd-h-type">{TYPE_LABEL[r.rec.type]}</span>
      <span className="prd-h-opt">{r.label}</span>
      <span className="prd-h-delta">{signed(r.delta)}</span>
      <span className="prd-h-after">{num(r.after)}개</span>
      <span className="prd-h-memo">{r.text}</span>
    </>
  )
}
