// DOC-02 제품 선택 · 펀딩 / DOC-03 프로젝트 사업계획서 / DOC-04 브랜드 사업계획서 / DOC-05 라인업 선택(모달)
import { useState } from 'react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, Empty, won } from '../../ui/kit.jsx'
import { Modal, toast } from '../../ui/overlay.jsx'
import { add, alive, useCurrent, useStore } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { DOC_KINDS } from '../../data/docSteps.js'
import { CheckMark, Footer, Pick } from './parts.jsx'
import './docs.css'

const KINDS = ['funding', 'projectPlan', 'brandPlan', 'sns']

function productLines(p) {
  const opt = [p.colors?.join('·'), p.sizes?.join('·')].filter(Boolean).join(' / ')
  const first = ['등록 완료', opt || p.summary].filter(Boolean).join(' · ')
  return p.price ? `${first}\n기본 판매가 ${won(p.price)}` : first
}

export default function NewDoc({ params }) {
  const kind = KINDS.includes(params.kind) ? params.kind : 'funding'
  const { brand, project } = useCurrent()
  const projectIds = useStore((s) => alive(s.projects).filter((p) => p.brandId === brand?.id).map((p) => p.id))
  const all = useStore((s) => alive(s.products)).filter((p) => projectIds.includes(p.projectId))
  const brandWide = kind === 'brandPlan'
  const ready = all.filter((p) => p.status === 'registered')
  const [picked, setPicked] = useState(() => ready.filter((p) => brandWide || p.projectId === project?.id).map((p) => p.id))
  const [lineup, setLineup] = useState(false)
  const [busy, setBusy] = useState(false)

  const shown = ready.filter((p) => brandWide || p.projectId === project?.id || picked.includes(p.id))
  const drafts = all.filter((p) => p.status !== 'registered' && (brandWide || p.projectId === project?.id))
  const wide = brandWide || picked.some((id) => ready.find((p) => p.id === id)?.projectId !== project?.id)
  const n = picked.length

  const toggle = (id) => setPicked((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]))

  function start(docKind) {
    if (ready.length && n === 0) {
      toast('활용할 제품을 하나 이상 선택해 주세요.', { tone: 'error' })
      return
    }
    setBusy(true)
    const first = ready.find((p) => p.id === picked[0])
    const base = first?.name || project?.name || ''
    const title =
      docKind === 'brandPlan'
        ? `${brand?.name || '브랜드'} 사업계획서`
        : docKind === 'projectPlan'
          ? `${base} 제품 사업계획서`
          : docKind === 'sns'
            ? `${first?.name || project?.name} 첫 소개글`
            : `${base} ${docKind === 'story' ? '펀딩 스토리' : '펀딩 상세페이지'}`
    const purpose = docKind === 'sns' ? 'SNS 홍보' : docKind === 'brandPlan' ? '' : docKind === 'projectPlan' ? project?.outputs?.[0] || '' : '펀딩'
    const doc = add('docs', {
      projectId: docKind === 'brandPlan' ? null : project?.id || null,
      kind: docKind,
      title,
      purpose,
      productIds: picked,
      steps: {},
      step: 1,
      status: 'draft',
      images: [],
      review: {},
    })
    go(docKind === 'sns' ? `/sns/${doc.id}` : `/docs/${doc.id}/edit/1`)
  }

  const funding = kind === 'funding'
  const subtitle = funding
    ? `펀딩 상세페이지 · 제품 ${n}개 선택됨`
    : kind === 'brandPlan'
      ? '브랜드 사업계획서 · 브랜드 전체'
      : DOC_KINDS[kind].label

  return (
    <AppShell nav="docs" title={funding ? '제품과 소개 흐름을 선택하세요' : '문서에 활용할 제품을 선택하세요'} subtitle={subtitle}>
      <div className="dc-page dc-page--footer">
        <div className="dc-row">
          <Pick pressed>{wide ? '브랜드 전체' : '현재 프로젝트'}</Pick>
          <Button onClick={() => setLineup(true)}>선택 범위 변경</Button>
        </div>

        {shown.length ? (
          <div className="dc-products">
            {shown.map((p) => (
              <button key={p.id} type="button" className="dc-product" aria-pressed={picked.includes(p.id)} onClick={() => toggle(p.id)}>
                <strong className="t-18s">{p.name}</strong>
                <span className="t-16r" style={{ whiteSpace: 'pre-line' }}>
                  {productLines(p)}
                </span>
                <CheckMark />
              </button>
            ))}
          </div>
        ) : (
          <div className="dc-box">
            <Empty
              title="등록을 마친 제품이 아직 없어요."
              body="제품 정보를 입력하면 문서에 활용할 수 있어요. 제품 없이 시작할 수도 있어요."
              action={<Button onClick={() => go('/products/new/1')}>제품 등록하기</Button>}
            />
          </div>
        )}

        {funding && (
          <section className="dc-stack dc-gap-16">
            <h2 className="t-24s">어떤 흐름으로 소개할까요?</h2>
            <p className="t-16r c-secondary">같은 제품 정보를 가져와 글과 사진의 순서를 다르게 구성해요. 작성한 내용은 유지하고 나중에 바꿀 수 있어요.</p>
            <div className="dc-approach">
              <div className="dc-box dc-box--20">
                <strong className="t-18s">제품 중심</strong>
                <p className="t-16r c-secondary">사진과 특징부터 보여주고, 규격과 옵션을 명확하게 안내해요.</p>
                <p className="t-14r c-secondary">대표 사진 → 특징·사용 → 규격·옵션 → 제작자 이야기</p>
                <div>
                  <Button variant="primary" disabled={busy} onClick={() => start('funding')}>
                    제품 중심으로 시작
                  </Button>
                </div>
              </div>
              <div className="dc-box dc-box--20">
                <strong className="t-18s">스토리 중심</strong>
                <p className="t-16r c-secondary">만들게 된 배경과 작가의 과정으로 시작해, 제품의 가치를 전해요.</p>
                <p className="t-14r c-secondary">만든 배경 → 작가·과정 → 제품 가치 → 옵션·배송</p>
                <div>
                  <Button variant="primary" disabled={busy} onClick={() => start('story')}>
                    스토리 중심으로 시작
                  </Button>
                </div>
              </div>
            </div>
          </section>
        )}

        {drafts.length > 0 && (
          <section className="dc-stack dc-gap-24">
            <h2 className="t-16s">작성 중인 제품</h2>
            {drafts.map((p) => (
              <button key={p.id} type="button" className="dc-product" disabled aria-pressed={false}>
                <strong className="t-18s">{p.name}</strong>
                <span className="t-16r">{p.summary || '가격·소재 정보 입력 중'}</span>
                <span className="t-14r c-muted" style={{ color: 'var(--ax-text-disabled)' }}>
                  입력 완료 후 선택 가능
                </span>
                <CheckMark />
              </button>
            ))}
          </section>
        )}

        <div className="dc-box">
          <strong className="t-18s">기록된 사실부터 가져와요.</strong>
          <p className="t-14r">제품명·소재·규격·가격·사진을 해당 항목에 채워요. 설명 글은 직접 쓰거나 오른쪽 AI 도움으로 작성할 수 있어요.</p>
        </div>
        {brandWide && <p className="t-14r">브랜드의 모든 등록 완료 제품·프로젝트가 기본 선택돼요. 필요 없는 항목은 제외할 수 있어요.</p>}
      </div>

      <Footer text={funding ? '두 흐름 모두 같은 제품 정보와 검토 기준을 사용해요.' : `제품 ${n}개 선택`}>
        <Button onClick={() => go('/docs/new')}>양식 다시 선택</Button>
        {!funding && (
          <Button variant="primary" disabled={busy} onClick={() => start(kind)}>
            선택한 제품으로 시작
          </Button>
        )}
      </Footer>

      {lineup && (
        <LineupModal
          products={ready}
          projectId={project?.id}
          picked={picked}
          onClose={() => setLineup(false)}
          onApply={(ids) => {
            setPicked(ids)
            setLineup(false)
          }}
        />
      )}
    </AppShell>
  )
}

function LineupModal({ products, projectId, picked, onClose, onApply }) {
  const [sel, setSel] = useState(picked)
  const toggle = (id) => setSel((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]))
  return (
    <Modal
      title="소개할 제품 라인업을 선택하세요."
      onClose={onClose}
      width={960}
      actions={
        <Button variant="primary" onClick={() => onApply(sel)}>
          선택한 라인업 적용
        </Button>
      }
    >
      <p className="t-16r" style={{ marginTop: -16 }}>
        브랜드 전체 · 다른 프로젝트의 제품도 소개에 활용할 수 있어요.
      </p>
      {products.length ? (
        <div className="dc-products" style={{ gap: 16 }}>
          {products.map((p) => (
            <button key={p.id} type="button" className="dc-product" aria-pressed={sel.includes(p.id)} onClick={() => toggle(p.id)}>
              <strong className="t-18s">{p.name}</strong>
              <span className="t-16r">{p.projectId === projectId ? '현재 프로젝트' : '브랜드의 다른 제품 라인업'}</span>
              <CheckMark />
            </button>
          ))}
        </div>
      ) : (
        <p className="t-14r">등록을 마친 제품이 아직 없어요.</p>
      )}
    </Modal>
  )
}
