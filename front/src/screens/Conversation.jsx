// 05 AI 채팅 — 백엔드 /conversations · /messages · /runs(SSE)
// HF-AI-04 일반 대화 · AI-09 생성 중 · AI-09A 생성 중지 · AI-10 실패·재시도 · AI-13~15 할 일 등록
// 새 대화: 대화를 만들고 → 실행을 시작하고 → /chat/c/{id}?run={runId} 로 와서 진행을 따라간다.
import { useEffect, useRef, useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, ConfirmDialog, Dialog, LoadState, SuggestedAction, Toast } from '../components/ui.jsx'
import { getDoc, listDocs, saveDraft } from '../api/docs.js'
import { RenameDialog } from './AllConversations.jsx'
import { createConversation, listConversations, listMessages, renameConversation, startRun, trashConversation, useRun } from '../api/chat.js'
import { createTask, today } from '../api/tasks.js'
import { createItem } from '../api/items.js'
import { useLoad } from '../api/client.js'
import { listFiles } from '../api/library.js'
import { FILE_ACCEPT, FileChips, PHOTO_ACCEPT, uploadAttachments } from '../components/Attachments.jsx'
import Markdown from '../components/Markdown.jsx'
import AiSettingsDialog from '../components/AiSettingsDialog.jsx'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const runError = (err) => (err.code === 'RUN_ACTIVE' ? '이 프로젝트에서 AI가 이미 답변을 만들고 있어요. 끝난 뒤 다시 보내주세요.' : err.message)

// 새 대화를 만들고 첫 메시지를 보낸다. 성공하면 대화 화면으로 이동.
export async function startConversation(projectId, text, assets = []) {
  const conv = await createConversation(projectId)
  const { run_id: runId } = await startRun(projectId, { text, conversation_id: conv.id, asset_ids: assets.map((a) => a.id) })
  go(`${paths.conversation(conv.id)}?run=${runId}`)
}

// HF-AI-02 AI가 참고하는 정보 — 대화가 있으면 대화별 참고 범위도 고친다.
export function ContextDialog({ conversationId, onClose }) {
  return <AiSettingsDialog conversationId={conversationId} onClose={onClose} />
}

// 입력창. onSend(text, assets)가 false를 돌려주면(보내지 못함) 쓰던 글과 첨부를 되돌린다.
export function Composer({ placeholder, scope = '이 프로젝트의 자료와 브랜드 정보', generating, busy, draft = '', onSend, onStop, onScope }) {
  const { project } = useWorkspace()
  const [message, setMessage] = useState(draft)
  const [pending, setPending] = useState([])
  const [uploading, setUploading] = useState(false)
  const [errors, setErrors] = useState([])
  const photoInput = useRef(null)
  const fileInput = useRef(null)
  const blocked = busy || generating || uploading
  const canSend = !!message.trim() && !blocked

  const attach = async (event, kind) => {
    const chosen = [...event.target.files]
    event.target.value = '' // 같은 파일을 다시 고를 수 있게
    if (!chosen.length) return
    setUploading(true)
    setErrors([])
    const { assets, errors: failed } = await uploadAttachments(project.id, chosen, kind)
    setPending((now) => [...now, ...assets])
    setErrors(failed)
    setUploading(false)
  }

  const send = async (e) => {
    e?.preventDefault()
    if (!canSend) return
    const text = message.trim()
    const attached = pending
    setMessage('')
    setPending([])
    setErrors([])
    const ok = await onSend?.(text, attached)
    if (ok === false) {
      setMessage(text)
      setPending(attached)
    }
  }

  return (
    <form className="container composer-dock" onSubmit={send}>
      <div className="composer">
        <FileChips items={pending} onRemove={(id) => setPending((now) => now.filter((a) => a.id !== id))} />
        <label className="visually-hidden" htmlFor="chat-message">메시지</label>
        <textarea id="chat-message" className="composer__input" rows={1} placeholder={placeholder} maxLength={20000}
          value={message} onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e) }} />
        {errors.length > 0 && <div className="composer__errors" role="alert">{errors.map((m) => <p key={m}>{m}</p>)}</div>}
        <div className="composer__actions">
          <Button tone="ghost" onClick={() => photoInput.current?.click()} disabled={blocked} title="PNG·JPG·WebP, 파일당 2MB">사진 첨부</Button>
          <Button tone="ghost" onClick={() => fileInput.current?.click()} disabled={blocked} title="TXT·MD·DOCX, 파일당 2MB">파일 첨부</Button>
          <Button tone="ghost" onClick={onScope}>참고 범위</Button>
          <p className="composer__scope">{uploading ? '파일을 올리는 중…' : scope}</p>
          {generating
            ? <Button onClick={onStop}>답변 받기 중지</Button>
            : <Button tone={canSend ? 'ink' : undefined} type="submit" disabled={!canSend}>보내기</Button>}
        </div>
        <input ref={photoInput} type="file" hidden accept={PHOTO_ACCEPT} multiple onChange={(e) => attach(e, 'photo')} />
        <input ref={fileInput} type="file" hidden accept={FILE_ACCEPT} multiple onChange={(e) => attach(e, 'file')} />
      </div>
    </form>
  )
}

// HF-AI-13 대화에서 할 일 등록 — 고른 할 일을 실제 일정에 등록한다.
export function TaskDialog({ initial, onClose, onSaved }) {
  const { project } = useWorkspace()
  const [rows, setRows] = useState(initial?.length ? initial : [{ on: true, text: '', date: today() }, { on: false, text: '', date: today() }])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const set = (i, patch) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)))
  const picked = rows.filter((r) => r.on && r.text.trim() && r.date)
  const save = async () => {
    setBusy(true)
    try {
      const saved = []
      for (const r of picked) saved.push(await createTask(project.id, { title: r.text.trim(), date: r.date, source_proposal_id: r.proposalId }))
      onSaved(saved)
    } catch (err) { setBusy(false); setError(err.message) }
  }
  return (
    <Dialog title="할 일 등록" size="task" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button size={44} tone="ink" disabled={!picked.length || busy} onClick={save}>할 일 {picked.length}개 등록</Button></>}>
      <p className="t-control">일정에 추가할 일을 고르고 날짜를 확인해 주세요.</p>
      <div className="task-grid">
        <span /><span className="t-ui">할 일</span><span className="t-ui">날짜</span>
        {rows.map((r, i) => (
          <div key={i} className="task-grid__row">
            <input type="checkbox" checked={r.on} aria-label={`${r.text || '할 일'} 선택`} onChange={(e) => set(i, { on: e.target.checked })} />
            <input className="field__input field__input--line" aria-label="할 일" placeholder="할 일 입력" value={r.text} onChange={(e) => set(i, { text: e.target.value })} />
            <input className="field__input field__input--line" type="date" aria-label="날짜" value={r.date} onChange={(e) => set(i, { date: e.target.value })} />
          </div>
        ))}
      </div>
      {error && <p className="t-ui auth-field__error">{error}</p>}
    </Dialog>
  )
}

// HF-AI-15 등록된 할 일 확인
export function RegisteredDialog({ tasks, onClose }) {
  return (
    <Dialog title="등록한 할 일" size="task" onClose={onClose} actions={<Button size={44} tone="ink" onClick={onClose}>닫기</Button>}>
      {tasks.map((t) => (
        <a key={t.id} className="mini-card mini-card--row" href={`#${paths.schedule}`}>
          <span className="t-row-title">{t.title}</span><span className="t-ui c-body">{t.date.replaceAll('-', '.')}</span>
        </a>
      ))}
    </Dialog>
  )
}

// HF-AI-23 답변 참고 자료 — 답변의 source_manifest
const SOURCE_LINK = { product: paths.products, file: paths.library, record: paths.library, contact: paths.library, document: paths.docs, task: paths.schedule, ledger: paths.finance }
export function SourcesDialog({ sources, onClose }) {
  return (
    <Dialog title="답변 참고 자료" size="wide" onClose={onClose}>
      <p className="t-control c-body">이 답변에 참고한 원본을 확인하세요.</p>
      {sources.length === 0 && <p className="t-control">이 답변에 따로 기록된 참고 자료가 없어요. 프로젝트 기본 정보를 바탕으로 답했어요.</p>}
      {sources.map((src) => (
        <div key={src.key} className="card">
          <p className="t-row-title">{src.title || src.key}</p>
          <p className="t-ui c-body">{src.kind || '자료'}{src.status === 'read' ? ' · 읽음' : ''}</p>
          {SOURCE_LINK[src.kind] && <div className="btn-row"><Button href={SOURCE_LINK[src.kind]}>원본 보기</Button></div>}
        </div>
      ))}
    </Dialog>
  )
}

// HF-AI-24 이 답변으로 다음 작업
export function MoreDialog({ onClose, conversationId }) {
  return (
    <Dialog title="이 답변으로 다음 작업" size="wide" onClose={onClose}>
      <p className="t-control c-body">대화의 내용을 필요한 문서 작업으로 이어가세요.</p>
      <SuggestedAction title="펀딩 문서 만들기" body="제품을 선택하고, 기록된 정보를 바탕으로 항목별로 작성해요." action="제품 선택 →" href={paths.docPick('fund')} />
      <SuggestedAction title="SNS 글 작성" body="목적·말투·길이를 정하고, 제품 소개글과 게시 이미지를 준비해요." action="SNS 글 작성 →" href={conversationId ? `${paths.snsSetup}?conversation=${conversationId}` : paths.snsSetup} />
    </Dialog>
  )
}

// HF-AI 01~06 AI 답변을 기존 문서에 넣기: 문서 → 항목 → 확인 → 저장(중·실패·다시 저장)
// - 고르기 전에는 '다음'·'미리 보기'를 누를 수 없고, 이전으로 가도 고른 값을 남긴다.
// - 저장 중에는 다시 누를 수 없고, 실패해도 선택을 남긴다. 다시 저장해도 답변이 두 번 들어가지 않게 확인한다.
function InsertDialog({ text, onClose, onSaved }) {
  const { project } = useWorkspace()
  const docs = useLoad(() => listDocs(project.id), [project.id])
  const [step, setStep] = useState(1)
  const [docId, setDocId] = useState(null)
  const [doc, setDoc] = useState(null)
  const [sectionId, setSectionId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)
  const [error, setError] = useState('')
  const section = doc?.sections.find((x) => x.section_id === sectionId)
  const picked = (docs.data || []).find((d) => d.id === docId)

  const next = async () => {
    try {
      if (!doc || doc.id !== docId) { setDoc(await getDoc(project.id, docId)); setSectionId(null) }
      setStep(2)
    } catch (err) { setError(err.message) }
  }
  const save = async () => {
    if (saving) return
    setSaving(true)
    setError('')
    try {
      // 다시 저장할 때는 최신 항목을 다시 읽어, 이미 들어갔으면 그대로 성공으로 본다.
      const fresh = await getDoc(project.id, doc.id)
      const cur = fresh.sections.find((x) => x.section_id === sectionId)
      const base = cur.draft ?? cur.text ?? ''
      if (!base.endsWith(text)) {
        await saveDraft(project.id, doc.id, sectionId, base ? `${base}\n\n${text}` : text, cur.draft_revision)
      }
      onSaved(fresh, cur)
    } catch {
      setSaving(false)
      setFailed(true)
    }
  }

  const label = (n, name) => <p className="t-ui c-blue insert-step">{n} / 3 · {name}</p>

  if (step === 1) {
    return (
      <Dialog title="답변을 넣을 문서를 골라주세요." size="insert" onClose={onClose}
        actions={<><Button onClick={onClose}>취소</Button><Button tone={docId ? 'blue' : undefined} disabled={!docId} onClick={next}>다음</Button></>}>
        {label(1, '문서')}
        <p className="t-control c-body">이 프로젝트에서 편집할 수 있는 문서를 보여줘요.</p>
        <LoadState res={docs}>
          {(docs.data || []).length === 0 && <p className="t-control">아직 만든 문서가 없어요. 문서에서 먼저 새 문서를 만들어주세요.</p>}
          <div className="stack-8" role="radiogroup" aria-label="문서">
            {(docs.data || []).map((d) => (
              <label key={d.id} className="pick-row">
                <span className="table__identity" style={{ flex: 1 }}>
                  <span className="t-row-title">{d.title}</span>
                  <span className="t-ui c-body">{d.template_id === 'funding' ? '펀딩 상세페이지' : '사업계획서'} · {d.progress?.required_reviewed === d.progress?.required_total ? '작성 완료' : '작성 중'}</span>
                </span>
                <input type="radio" name="insert-doc" checked={docId === d.id} onChange={() => setDocId(d.id)} />
              </label>
            ))}
          </div>
        </LoadState>
        {error && <p className="t-ui auth-field__error">{error}</p>}
      </Dialog>
    )
  }
  if (step === 2) {
    return (
      <Dialog title="어느 항목에 넣을까요?" size="insert" onClose={onClose}
        actions={<><Button onClick={() => setStep(1)}>이전</Button><Button tone={sectionId ? 'blue' : undefined} disabled={!sectionId} onClick={() => setStep(3)}>미리 보기</Button></>}>
        {label(2, '항목')}
        <p className="t-control c-body">{doc.title}</p>
        <div className="stack-8" role="radiogroup" aria-label="항목">
          {doc.sections.map((sec) => (
            <label key={sec.section_id} className="pick-row">
              <span className="t-control" style={{ flex: 1 }}>{sec.section_id} · {sec.title}</span>
              <input type="radio" name="insert-section" checked={sectionId === sec.section_id} onChange={() => setSectionId(sec.section_id)} />
            </label>
          ))}
        </div>
      </Dialog>
    )
  }
  return (
    <Dialog title={failed ? '저장하지 못했어요.' : '문서에 넣기 전에 확인하세요.'} size="insert" onClose={saving ? undefined : onClose}
      actions={<>
        <Button disabled={saving} onClick={() => { setFailed(false); setStep(2) }}>이전</Button>
        <Button tone="blue" disabled={saving} aria-busy={saving} onClick={save}>{saving ? '저장 중…' : failed ? '다시 저장' : '저장하고 대화로 돌아가기'}</Button>
      </>}>
      {label(3, failed ? '다시 저장' : '확인')}
      {failed && (
        <div className="notice" role="alert">
          <p className="t-row-title c-warning">선택한 곳과 답변은 그대로 있어요.</p>
          <p className="t-ui">다시 저장하면 아래에 표시된 같은 항목에 답변을 넣어요.</p>
        </div>
      )}
      <div className="insert-where">
        <p className="t-ui c-body">저장할 위치</p>
        <p className="t-row-title">{picked?.title || doc.title} › {section?.title}</p>
      </div>
      <div className="insert-answer">
        <p className="t-row-title">넣을 답변</p>
        <p className="t-control pre">{text}</p>
      </div>
      <p className="t-ui c-body">기존 글이 있으면 그 아래에 답변을 더해요.</p>
      {error && <p className="t-ui auth-field__error">{error}</p>}
    </Dialog>
  )
}

// HF-AI 지난 대화 패널 — 오른쪽에서 열리고, 주제로 찾을 수 있다.
function PastPanel({ currentId, onClose }) {
  const { project } = useWorkspace()
  const res = useLoad(() => listConversations(project.id), [project.id])
  const [q, setQ] = useState('')
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  const all = (res.data || []).filter((c) => c.message_count > 0)
  const term = q.replace(/^주제:\s*/, '').trim()
  const rows = all.filter((c) => !term || (c.title || '').includes(term) || c.preview.includes(term))
  return (
    <div className="side-panel-dim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="side-panel" role="dialog" aria-modal="true" aria-label="지난 대화">
        <div className="row">
          <h2 className="t-section" style={{ flex: 1, fontSize: 24 }}>지난 대화</h2>
          <Button onClick={onClose}>닫기</Button>
        </div>
        <div className="row">
          <input className="field__input field__input--line" style={{ flex: 1 }} aria-label="지난 대화 찾기" placeholder="주제나 내용으로 찾기"
            value={q} autoFocus onChange={(e) => setQ(e.target.value)} />
          <Button disabled={!q} onClick={() => setQ('')}>지우기</Button>
        </div>
        <LoadState res={res}>
          {term && <p className="t-ui c-body">검색 결과 {rows.length}개</p>}
          <div>
            {rows.map((c) => (
              <a key={c.id} className="past-row" href={`#${paths.conversation(c.id)}`} aria-current={c.id === currentId ? 'true' : undefined} onClick={onClose}>
                <span className="table__identity" style={{ flex: 1 }}>
                  <span className="t-row-title" style={{ fontSize: 16 }}>{c.title || '제목 없는 대화'}</span>
                  <span className="t-ui c-body">{c.preview}</span>
                </span>
                <span className="t-ui c-body">{(c.last_message_at || c.updated_at || '').slice(0, 10).replaceAll('-', '.')}</span>
              </a>
            ))}
            {!rows.length && <p className="t-ui c-body">{term ? '찾는 대화가 없어요.' : '아직 나눈 대화가 없어요.'}</p>}
          </div>
        </LoadState>
      </aside>
    </div>
  )
}

// HF-AI 실패한 질문 고치기 — 실패한 질문 자리에서 바로 고쳐 다시 보낸다.
function FailedQuestion({ text, onResend, onEdit, editing, onCancel, busy }) {
  const [value, setValue] = useState(text)
  const ref = useRef(null)
  useEffect(() => {
    if (editing) { setValue(text); requestAnimationFrame(() => { ref.current?.focus(); ref.current?.setSelectionRange(text.length, text.length) }) }
  }, [editing, text])
  if (editing) {
    const empty = !value.trim()
    return (
      <div className="msg-user-row">
        <div className="failed-edit">
          <textarea ref={ref} className="field__input" rows={3} value={value} aria-label="질문 고치기" maxLength={20000}
            onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && onCancel()} />
          {empty && <p className="t-ui field__hint--warn">질문을 입력해주세요.</p>}
          <div className="btn-row btn-row--tight row--end">
            <Button onClick={onCancel}>취소</Button>
            <Button tone="blue" disabled={empty || busy} onClick={() => onResend(value.trim())}>고쳐서 다시 보내기</Button>
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="notice" role="alert">
      <p className="t-row-title c-warning">답변을 받지 못했어요.</p>
      <p className="t-ui">같은 질문을 그대로 보내거나, 질문을 고쳐서 다시 보낼 수 있어요.</p>
      <div className="btn-row btn-row--tight">
        <Button disabled={busy} onClick={() => onResend(text)}>그대로 보내기</Button>
        <Button tone="ink" disabled={busy} onClick={onEdit}>질문 고치기</Button>
      </div>
    </div>
  )
}

// 답변 안의 할 일 후보(proposals): 확인 후 일정에 등록한다.
export function Proposals({ items, onRegister }) {
  return (
    <div className="stack-8">
      <p className="t-row-title" style={{ fontSize: 16 }}>할 일 후보</p>
      {items.map((p) => (
        <div key={p.proposal_id} className="mini-card mini-card--row">
          <div className="table__identity" style={{ flex: 1 }}>
            <p className="t-control">{p.title}</p>
            <p className="t-ui c-body">{p.suggested_date ? p.suggested_date.replaceAll('-', '.') : '날짜 미정 · 등록 때 오늘로 정해요'}{p.note ? ` · ${p.note}` : ''}</p>
          </div>
          {p.task_id || p.registered
            ? <span className="t-ui c-blue">등록됨</span>
            : <Button onClick={() => onRegister(p)}>할 일 등록</Button>}
        </div>
      ))}
    </div>
  )
}

function AiMessage({ m, onRegister, onCopy, onSaveItem, onAct, saved }) {
  const stopped = m.completion === 'PARTIAL'
  return (
    <div className="msg-ai stack-16">
      <div className="t-control"><Markdown>{m.content}</Markdown></div>
      {stopped && <p className="t-ui c-body">생성을 멈춘 답변이에요. 여기까지의 내용은 보관돼요.</p>}
      {m.doc && (
        <div className="record-card">
          <p className="t-row-title" style={{ fontSize: 16 }}>{m.doc.title || '문서 초안'}</p>
          <p className="t-ui pre">{String(m.doc.content || '').slice(0, 300)}</p>
          <div className="btn-row btn-row--tight">
            {m.doc_key
              ? <span className="t-ui c-blue">산출물로 저장됨 · 문서 › 참고 자료</span>
              : <Button onClick={() => onSaveItem(m, 'document')}>산출물로 저장</Button>}
          </div>
        </div>
      )}
      {m.record_draft && (
        <div className="record-card">
          <p className="t-row-title" style={{ fontSize: 16 }}>정리 내용 · {m.record_draft.title}</p>
          <p className="t-ui pre">{String(m.record_draft.content || '').slice(0, 300)}</p>
          <div className="btn-row btn-row--tight">
            {m.record_key
              ? <span className="t-ui c-blue">참고 기록으로 저장됨</span>
              : <Button onClick={() => onSaveItem(m, 'record')}>참고 기록으로 저장</Button>}
          </div>
        </div>
      )}
      {m.files?.length > 0 && (
        <div className="stack-8">
          <p className="t-row-title" style={{ fontSize: 16 }}>만든 파일 · 눌러서 내려받기</p>
          <FileChips items={m.files} />
        </div>
      )}
      {m.proposals?.length > 0 && <Proposals items={m.proposals} onRegister={onRegister} />}
      {m.registered_tasks?.length > 0 && (
        <p className="t-ui c-blue">일정에 등록했어요: {m.registered_tasks.map((t) => `${t.title}(${t.date})`).join(', ')}</p>
      )}
      {saved && (
        <div className="saved-to">
          <p className="t-ui">저장한 위치 · {saved.docTitle} › {saved.sectionTitle}</p>
          <Button href={paths.docEdit(saved.docId, saved.sectionId)}>문서에서 확인</Button>
        </div>
      )}
      <div className="btn-row btn-row--tight">
        <Button onClick={() => onCopy(m.content)}>복사</Button>
        <Button onClick={() => onAct('sources', m)}>참고 자료</Button>
        <Button onClick={() => onAct('insert', m)}>문서에 넣기</Button>
        <Button onClick={() => onAct('task', m)}>할 일로 정리</Button>
        <Button onClick={() => onAct('more', m)}>다음 작업</Button>
        {(m.proposals?.length > 0 || m.registered_tasks?.length > 0) && <Button href={paths.schedule}>일정에서 보기</Button>}
      </div>
    </div>
  )
}

export default function Conversation({ id, run: runParam }) {
  const { project } = useWorkspace()
  const res = useLoad(async () => {
    const [messages, convs, files] = await Promise.all([
      listMessages(project.id, id), listConversations(project.id), listFiles(project.id).catch(() => []),
    ])
    return { messages, conv: convs.find((c) => c.id === id), files: Object.fromEntries(files.map((f) => [f.id, f])) }
  }, [project.id, id])
  const run = useRun(project.id)
  const [busy, setBusy] = useState(false)
  const [open, setOpen] = useState(null)
  const [toast, setToast] = useState('')
  const [last, setLast] = useState(null) // 다시 시도할 { text, assets }
  const [editing, setEditing] = useState(false)
  const [past, setPast] = useState(false)
  const [savedTo, setSavedTo] = useState({})
  const bottom = useRef(null)
  const followed = useRef(null)

  // 주소로 넘어온 실행(새 대화의 첫 질문)을 따라간다.
  useEffect(() => {
    if (!runParam || followed.current === runParam) return
    followed.current = runParam
    run.follow(runParam).then(() => res.reload())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runParam])

  useEffect(() => { bottom.current?.scrollIntoView({ block: 'end' }) }, [res.data, run.text])

  const send = async (text, assets = []) => {
    if (busy) return false
    setBusy(true)
    setEditing(false)
    setLast({ text, assets })
    let runId
    try {
      ({ run_id: runId } = await startRun(project.id, { text, conversation_id: id, asset_ids: assets.map((a) => a.id) }))
    } catch (err) {
      setBusy(false)
      setToast(runError(err))
      return false
    }
    res.setData((d) => ({
      ...d,
      files: { ...d.files, ...Object.fromEntries(assets.map((a) => [a.id, a])) },
      messages: [...d.messages, { id: `pending-${runId}`, role: 'USER', content: text, asset_ids: assets.map((a) => a.id) }],
    }))
    setBusy(false)
    await run.follow(runId)
    res.reload()
    return true
  }
  const attachedTo = (m) => (m.asset_ids || []).map((aid) => res.data?.files?.[aid] || { id: aid, file_name: '첨부 파일' })

  const register = async (p) => {
    try {
      await createTask(project.id, { title: p.title, date: p.suggested_date || today(), note: p.note || '', source_proposal_id: p.proposal_id })
      res.setData((d) => ({
        ...d,
        messages: d.messages.map((m) => (m.proposals ? { ...m, proposals: m.proposals.map((x) => (x.proposal_id === p.proposal_id ? { ...x, registered: true } : x)) } : m)),
      }))
      setToast('할 일을 등록했어요.')
    } catch (err) { setToast(err.message) }
  }
  const saveItemFrom = async (m, kind) => {
    try {
      const item = await createItem(project.id, kind, { message_id: m.id })
      const field = kind === 'document' ? 'doc_key' : 'record_key'
      res.setData((d) => ({ ...d, messages: d.messages.map((x) => (x.id === m.id ? { ...x, [field]: item.key } : x)) }))
      setToast(kind === 'document' ? '산출물로 저장했어요. 문서 › 참고 자료에서 내려받을 수 있어요.' : '참고 기록으로 저장했어요.')
    } catch (err) { setToast(err.message) }
  }
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); setToast('복사했어요.') } catch { setToast('복사하지 못했어요.') }
  }

  const messages = res.data?.messages || []
  const title = res.data?.conv?.title || messages.find((m) => m.role === 'USER')?.content?.slice(0, 40) || '새 채팅'
  const running = run.status === 'running'
  const lastUser = [...messages].reverse().find((m) => m.role === 'USER')

  return (
    <Shell section="chat" activeConversation={id}>
      <header className="conversation-header container">
        <h1 className="t-chat-title conversation-header__title">{title}</h1>
        <div className="btn-row btn-row--tight">
          <Button onClick={() => setPast(true)}>지난 대화</Button>
          {res.data?.conv && <Button onClick={() => setOpen('rename')}>이름 바꾸기</Button>}
          {res.data?.conv && <Button onClick={() => setOpen('trash')}>휴지통</Button>}
          <Button onClick={() => setOpen('context')}>AI 참고 정보</Button>
          <Button href={paths.chatNew}>＋ 새 대화</Button>
        </div>
      </header>
      <div className="viewport">
        <div className="container conversation-stream">
          <LoadState res={res}>
            {messages.length === 0 && !running && <p className="t-prompt">무엇을 도와드릴까요?</p>}
            {messages.map((m) => (
              m.role === 'USER'
                ? (
                  <div key={m.id} className="msg-user-row">
                    <FileChips items={attachedTo(m)} align="end" />
                    <p className="msg-user pre">{m.content}</p>
                  </div>
                )
                : <AiMessage key={m.id} m={m} saved={savedTo[m.id]} onRegister={register} onCopy={copy} onSaveItem={saveItemFrom}
                    onAct={(type, msg) => setOpen({ type, msg })} />
            ))}
            {running && (
              <div className="msg-ai stack-8" aria-live="polite">
                {run.text
                  ? <div className="t-control"><Markdown>{run.text}</Markdown></div>
                  : <p className="t-control">{run.note || '답변을 기다리고 있어요…'}</p>}
              </div>
            )}
            {(run.status === 'failed' || run.status === 'unknown') && (last || lastUser) && (
              <FailedQuestion text={last?.text || lastUser.content} busy={busy} editing={editing}
                onEdit={() => setEditing(true)} onCancel={() => setEditing(false)}
                onResend={(t) => {
                  run.reset()
                  // 그대로 보내면 처음 붙인 첨부도 함께 보낸다.
                  const assets = last ? (t === last.text ? last.assets : []) : attachedTo(lastUser)
                  send(t, assets)
                }} />
            )}
            {run.status === 'stopped' && <p className="t-ui c-body">생성을 멈췄어요. 만든 부분까지는 보관돼요.</p>}
            <div ref={bottom} />
          </LoadState>
        </div>
      </div>
      <Composer placeholder="이 프로젝트에서 찾거나 준비할 내용을 적어주세요." generating={running} busy={busy}
        onSend={send} onStop={run.stop} onScope={() => setOpen('context')} />
      {open === 'context' && <ContextDialog conversationId={id} onClose={() => setOpen(null)} />}
      {open === 'rename' && (
        <RenameDialog conversation={res.data.conv} onClose={() => setOpen(null)} onSave={async (t) => {
          try {
            const conv = await renameConversation(project.id, id, t, res.data.conv.revision)
            res.setData((d) => ({ ...d, conv }))
            setOpen(null)
            setToast('대화 이름을 바꿨어요.')
          } catch (err) { setToast(err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 바뀌었어요. 새로고침 후 다시 시도해주세요.' : err.message) }
        }} />
      )}
      {open === 'trash' && (
        <ConfirmDialog title="대화를 휴지통으로 옮길까요?" confirm="휴지통으로 이동" onClose={() => setOpen(null)}
          body="전체 대화의 휴지통에서 언제든 복원할 수 있어요."
          onConfirm={async () => {
            try { await trashConversation(project.id, id); go(paths.conversations) } catch (err) { setOpen(null); setToast(err.message) }
          }} />
      )}
      {open?.type === 'sources' && <SourcesDialog sources={open.msg.source_manifest || []} onClose={() => setOpen(null)} />}
      {open?.type === 'more' && <MoreDialog conversationId={id} onClose={() => setOpen(null)} />}
      {open?.type === 'insert' && (
        <InsertDialog text={open.msg.content} onClose={() => setOpen(null)}
          onSaved={(doc, sec) => {
            setSavedTo((cur) => ({ ...cur, [open.msg.id]: { docId: doc.id, docTitle: doc.title, sectionId: sec.section_id, sectionTitle: sec.title } }))
            setOpen(null)
            setToast(`${doc.title} › ${sec.title}에 넣었어요.`)
          }} />
      )}
      {open?.type === 'task' && (
        <TaskDialog initial={(open.msg.proposals || []).map((p) => ({ on: !p.task_id, text: p.title, date: p.suggested_date || today(), proposalId: p.proposal_id }))}
          onClose={() => setOpen(null)} onSaved={(tasks) => setOpen({ type: 'registered', tasks })} />
      )}
      {open?.type === 'registered' && <RegisteredDialog tasks={open.tasks} onClose={() => setOpen(null)} />}
      {past && <PastPanel currentId={id} onClose={() => setPast(false)} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

// 일정·정산에서 연 새 채팅: 그 화면의 맥락을 담은 질문을 제안한다.
const FROM = {
  schedule: { title: '일정에서 시작한 새 채팅', prompt: '다가오는 할 일과 기한 지난 할 일을 정리하고, 이번 주에 먼저 할 일을 추천해줘.', back: paths.schedule, label: '일정' },
  finance: { title: '정산에서 시작한 새 채팅', prompt: '지금까지의 수입·지출 기록을 정리하고, 확인이 필요한 부분을 알려줘.', back: paths.finance, label: '정산' },
}

export function ContextChat({ from = 'schedule' }) {
  const { project } = useWorkspace()
  const cfg = FROM[from] || FROM.schedule
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const send = async (text, assets = []) => {
    setBusy(true)
    try {
      await startConversation(project.id, text, assets)
      return true
    } catch (err) {
      setBusy(false)
      setToast(runError(err))
      return false
    }
  }
  return (
    <Shell section="chat">
      <header className="conversation-header container">
        <h1 className="t-chat-title conversation-header__title">{cfg.title}</h1>
        <Button href={cfg.back}>{cfg.label}로 돌아가기</Button>
      </header>
      <div className="viewport">
        <div className="container conversation-stream">
          <p className="t-prompt">{cfg.label} 기록을 참고해 도와드릴게요.</p>
          <SuggestedAction title="이렇게 물어볼 수 있어요" body={cfg.prompt} action={busy ? '보내는 중…' : '이 질문 보내기 →'}
            onClick={() => !busy && send(cfg.prompt)} />
        </div>
      </div>
      <Composer placeholder={`${cfg.label}에 대해 궁금한 점을 적어주세요.`} busy={busy} onSend={send} />
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}
