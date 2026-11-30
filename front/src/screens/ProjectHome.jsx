// HF-PRD-01 · HF-PRD-02 · HF-PRD-03 · HF-PRD-03A 프로젝트 홈
// 제품(/products)·할 일(/tasks)·메모(프로젝트 note)를 실제 데이터로 보여준다.
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Card, ChoiceGroup, Dialog, Field, LoadState, MetricCard, PageHeading, Section, StatusCard, TextField, Toast } from '../components/ui.jsx'
import { listTasks, today } from '../api/tasks.js'
import { updateProject } from '../api/workspace.js'
import { docState, listDocs } from '../api/docs.js'
import { listPosts } from '../api/sns.js'
import { useLoad } from '../api/client.js'
import { ProductTable, useProducts } from './ProductList.jsx'
import { paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

function Tasks() {
  const { project } = useWorkspace()
  const res = useLoad(() => listTasks(project.id), [project.id])
  const now = today()
  const due = (res.data || []).filter((t) => !t.done && t.date <= now)
  return (
    <Section title="오늘과 기한 지난 할 일">
      <LoadState res={res}>
        <Card>
          {due.length === 0 ? (
            <>
              <p className="t-row-title">오늘 할 일이 없어요.</p>
              <p className="t-control">AI와 정리한 할 일을 확인하고 등록할 수 있어요.</p>
              <div className="btn-row"><Button tone="soft" href={paths.chat}>AI에서 할 일 정리</Button></div>
            </>
          ) : (
            <>
              {due.map((t) => (
                <p key={t.id} className="t-control">{t.date < now ? '기한 지남 · ' : '오늘 · '}{t.title}<span className="t-ui c-body"> · {t.date}</span></p>
              ))}
              <div className="btn-row"><Button href={paths.schedule}>일정에서 보기</Button></div>
            </>
          )}
        </Card>
      </LoadState>
    </Section>
  )
}

// 목적별 준비 상태: 펀딩·사업계획서는 문서, SNS 홍보는 SNS 글, 그 밖의 목적은 할 일 제목으로 본다.
function purposeState(purpose, { docs, posts, tasks }) {
  const docOf = { 펀딩: 'funding', 사업계획서: 'business_plan' }[purpose]
  if (docOf) {
    const mine = docs.filter((d) => d.template_id === docOf)
    if (!mine.length) return ['시작 전', '연결된 문서가 없어요.']
    const doneDocs = mine.filter((d) => docState(d).done)
    return [doneDocs.length ? '준비 완료' : '작성 중', `문서 ${mine.length}개 · 작성 완료 ${doneDocs.length}개`]
  }
  if (purpose === 'SNS 홍보') {
    if (!posts.length) return ['시작 전', '저장한 SNS 글이 없어요.']
    const saved = posts.filter((p) => p.status === 'saved')
    return [saved.length ? '준비 완료' : '작성 중', `SNS 글 ${posts.length}개 · 저장 ${saved.length}개`]
  }
  const mine = tasks.filter((t) => t.title.includes(purpose))
  if (!mine.length) return ['시작 전', '연결된 할 일이 없어요.']
  const left = mine.filter((t) => !t.done).length
  return [left ? '진행 중' : '준비 완료', `할 일 ${mine.length}개 · 남은 일 ${left}개`]
}

const PURPOSE_OPTIONS = ['펀딩', 'SNS 홍보', '전시', '사업계획서']

function PurposeDialog({ onClose }) {
  const ws = useWorkspace()
  const known = ws.project.purposes.filter((p) => PURPOSE_OPTIONS.includes(p))
  const extra = ws.project.purposes.filter((p) => !PURPOSE_OPTIONS.includes(p)).join(', ')
  const [picked, setPicked] = useState(known)
  const [custom, setCustom] = useState(extra)
  const [date, setDate] = useState(ws.project.targetDate)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const purposes = [...picked, ...custom.split(',').map((s) => s.trim()).filter(Boolean)]
  const save = async () => {
    setBusy(true)
    try {
      ws.putProject(await updateProject(ws.project.id, { revision: ws.project.revision, purposes, target_date: date || null }))
      onClose()
    } catch (err) {
      setBusy(false)
      setError(err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 수정했어요. 새로고침 후 다시 저장해주세요.' : err.message)
    }
  }
  return (
    <Dialog title="목적과 목표일" onClose={busy ? undefined : onClose}
      actions={<><Button onClick={onClose} disabled={busy}>취소</Button><Button tone="blue" disabled={busy} onClick={save}>저장</Button></>}>
      <ChoiceGroup label="목적" options={PURPOSE_OPTIONS} value={picked} onChange={setPicked} />
      <Field id="purpose-custom" label="직접 입력한 목적" help="여러 개면 쉼표로 나눠주세요." value={custom} onChange={(e) => setCustom(e.target.value)} />
      <Field id="purpose-date" type="date" label="목표일" value={date} onChange={(e) => setDate(e.target.value)} help={error || undefined} />
    </Dialog>
  )
}

function Purposes() {
  const { project } = useWorkspace()
  const [open, setOpen] = useState(false)
  const res = useLoad(async () => {
    const [docs, posts, tasks] = await Promise.all([listDocs(project.id), listPosts(project.id), listTasks(project.id)])
    return { docs, posts, tasks }
  }, [project.id])
  return (
    <Section title="목적별 준비 상태">
      {project.purposes.length === 0 ? (
        <Card>
          <p className="t-control">프로젝트 목적을 정하면 문서·SNS 글·할 일로 준비 상태를 보여드려요.</p>
          <div className="btn-row"><Button onClick={() => setOpen(true)}>목적 정하기</Button></div>
        </Card>
      ) : (
        <LoadState res={res}>
          {res.data && project.purposes.map((p) => {
            const [state, body] = purposeState(p, res.data)
            return <StatusCard key={p} title={p} state={state} body={body} />
          })}
        </LoadState>
      )}
      <div className="row">
        <p className="t-ui c-body" style={{ flex: 1 }}>{project.targetDate ? `목표일 ${project.targetDate.replaceAll('-', '.')}` : '목표일 미정'}</p>
        {project.purposes.length > 0 && <Button onClick={() => setOpen(true)}>목적·목표일 수정</Button>}
      </div>
      {open && <PurposeDialog onClose={() => setOpen(false)} />}
    </Section>
  )
}

function Memo() {
  const ws = useWorkspace()
  const [memo, setMemo] = useState(ws.project.note)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const save = async () => {
    setBusy(true)
    try {
      ws.putProject(await updateProject(ws.project.id, { revision: ws.project.revision, note: memo.trim() || null }))
      setToast('메모를 저장했어요.')
    } catch (err) {
      setToast(err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 수정했어요. 새로고침 후 다시 저장해주세요.' : err.message)
    } finally { setBusy(false) }
  }
  return (
    <Section title="메모 보드">
      <TextField id="home-memo" label="메모" placeholder="메모를 남겨보세요." help="프로젝트 메모로 보관해요."
        value={memo} onChange={(e) => setMemo(e.target.value)} />
      <div className="btn-row"><Button disabled={busy || memo === ws.project.note} onClick={save}>메모 저장</Button></div>
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Section>
  )
}

export default function ProjectHome() {
  const { project, brand } = useWorkspace()
  const res = useProducts()
  const items = res.items
  const done = items.filter((p) => p.status !== 'draft')
  const drafts = items.filter((p) => p.status === 'draft')
  const low = items.filter((p) => p.status === 'low')
  const sold = done.reduce((s, p) => s + p.sold, 0)
  const stock = done.reduce((s, p) => s + p.stock, 0)
  const todaySold = done.reduce((s, p) => s + (p.today || 0), 0)

  return (
    <Shell section="home">
      <PageHeading eyebrow={[brand?.name, project.name].filter(Boolean).join(' · ')}
        title={project.goal || project.name}
        subtitle={project.purposes.length ? `목적 · ${project.purposes.join(' · ')}` : project.description || '프로젝트 목적을 정해보세요.'} />
      <div className="viewport">
        <div className="container stack-32">
          <LoadState res={res}>
            <div className="cols-3">
              <MetricCard label="오늘 판매량" value={`${todaySold}개`} note="오늘 남긴 판매 기록 합계" />
              <MetricCard label="누적 판매량" value={`${sold}개`} note="등록 완료 제품 합계" />
              <MetricCard label="현재 재고" value={`${stock}개`} note="옵션별 재고 합계" />
            </div>
            {low.length > 0 && (
              <div className="notice">
                <p className="t-row-title">재고 보충이 필요한 제품 {low.length}개</p>
                <p className="t-control">{low.map((p) => `${p.name} · 현재 재고 ${p.stock}개`).join(' / ')}</p>
              </div>
            )}
            {items.length === 0 && (
              <Card muted>
                <h2 className="t-section">첫 제품을 등록해보세요</h2>
                <p className="t-control">제품의 사진과 정보를 기록하면, AI와 함께 펀딩 문서나 SNS 글로 활용할 수 있어요.</p>
                <div className="btn-row"><Button tone="ink" href={paths.productNew}>첫 제품 등록</Button></div>
              </Card>
            )}
            {drafts.length > 0 && (
              <Card muted>
                <h2 className="t-section">작성 중인 제품을 이어서 등록하세요</h2>
                <p className="t-control">{drafts.map((p) => p.name).join(' · ')}</p>
                <div className="btn-row">
                  <Button tone="ink" href={`${paths.productNew}?id=${drafts[0].id}`}>이어서 입력</Button>
                  <p className="t-ui">작성 중 · 저장됨</p>
                </div>
              </Card>
            )}
          </LoadState>

          <div className="cols-2">
            <Tasks />
            <Purposes />
          </div>

          <Section title="제품별 판매·재고 현황">
            {done.length ? <ProductTable items={done} /> : (
              <Card>
                <p className="t-control">제품 등록을 완료하면 누적 판매량·재고를 확인할 수 있어요.</p>
              </Card>
            )}
          </Section>

          <div className="cols-2">
            <Section title="최근 작업">
              <Card>
                {items.length === 0 ? <p className="t-control">아직 작업 기록이 없어요.</p> : (
                  <>
                    <p className="t-row-title">{items[0].name}</p>
                    <p className="t-ui">{items[0].status === 'draft' ? '작성 중' : '제품 등록 완료'}</p>
                    <div className="btn-row">
                      {items[0].status === 'draft'
                        ? <Button href={`${paths.productNew}?id=${items[0].id}`}>이어서 입력</Button>
                        : <Button href={paths.chat}>AI 제안 이어보기</Button>}
                    </div>
                  </>
                )}
              </Card>
            </Section>
            <Memo key={project.id} />
          </div>
        </div>
      </div>
    </Shell>
  )
}
