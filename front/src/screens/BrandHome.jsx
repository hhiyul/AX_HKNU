// HF-WS-01 브랜드 홈 · 프로젝트 목록
import Shell from '../components/Shell.jsx'
import { Button, Page } from '../components/ui.jsx'
import { brand, project } from '../data/sample.js'
import { paths } from '../router.js'

export default function BrandHome() {
  return (
    <Shell section="brand">
      <Page
        title={brand.name}
        subtitle="진행 중인 프로젝트를 열거나 새로운 프로젝트를 시작하세요."
        actions={<Button href={paths.setupProject}>새 프로젝트 만들기</Button>}
      >
        <div className="project-card">
          <div className="project-card__body">
            <p className="t-heading">{project.name}</p>
            <p className="t-ui c-body">{project.purposes.join(' · ')}   |   제품 2개 · 문서 3개</p>
          </div>
          <Button tone="ink" href={paths.home}>프로젝트 열기</Button>
        </div>
      </Page>
    </Shell>
  )
}
