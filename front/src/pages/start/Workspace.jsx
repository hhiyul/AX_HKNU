// 워크스페이스 홈: 등록 전(WS-01) / 브랜드만 있음(WS-01B) / 최근 작업 있음(WS-01R), 프로젝트 목록(WS-02)
import { go } from '../../lib/router.js'
import { alive, selectProject, useCurrent, useStore } from '../../data/store.js'
import { DOC_KINDS } from '../../data/docSteps.js'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, Notice, RecordRow } from '../../ui/kit.jsx'
import { MiniShell } from './parts.jsx'
import './start.css'

const CAPS = [
  ['제품을 정리하고', '제품 정보·옵션·재고를 모아 관리해요.'],
  ['문서를 만들고', '펀딩 상세페이지와 SNS 글을 준비해요.'],
  ['다음 할 일을 이어가요.', '제작·판매 일정을 한곳에서 확인해요.'],
]

function StepCard({ now, no, title, body, action, onAction, foot }) {
  return (
    <section className={`st-step ${now ? 'st-step--now' : ''}`}>
      <p className="st-step__no">{no}</p>
      <h2 className="st-step__title">{title}</h2>
      <p className={`st-step__body ${!now && foot === '브랜드 등록 완료' ? 'st-step__body--muted' : ''}`}>{body}</p>
      {action ? (
        <button type="button" className="st-step__btn" onClick={onAction}>
          {action}
        </button>
      ) : (
        <p className="st-step__foot">{foot}</p>
      )}
    </section>
  )
}

function WorkspaceStart({ brand }) {
  return (
    <MiniShell title={brand ? brand.name : '내 작업 공간'} sub={brand ? '첫 프로젝트 시작 전' : '브랜드 등록 전'}>
      <div className="st-ws">
        <div className="st-ws__intro">
          <p className="st-ws__eyebrow">{brand ? '브랜드 등록을 마쳤어요. 이제 첫 프로젝트를 시작해요.' : '아직 등록한 브랜드와 프로젝트가 없어요.'}</p>
          <h1 className="st-ws__title">{brand ? `${brand.name}의 첫 프로젝트를\n시작해볼까요?` : '작가님의 첫 작업 공간을\n만들어보세요.'}</h1>
          <p className="st-ws__lead">{brand ? '이번에 하려는 작업과 목표만 정하면 준비가 끝나요.' : '브랜드 등록부터 첫 프로젝트까지, 차근차근 시작해요.'}</p>
        </div>
        <div className="st-ws__steps">
          {brand ? (
            <>
              <StepCard no="01 · 등록 완료" title={brand.name} body={'브랜드의 기본 정보를 등록했어요.\n프로젝트마다 다시 입력하지 않아도 돼요.'} foot="브랜드 등록 완료" />
              <StepCard
                now
                no="02 · 지금 시작"
                title="첫 프로젝트를 만들어요."
                body={'펀딩·SNS·전시 등 이번 작업의 목표를 정하면\n필요한 제품·문서·일정을 함께 정리할 수 있어요.'}
                action="프로젝트 만들기"
                onAction={() => go('/project/new')}
              />
            </>
          ) : (
            <>
              <StepCard
                now
                no="01 · 지금 시작"
                title="브랜드를 먼저 등록해요."
                body={'공방 이름이나 작가명으로 시작해도 괜찮아요.\n브랜드의 기본 정보를 한곳에 모아둘 수 있어요.'}
                action="브랜드 등록하기"
                onAction={() => go('/brand/new/1')}
              />
              <StepCard no="02 · 다음 단계" title="첫 프로젝트 만들기" body={'브랜드 등록을 마치면, 펀딩·SNS·전시 등\n이번 작업의 목표를 정해요.'} foot="브랜드 등록 후 시작할 수 있어요." />
            </>
          )}
        </div>
        <div className="st-ws__after">
          <p className="st-ws__eyebrow">등록을 마치면, 이런 작업을 이어갈 수 있어요.</p>
          <div className="st-ws__caps">
            {CAPS.map(([t, b]) => (
              <div key={t}>
                <strong>{t}</strong>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MiniShell>
  )
}

// 프로젝트가 필요한 곳으로 갈 때: 지금 프로젝트가 없으면 첫 프로젝트를 고른다
function openInProject(projectId, path) {
  if (projectId) selectProject(projectId)
  go(path)
}

function WorkspaceRecent() {
  const s = useStore()
  const { project } = useCurrent()
  const projects = alive(s.projects)
  const target = project || projects[0]
  const draft = alive(s.docs)
    .filter((d) => d.status !== 'done' && projects.some((p) => p.id === d.projectId))
    .sort((a, b) => String(b.updatedAt || b.createdAt).localeCompare(String(a.updatedAt || a.createdAt)))[0]
  const draftProject = draft && projects.find((p) => p.id === draft.projectId)
  const recentText = draft
    ? `${draftProject?.name} · ${DOC_KINDS[draft.kind]?.label || draft.title}${eulReul(DOC_KINDS[draft.kind]?.label || draft.title)} 작성하고 있어요.`
    : `${target?.name} 프로젝트를 이어서 작업할 수 있어요.`

  const rows = [
    ['제품 정보 정리', '프로젝트 작업', '제품 등록·재고', '/products'],
    ['펀딩 페이지 작성', '프로젝트 문서', '제품·리워드·예산', '/docs?kind=funding'],
    ['프로젝트 사업계획서', '프로젝트 문서', '고객·시장·재무', '/docs?kind=plan'],
    ['브랜드 사업계획서', '브랜드 공통', '브랜드 전체', '/docs?kind=brandPlan'],
    ['SNS 글 작성', '프로젝트 문서', '본문·이미지', '/docs?kind=sns'],
  ]

  return (
    <AppShell nav="home" context="workspace">
      <div className="st-list">
        <div className="st-list__head">
          <h1 className="t-30b">작가님, 오늘은 어떤 작업을 할까요?</h1>
          <Button onClick={() => go('/brand/new/1')}>새 브랜드 등록</Button>
        </div>
        <p className="t-14r c-secondary">브랜드 공통 작업을 살펴보거나, 프로젝트를 골라 이어가세요.</p>
        <Notice title="최근 작업">{recentText}</Notice>
        {rows.map(([title, col, colSm, path]) => (
          <RecordRow key={title} title={title} col={col} colSm={colSm} end="열기" onClick={() => openInProject(target?.id, path)} />
        ))}
        <div className="st-row-actions">
          <Button variant="primary" onClick={() => (draft ? openInProject(draft.projectId, `/docs/${draft.id}/edit/${draft.step || 1}`) : openInProject(target?.id, '/docs'))}>
            최근 문서 이어가기
          </Button>
          <Button onClick={() => go('/projects')}>프로젝트 선택</Button>
          <Button onClick={() => go('/brand/more/1')}>브랜드 정보 정리</Button>
        </div>
      </div>
    </AppShell>
  )
}

function eulReul(word = '') {
  const c = word.charCodeAt(word.length - 1)
  if (c < 0xac00 || c > 0xd7a3) return '를'
  return (c - 0xac00) % 28 ? '을' : '를'
}

export function Workspace() {
  const brands = useStore((s) => alive(s.brands))
  const projects = useStore((s) => alive(s.projects))
  const currentBrandId = useStore((s) => s.currentBrandId)
  if (projects.length) return <WorkspaceRecent />
  const brand = brands.find((b) => b.id === currentBrandId) || brands[0] || null
  return <WorkspaceStart brand={brand} />
}

export function Projects() {
  const s = useStore()
  const projects = alive(s.projects)
  const brandName = (id) => s.brands.find((b) => b.id === id)?.name || ''
  const draftProduct = alive(s.products).find((p) => p.status === 'draft' && projects.some((x) => x.id === p.projectId))
  return (
    <AppShell nav="home" context="workspace">
      <div className="st-list">
        <h1 className="t-30b">작업할 프로젝트를 선택해 주세요.</h1>
        <p className="t-14r c-secondary">프로젝트를 선택한 뒤 제품·문서·일정·정산을 함께 확인할 수 있어요.</p>
        {projects.map((p) => (
          <RecordRow key={p.id} title={p.name} col={brandName(p.brandId)} colSm="진행 중" end="열기" onClick={() => openInProject(p.id, '/home')} />
        ))}
        {draftProduct && (
          <RecordRow
            title="기존 작업 이어가기"
            col="작성 중인 제품"
            colSm="입력 이어가기"
            end="열기"
            onClick={() => openInProject(draftProduct.projectId, `/products/new/1?draft=${draftProduct.id}`)}
          />
        )}
        <div className="st-row-actions">
          <Button variant="primary" onClick={() => go('/project/new')}>
            새 프로젝트 만들기
          </Button>
          <Button onClick={() => go('/workspace')}>워크스페이스 홈</Button>
        </div>
      </div>
    </AppShell>
  )
}
