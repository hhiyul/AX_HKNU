// HF-AI-01 첫 AI 제안 — 제안을 고르거나 질문을 보내면 새 대화를 시작한다.
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, SuggestedAction, TextField, Toast } from '../components/ui.jsx'
import { paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'
import { ContextDialog, startConversation } from './Conversation.jsx'
import { useProducts } from './ProductList.jsx'

// 받침에 따라 을/를
const withRul = (w) => { const c = w.charCodeAt(w.length - 1) - 0xac00; return c >= 0 && c <= 11171 && c % 28 ? '을' : '를' }

const SUGGEST = [
  ['SNS 글 작성', '목적·말투·길이를 정하고 SNS 초안을 만들어요.', '등록한 제품을 소개하는 SNS 글 초안을 써줘. 말투는 담백하게, 해시태그도 추천해줘.', 'SNS 초안 준비 →'],
  ['할 일 정리', '준비할 일을 제안받고 확인한 뒤 등록해요.', '이 프로젝트에서 앞으로 준비할 일을 정리하고 할 일 후보로 제안해줘.', '할 일 제안받기 →'],
]

export default function ChatStart({ dialog }) {
  const { project } = useWorkspace()
  const [message, setMessage] = useState('')
  const [open, setOpen] = useState(dialog === 'context')
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')

  const latest = useProducts().items.find((p) => p.status !== 'draft')
  const send = async (text) => {
    if (!text.trim() || busy) return
    setBusy(true)
    try { await startConversation(project.id, text.trim()) } catch (err) { setBusy(false); setToast(err.message) }
  }

  return (
    <Shell section="chat">
      <header className="conversation-header container">
        <span className="conversation-header__title" />
        <div className="btn-row btn-row--tight">
          <Button href={paths.conversations}>지난 대화</Button>
          <Button href={paths.chatNew}>＋ 새 대화</Button>
        </div>
      </header>
      <div className="viewport viewport--center">
        <div className="container chat-intro">
          <header className="chat-intro__heading">
            <h1 className="t-prompt">다음 작업을 골라보세요</h1>
            <p className="t-control c-body">{latest ? `${latest.name}${withRul(latest.name)} 등록했어요.` : `${project.name}의 제품·문서·할 일을 참고해 도와드려요.`}</p>
          </header>
          <div className="cols-3 cols-3--wide">
            <SuggestedAction title="펀딩 문서 만들기" body="제품을 골라 리워드와 제작 계획을 작성해요." action="제품 선택으로 →" href={paths.docPick('fund')} />
            {SUGGEST.map(([t, b, q, a]) => (
              <SuggestedAction key={t} title={t} body={b} action={busy ? '보내는 중…' : a} onClick={() => send(q)} />
            ))}
          </div>
          <div className="row row--end">
            <Button href={paths.products}>제품 정보 보기</Button>
            <Button onClick={() => setOpen(true)}>AI 참고 자료</Button>
          </div>
        </div>
      </div>
      <form className="footer-composer" onSubmit={(e) => { e.preventDefault(); send(message) }}>
        <div className="container footer-composer__inner">
          <TextField id="ai-request" label="AI에게 물어보기" placeholder="제품을 어떻게 활용할지 물어보세요."
            value={message} onChange={(e) => setMessage(e.target.value)} />
          <Button type="submit" disabled={!message.trim() || busy}>보내기</Button>
        </div>
      </form>
      {open && <ContextDialog onClose={() => setOpen(false)} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

