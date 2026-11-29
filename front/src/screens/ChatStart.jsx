// HF-AI-01 첫 AI 제안
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, SuggestedAction, TextField } from '../components/ui.jsx'
import { product } from '../data/sample.js'
import { go, paths } from '../router.js'
import { ContextDialog } from './Conversation.jsx'

export default function ChatStart({ dialog }) {
  const [message, setMessage] = useState('')
  const [open, setOpen] = useState(dialog === 'context')

  const send = (e) => {
    e.preventDefault()
    if (!message.trim()) return
    go(`${paths.conversation('c1')}?s=generating`)
  }

  return (
    <Shell section="chat" activeConversation="c1">
      <div className="viewport viewport--center">
        <div className="container chat-intro">
          <header className="chat-intro__heading">
            <h1 className="t-prompt">다음 작업을 골라보세요</h1>
            <p className="t-control c-body">{product.name}를 등록했어요.</p>
          </header>
          <div className="cols-3 cols-3--wide">
            <SuggestedAction title="펀딩 문서 만들기" body="제품을 골라 리워드와 제작 계획을 작성해요." action="제품 선택으로 →" href={paths.docs} />
            <SuggestedAction title="SNS 글 작성" body="목적·말투·길이를 정하고 SNS 초안을 만들어요." action="SNS 초안 준비 →" href={paths.chatNew} />
            <SuggestedAction title="할 일 정리" body="준비할 일을 제안받고 확인한 뒤 등록해요." action="할 일 제안받기 →" href={paths.chatNew} />
          </div>
          <div className="row row--end">
            <Button href={paths.products}>제품 정보 보기</Button>
            <Button onClick={() => setOpen(true)}>AI 참고 자료</Button>
          </div>
        </div>
      </div>
      <form className="footer-composer" onSubmit={send}>
        <div className="container footer-composer__inner">
          <TextField id="ai-request" label="AI에게 물어보기" placeholder="제품을 어떻게 활용할지 물어보세요."
            value={message} onChange={(e) => setMessage(e.target.value)} />
          <Button type="submit" disabled={!message.trim()}>보내기</Button>
        </div>
      </form>
      {open && <ContextDialog onClose={() => setOpen(false)} />}
    </Shell>
  )
}
