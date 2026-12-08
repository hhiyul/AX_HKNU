// DOC-22~25, DOC-23A/B, DOC-18~20 문서 검토 / DOC-18 검토할 내용 확인(모달) / DOC-26 남은 실행할 일 정리(모달)
import { useState } from 'react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, Field, Input, today } from '../../ui/kit.jsx'
import { Modal, toast } from '../../ui/overlay.jsx'
import { add, alive, now, patch, simulate, useStore } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { DOC_KINDS } from '../../data/docSteps.js'
import { Footer, Pick, Summary } from './parts.jsx'
import { reviewState } from './lib.js'
import { consistency } from './consistency.js'
import { Missing } from './DocManage.jsx'
import './docs.css'

export default function DocReview({ params }) {
  const doc = useStore((s) => alive(s.docs).find((d) => d.id === params.id))
  if (!doc) return <Missing />
  return <Review key={doc.id} doc={doc} />
}

// 줄 하나의 상태별 설명·상태 글·확인 버튼
const ROW = {
  done: { desc: '내용과 검토 결과를 직접 확인했어요.', state: '확인 완료', act: '확인 해제' },
  check: { desc: '저장한 내용과 근거를 직접 확인해주세요.', state: '확인 전', act: '직접 확인' },
  unsure: { desc: '미확정 내용을 확정된 정보로 고쳐주세요.', state: '미확정 정보', act: '정보 확인 필요' },
  missing: { desc: '필수 항목이에요. 내용을 작성해주세요.', state: '작성 필요', act: '작성하기' },
  optional: { desc: '비워도 문서를 완료할 수 있어요.', state: '미작성 · 선택', act: '작성하기' },
}

const CATS = [
  { key: 'missing', label: '필수 항목 누락' },
  { key: 'diff', label: '원본 정보 차이' },
  { key: 'money', label: '일정·금액 불일치' },
  { key: 'unsure', label: '미확정 정보' },
]

const join = (xs) => xs.map((x) => x.name).join(' · ')

function Review({ doc }) {
  const tasks = useStore((s) => alive(s.tasks)).filter((t) => t.source?.kind === 'doc' && t.source?.id === doc.id)
  const products = useStore((s) => alive(s.products))
  const [cat, setCat] = useState(null)
  const [modal, setModal] = useState(null) // 'blocked' | 'tasks'
  const r = reviewState(doc)
  const plan = DOC_KINDS[doc.kind]?.group === '사업계획서'
  const done = doc.status === 'done'
  const pending = r.missing.length + r.unsure.length + r.toCheck.length
  const optSkip = r.canComplete && r.optEmpty.length > 0
  const issues = consistency(doc, { products, tasks, today: today(), stepLabels: Object.fromEntries(r.items.map((x) => [x.label, x.key])) })
  const issuesOf = (key, c) => issues.filter((x) => x.step === key && (!c || x.cat === c))
  // 단계를 알 수 없는 문제(예: 지난 할 일)는 분류를 고르면 맨 위에 따로 보여 준다
  const loose = issues.filter((x) => !x.step || !r.items.some((it) => it.key === x.step))
  const counts = { missing: r.missing.length, diff: issues.filter((x) => x.cat === 'diff').length, money: issues.filter((x) => x.cat === 'money').length, unsure: r.unsure.length }

  const heading = r.canComplete
    ? optSkip
      ? `필수 항목 ${r.req.total}개를 확인했어요.`
      : '작성한 필수 항목을 확인했어요.'
    : r.checked === 0 && !r.missing.length && !r.unsure.length
      ? '저장한 내용을 직접 확인하세요.'
      : '검토할 항목을 직접 확인하세요.'
  const subtitle = `${doc.title} · ${plan ? '고객·제품·숫자·일정의 근거를 확인해요. 외부 제출은 별도로 진행해요.' : '작성한 내용과 근거를 확인해주세요.'}`

  const cards = [
    {
      title: `직접 확인 ${r.checked}/${r.total}`,
      body: optSkip
        ? `필수 ${r.req.done}/${r.req.total} · 선택 ${r.opt.done}/${r.opt.total}`
        : r.canComplete
          ? '모든 항목 확인 완료'
          : r.checked === 0
            ? `아직 확인하지 않은 항목 ${r.toCheck.length}개`
            : '남은 항목을 확인해주세요.',
    },
    optSkip
      ? { title: `선택 ${r.optEmpty.length}개 비워 둠`, body: join(r.optEmpty) }
      : { title: `미확정 정보 ${r.unsure.length}개`, body: r.unsure.length ? '확정된 내용으로 작성해야 해요.' : '확인할 정보 없음' },
    {
      title: '문서 상태',
      body: done ? '작성 완료' : r.canComplete ? (optSkip ? '완료할 수 있어요.' : '완료 처리 가능') : r.checked === 0 && !r.missing.length && !r.unsure.length ? '검토 후 완료할 수 있어요.' : '아직 작성 중',
    },
  ]

  const footText = r.canComplete
    ? optSkip
      ? `필수 ${r.req.done}/${r.req.total} · 선택 ${r.opt.done}/${r.opt.total} — 문서를 완료할 수 있어요.`
      : '작성·검토 완료 · 남은 실행할 일을 정리할 수 있어요.'
    : r.checked === 0 && !r.missing.length && !r.unsure.length
      ? `직접 확인하지 않은 항목 ${r.toCheck.length}개가 남아 있어요.`
      : '확인할 정보가 남아 있어 완료할 수 없어요.'

  const byIssue = cat === 'diff' || cat === 'money'
  const shown = byIssue ? r.items.filter((x) => issuesOf(x.key, cat).length) : cat ? r.items.filter((x) => x.state === cat) : r.items
  const looseShown = byIssue ? loose.filter((x) => x.cat === cat) : []
  const editPath = (x) => (doc.kind === 'sns' ? `/sns/${doc.id}` : `/docs/${doc.id}/edit/${x.i + 1}`)

  function toggle(x) {
    const review = { ...(doc.review || {}), [x.key]: !x.checked }
    // 완료한 문서에서 확인을 해제하면 다시 검토 상태로 돌아간다
    patch('docs', doc.id, { review, ...(x.checked && done ? { status: 'review' } : doc.status === 'draft' ? { status: 'review' } : {}) })
  }

  function primary() {
    if (!r.canComplete) return setModal('blocked')
    setModal('tasks')
  }

  return (
    <AppShell nav="docs" title={heading} subtitle={subtitle}>
      <div className="dc-page dc-page--footer">
        <Summary items={cards} />

        <div className="dc-row dc-wrap" role="group" aria-label="검토 분류">
          {CATS.map((c) => (
            <Pick key={c.key} pressed={cat === c.key} onClick={() => setCat(cat === c.key ? null : c.key)}>
              {c.label} {counts[c.key]}
            </Pick>
          ))}
        </div>

        <div className="dc-stack">
          {shown.length === 0 && looseShown.length === 0 && (
            <div className="dc-review">
              <p className="t-16r">이 분류에 해당하는 항목이 없어요.</p>
            </div>
          )}
          {looseShown.length > 0 && (
            <div className="dc-review">
              <div className="dc-stack dc-gap-8 dc-grow">
                <strong className="t-18s">연결한 할 일</strong>
                <ul className="dc-issues">
                  {looseShown.map((x, i) => (
                    <li key={i} className="t-14r">
                      {x.text}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="dc-review__acts">
                <Button onClick={() => go('/schedule?view=list')}>일정 보기</Button>
              </div>
            </div>
          )}
          {shown.map((x) => {
            const row = ROW[x.state]
            const write = x.state === 'missing' || x.state === 'optional'
            return (
              <div key={x.key} className="dc-review">
                <div className="dc-stack dc-gap-8 dc-grow">
                  <strong className="t-18s">
                    {x.code} · {x.name} ({x.required ? '필수' : '선택'})
                  </strong>
                  <span className="t-14r">{row.desc}</span>
                  {issuesOf(x.key).length > 0 && (
                    <ul className="dc-issues" aria-label="확인할 차이">
                      {issuesOf(x.key, byIssue ? cat : null).map((it, i) => (
                        <li key={i} className="t-14r">
                          {it.cat === 'diff' ? '원본 정보 차이' : '일정·금액'} · {it.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <span className="dc-review__state">{row.state}</span>
                <div className="dc-review__acts">
                  <Button onClick={() => go(editPath(x))}>항목 보기</Button>
                  {write ? (
                    <Button onClick={() => go(editPath(x))}>{row.act}</Button>
                  ) : (
                    <Button disabled={x.state === 'unsure'} onClick={() => toggle(x)}>
                      {row.act}
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <p className="t-14r">누락·원본 차이·일정 및 금액·미확정 정보를 확인하고, 필수 항목과 작성한 선택 항목을 직접 확인하면 완료할 수 있어요.</p>
      </div>

      <Footer text={done ? '문서 작성 완료 · 연결된 실행할 일은 별도 관리' : footText}>
        <Button onClick={() => go(doc.kind === 'sns' ? `/sns/${doc.id}` : `/docs/${doc.id}/edit/${Math.max(1, doc.step || 1)}`)}>작성 화면으로</Button>
        {done ? (
          <Button variant="primary" onClick={() => go(`/docs/${doc.id}/done`)}>
            작성 완료 화면
          </Button>
        ) : (
          <Button variant="primary" disabled={r.checked === 0 && pending > 0 && !r.missing.length && !r.unsure.length} onClick={primary}>
            {optSkip ? '문서 작성 완료' : '검토 완료 후 할 일 정리'}
          </Button>
        )}
      </Footer>

      {modal === 'blocked' && <BlockedModal doc={doc} r={r} onClose={() => setModal(null)} />}
      {modal === 'tasks' && <TasksModal doc={doc} linked={tasks} onClose={() => setModal(null)} />}
    </AppShell>
  )
}

// DOC-18 아직 완료할 수 없을 때 남은 내용
function BlockedModal({ doc, r, onClose }) {
  const issues = [
    r.missing.length && { title: '필수 항목 누락', body: `${join(r.missing)}에 입력할 내용이 남아 있어요.` },
    r.unsure.length && { title: '미확정 정보', body: `${join(r.unsure)}의 미정인 내용을 확인한 뒤 확정된 내용으로 작성해주세요.` },
    r.toCheck.length && { title: '직접 확인 필요', body: `${join(r.toCheck)} 항목을 아직 직접 확인하지 않았어요.` },
  ].filter(Boolean)
  return (
    <Modal
      title="검토할 내용을 확인하세요"
      width={720}
      onClose={onClose}
      actions={
        <Button variant="primary" onClick={() => go(`/docs/${doc.id}`)}>
          문서로 돌아가기
        </Button>
      }
    >
      <p className="t-16r" style={{ marginTop: -16 }}>
        {doc.title} · {r.checked}/{r.total} 항목 확인 완료
      </p>
      {issues.map((x) => (
        <div key={x.title} className="dc-issue">
          <strong className="t-18s">{x.title}</strong>
          <span className="t-14r">{x.body}</span>
        </div>
      ))}
      <p className="t-14r">모든 작성 항목과 검토 결과를 직접 확인해야 문서를 완료할 수 있어요.</p>
    </Modal>
  )
}

// 문서 종류별로 제안하는 남은 실행할 일
const SUGGEST = {
  funding: [
    ['펀딩 안내글 게시', 3],
    ['최종 포장 상태 확인', 5],
  ],
  story: [
    ['펀딩 스토리 게시', 3],
    ['작업 과정 사진 정리', 5],
  ],
  projectPlan: [
    ['사업계획서 제출 서류 확인', 3],
    ['원가·비용 근거 자료 정리', 5],
  ],
  brandPlan: [
    ['사업계획서 제출 서류 확인', 3],
    ['운영·검증 계획 점검', 7],
  ],
  sns: [['SNS 게시하기', 1]],
}

function addDays(n) {
  const d = new Date(`${today()}T00:00:00`)
  d.setDate(d.getDate() + n)
  const p = (x) => String(x).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

// DOC-26 남은 실행할 일 정리 → 문서 완료
function TasksModal({ doc, linked, onClose }) {
  const has = new Set(linked.map((t) => t.title))
  const [list, setList] = useState(() =>
    (SUGGEST[doc.kind] || []).filter(([t]) => !has.has(t)).map(([title, n], i) => ({ id: i, on: true, title, date: addDays(n) })),
  )
  const [saving, setSaving] = useState(false)
  const picked = list.filter((x) => x.on && x.title.trim())
  const set = (id, ch) => setList((l) => l.map((x) => (x.id === id ? { ...x, ...ch } : x)))

  async function finish(withTasks) {
    setSaving(true)
    try {
      await simulate()
      if (withTasks)
        for (const x of picked)
          add('tasks', {
            projectId: doc.projectId || null,
            title: x.title.trim(),
            date: x.date || null,
            memo: '',
            status: 'todo',
            color: '#6e0000',
            source: { kind: 'doc', id: doc.id },
          })
      patch('docs', doc.id, { status: 'done', completedAt: now() })
      toast(withTasks && picked.length ? `할 일 ${picked.length}개를 등록하고 문서를 완료했어요.` : '문서를 완료했어요.')
      go(`/docs/${doc.id}/done`)
    } catch (e) {
      toast(e.message || '저장하지 못했어요. 다시 시도해 주세요.', { tone: 'error' })
      setSaving(false)
    }
  }

  return (
    <Modal title="남은 실행할 일을 정리하세요." width={960} onClose={saving ? undefined : onClose}>
      <p className="t-16r" style={{ marginTop: -16 }}>
        {doc.title}
      </p>
      <p className="t-16r">기존에 연결한 할 일은 유지해요. 추가할 일을 선택하고 날짜를 확인해주세요.</p>
      {list.length === 0 && <p className="t-14r">새로 제안할 할 일이 없어요. 이미 연결한 할 일 {linked.length}개는 그대로 유지돼요.</p>}
      {list.map((x) => (
        <div key={x.id} className="dc-cand" data-off={!x.on}>
          <div className="dc-row">
            <Pick pressed={x.on} onClick={() => set(x.id, { on: !x.on })}>
              추가할 일
            </Pick>
            <span className="t-14r">문서 검토에서 연결</span>
          </div>
          <div className="dc-2col">
            <Field label="할 일 내용">{({ id }) => <Input id={id} className="dc-input56" value={x.title} disabled={!x.on} onChange={(e) => set(x.id, { title: e.target.value })} />}</Field>
            <Field label="날짜" hint="날짜 없이 보관할 수도 있어요.">
              {({ id }) => <Input id={id} className="dc-input56" type="date" value={x.date} disabled={!x.on} onChange={(e) => set(x.id, { date: e.target.value })} />}
            </Field>
          </div>
        </div>
      ))}
      <div className="dc-row">
        <span className="t-14r dc-grow">할 일 {picked.length}개 선택</span>
        <Button disabled={saving} onClick={() => finish(false)}>
          추가 없이 완료
        </Button>
        <Button variant="primary" loading={saving} disabled={saving || !picked.length} onClick={() => finish(true)}>
          {saving ? '저장 중' : '선택한 할 일 등록·완료'}
        </Button>
      </div>
    </Modal>
  )
}
