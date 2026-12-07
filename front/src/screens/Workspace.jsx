// WS-01 워크스페이스 홈 · WS-02 프로젝트 선택
import { go } from '../lib/router.js'
import { AppShell } from '../components/Shell.jsx'
import { Button, Notice } from '../components/ui.jsx'

function RecordRow({ title, a, b, action = '열기', onClick }) {
  return (
    <button type="button" className="record-row record-row--flat" onClick={onClick}>
      <span className="grow t-14m">{title}</span>
      <span className="t-14r" style={{ width: 200 }}>
        {a}
      </span>
      <span className="t-14r" style={{ width: 160 }}>
        {b}
      </span>
      <span className="t-14r right" style={{ width: 80 }}>
        {action}
      </span>
    </button>
  )
}

const WORKS = [
  ['제품 정보 정리', '프로젝트 작업', '제품 등록·재고', '/products'],
  ['펀딩 페이지 작성', '프로젝트 문서', '제품·리워드·예산', '/docs/new/funding'],
  ['프로젝트 사업계획서', '프로젝트 문서', '고객·시장·재무', '/docs/new/project-plan'],
  ['브랜드 사업계획서', '브랜드 공통', '브랜드 전체', '/docs/new/brand-plan'],
  ['SNS 글 작성', '프로젝트 문서', '본문·이미지', '/chat/sns'],
]

/* WS-01 */
export function WorkspaceHome({ overlay }) {
  return (
    <AppShell scope="workspace" overlay={overlay}>
      <div className="work-scroll">
        <div className="reading">
          <div className="row g24">
            <h1 className="t-30b grow">작가님, 오늘은 어떤 작업을 할까요?</h1>
            <Button variant="secondary" onClick={() => go('/brands/new')}>
              새 브랜드 추가
            </Button>
          </div>
          <p className="t-14r c-secondary">브랜드 공통 작업을 살펴보거나, 프로젝트를 골라 이어가세요.</p>
          <Notice title="최근 작업">칠보 팔찌 컬렉션 · 펀딩 상세페이지를 작성하고 있어요.</Notice>
          {WORKS.map(([t, a, b, to]) => (
            <RecordRow key={t} title={t} a={a} b={b} onClick={() => go(to)} />
          ))}
          <div className="row g12 wrap">
            <Button onClick={() => go('/docs/edit/funding')}>최근 문서 이어가기</Button>
            <Button variant="secondary" onClick={() => go('/projects')}>
              프로젝트 선택
            </Button>
            <Button variant="secondary" onClick={() => go('/brand/basic')}>
              브랜드 정보 정리
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

/* WS-02 */
export function Projects() {
  return (
    <AppShell scope="workspace">
      <div className="work-scroll">
        <div className="reading">
          <h1 className="t-30b">작업할 프로젝트를 선택해 주세요.</h1>
          <p className="t-14r c-secondary">프로젝트를 선택한 뒤 제품·문서·일정·정산을 함께 확인할 수 있어요.</p>
          <RecordRow title="칠보 팔찌 컬렉션" a="온결 공방" b="진행 중" onClick={() => go('/home')} />
          <RecordRow title="기존 작업 이어가기" a="작성 중인 제품" b="입력 이어가기" onClick={() => go('/home?state=draft')} />
          <div className="row g12 wrap">
            <Button onClick={() => go('/projects/new')}>새 프로젝트 만들기</Button>
            <Button variant="secondary" onClick={() => go('/workspace')}>
              워크스페이스 홈
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
