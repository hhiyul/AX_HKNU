// 프로젝트 홈 (PRD-01 등록 전 · PRD-02 작성 중 · PRD-03/03B 첫 제품 등록 후 · PRD-03A 운영·재고 보충)
import { useState } from 'react'
import { X } from 'lucide-react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, IconButton, TextArea, Field, dot, num, today } from '../../ui/kit.jsx'
import { Modal, toast } from '../../ui/overlay.jsx'
import { add, alive, purge, simulate, useCurrent, useStore } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { Metric, Photo, ProductRow, ProductTableHead, Summary } from './parts.jsx'
import { STEPS, draftLink, firstTodo, optionLabel, productStats, relDay, sizeShort } from './model.js'
import './products.css'
import { settle } from '../../data/sync.js'

const PURPOSE_KINDS = {
  펀딩: ['funding', 'story'],
  'SNS 홍보': ['sns'],
  사업계획서: ['projectPlan', 'brandPlan'],
}

// 공통 접두어를 뺀 짧은 이름 (칠보 컬러 팔찌 · 칠보 미니 참 → 컬러 팔찌 · 미니 참)
function shortNames(list) {
  const words = list.map((p) => p.name.split(' '))
  let k = 0
  while (words.every((w) => w.length > k + 1 && w[k] === words[0][k])) k++
  return list.map((p, i) => words[i].slice(k).join(' '))
}

export default function Home() {
  const { brand, project } = useCurrent()
  const all = useStore((s) => alive(s.products).filter((p) => p.projectId === project?.id))
  const records = useStore((s) => s.productRecords)
  const tasks = useStore((s) => alive(s.tasks).filter((t) => t.projectId === project?.id || t.projectId === null))
  const docs = useStore((s) => alive(s.docs).filter((d) => d.projectId === project?.id))
  const memos = useStore((s) => alive(s.memos).filter((m) => m.projectId === project?.id))
  const recent = useStore((s) => (s.recent || []).filter((r) => r.kind === 'product'))
  const [memoOpen, setMemoOpen] = useState(false)

  if (!project) return null
  const registered = all.filter((p) => p.status === 'registered').sort((a, b) => String(b.registeredAt).localeCompare(String(a.registeredAt)))
  const drafts = all.filter((p) => p.status === 'draft').sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))
  const stats = new Map(registered.map((p) => [p.id, productStats(p, records)]))
  const total = (k) => registered.reduce((a, p) => a + stats.get(p.id)[k], 0)
  const low = registered.filter((p) => stats.get(p.id).low)
  const has = registered.length > 0
  const draft = drafts[0]
  const goal = project.goal || '미정'
  const target = project.targetDate || project.target_date
  const t = today()
  const dueTasks = tasks
    .filter((x) => x.status !== 'done' && x.date && x.date <= t)
    .sort((a, b) => String(a.date).localeCompare(String(b.date)))

  // 최근 작업: 제품 기록에서 가장 최근 것
  const recentItem = (() => {
    const r = recent.find((x) => all.some((p) => p.id === x.refId))
    const p = r ? all.find((x) => x.id === r.refId) : registered[0] || draft
    if (!p) return null
    if (p.status === 'draft') return { title: p.name || '이름 없는 제품', sub: `${p.name || '제품'} · 작성 중`, action: '이어서 입력', to: draftLink(p), draft: true }
    return r
      ? { title: p.name, sub: `${r.label} · ${relDay(r.at)}`, action: '제품 정보 열기', to: `/products/${p.id}` }
      : { title: p.name, sub: '제품 등록 완료', action: 'AI 제안 이어보기', to: `/chat?product=${p.id}` }
  })()

  const purposes = (project.outputs || []).map((name) => {
    const kinds = PURPOSE_KINDS[name] || []
    const ds = docs.filter((d) => kinds.includes(d.kind))
    const ts = tasks.filter((x) => x.source?.kind === 'doc' && ds.some((d) => d.id === x.source.id))
    const state = !ds.length && !ts.length ? '시작 전' : ds.length && ds.every((d) => d.status === 'done') && ts.every((x) => x.status === 'done') ? '완료' : '진행 중'
    const sub = !ds.length && !ts.length ? (has ? '연결된 문서·할 일 없음' : '연결된 문서·할 일이 없어요.') : `문서 ${ds.length}개 · 할 일 ${ts.length}개`
    return { name, state, sub }
  })

  const singleSub = (p) => {
    const s = stats.get(p.id)
    const colors = (p.colors || []).join('·')
    const sizes = (p.sizes || []).map(sizeShort).join('·')
    return [
      p.options.length > 1 ? `${colors} / ${sizes} · 옵션 ${p.options.length}개` : `${optionLabel(p.options[0])} · 단일 옵션`,
      `오늘 판매량 ${num(s.today)}개 · 누적 판매량 ${num(s.sold)}개 · 현재 재고 ${num(s.stock)}개 · 제작 수량 ${num(s.made)}개`,
    ]
  }

  const saveMemo = async (text) => {
    await simulate(400)
    add('memos', { projectId: project.id, text })
    await settle('메모를 저장했어요.')
  }

  return (
    <AppShell
      nav="home"
      title={registered.length > 1 && project.goal ? project.goal : project.name}
      subtitle={
        registered.length > 1 && project.goal
          ? `목적 · ${(project.outputs || []).join(' · ') || '미정'}`
          : `목표 · ${goal}  /  목표일 · ${target ? dot(target) : '미정'}`
      }
      actions={<Button onClick={() => go('/project/edit')}>프로젝트 정보 수정</Button>}
    >
      <div className="prd-page prd-page--24">
        {!all.length && (
          <div className="prd-box">
            <p className="prd-box__title">첫 제품의 사진과 정보부터 준비해요</p>
            <p className="prd-text">브랜드 정보는 이미 연결되어 있어요. 제품을 등록하면 선택한 상세페이지와 SNS 글을 준비할 수 있어요.</p>
            <div>
              <Button variant="primary" onClick={() => go('/products/new/1')}>
                첫 제품 등록하기
              </Button>
            </div>
          </div>
        )}
        {!has && draft && (
          <div className="prd-box">
            <p className="prd-box__title">작성 중인 제품을 이어서 완성해요</p>
            <p className="prd-text prd-pre">
              {firstTodo(draft) > 1
                ? `${draft.name || '제품'} · ${STEPS[firstTodo(draft) - 2].label} 입력 완료\n${STEPS[firstTodo(draft) - 1].label}부터 이어서 입력할 수 있어요.`
                : `${draft.name || '제품'} · 작성 중\n기본 정보부터 이어서 입력할 수 있어요.`}
            </p>
            <div className="prd-row-actions">
              <Button variant="primary" onClick={() => go(draftLink(draft))}>
                이어서 입력
              </Button>
              <span className="prd-text">작성 중 · 저장됨</span>
            </div>
          </div>
        )}
        {registered.length === 1 && (
          <button type="button" className="prd-next" onClick={() => go('/docs/new')}>
            <span className="prd-next__title">상세페이지 초안 작성</span>
            <span className="prd-next__col">연결한 제품의 사진·소개를 활용해요.</span>
            <span className="prd-next__col--sm">{docs.length ? `문서 ${docs.length}개` : '첫 문서 준비'}</span>
            <span className="prd-next__end">시작하기</span>
          </button>
        )}

        {registered.length > 1 ? (
          <div className="prd-metrics">
            <Metric label="오늘 판매량" value={`${num(total('today'))}개`} sub="등록 완료 제품 합계" />
            <Metric
              label="누적 판매량"
              value={`${num(total('sold'))}개`}
              sub={shortNames(registered).map((n, i) => `${n} ${num(stats.get(registered[i].id).sold)}`).join(' + ')}
            />
            <Metric
              label="현재 재고"
              value={`${num(total('stock'))}개`}
              sub={shortNames(registered).map((n, i) => `${n} ${num(stats.get(registered[i].id).stock)}`).join(' + ')}
            />
          </div>
        ) : (
          <div className="prd-metrics">
            <Summary title={`오늘 판매량 ${num(total('today'))}개`} sub="오늘 날짜로 기록한 판매량" />
            <Summary title={`누적 판매량 ${num(total('sold'))}개`} sub="현재까지 판매한 수량" />
            <Summary title={`현재 재고 ${num(total('stock'))}개`} sub="현재 보유한 수량" />
          </div>
        )}

        {low.length > 0 && (
          <div className="prd-box" style={{ padding: '16px 24px', gap: 8 }}>
            <p className="prd-box__title prd-box__title--18">재고 보충이 필요한 제품 {low.length}개</p>
            {low.map((p) => (
              <p key={p.id} className="prd-text-16">
                {p.name} · 현재 재고 {num(stats.get(p.id).stock)}개 / 보충 기준 {num(stats.get(p.id).restockAt)}개
              </p>
            ))}
          </div>
        )}

        {registered.length <= 1 && (
        <div className="prd-box" style={{ gap: 12 }}>
          <p className="prd-box__title">
            {brand?.name} · {project.name}
          </p>
          <p className="prd-text" style={{ whiteSpace: 'pre' }}>
            목표 · {project.goal || '미정'}   /   목표일 {target ? dot(target) : '미정'}
          </p>
        </div>
        )}

        <div className="prd-two">
          <section className="prd-section">
            <h2 className="prd-section__title">오늘과 기한 지난 할 일</h2>
            <div className="prd-box prd-task">
              {dueTasks.length ? (
                <>
                  <div className="prd-task-list">
                    {dueTasks.slice(0, 3).map((x) => {
                      const doc = x.source?.kind === 'doc' ? docs.find((d) => d.id === x.source.id) : null
                      return (
                        <div key={x.id} className="prd-stack prd-stack--16">
                          <p className="prd-text">{x.title}</p>
                          <p className="prd-text-16">
                            {[x.date === t ? '오늘' : `기한 지남 · ${dot(x.date)}`, x.status === 'doing' ? '진행 중' : '진행 전', doc?.title].filter(Boolean).join(' · ')}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                  <div>
                    <Button onClick={() => go(dueTasks.length === 1 ? `/schedule/task/${dueTasks[0].id}` : '/schedule?view=list')}>할 일 보기</Button>
                  </div>
                </>
              ) : has ? (
                <>
                  <p className="prd-text">아직 등록한 할 일이 없어요.</p>
                  <p className="prd-text-16">등록한 제품을 참고해 필요한 일을 정리해보세요.</p>
                  <div>
                    <Button onClick={() => go('/chat')}>AI에서 할 일 정리</Button>
                  </div>
                </>
              ) : (
                <>
                  <p className="prd-box__title">아직 등록한 할 일이 없어요.</p>
                  <p className="prd-text">AI와 정리한 할 일을 확인하고 등록할 수 있어요.</p>
                </>
              )}
            </div>
          </section>
          <section className="prd-section">
            <h2 className="prd-section__title">목적별 준비 상태</h2>
            {purposes.length ? (
              purposes.map((x) => (
                <div key={x.name} className="prd-box">
                  <div className="prd-state">
                    <p className="prd-box__title prd-box__title--18">{x.name}</p>
                    <p className="prd-text">{x.state}</p>
                  </div>
                  <p className="prd-text">{x.sub}</p>
                </div>
              ))
            ) : (
              <div className="prd-box">
                <p className="prd-text">프로젝트 정보에서 목적을 정하면 준비 상태가 보여요.</p>
              </div>
            )}
          </section>
        </div>

        <section className="prd-section">
          <h2 className="prd-section__title">제품별 판매·재고 현황</h2>
          {!has ? (
            <div className="prd-empty-row" style={{ borderRadius: 0 }}>
              {draft ? '제품 등록을 완료하면 오늘 판매량·누적 판매량·재고를 확인할 수 있어요.' : '제품을 등록하면 오늘 판매량·누적 판매량·재고가 여기에 보여요.'}
            </div>
          ) : registered.length === 1 ? (
            <div className="prd-box">
              <div className="prd-work">
                <div className="prd-work__img">
                  <Photo src={registered[0].photos?.[0]} alt={`${registered[0].name} 대표 이미지`} />
                  <span>{registered[0].name}</span>
                </div>
                <div className="prd-work__sum">
                  <p className="t-14m">{registered[0].name}</p>
                  {singleSub(registered[0]).map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
                <Button onClick={() => go(`/products/${registered[0].id}`)}>제품 정보</Button>
              </div>
            </div>
          ) : (
            <div className="prd-table prd-table--bare">
              <ProductTableHead white />
              <div className="prd-stack">
                {registered.map((p) => (
                  <ProductRow key={p.id} p={p} stats={stats.get(p.id)} />
                ))}
              </div>
            </div>
          )}
        </section>

        <div className="prd-two">
          <section className="prd-section">
            <h2 className="prd-section__title">최근 작업</h2>
            {recentItem ? (
              <div className="prd-box">
                <p className="prd-box__title">{recentItem.title}</p>
                <p className="prd-text">{recentItem.sub}</p>
                <div>
                  <Button onClick={() => go(recentItem.to)}>{recentItem.action}</Button>
                </div>
              </div>
            ) : (
              <div className="prd-box prd-box--center" style={{ minHeight: 141 }}>
                <p className="prd-text">아직 작업 기록이 없어요.</p>
              </div>
            )}
          </section>
          <section className="prd-section">
            <h2 className="prd-section__title">메모 보드</h2>
            <div className="prd-stack prd-stack--8">
              <p className="t-14m">메모</p>
              {memos.length > 0 && (
                <div className="prd-memos">
                  {memos.map((m) => (
                    <div key={m.id} className="prd-memo">
                      <p>{m.text}</p>
                      <IconButton
                        label="메모 지우기"
                        icon={X}
                        size={16}
                        onClick={() => {
                          purge('memos', m.id)
                          toast('메모를 지웠어요.', { action: '되돌리기', onAction: () => add('memos', m) })
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
              <button type="button" className="prd-memo-input" onClick={() => setMemoOpen(true)}>
                메모를 남겨보세요.
              </button>
            </div>
            <div>
              <Button onClick={() => setMemoOpen(true)}>메모 추가</Button>
            </div>
          </section>
        </div>

        {has && draft && (
          <div className="prd-box">
            <p className="prd-box__title prd-box__title--18">작성 중인 제품을 이어서 입력하세요</p>
            <p className="prd-text">
              {draft.name || '이름 없는 제품'} · {STEPS[firstTodo(draft) - 1].label} 작성 중 · 등록 완료 전에는 문서에서 선택할 수 없습니다.
            </p>
            <div>
              <Button onClick={() => go(draftLink(draft))}>이어서 입력</Button>
            </div>
          </div>
        )}
      </div>
      {memoOpen && <MemoModal onClose={() => setMemoOpen(false)} onSave={saveMemo} />}
    </AppShell>
  )
}

// GL / MEMO ENTRY
function MemoModal({ onClose, onSave }) {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const save = async () => {
    if (!text.trim()) return setError('메모 내용을 입력해 주세요.')
    setBusy(true)
    try {
      await onSave(text.trim())
      onClose()
    } catch (e) {
      setError(e.message)
      setBusy(false)
    }
  }
  return (
    <Modal
      title="메모 추가"
      onClose={onClose}
      width={640}
      actions={
        <>
          <Button variant="ghost" onClick={onClose}>
            취소
          </Button>
          <Button variant="primary" loading={busy} onClick={save}>
            메모 저장
          </Button>
        </>
      }
    >
      <p className="prd-dlg__intro">이 프로젝트에서 다시 확인할 내용을 남겨주세요.</p>
      <Field label="메모" error={error}>
        {({ id, invalid }) => (
          <TextArea
            id={id}
            invalid={invalid}
            rows={3}
            placeholder="메모를 남겨보세요."
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setError('')
            }}
          />
        )}
      </Field>
    </Modal>
  )
}
