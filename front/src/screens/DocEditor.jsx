// 07~09 문서 항목 작성 — 백엔드 /projects/{id}/docs/{docId}/sections/*
// 항목마다: 임시 입력(입력칸을 벗어나면 저장) → 항목 저장 → 직접 검토 완료.
// 오른쪽 AI 도움: 초안·다듬기·확인 후보를 받아 비교한 뒤 임시 입력으로 반영한다(HF-DOC-13/15).
import { useEffect, useRef, useState } from 'react'
import ImageEditDialog, { aspectOf, editStyle } from '../components/ImageEditDialog.jsx'
import Shell from '../components/Shell.jsx'
import { Button, Choice, Dialog, LoadState, Toast } from '../components/ui.jsx'
import {
  applyCandidate, assistSection, discardDraft, getDoc, proposeTasks, reviewSection, saveDocImages, saveDraft, saveSection, sectionMessages, TEMPLATE,
} from '../api/docs.js'
import { createTask, today } from '../api/tasks.js'
import { AssistContextDialog, InspectionDialog } from '../components/DocHelpers.jsx'
import { Proposals } from './Conversation.jsx'
import { useLoad } from '../api/client.js'
import { listProducts, photoUrl, won } from '../api/products.js'
import { useRun } from '../api/chat.js'
import { paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const STATE = { UNWRITTEN: '미작성', WRITING: '작성 중 · 직접 검토 필요', REVIEWED: '검토 완료' }
const ACTIONS = [['draft', '초안 만들기'], ['refine', '다듬기'], ['check', '빠진 내용 확인']]
const conflictMsg = (err) => (err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 수정했어요. 새로고침 후 다시 시도해주세요.' : err.message)

// HF-DOC-15 기존 글과 수정안 비교
function CompareDialog({ section, before, after, outdated, onClose, onApply }) {
  return (
    <Dialog title="기존 글과 수정안을 비교하세요." size="compare" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button tone="blue" onClick={onApply}>{outdated ? '그래도 반영' : '확인하고 반영'}</Button></>}>
      <p className="t-control">반영 대상 · {section.title}</p>
      {outdated && <p className="t-ui auth-field__error">후보를 만든 뒤 글이 바뀌었어요. 반영하면 지금 임시 입력을 후보로 바꿔요.</p>}
      <div className="compare">
        <div className="compare__card">
          <p className="t-row-title">기존 글</p>
          <p className="t-control pre">{before || '아직 작성한 내용이 없어요.'}</p>
        </div>
        <div className="compare__card compare__card--ai">
          <p className="t-row-title">AI 수정안</p>
          <p className="t-control pre">{after}</p>
        </div>
      </div>
      <p className="t-ui">반영 후 직접 수정·저장·검토할 수 있어요.</p>
    </Dialog>
  )
}

// HF-DOC-16 제품 원본 정보 변경 확인 — 문서를 만들 때의 제품 정보와 지금 제품 정보를 비교한다.
function SourceChangeDialog({ doc, onClose }) {
  const { project } = useWorkspace()
  const res = useLoad(() => listProducts(project.id), [project.id])
  const snaps = doc.product_snapshots || []
  const rows = snaps.map((snap) => {
    const now = (res.data || []).find((p) => p.id === (snap.id || snap._id))
    return { name: snap.name, before: snap.sale_price, after: now?.sale_price }
  })
  const changed = rows.filter((r) => r.after != null && r.after !== r.before)
  return (
    <Dialog title={changed.length ? '제품 정보가 변경됐어요.' : '참고한 제품 정보'} size="task" onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>현재 문서 유지</Button><Button size={44} tone="ink" href={paths.products}>제품 정보 확인</Button></>}>
      <LoadState res={res}>
        {rows.length === 0 && <p className="t-control">이 문서에 연결한 제품이 없어요.</p>}
        {rows.map((r) => (
          <div key={r.name} className="stack-8">
            <p className="t-control">{r.name} · 기본 판매가</p>
            <div className="compare">
              <div className="compare__card"><p className="t-ui">문서에 남아 있는 금액</p><p className="t-heading">{r.before != null ? won(r.before) : '—'}</p></div>
              <div className="compare__card compare__card--ai"><p className="t-ui">현재 제품 정보</p><p className="t-heading">{r.after != null ? won(r.after) : '—'}</p></div>
            </div>
          </div>
        ))}
      </LoadState>
      <p className="t-control">문서 내용은 유지돼요. 변경된 값을 확인하고 직접 반영해주세요.</p>
    </Dialog>
  )
}

function SectionCard({ s, value, onChange, onBlur, onSave, onReview, onAi, onDiscard, busy, refEl }) {
  const dirty = value !== s.text
  return (
    <section className="doc-section" id={s.section_id} ref={refEl}>
      <h2 className="t-section">{s.section_id} · {s.title}{s.required && <span className="req-badge">필수</span>}</h2>
      <p className="t-control">{s.question}</p>
      <div className="field">
        <label className="visually-hidden" htmlFor={`sec-${s.section_id}`}>{s.title}</label>
        <textarea id={`sec-${s.section_id}`} className="field__input" rows={8} maxLength={20000} value={value}
          placeholder={s.guide || '내용을 입력하세요.'} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />
        {s.guide && <p className="t-ui">{s.guide}</p>}
      </div>
      <div className="row">
        <p className="t-ui" style={{ flex: 1 }}>
          {dirty ? (s.has_draft || value ? '임시 입력 · 항목 저장 전' : '입력 전') : STATE[s.state]}
        </p>
        {s.has_draft && <Button disabled={busy} onClick={onDiscard}>임시 입력 지우기</Button>}
        <Button tone="blue" disabled={busy || !dirty} onClick={onSave}>항목 저장</Button>
        <Button disabled={busy || dirty || !s.text || s.state === 'REVIEWED'} onClick={onReview}>검토 완료</Button>
        <Button tone="soft" onClick={onAi}>AI 도움</Button>
      </div>
    </section>
  )
}

// HF 12 문서 이미지: 선택한 제품 사진 중 문서에 쓸 이미지를 고르고 편집값을 저장한다(원본 파일은 그대로).
function DocImagesDialog({ doc, onClose, onSaved }) {
  const { project } = useWorkspace()
  const used = doc.images || []
  const photos = (doc.product_snapshots || []).flatMap((p) => p.photo_ids || [])
  const candidates = [...new Set([...used.map((i) => i.asset_id), ...photos])]
  const [editing, setEditing] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const edits = Object.fromEntries(used.map((i) => [i.asset_id, i.edit]))
  const save = async (images) => {
    setBusy(true)
    setError('')
    try {
      onSaved(await saveDocImages(project.id, doc.id, images, doc.revision))
      setEditing(null)
    } catch (err) { setError(conflictMsg(err)) } finally { setBusy(false) }
  }
  const toggle = (id) => save(edits[id] ? used.filter((i) => i.asset_id !== id) : [...used, { asset_id: id, edit: {} }])
  const apply = (edit) => save(edits[editing]
    ? used.map((i) => (i.asset_id === editing ? { ...i, edit } : i))
    : [...used, { asset_id: editing, edit }])

  if (editing) {
    return <ImageEditDialog src={photoUrl(editing)} initial={edits[editing] || {}} busy={busy} onClose={() => setEditing(null)} onApply={apply} />
  }
  return (
    <Dialog title="문서 이미지" size="sns" onClose={busy ? undefined : onClose} actions={<Button size={44} tone="ink" onClick={onClose}>닫기</Button>}>
      <p className="t-control">문서에 고른 제품의 사진이에요. 문서에 쓸 이미지를 고르고 편집하세요. 원본 사진은 그대로 남아요.</p>
      {candidates.length ? (
        <div className="cols-2">
          {candidates.map((id) => (
            <div key={id} className="stack-16">
              <div className="image-edit__stage" style={{ aspectRatio: aspectOf(edits[id]?.ratio), width: 240 }}>
                <img src={photoUrl(id)} alt="문서 이미지" style={editStyle(edits[id])} />
              </div>
              <div className="btn-row btn-row--tight">
                <Choice selected={!!edits[id]} onClick={() => !busy && toggle(id)}>문서에 사용</Choice>
                <Button disabled={busy} onClick={() => setEditing(id)}>편집</Button>
              </div>
            </div>
          ))}
        </div>
      ) : <p className="t-control">이 문서에 고른 제품의 사진이 없어요. 제품을 골라 만든 문서에서 사진을 쓸 수 있어요.</p>}
      {error && <p className="t-ui c-warning" role="alert">{error}</p>}
    </Dialog>
  )
}

function Editor({ doc: initial, section, dialog: initialPanel }) {
  const [panel, setPanel] = useState(initialPanel || null)
  const { project } = useWorkspace()
  const [doc, setDoc] = useState(initial)
  const sections = doc.sections
  const [values, setValues] = useState(() => Object.fromEntries(sections.map((s) => [s.section_id, s.draft ?? s.text])))
  const [active, setActive] = useState(sections.find((s) => s.section_id === section)?.section_id || sections[0].section_id)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const [ask, setAsk] = useState('')
  const [history, setHistory] = useState([])
  const [compare, setCompare] = useState(null)
  const [dialog, setDialog] = useState(null) // 'inspect' | 'context'
  const run = useRun(project.id)
  const refs = useRef({})
  const cur = sections.find((s) => s.section_id === active)

  const putSection = (out) => setDoc((d) => ({ ...d, sections: d.sections.map((s) => (s.section_id === out.section_id ? { ...s, ...out } : s)) }))
  const reloadDoc = async () => setDoc(await getDoc(project.id, doc.id))

  useEffect(() => { refs.current[section]?.scrollIntoView({ block: 'start' }) }, [section])
  // 고른 항목의 AI 기록을 불러온다.
  useEffect(() => {
    let alive = true
    sectionMessages(project.id, doc.id, active).then((m) => alive && setHistory(m), () => alive && setHistory([]))
    return () => { alive = false }
  }, [project.id, doc.id, active])

  const jump = (id) => {
    setActive(id)
    refs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const draftOnBlur = async (s) => {
    const v = values[s.section_id]
    if (v === (s.draft ?? s.text)) return
    try { putSection(await saveDraft(project.id, doc.id, s.section_id, v, s.draft_revision)) } catch (err) { setToast(conflictMsg(err)) }
  }
  const save = async (s) => {
    setBusy(true)
    try {
      putSection(await saveSection(project.id, doc.id, s.section_id, values[s.section_id], s.revision))
      await reloadDoc()
      setToast('항목을 저장했어요.')
    } catch (err) { setToast(conflictMsg(err)) } finally { setBusy(false) }
  }
  const review = async (s) => {
    setBusy(true)
    try {
      putSection(await reviewSection(project.id, doc.id, s.section_id, s.revision))
      await reloadDoc()
      setToast('검토 완료로 표시했어요.')
    } catch (err) { setToast(conflictMsg(err)) } finally { setBusy(false) }
  }

  const discard = async (s) => {
    setBusy(true)
    try {
      putSection(await discardDraft(project.id, doc.id, s.section_id, s.draft_revision))
      setValues((v) => ({ ...v, [s.section_id]: s.text }))
      setToast('임시 입력을 지우고 저장된 글로 되돌렸어요.')
    } catch (err) { setToast(conflictMsg(err)) } finally { setBusy(false) }
  }

  const askTasks = async () => {
    if (run.status === 'running') return
    try {
      await draftOnBlur(cur)
      const { run_id: runId } = await proposeTasks(project.id, doc.id, active, ask.trim())
      setAsk('')
      await run.follow(runId)
      setHistory(await sectionMessages(project.id, doc.id, active))
    } catch (err) { setToast(err.code === 'RUN_ACTIVE' ? '이 프로젝트에서 AI가 이미 답변을 만들고 있어요. 끝난 뒤 다시 시도해주세요.' : err.message) }
  }

  const register = async (p) => {
    try {
      await createTask(project.id, { title: p.title, date: p.suggested_date || today(), note: p.note || '', source_proposal_id: p.proposal_id })
      setHistory((h) => h.map((m) => (m.proposals ? { ...m, proposals: m.proposals.map((x) => (x.proposal_id === p.proposal_id ? { ...x, registered: true } : x)) } : m)))
      setToast('할 일을 일정에 등록했어요.')
    } catch (err) { setToast(err.message) }
  }

  const askAi = async (action) => {
    if (run.status === 'running') return
    try {
      // 지금 입력이 임시 입력으로 저장돼 있어야 AI가 같은 글을 본다.
      await draftOnBlur(cur)
      const { run_id: runId } = await assistSection(project.id, doc.id, active, action, ask.trim())
      setAsk('')
      await run.follow(runId)
      setHistory(await sectionMessages(project.id, doc.id, active))
    } catch (err) { setToast(err.code === 'RUN_ACTIVE' ? '이 프로젝트에서 AI가 이미 답변을 만들고 있어요. 끝난 뒤 다시 시도해주세요.' : err.message) }
  }

  const apply = async (msg, confirm) => {
    try {
      const out = await applyCandidate(project.id, doc.id, active, msg.id, cur.draft_revision, confirm)
      putSection(out)
      setValues((v) => ({ ...v, [active]: out.draft ?? out.text }))
      setCompare(null)
      setToast('AI 수정안을 반영했어요. 확인 후 항목을 저장하세요.')
    } catch (err) {
      if (err.code === 'CANDIDATE_OUTDATED') setCompare({ msg, outdated: true })
      else setToast(conflictMsg(err))
    }
  }

  const p = doc.progress
  const latest = [...history].reverse().find((m) => m.role === 'ASSISTANT')

  return (
    <div className="editor">
      <div className="editor__doc">
        <header className="editor__header">
          <div className="row">
            <div className="table__identity" style={{ flex: 1 }}>
              <h1 className="t-section">{doc.title}</h1>
              <p className="t-ui">{project.name} · {TEMPLATE[doc.template_id]?.label}</p>
            </div>
            <Button onClick={() => setDialog('inspect')}>문서 점검</Button>
            <Button href={paths.docManage(doc.id)}>문서 관리</Button>
            <Button onClick={() => setPanel('source')}>참고 제품</Button>
            <Button tone="ink" href={paths.review(doc.id)}>검토하기</Button>
          </div>
          <div className="row t-ui">
            <p style={{ flex: 1 }}>항목마다 저장하고 직접 검토해 완료로 표시해요.</p>
            <p>직접 확인 {p.required_reviewed + p.optional_reviewed}/{p.required_total + p.optional_total}</p>
          </div>
          <div className="choice-row choice-row--tight choice-row--scroll">
            {sections.map((s) => (
              <Choice key={s.section_id} selected={active === s.section_id} onClick={() => jump(s.section_id)}>
                {s.section_id} {s.title.split(' ').pop()}{s.state === 'REVIEWED' ? ' ✓' : ''}
              </Choice>
            ))}
          </div>
        </header>
        <div className="editor__scroll">
          <div className="editor__content">
            {sections.map((s) => (
              <SectionCard key={s.section_id} s={s} value={values[s.section_id] ?? ''} busy={busy}
                refEl={(el) => { refs.current[s.section_id] = el }}
                onChange={(v) => { setActive(s.section_id); setValues((cur0) => ({ ...cur0, [s.section_id]: v })) }}
                onBlur={() => draftOnBlur(s)}
                onSave={() => save(s)} onReview={() => review(s)} onAi={() => setActive(s.section_id)} onDiscard={() => discard(s)} />
            ))}
          </div>
        </div>
      </div>

      <aside className="ai-panel" aria-label="AI 도움">
        <div className="ai-panel__context">
          <div className="row">
            <p className="t-row-title" style={{ flex: 1 }}>AI 도움</p>
            <Button onClick={() => setDialog('context')}>참고할 자료 고르기</Button>
            <Button onClick={() => setPanel('image')}>이미지 편집</Button>
          </div>
          <p className="t-ui c-body">{cur.section_id} · {cur.title} · 프로젝트 정보와 고른 자료를 참고해요</p>
        </div>
        <div className="ai-panel__scroll">
          {history.filter((m) => m.role === 'USER' || m.candidate || m.content || m.proposals?.length).slice(-6).map((m) => (
            m.role === 'USER'
              ? <p key={m.id} className="ai-panel__ask">{m.content}</p>
              : (
                <div key={m.id} className="ai-panel__answer">
                  {(m.candidate?.text || m.content) && <p className="t-control pre">{m.candidate?.text || m.content}</p>}
                  {m.proposals?.length > 0 && <Proposals items={m.proposals} onRegister={register} />}
                  {m.candidate && m.id === latest?.id && (
                    <div className="btn-row btn-row--tight">
                      <Button tone="ink" onClick={() => setCompare({ msg: m })}>수정안 비교</Button>
                    </div>
                  )}
                </div>
              )
          ))}
          {run.status === 'running' && (
            <div className="ai-panel__answer">
              <p className="t-control pre">{run.text || run.note || '답변을 만들고 있어요…'}</p>
              <div className="btn-row"><Button onClick={run.stop}>생성 중지</Button></div>
            </div>
          )}
          {run.status === 'failed' && <p className="t-ui auth-field__error">답변을 만들지 못했어요. 다시 시도해주세요.</p>}
          {!history.length && run.status === 'idle' && (
            <p className="t-ui c-body">아래에서 원하는 도움을 고르세요. 후보는 비교한 뒤 반영돼요.</p>
          )}
        </div>
        <div className="ai-panel__composer" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <div className="btn-row btn-row--tight">
            {ACTIONS.map(([k, l]) => <Button key={k} disabled={run.status === 'running'} onClick={() => askAi(k)}>{l}</Button>)}
            <Button disabled={run.status === 'running'} onClick={askTasks}>할 일 후보</Button>
          </div>
          <input className="compact-input" placeholder="원하는 방향을 적어주세요 (선택)" aria-label="AI에게 요청"
            value={ask} maxLength={2000} onChange={(e) => setAsk(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && askAi(values[active] ? 'refine' : 'draft')} />
        </div>
      </aside>
      {panel === 'source' && <SourceChangeDialog doc={doc} onClose={() => setPanel(null)} />}
      {panel && panel.startsWith('image') && (
        <DocImagesDialog doc={doc} onClose={() => setPanel(null)}
          onSaved={(saved) => { setDoc((d) => ({ ...d, images: saved.images, revision: saved.revision })); setToast('편집본을 적용했어요.') }} />
      )}
      {compare && (
        <CompareDialog section={cur} before={values[active]} after={compare.msg.candidate.text} outdated={compare.outdated}
          onClose={() => setCompare(null)} onApply={() => apply(compare.msg, !!compare.outdated)} />
      )}
      {dialog === 'inspect' && <InspectionDialog doc={doc} onJump={jump} onClose={() => setDialog(null)} />}
      {dialog === 'context' && (
        <AssistContextDialog doc={doc} sectionId={active} onClose={() => setDialog(null)} onSaved={() => setToast('참고할 자료를 저장했어요.')} />
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </div>
  )
}

export default function DocEditor({ id, section, dialog }) {
  const { project } = useWorkspace()
  const res = useLoad(() => getDoc(project.id, id), [project.id, id])
  return (
    <Shell section="docs">
      <LoadState res={res}>{res.data && <Editor key={res.data.id} doc={res.data} section={section} dialog={dialog} />}</LoadState>
    </Shell>
  )
}
