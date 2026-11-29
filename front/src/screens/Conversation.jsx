// 05 AI 채팅 — 백엔드 /conversations · /messages · /runs(SSE)
// HF-AI-04 일반 대화 · AI-09 생성 중 · AI-09A 생성 중지 · AI-10 실패·재시도 · AI-13~15 할 일 등록
// 새 대화: 대화를 만들고 → 실행을 시작하고 → /chat/c/{id}?run={runId} 로 와서 진행을 따라간다.
import { useEffect, useRef, useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Dialog, LoadState, SuggestedAction, Toast } from '../components/ui.jsx'
import { createConversation, listConversations, listMessages, startRun, useRun } from '../api/chat.js'
import { createTask, today } from '../api/tasks.js'
import { useLoad } from '../api/client.js'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const runError = (err) => (err.code === 'RUN_ACTIVE' ? '이 프로젝트에서 AI가 이미 답변을 만들고 있어요. 끝난 뒤 다시 보내주세요.' : err.message)

// 새 대화를 만들고 첫 메시지를 보낸다. 성공하면 대화 화면으로 이동.
export async function startConversation(projectId, text) {
  const conv = await createConversation(projectId)
  const { run_id: runId } = await startRun(projectId, { text, conversation_id: conv.id })
  go(`${paths.conversation(conv.id)}?run=${runId}`)
}

// HF-AI-02 AI 기본 참고 정보
export function ContextDialog({ onClose }) {
  const { brand, project } = useWorkspace()
  return (
    <Dialog title="AI가 참고하는 정보" onClose={onClose} actions={<Button size={44} tone="ink" onClick={onClose}>확인</Button>}>
      <p className="t-control">AI는 지금 프로젝트의 자료를 기본으로 참고해요.</p>
      <div className="stack-8">
        <p className="t-control">· 브랜드 · {brand?.name}</p>
        <p className="t-control">· 프로젝트 · {project.name}</p>
        <p className="t-control">· 등록한 제품 정보, 작성한 문서, 할 일, 정산 기록</p>
        <p className="t-control">· 이 대화에서 주고받은 내용</p>
      </div>
      <p className="t-ui">다른 프로젝트의 자료는 참고하지 않아요.</p>
    </Dialog>
  )
}

export function Composer({ placeholder, scope = '이 프로젝트의 자료와 브랜드 정보', generating, busy, onSend, onStop, onScope }) {
  const [message, setMessage] = useState('')
  const send = (e) => {
    e?.preventDefault()
    if (!message.trim() || busy || generating) return
    onSend?.(message.trim())
    setMessage('')
  }
  return (
    <form className="container composer-dock" onSubmit={send}>
      <div className="composer">
        <label className="visually-hidden" htmlFor="chat-message">메시지</label>
        <textarea id="chat-message" className="composer__input" rows={1} placeholder={placeholder} maxLength={20000}
          value={message} onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e) }} />
        <div className="composer__actions">
          <Button tone="ghost" onClick={onScope}>참고 범위</Button>
          <p className="composer__scope">{scope}</p>
          {generating
            ? <Button onClick={onStop}>생성 중지</Button>
            : <Button tone={message.trim() ? 'ink' : undefined} type="submit" disabled={!message.trim() || busy}>보내기</Button>}
        </div>
      </div>
    </form>
  )
}

// 답변 안의 할 일 후보(proposals): 확인 후 일정에 등록한다.
function Proposals({ items, onRegister }) {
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

function AiMessage({ m, onRegister, onCopy }) {
  const stopped = m.completion === 'PARTIAL'
  return (
    <div className="msg-ai stack-16">
      <p className="t-control pre">{m.content}</p>
      {stopped && <p className="t-ui c-body">생성을 멈춘 답변이에요. 여기까지의 내용은 보관돼요.</p>}
      {m.doc && (
        <div className="record-card">
          <p className="t-row-title" style={{ fontSize: 16 }}>{m.doc.title || '문서 초안'}</p>
          <p className="t-ui pre">{String(m.doc.content || '').slice(0, 300)}</p>
        </div>
      )}
      {m.proposals?.length > 0 && <Proposals items={m.proposals} onRegister={onRegister} />}
      {m.registered_tasks?.length > 0 && (
        <p className="t-ui c-blue">일정에 등록했어요: {m.registered_tasks.map((t) => `${t.title}(${t.date})`).join(', ')}</p>
      )}
      <div className="btn-row btn-row--tight">
        <Button onClick={() => onCopy(m.content)}>복사</Button>
        {(m.proposals?.length > 0 || m.registered_tasks?.length > 0) && <Button href={paths.schedule}>일정에서 보기</Button>}
      </div>
    </div>
  )
}

export default function Conversation({ id, run: runParam }) {
  const { project } = useWorkspace()
  const res = useLoad(async () => {
    const [messages, convs] = await Promise.all([listMessages(project.id, id), listConversations(project.id)])
    return { messages, conv: convs.find((c) => c.id === id) }
  }, [project.id, id])
  const run = useRun(project.id)
  const [busy, setBusy] = useState(false)
  const [open, setOpen] = useState(null)
  const [toast, setToast] = useState('')
  const [lastText, setLastText] = useState('')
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

  const send = async (text) => {
    setBusy(true)
    setLastText(text)
    try {
      const { run_id: runId } = await startRun(project.id, { text, conversation_id: id })
      res.setData((d) => ({ ...d, messages: [...d.messages, { id: `pending-${runId}`, role: 'USER', content: text }] }))
      setBusy(false)
      await run.follow(runId)
      res.reload()
    } catch (err) { setBusy(false); setToast(runError(err)) }
  }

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
        <Button onClick={() => setOpen('context')}>AI 참고 정보</Button>
      </header>
      <div className="viewport">
        <div className="container conversation-stream">
          <LoadState res={res}>
            {messages.length === 0 && !running && <p className="t-prompt">무엇을 도와드릴까요?</p>}
            {messages.map((m) => (
              m.role === 'USER'
                ? <div key={m.id} className="msg-user-row"><p className="msg-user pre">{m.content}</p></div>
                : <AiMessage key={m.id} m={m} onRegister={register} onCopy={copy} />
            ))}
            {running && (
              <div className="msg-ai stack-8" aria-live="polite">
                <p className="t-control pre">{run.text || run.note || '답변을 만들고 있어요…'}</p>
              </div>
            )}
            {(run.status === 'failed' || run.status === 'unknown') && (
              <div className="notice">
                <p className="t-row-title">{run.status === 'failed' ? '답변을 만들지 못했어요.' : '답변 상태를 확인하지 못했어요.'}</p>
                <p className="t-ui">잠시 후 같은 질문을 다시 보내보세요.</p>
                {(lastText || lastUser) && (
                  <div className="btn-row"><Button onClick={() => { run.reset(); send(lastText || lastUser.content) }}>다시 시도</Button></div>
                )}
              </div>
            )}
            {run.status === 'stopped' && <p className="t-ui c-body">생성을 멈췄어요. 만든 부분까지는 보관돼요.</p>}
            <div ref={bottom} />
          </LoadState>
        </div>
      </div>
      <Composer placeholder="이 프로젝트에서 찾거나 준비할 내용을 적어주세요." generating={running} busy={busy}
        onSend={send} onStop={run.stop} onScope={() => setOpen('context')} />
      {open === 'context' && <ContextDialog onClose={() => setOpen(null)} />}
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
  const send = async (text) => {
    setBusy(true)
    try { await startConversation(project.id, text) } catch (err) { setBusy(false); setToast(runError(err)) }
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
