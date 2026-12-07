// PRD-01 첫 제품 등록 전 · PRD-02 작성 중인 제품 · PRD-03 첫 제품 등록 후 · PRD-03A 운영·재고 보충
// 프로젝트(목표·목표일·메모·최근 작업)·제품·할 일·문서를 실제 데이터로 보여준다.
import { useEffect, useState } from 'react'
import { go } from '../lib/router.js'
import { useSession } from '../lib/session.jsx'
import { useLoad } from '../api/client.js'
import { getProject, updateProject } from '../api/workspace.js'
import { listProducts, photoUrl } from '../api/products.js'
import { listTasks, today } from '../api/tasks.js'
import { listDocs } from '../api/docs.js'
import { listSales } from '../api/ledger.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, FormField, Modal, ModalHead, Toast } from '../components/ui.jsx'

const won = (n) => `${(n || 0).toLocaleString('ko-KR')}원`
const dotted = (d) => (d ? d.replaceAll('-', '.') : '미정')
// 목적 이름 → 문서 양식
const PURPOSE_TEMPLATE = { 펀딩: 'funding', '펀딩 상세페이지': 'funding', 사업계획서: 'business_plan' }

// 제품 한 개의 판매·재고 요약
function summarize(p) {
  const options = p.options || []
  const sum = (f) => options.reduce((s, o) => s + (f(o) || 0), 0)
  const stockOf = (o) => o.inventory ?? (o.initial_quantity || 0) + (o.produced_quantity || 0) - (o.sold_quantity || 0)
  const low = p.status === 'registered' ? options.filter((o) => o.replenishment_threshold != null && stockOf(o) <= o.replenishment_threshold) : []
  const labels = options.map((o) => [o.color, o.size].filter(Boolean).join(' / ') || o.name).filter(Boolean)
  return {
    // 등록 전 기존 판매 + 등록 후 판매 기록
    sold: sum((o) => (o.sold_quantity || 0) + (o.recorded_sold || 0)),
    stock: sum(stockOf),
    made: sum((o) => (o.initial_quantity || 0) + (o.produced_quantity || 0) + (o.recorded_produced || 0)),
    low,
    lowStock: low.reduce((s, o) => s + stockOf(o), 0),
    lowLimit: low.reduce((s, o) => s + (o.replenishment_threshold || 0), 0),
    optionText: options.length ? `${labels.slice(0, 4).join('·')} · 옵션 ${options.length}개` : '옵션 없음',
    priceText: p.sale_price != null ? `기본 판매가 ${won(p.sale_price)}` : '판매가 미정',
  }
}

function Brief({ label, value }) {
  return (
    <div className="col g8 grow">
      <p className="t-14r c-secondary">{label}</p>
      <p className="t-16r">{value}</p>
    </div>
  )
}

function RegistrationSummary({ project, brand, product, onEdit }) {
  return (
    <div className="card">
      <div className="row g16">
        <p className="t-16sb grow">프로젝트 등록 정보</p>
        <Button variant="secondary" size="sm" onClick={onEdit}>
          목표·목표일 수정
        </Button>
      </div>
      <div className="row-top g24">
        <Brief label="브랜드" value={brand?.name || '연결한 브랜드 없음'} />
        <Brief label="목표일" value={project.target_date ? dotted(project.target_date) : '날짜 미정'} />
      </div>
      <div className="row-top g24">
        <Brief label="연결 제품" value={product} />
        <Brief label="필요한 결과물" value={project.deliverables?.length ? project.deliverables.join(' · ') : '미정'} />
      </div>
      <div className="row-top g24">
        <Brief label="하려는 작업" value={project.purposes?.length ? project.purposes.join(' · ') : '미정'} />
        <Brief label="목표" value={project.goal || '미정'} />
      </div>
    </div>
  )
}

function GoalDialog({ project, onClose, onSaved }) {
  const { putProject } = useSession()
  const [goal, setGoal] = useState(project.goal || '')
  const [due, setDue] = useState(project.target_date || '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const save = async () => {
    setBusy(true)
    setError(null)
    try {
      putProject(await updateProject(project.id, { revision: project.revision, goal: goal.trim() || null, target_date: due || null }))
      onSaved()
    } catch (e) {
      setError(e.status === 409 ? '다른 곳에서 프로젝트가 바뀌었어요. 화면을 새로 불러온 뒤 다시 저장해 주세요.' : e.message)
      setBusy(false)
    }
  }
  return (
    <Modal radius={12} onClose={onClose}>
      <ModalHead title="목표·목표일 수정" onClose={onClose}>
        프로젝트 홈 위에 보이는 목표와 목표일을 바꿀 수 있어요.
      </ModalHead>
      <FormField label="목표" placeholder="예: 첫 펀딩 공개와 SNS 홍보 준비" value={goal} onChange={setGoal} />
      <FormField label="목표일" type="date" value={due} onChange={setDue} hint="비워 두면 미정으로 보여요." />
      {error && <p className="field__error">{error}</p>}
      <div className="row g16" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={onClose}>
          취소
        </Button>
        <Button disabled={busy} onClick={save}>
          {busy ? '저장 중…' : '저장'}
        </Button>
      </div>
    </Modal>
  )
}

function NumberMetrics({ items }) {
  return (
    <div className="row g16">
      {items.map(([t, n, b]) => (
        <div key={t} className="metric">
          <p className="t-16-title">{t}</p>
          <p className="t-24sb">{n}</p>
          <p className="t-13r">{b}</p>
        </div>
      ))}
    </div>
  )
}

function Section({ title, children, style }) {
  return (
    <section className="col g24 grow" style={style}>
      <p className="t-16sb">{title}</p>
      {children}
    </section>
  )
}

function TaskEmpty({ withAction }) {
  return (
    <div className="card card--r8" style={{ height: 232, justifyContent: 'center' }}>
      {withAction ? (
        <>
          <p className="t-14r">오늘이나 기한 지난 할 일이 없어요.</p>
          <p className="t-16r">등록한 제품을 참고해 필요한 일을 정리해보세요.</p>
          <div>
            <Button variant="secondary" onClick={() => go('/chat/new')}>
              AI에서 할 일 정리
            </Button>
          </div>
        </>
      ) : (
        <>
          <p className="t-16sb">오늘이나 기한 지난 할 일이 없어요.</p>
          <p className="t-14r">AI와 정리한 할 일을 확인하고 등록할 수 있어요.</p>
        </>
      )}
    </div>
  )
}

function DueTasks({ tasks, withAction }) {
  if (!tasks.length) return <TaskEmpty withAction={withAction} />
  const now = today()
  return (
    <div className="col g8">
      {tasks.slice(0, 4).map((t) => (
        <button key={t.id} type="button" className="record-row record-row--flat" onClick={() => go('/schedule')}>
          <span className="grow t-14m">{t.title}</span>
          <span className={`t-14r ${t.date < now ? 'c-brand' : ''}`} style={{ width: 120 }}>
            {t.date < now ? `기한 지남 · ${dotted(t.date)}` : '오늘'}
          </span>
        </button>
      ))}
      {tasks.length > 4 && <p className="t-13r">{`외 ${tasks.length - 4}개 · 일정에서 모두 볼 수 있어요.`}</p>}
    </div>
  )
}

function Purposes({ purposes, docs, tasks, big }) {
  if (!purposes.length)
    return (
      <div className="card card--r8">
        <p className="t-14r">프로젝트에서 하려는 작업을 정하지 않았어요.</p>
      </div>
    )
  return (
    <>
      {purposes.map((p) => {
        const template = PURPOSE_TEMPLATE[p]
        const linkedDocs = template ? docs.filter((d) => d.template_id === template) : []
        const linkedTasks = template ? tasks.filter((t) => t.purpose_ids?.includes(template)) : []
        const doneDocs = linkedDocs.filter((d) => d.progress && d.progress.required_total > 0 && d.progress.required_reviewed === d.progress.required_total)
        const state = !linkedDocs.length && !linkedTasks.length ? '시작 전' : linkedDocs.length && doneDocs.length === linkedDocs.length ? '작성 완료' : '진행 중'
        return (
          <div key={p} className="card card--r8">
            <div className="row g16">
              <p className={`grow ${big ? 't-18sb' : 't-16sb'}`}>{p}</p>
              <p className="t-14r" style={{ width: 80 }}>
                {state}
              </p>
            </div>
            <p className="t-14r">{linkedDocs.length || linkedTasks.length ? `문서 ${linkedDocs.length}개 · 할 일 ${linkedTasks.length}개` : '연결된 문서·할 일이 없어요.'}</p>
          </div>
        )
      })}
    </>
  )
}

function MemoBoard({ project }) {
  const { putProject } = useSession()
  const memos = (project.note || '').split('\n').filter((m) => m.trim())
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [toast, setToast] = useState(null)
  const close = () => {
    setOpen(false)
    setError(null)
  }
  const save = async () => {
    const text = draft.replace(/\s+/g, ' ').trim()
    if (!text) return setError('메모 내용을 입력해 주세요.')
    setBusy(true)
    setError(null)
    try {
      putProject(await updateProject(project.id, { revision: project.revision, note: [text, ...memos].join('\n') }))
      setDraft('')
      setOpen(false)
      setToast('메모를 저장했어요.')
    } catch (e) {
      setError(e.status === 409 ? '다른 곳에서 프로젝트가 바뀌었어요. 화면을 새로 불러온 뒤 다시 저장해 주세요.' : e.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <Section title="메모 보드">
      <div className="col g8">
        <p className="t-14m">메모</p>
        {memos.length === 0 ? (
          <div className="memo-input">메모를 남겨보세요.</div>
        ) : (
          memos.map((m, i) => (
            <div key={i} className="memo-input">
              {m}
            </div>
          ))
        )}
      </div>
      <div>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          메모 추가
        </Button>
      </div>
      {open && (
        <Modal radius={12} onClose={close}>
          <ModalHead title="메모 추가" onClose={close}>
            이 프로젝트에서 다시 확인할 내용을 남겨주세요.
          </ModalHead>
          <div className="col g8">
            <p className="t-14m">메모</p>
            <input
              className="memo-input"
              autoFocus
              placeholder="메모를 남겨보세요."
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.nativeEvent.isComposing && save()}
            />
            {error && <p className="field__error">{error}</p>}
          </div>
          <div className="row g16" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={close}>
              취소
            </Button>
            <Button disabled={busy} onClick={save}>
              {busy ? '저장 중…' : '메모 저장'}
            </Button>
          </div>
        </Modal>
      )}
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </Section>
  )
}

function RecentWork({ recent }) {
  if (!recent?.length)
    return (
      <div className="card card--r8" style={{ height: 141, justifyContent: 'center' }}>
        <p className="t-14r">아직 작업 기록이 없어요.</p>
      </div>
    )
  return (
    <div className="card card--r8">
      {recent.slice(0, 5).map((r, i) => (
        <div key={i} className="row g16">
          <p className="t-14r grow">{r.text}</p>
          <p className="t-13r c-secondary">{r.at ? dotted(r.at.slice(0, 10)) : ''}</p>
        </div>
      ))}
    </div>
  )
}

function ProductStockTable({ products }) {
  return (
    <Section title="제품별 판매·재고 현황">
      <div className="col">
        <div className="table-row t-14r">
          <p style={{ width: 72 }} />
          <p className="grow">제품</p>
          <p style={{ width: 120 }}>누적 판매량</p>
          <p style={{ width: 104 }}>현재 재고</p>
          <p style={{ width: 120 }}>상태</p>
          <p style={{ width: 104 }} />
        </div>
        {products.map((p) => {
          const s = summarize(p)
          return (
            <div key={p.id} className="table-row table-row--line" style={{ height: 88 }}>
              <div style={{ width: 72 }}>
                {p.photo_ids?.[0] && <img src={photoUrl(p.photo_ids[0])} alt={p.name} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8 }} />}
              </div>
              <div className="col g8 grow">
                <p className="t-18sb">{p.name || '이름 없는 제품'}</p>
                <p className="t-14r">{`${s.optionText} · ${s.priceText}`}</p>
              </div>
              <p className="t-16r" style={{ width: 120 }}>
                {`${s.sold}개`}
              </p>
              <p className="t-16r" style={{ width: 104 }}>
                {`${s.stock}개`}
              </p>
              <div className="row jcenter" style={{ width: 120 }}>
                <span className="badge">{s.low.length ? '보충 필요' : '등록 완료'}</span>
              </div>
              <Button variant="secondary" size="sm" style={{ width: 96 }} onClick={() => go(`/products/${p.id}`)}>
                제품 정보
              </Button>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

function HomeBody({ project, brand, products, tasks, docs, sales }) {
  const [editing, setEditing] = useState(false)
  const [toast, setToast] = useState(null)
  const registered = products.filter((p) => p.status === 'registered')
  const drafts = products.filter((p) => p.status !== 'registered')
  const now = today()
  const due = tasks.filter((t) => !t.done && t.date <= now).sort((a, b) => a.date.localeCompare(b.date))
  const sums = registered.map(summarize)
  const todaySold = sales.filter((r) => r.date === now).reduce((s, r) => s + (r.lines || []).reduce((n, l) => n + (l.quantity || 0), 0), 0)
  const lowProducts = registered.filter((_, i) => sums[i].low.length)
  const first = registered[0] || drafts[0]
  const productLabel = first
    ? `${first.name || '이름 없는 제품'} · ${first.status === 'registered' ? '등록 완료' : '작성 중'}${products.length > 1 ? ` 외 ${products.length - 1}개` : ''}`
    : '아직 연결한 제품 없음'

  return (
    <Page title={project.name} sub={`목표 · ${project.goal || '미정'}  /  목표일 · ${dotted(project.target_date)}`}>
      <RegistrationSummary project={project} brand={brand} product={productLabel} onEdit={() => setEditing(true)} />

      {products.length === 0 && (
        <div className="card card--r8">
          <p className="t-16sb">첫 제품의 사진과 정보부터 준비해요</p>
          <p className="t-14r">
            {brand ? '브랜드 정보는 이미 연결되어 있어요. ' : ''}제품을 등록하면 선택한 상세페이지와 SNS 글을 준비할 수 있어요.
          </p>
          <div>
            <Button onClick={() => go('/products/new/1')}>첫 제품 등록하기</Button>
          </div>
        </div>
      )}
      {registered.length === 0 && drafts.length > 0 && (
        <div className="card card--r8">
          <p className="t-16sb">작성 중인 제품을 이어서 완성해요</p>
          <p className="t-14r">
            {`${drafts[0].name || '이름 없는 제품'} · 작성 중`}
            <br />
            등록을 완료하면 문서에서 이 제품을 선택할 수 있어요.
          </p>
          <div className="row g16">
            <Button onClick={() => go(`/products/${drafts[0].id}/edit`)}>이어서 입력</Button>
            <p className="t-14r grow">작성 중 · 저장됨</p>
          </div>
        </div>
      )}
      {registered.length > 0 && docs.length === 0 && (
        <button type="button" className="record-row record-row--flat" onClick={() => go('/docs/new/funding')}>
          <span className="grow t-14m">상세페이지 초안 작성</span>
          <span className="t-14r" style={{ width: 200 }}>
            연결한 제품의 사진·소개를 활용해요.
          </span>
          <span className="t-14r" style={{ width: 160 }}>
            첫 문서 준비
          </span>
          <span className="t-14r right" style={{ width: 80 }}>
            시작하기
          </span>
        </button>
      )}

      <NumberMetrics
        items={[
          ['오늘 판매량', `${todaySold}개`, '오늘 날짜의 판매 기록'],
          ['누적 판매량', `${sums.reduce((s, x) => s + x.sold, 0)}개`, '등록 완료 제품 합계'],
          ['현재 재고', `${sums.reduce((s, x) => s + x.stock, 0)}개`, '옵션별 재고 합계'],
        ]}
      />

      {lowProducts.length > 0 && (
        <div className="card card--r8" style={{ padding: '16px 24px', gap: 8 }}>
          <p className="t-18sb">{`재고 보충이 필요한 제품 ${lowProducts.length}개`}</p>
          {lowProducts.map((p) => {
            const s = summarize(p)
            return <p key={p.id} className="t-16r">{`${p.name} · 현재 재고 ${s.lowStock}개 / 보충 기준 ${s.lowLimit}개`}</p>
          })}
        </div>
      )}

      <div className="row-top g32">
        <Section title="오늘과 기한 지난 할 일">
          <DueTasks tasks={due} withAction={registered.length > 0} />
        </Section>
        <Section title="목적별 준비 상태">
          <Purposes purposes={project.purposes || []} docs={docs} tasks={tasks} big={registered.length > 0} />
        </Section>
      </div>

      {registered.length > 0 ? (
        <ProductStockTable products={registered} />
      ) : (
        <Section title="제품별 판매·재고 현황">
          <div className="card card--r8">
            <p className="t-14r">
              {drafts.length ? '제품 등록을 완료하면 누적 판매량·재고를 확인할 수 있어요.' : '제품을 등록하면 누적 판매량·재고가 여기에 보여요.'}
            </p>
          </div>
        </Section>
      )}

      <div className="row-top g32">
        <Section title="최근 작업">
          <RecentWork recent={project.recent} />
        </Section>
        <MemoBoard project={project} />
      </div>

      {registered.length > 0 && drafts.length > 0 && (
        <div className="card card--r8">
          <p className="t-18sb">작성 중인 제품을 이어서 입력하세요</p>
          <p className="t-14r">{`${drafts[0].name || '이름 없는 제품'} · 작성 중 · 등록 완료 전에는 문서에서 선택할 수 없어요.`}</p>
          <div>
            <Button variant="secondary" onClick={() => go(`/products/${drafts[0].id}/edit`)}>
              이어서 입력
            </Button>
          </div>
        </div>
      )}

      {editing && (
        <GoalDialog
          project={project}
          onClose={() => setEditing(false)}
          onSaved={() => {
            setEditing(false)
            setToast('목표와 목표일을 저장했어요.')
          }}
        />
      )}
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </Page>
  )
}

export default function ProjectHome() {
  const { project, projectBrand, putProject } = useSession()
  const pid = project.id
  const { data, error, loading, reload } = useLoad(
    () => Promise.all([getProject(pid), listProducts(pid), listTasks(pid), listDocs(pid), listSales(pid).then((r) => r.sales || [])]),
    [pid],
  )
  // 최근 작업·메모·revision을 최신으로 맞춘다.
  const fresh = data?.[0]
  useEffect(() => {
    if (fresh) putProject(fresh)
  }, [fresh, putProject])

  return (
    <AppShell scope="project" active="home">
      {loading && !data ? (
        <Page title={project.name}>
          <div className="card card--r8">
            <p className="t-14r">불러오는 중이에요…</p>
          </div>
        </Page>
      ) : error ? (
        <Page title={project.name}>
          <div className="alert">
            <p className="t-14m">{error.message}</p>
          </div>
          <div>
            <Button variant="secondary" onClick={reload}>
              다시 불러오기
            </Button>
          </div>
        </Page>
      ) : (
        <HomeBody project={project} brand={projectBrand} products={data[1] || []} tasks={data[2] || []} docs={data[3] || []} sales={data[4] || []} />
      )}
    </AppShell>
  )
}
