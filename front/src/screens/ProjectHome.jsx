// HF-PRD-01 · HF-PRD-02 · HF-PRD-03 · HF-PRD-03A 프로젝트 홈
// 제품(/products)·할 일(/tasks)·메모(프로젝트 note)를 실제 데이터로 보여준다.
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Card, LoadState, MetricCard, PageHeading, Section, StatusCard, TextField, Toast } from '../components/ui.jsx'
import { listTasks, today } from '../api/tasks.js'
import { updateProject } from '../api/workspace.js'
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
  const { project } = useWorkspace()
  const res = useProducts()
  const items = res.items
  const done = items.filter((p) => p.status !== 'draft')
  const drafts = items.filter((p) => p.status === 'draft')
  const low = items.filter((p) => p.status === 'low')
  const sold = done.reduce((s, p) => s + p.sold, 0)
  const stock = done.reduce((s, p) => s + p.stock, 0)

  return (
    <Shell section="home">
      <PageHeading title={project.name} subtitle={project.description || '프로젝트 목표를 정리해보세요.'} />
      <div className="viewport">
        <div className="container stack-32">
          <LoadState res={res}>
            <div className="cols-3">
              <MetricCard label="오늘 판매량" value="—" note="날짜별 판매 기록이 생기면 집계" />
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
            {/* 목적은 아직 저장할 곳이 없어 HF 겉값으로 보여준다 */}
            <Section title="목적별 준비 상태">
              {['펀딩', 'SNS 홍보'].map((p) => (
                <StatusCard key={p} title={p} state="시작 전" body={done.length ? '연결된 문서·할 일 없음' : '연결된 문서·할 일이 없어요.'} />
              ))}
            </Section>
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
