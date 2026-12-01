// HF-WS-01 브랜드 홈 · 프로젝트 목록 (진행 중 · 보관함 · 휴지통) · 브랜드 삭제
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Choice, ConfirmDialog, LoadState, Page, Toast } from '../components/ui.jsx'
import { useLoad } from '../api/client.js'
import { deleteBrand, deleteProjectForever, listProjects, updateProject } from '../api/workspace.js'
import { go, paths } from '../router.js'
import { toProject, useWorkspace } from '../workspace.jsx'
import { listProducts } from '../api/products.js'
import { listDocs } from '../api/docs.js'

const STAGE = { planning: '기획 중', prototype: '시제품', ready: '판매 준비', selling: '판매 중' }
const TABS = [['active', '진행 중'], ['archived', '보관함'], ['trash', '휴지통']]
const EMPTY = {
  active: ['아직 프로젝트가 없어요', '새 프로젝트를 만들어 제품·문서·할 일을 정리해보세요.'],
  archived: ['보관한 프로젝트가 없어요', '끝난 프로젝트를 보관하면 목록에서 빠지고 여기에서 다시 꺼낼 수 있어요.'],
  trash: ['휴지통이 비어 있어요', '휴지통의 프로젝트는 복원하거나 완전히 삭제할 수 있어요.'],
}

function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} 수정`
}

// HF-WS-01 카드: 목적 | 제품 n개 · 문서 n개
function ProjectMeta({ project }) {
  const res = useLoad(() => Promise.all([listProducts(project.id), listDocs(project.id)]), [project.id])
  const counts = res.data ? `제품 ${res.data[0].length}개 · 문서 ${res.data[1].length}개` : ''
  const purposes = (project.purposes || []).join(' · ')
  return <p className="t-ui c-body">{[purposes || STAGE[project.stage], counts || formatDate(project.updatedAt)].filter(Boolean).join('   |   ')}</p>
}

const errorText = (err) => {
  if (err.code === 'REVISION_CONFLICT') return '다른 곳에서 먼저 바뀌었어요. 새로고침 후 다시 시도해주세요.'
  if (err.code === 'PROJECT_IN_USE') return '진행 중인 AI 작업이 끝난 뒤 다시 시도해주세요.'
  return err.message
}

export default function BrandHome() {
  const ws = useWorkspace()
  const brandId = ws.brand?.id
  const [tab, setTab] = useState('active')
  // 보관함·휴지통 수는 브랜드 삭제 가능 여부에도 쓴다.
  const others = useLoad(async () => {
    const [archived, trash] = await Promise.all([listProjects('archived', brandId), listProjects('trash', brandId)])
    return { archived: archived.map(toProject), trash: trash.map(toProject) }
  }, [brandId])
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')

  const rows = tab === 'active' ? ws.brandProjects : others.data?.[tab] || []
  const total = ws.brandProjects.length + (others.data ? others.data.archived.length + others.data.trash.length : 0)
  const open = (p) => { ws.selectProject(p.id); go(paths.home) }

  const run = async (job, msg) => {
    setBusy(true)
    try {
      await job()
      await ws.reload()
      others.reload()
      setConfirm(null)
      setToast(msg)
    } catch (err) {
      setToast(errorText(err))
    } finally {
      setBusy(false)
    }
  }
  const setStatus = (p, status, msg) => run(() => updateProject(p.id, { revision: p.revision, status }), msg)
  const removeBrand = async () => {
    setBusy(true)
    try {
      await deleteBrand(brandId)
      await ws.reload()
      go(paths.setupBrand)
    } catch (err) {
      setBusy(false)
      setConfirm(null)
      setToast(errorText(err))
    }
  }

  return (
    <Shell section="brand">
      <Page
        title={ws.brand?.name}
        subtitle="진행 중인 프로젝트를 열거나 새로운 프로젝트를 시작하세요."
        actions={<>
          <Button onClick={() => setConfirm({ type: 'brand' })}>브랜드 삭제</Button>
          <Button href={paths.setupProject}>새 프로젝트 만들기</Button>
        </>}
      >
        <div className="choice-row choice-row--tight">
          {TABS.map(([k, l]) => {
            const count = k === 'active' ? ws.brandProjects.length : others.data?.[k]?.length
            return <Choice key={k} selected={tab === k} onClick={() => setTab(k)}>{l}{count != null ? ` ${count}` : ''}</Choice>
          })}
        </div>
        <LoadState res={tab === 'active' ? { loading: false, error: null } : others}>
          {rows.length === 0 && (
            <div className="card card--muted">
              <p className="t-row-title">{EMPTY[tab][0]}</p>
              <p className="t-control">{EMPTY[tab][1]}</p>
            </div>
          )}
          {rows.map((p) => (
            <div key={p.id} className="project-card">
              <div className="project-card__body">
                <p className="t-heading">{p.name}</p>
                <ProjectMeta project={p} />
              </div>
              <div className="btn-row btn-row--tight">
                {tab === 'active' && <>
                  <Button disabled={busy} onClick={() => setStatus(p, 'archived', '프로젝트를 보관했어요.')}>보관</Button>
                  <Button disabled={busy} onClick={() => setConfirm({ type: 'trash', project: p })}>휴지통</Button>
                  <Button tone="ink" onClick={() => open(p)}>프로젝트 열기</Button>
                </>}
                {tab === 'archived' && <>
                  <Button disabled={busy} onClick={() => setConfirm({ type: 'trash', project: p })}>휴지통</Button>
                  <Button tone="ink" disabled={busy} onClick={() => setStatus(p, 'active', '보관을 해제했어요.')}>보관 해제</Button>
                </>}
                {tab === 'trash' && <>
                  <Button disabled={busy} onClick={() => setConfirm({ type: 'forever', project: p })}>완전 삭제</Button>
                  <Button tone="ink" disabled={busy} onClick={() => setStatus(p, 'active', '프로젝트를 복원했어요.')}>복원</Button>
                </>}
              </div>
            </div>
          ))}
        </LoadState>
      </Page>
      {confirm?.type === 'trash' && (
        <ConfirmDialog title="프로젝트를 휴지통으로 옮길까요?" confirm="휴지통으로 이동" busy={busy} onClose={() => setConfirm(null)}
          body={`‘${confirm.project.name}’은 휴지통에서 복원할 수 있어요.`}
          onConfirm={() => setStatus(confirm.project, 'trash', '프로젝트를 휴지통으로 옮겼어요.')} />
      )}
      {confirm?.type === 'forever' && (
        <ConfirmDialog title="프로젝트를 완전히 삭제할까요?" confirm="완전 삭제" busy={busy} onClose={() => setConfirm(null)}
          body={`‘${confirm.project.name}’과 그 안의 제품·문서·대화·일정·정산·파일이 모두 지워져요. 되돌릴 수 없어요.`}
          onConfirm={() => run(() => deleteProjectForever(confirm.project.id), '프로젝트를 완전히 삭제했어요.')} />
      )}
      {confirm?.type === 'brand' && (total > 0 || !others.data ? (
        <ConfirmDialog title="브랜드를 삭제할 수 없어요" confirm="확인" onClose={() => setConfirm(null)} onConfirm={() => setConfirm(null)}
          body={others.data
            ? `이 브랜드에 프로젝트가 ${total}개 있어요(보관함·휴지통 포함). 프로젝트를 모두 완전히 삭제한 뒤 브랜드를 지울 수 있어요.`
            : '프로젝트 목록을 확인하는 중이에요. 잠시 후 다시 시도해주세요.'} />
      ) : (
        <ConfirmDialog title="브랜드를 삭제할까요?" confirm="브랜드 삭제" busy={busy} onClose={() => setConfirm(null)}
          body={`‘${ws.brand?.name}’의 브랜드 정보와 로고 같은 브랜드 파일이 지워져요. 되돌릴 수 없어요.`}
          onConfirm={removeBrand} />
      ))}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}
