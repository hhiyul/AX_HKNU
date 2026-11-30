// HF-PRD-05 제품 관리 · 등록 전 / HF-PRD-04 제품 목록 / HF-PRD-04A 작성 중·보충 필요
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Choice, Field, LoadState, Page } from '../components/ui.jsx'
import { listProducts, summarize } from '../api/products.js'
import { useLoad } from '../api/client.js'
import { listSales } from '../api/ledger.js'
import { today } from '../api/tasks.js'
import { productStatusLabel } from '../data/sample.js'
import { paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const FILTERS = [
  ['all', '전체'],
  ['done', '등록 완료'],
  ['draft', '작성 중'],
]

// 오늘 판매량은 오늘(한국 날짜) 남긴 판매 기록의 수량 합이다.
export function ProductTable({ items }) {
  return (
    <div className="table">
      <div className="table__head t-ui">
        <span className="table__grow">제품</span>
        <span style={{ width: 104 }}>오늘 판매량</span>
        <span style={{ width: 120 }}>누적 판매량</span>
        <span style={{ width: 104 }}>현재 재고</span>
        <span style={{ width: 120 }}>상태</span>
        <span style={{ width: 104 }} />
      </div>
      {items.map((p) => {
        const draft = p.status === 'draft'
        const to = draft ? `${paths.productNew}?id=${p.id}` : paths.product(p.id)
        return (
          <a key={p.id} className="table__row" href={`#${to}`}>
            <span className="table__grow table__identity">
              <span className="t-row-title">{p.name}</span>
              <span className="t-ui c-body">{p.summary}</span>
            </span>
            <span className="t-control" style={{ width: 104 }}>{draft ? '—' : `${p.today || 0}개`}</span>
            <span className="t-control" style={{ width: 120 }}>{draft ? '—' : `${p.sold}개`}</span>
            <span className="t-control" style={{ width: 104 }}>{draft ? '—' : `${p.stock}개`}</span>
            <span className="t-ui" style={{ width: 120 }}>{productStatusLabel[p.status]}</span>
            <span className="btn" style={{ width: 104 }}>{draft ? '이어서 입력' : '제품 정보'}</span>
          </a>
        )
      })}
    </div>
  )
}

// 지금 프로젝트의 제품 목록(요약)을 불러온다. 프로젝트 홈에서도 쓴다.
export function useProducts() {
  const { project } = useWorkspace()
  const res = useLoad(async () => {
    const [products, sales] = await Promise.all([listProducts(project.id), listSales(project.id).catch(() => ({ sales: [] }))])
    const now = today()
    const sold = {}
    for (const sale of sales.sales.filter((x) => x.date === now)) {
      sold[sale.product_id] = (sold[sale.product_id] || 0) + sale.lines.reduce((n, l) => n + l.quantity, 0)
    }
    return products.map((p) => ({ ...summarize(p), today: sold[p.id] || 0 }))
  }, [project.id])
  return { ...res, items: [...(res.data || [])].reverse() }
}

export default function ProductList() {
  const { project } = useWorkspace()
  const res = useProducts()
  const items = res.items
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const count = {
    all: items.length,
    done: items.filter((p) => p.status !== 'draft').length,
    draft: items.filter((p) => p.status === 'draft').length,
  }
  const shown = items
    .filter((p) => filter === 'all' || (filter === 'draft' ? p.status === 'draft' : p.status !== 'draft'))
    .filter((p) => !query.trim() || p.name.includes(query.trim()) || p.material.includes(query.trim()))
  const low = items.filter((p) => p.status === 'low')

  return (
    <Shell section="products">
      <Page
        title="제품 목록"
        subtitle={`${project.name} · ${items.length ? '제품 정보와 판매·재고를 관리하세요.' : '첫 제품을 등록해보세요.'}`}
      >
        <div className="search-row">
          <Field id="product-search" label="제품 검색" placeholder="제품명이나 소재를 입력하세요."
            value={query} onChange={(e) => setQuery(e.target.value)} />
          <Button tone="ink" href={paths.productNew}>제품 등록</Button>
        </div>
        <div className="choice-row choice-row--bar">
          {FILTERS.map(([key, label]) => (
            <Choice key={key} selected={filter === key} onClick={() => setFilter(key)}>{label} {count[key]}</Choice>
          ))}
          <p className="t-ui choice-row__end">최근 등록순</p>
        </div>

        <LoadState res={res}>
          {items.length === 0 ? (
            <div className="card card--muted">
              <p className="t-section">아직 등록한 제품이 없어요.</p>
              <p className="t-control">제품의 사진과 정보를 기록하고 판매·재고를 관리해보세요.</p>
              <div className="btn-row"><Button tone="ink" href={paths.productNew}>첫 제품 등록</Button></div>
            </div>
          ) : (
            <>
              {low.map((p) => (
                <div key={p.id} className="notice">
                  <p className="t-row-title">보충 필요: {p.name} · 재고 {p.stock}개 / 기준 {p.restock}개</p>
                </div>
              ))}
              <ProductTable items={shown} />
              <p className="t-ui">오늘 판매량은 날짜별 판매 기록으로 집계하고, 누적 판매량과 재고는 제품 정보에서 관리해요.</p>
              {count.draft > 0 && (
                <p className="t-ui">작성 중 제품은 수량 집계와 문서 제품 선택에서 제외합니다.</p>
              )}
            </>
          )}
        </LoadState>
      </Page>
    </Shell>
  )
}
