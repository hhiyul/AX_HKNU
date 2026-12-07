// 제품 목록 (PRD-04 · 04A · 04B · 05) · 제품 휴지통 (PRD-04T · 04R)
import { useState } from 'react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, Field, Input, num } from '../../ui/kit.jsx'
import { confirmDialog, toast } from '../../ui/overlay.jsx'
import { alive, remove, restore, useCurrent, useStore } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { Badge, ProductRow, ProductTableHead } from './parts.jsx'
import { productStats, relDay } from './model.js'
import './products.css'

const FILTERS = [
  { value: 'all', label: '전체' },
  { value: 'draft', label: '작성 중' },
  { value: 'registered', label: '등록 완료' },
]

const byRecent = (a, b) => String(b.registeredAt || b.updatedAt).localeCompare(String(a.registeredAt || a.updatedAt))

export default function ProductList({ trash = false }) {
  const { project } = useCurrent()
  const mine = useStore((s) => (s.products || []).filter((p) => p.projectId === project?.id))
  const records = useStore((s) => s.productRecords)
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')
  const [restored, setRestored] = useState('')

  if (!project) return null
  const all = alive(mine)
  const trashed = mine.filter((p) => p.deletedAt).sort((a, b) => String(b.deletedAt).localeCompare(String(a.deletedAt)))
  const count = (v) => (v === 'all' ? all.length : all.filter((p) => p.status === v).length)
  const stats = new Map(all.filter((p) => p.status === 'registered').map((p) => [p.id, productStats(p, records)]))
  const low = all.filter((p) => stats.get(p.id)?.low)
  const drafts = all.filter((p) => p.status === 'draft')
  const word = q.trim().toLowerCase()
  const hit = (p) => !word || [p.name, p.material, p.summary].some((x) => String(x || '').toLowerCase().includes(word))
  const shown = (trash ? trashed : all.filter((p) => filter === 'all' || p.status === filter).sort((a, b) => (a.status === b.status ? byRecent(a, b) : a.status === 'registered' ? -1 : 1))).filter(hit)
  const empty = !all.length && !trashed.length && !trash

  const trashDrafts = async () => {
    const ok = await confirmDialog({
      title: '작성 중인 제품을 휴지통으로 옮길까요?',
      body: `${drafts.map((p) => p.name || '이름 없는 제품').join(', ')} · 휴지통에서 다시 복원할 수 있어요.`,
      confirm: '휴지통으로',
    })
    if (!ok) return
    const ids = drafts.map((p) => p.id)
    ids.forEach((id) => remove('products', id))
    toast('작성 중인 제품을 휴지통으로 옮겼어요.', { action: '되돌리기', onAction: () => ids.forEach((id) => restore('products', id)) })
  }

  const restoreOne = (p) => {
    restore('products', p.id)
    setRestored(p.name || '이름 없는 제품')
    toast(`${p.name || '이름 없는 제품'}를 복원했어요.`)
  }

  const trashBtn = (
    <button type="button" className="prd-trash-btn" aria-pressed={trash} onClick={() => go(trash ? '/products' : '/products/trash')}>
      휴지통 {num(trashed.length)}
    </button>
  )

  return (
    <AppShell
      nav="products"
      title="제품 목록"
      subtitle={`${project.name} · ${empty ? '첫 제품을 등록해보세요.' : '제품 정보와 판매·재고를 관리하세요.'}`}
    >
      <div className="prd-page">
        <div className="prd-search">
          <Field label="제품 검색">
            {({ id }) => (
              <Input id={id} className="prd-input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="제품명이나 소재를 입력하세요." />
            )}
          </Field>
          <Button variant={empty ? 'secondary' : 'primary'} onClick={() => go('/products/new/1')}>
            제품 등록
          </Button>
        </div>

        <div className="prd-filters" role="group" aria-label="제품 상태">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              className="prd-filter"
              aria-pressed={!trash && filter === f.value}
              onClick={() => {
                setFilter(f.value)
                if (trash) go('/products')
              }}
            >
              {f.label} {num(count(f.value))}
            </button>
          ))}
          {trash && trashBtn}
          <span className="prd-filters__sort">최근 등록순</span>
          {!trash && !empty && trashBtn}
        </div>

        {empty ? (
          <div className="prd-empty-big">
            <strong>아직 등록한 제품이 없어요.</strong>
            <p className="prd-text">제품의 사진과 정보를 기록하고 판매·재고를 관리해보세요.</p>
            <div>
              <Button variant="primary" onClick={() => go('/products/new/1')}>
                첫 제품 등록
              </Button>
            </div>
          </div>
        ) : trash ? (
          <TrashTable list={shown} restored={restored} searching={!!word && trashed.length > 0} onRestore={restoreOne} />
        ) : (
          <>
            {low.length > 0 && (
              <p className="prd-alert" style={{ borderRadius: 8 }} role="status">
                재고 보충이 필요해요 ·{' '}
                {low
                  .map((p) => {
                    const s = stats.get(p.id)
                    const o = s.options.find((x) => x.stock <= (Number(x.min) || 0))
                    return p.options.length === 1 ? `${p.name} ${num(s.stock)}개 / 보충 기준 ${num(p.options[0].min)}개` : `${p.name} ${o.label} ${num(o.stock)}개 / 보충 기준 ${num(o.min)}개`
                  })
                  .join(', ')}
              </p>
            )}
            <div className="prd-table">
              <ProductTableHead />
              {shown.map((p) => (
                <ProductRow key={p.id} p={p} stats={stats.get(p.id)} />
              ))}
              {!shown.length && <p className="prd-empty-row" style={{ border: 0 }}>{word ? '검색 결과가 없어요. 다른 이름이나 소재로 찾아보세요.' : '이 상태의 제품이 없어요.'}</p>}
            </div>
            <p className="prd-note">판매를 기록하면 판매량과 재고가 함께 갱신돼요.</p>
            <p className="prd-note">입력 중인 제품은 판매·재고 집계에서 제외돼요.</p>
            {drafts.length > 0 && (
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button onClick={trashDrafts}>초안 휴지통으로</Button>
              </div>
            )}
          </>
        )}

        {trash && (
          <>
            <p className="prd-note">휴지통의 제품은 판매·재고 집계에서 제외돼요.</p>
            <p className="prd-note">복원하면 이전의 작성 중 목록으로 돌아가요.</p>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button onClick={() => go('/products')}>제품 목록으로</Button>
            </div>
          </>
        )}
      </div>
    </AppShell>
  )
}

function TrashTable({ list, restored, searching, onRestore }) {
  return (
    <div className="prd-table">
      <ProductTableHead white cols={['정리한 날짜', '이전 상태', '집계', '상태']} />
      {list.map((p) => (
        <div key={p.id} className="prd-tr">
          <div className="prd-c-id">
            <strong>{p.name || '이름 없는 제품'}</strong>
            <span>{p.status === 'draft' ? '작성하던 제품 정보·옵션을 보관하고 있어요.' : '등록한 제품 정보와 수량 기록을 보관하고 있어요.'}</span>
          </div>
          <span className="prd-c-104 prd-dash">{relDay(p.deletedAt)}</span>
          <span className="prd-c-120 prd-dash">{p.status === 'draft' ? '작성 중' : '등록 완료'}</span>
          <span className="prd-c-104 prd-dash">집계 제외</span>
          <span className="prd-c-120 prd-c-center">
            <Badge>휴지통</Badge>
          </span>
          <span className="prd-c-96">
            <Button className="prd-btn-36" onClick={() => onRestore(p)}>
              복원
            </Button>
          </span>
        </div>
      ))}
      {!list.length && (
        <p className="prd-empty-row prd-c2 prd-pre" style={{ border: 0, fontSize: 16, lineHeight: '22px', padding: 0, minHeight: 44 }}>
          {searching ? '검색 결과가 없어요.' : restored ? `${restored}를 복원했어요.\n휴지통이 비었어요.` : '휴지통이 비었어요.'}
        </p>
      )}
    </div>
  )
}
