// HF-WS-01 브랜드 홈 · 프로젝트 목록
import Shell from '../components/Shell.jsx'
import { Button, Page } from '../components/ui.jsx'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const STAGE = { planning: '기획 중', prototype: '시제품', ready: '판매 준비', selling: '판매 중' }

function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} 수정`
}

export default function BrandHome() {
  const ws = useWorkspace()
  const open = (p) => { ws.selectProject(p.id); go(paths.home) }
  return (
    <Shell section="brand">
      <Page
        title={ws.brand?.name}
        subtitle="진행 중인 프로젝트를 열거나 새로운 프로젝트를 시작하세요."
        actions={<Button href={paths.setupProject}>새 프로젝트 만들기</Button>}
      >
        {ws.brandProjects.length === 0 && (
          <div className="card card--muted">
            <p className="t-row-title">아직 프로젝트가 없어요</p>
            <p className="t-control">새 프로젝트를 만들어 제품·문서·할 일을 정리해보세요.</p>
          </div>
        )}
        {ws.brandProjects.map((p) => (
          <div key={p.id} className="project-card">
            <div className="project-card__body">
              <p className="t-heading">{p.name}</p>
              <p className="t-ui c-body">{[STAGE[p.stage], formatDate(p.updatedAt)].filter(Boolean).join('   |   ')}</p>
            </div>
            <Button tone="ink" onClick={() => open(p)}>프로젝트 열기</Button>
          </div>
        ))}
      </Page>
    </Shell>
  )
}
