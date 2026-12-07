// WS-01 워크스페이스 홈 · WS-02 프로젝트 선택
import { useEffect, useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell } from '../components/Shell.jsx'
import { Button, Notice } from '../components/ui.jsx'
import { useSession } from '../lib/session.jsx'
import { getHome } from '../api/home.js'

const STAGE = { planning: '기획', prototype: '시제품', ready: '판매 준비', selling: '판매 중' }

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
  const { user, brand, brands, project, projects, selectProject } = useSession()
  const [home, setHome] = useState(null)
  useEffect(() => {
    let alive = true
    getHome().then((h) => alive && setHome(h), () => null)
    return () => {
      alive = false
    }
  }, [])
  const recent = home?.recent_docs?.[0]
  // 프로젝트 작업은 지금 고른 프로젝트에서 연다. 프로젝트가 없으면 먼저 만든다.
  const open = (to) => go(project ? to : '/projects/new')
  return (
    <AppShell scope="workspace" overlay={overlay}>
      <div className="work-scroll">
        <div className="reading">
          <div className="row g24">
            <h1 className="t-30b grow">{user?.creator_name || '작가'}님, 오늘은 어떤 작업을 할까요?</h1>
            <Button variant="secondary" onClick={() => go('/brands/new')}>
              새 브랜드 추가
            </Button>
          </div>
          <p className="t-14r c-secondary">
            {brands.length === 0
              ? '먼저 브랜드를 추가하고, 프로젝트를 만들어 작업을 시작해요.'
              : projects.length === 0
                ? `${brand?.name || '브랜드'}의 첫 프로젝트를 만들어 작업을 시작해요.`
                : '브랜드 공통 작업을 살펴보거나, 프로젝트를 골라 이어가세요.'}
          </p>
          {recent ? (
            <Notice title="최근 작업">{`${recent.project_name} · ${recent.title}을 작성하고 있어요.`}</Notice>
          ) : project ? (
            <Notice title="최근 작업">{`${project.name} 프로젝트를 이어서 작업할 수 있어요.`}</Notice>
          ) : null}
          {WORKS.map(([t, a, b, to]) => (
            <RecordRow key={t} title={t} a={a} b={b} onClick={() => open(to)} />
          ))}
          <div className="row g12 wrap">
            {recent && (
              <Button
                onClick={() => {
                  selectProject(recent.project_id)
                  go(`/docs/edit/${recent.doc_id}`)
                }}
              >
                최근 문서 이어가기
              </Button>
            )}
            {brands.length === 0 ? (
              <Button onClick={() => go('/brands/new')}>브랜드 만들기</Button>
            ) : projects.length === 0 ? (
              <Button variant={recent ? 'secondary' : 'primary'} onClick={() => go('/projects/new')}>
                첫 프로젝트 만들기
              </Button>
            ) : (
              <Button variant={recent ? 'secondary' : 'primary'} onClick={() => go('/projects')}>
                프로젝트 선택
              </Button>
            )}
            {brand && (
              <Button variant="secondary" onClick={() => go('/brand/basic')}>
                브랜드 정보 정리
              </Button>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}

/* WS-02 */
export function Projects() {
  const { brands, projects, project, selectProject } = useSession()
  const brandName = (id) => brands.find((b) => b.id === id)?.name || '브랜드 없음'
  return (
    <AppShell scope="workspace">
      <div className="work-scroll">
        <div className="reading">
          <h1 className="t-30b">작업할 프로젝트를 선택해 주세요.</h1>
          <p className="t-14r c-secondary">
            {projects.length
              ? '프로젝트를 선택한 뒤 제품·문서·일정·정산을 함께 확인할 수 있어요.'
              : '아직 프로젝트가 없어요. 새 프로젝트를 만들면 제품·문서·일정·정산을 함께 관리할 수 있어요.'}
          </p>
          {projects.map((p) => (
            <RecordRow
              key={p.id}
              title={p.name}
              a={brandName(p.brand_id)}
              b={`${STAGE[p.stage] || '진행 중'}${p.id === project?.id ? ' · 선택됨' : ''}`}
              onClick={() => {
                selectProject(p.id)
                go('/home')
              }}
            />
          ))}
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
