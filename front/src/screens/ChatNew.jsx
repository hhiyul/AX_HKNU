// HF-AI-03 새 대화
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, SuggestedAction } from '../components/ui.jsx'
import { go, paths } from '../router.js'

export default function ChatNew() {
  const [message, setMessage] = useState('')

  const send = (e) => {
    e?.preventDefault()
    if (!message.trim()) return
    go(`${paths.conversation('c1')}?s=generating`)
  }

  // Enter로 보내고, Shift+Enter는 줄바꿈. 한글 조합 중에는 보내지 않는다.
  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e)
  }

  return (
    <Shell section="chat">
      <header className="conversation-header container">
        <h1 className="t-chat-title conversation-header__title">새 채팅</h1>
      </header>
      <div className="viewport">
        <div className="container conversation-stream">
          <p className="t-prompt">무엇을 도와드릴까요?</p>
          <div className="cols-3">
            <SuggestedAction title="기록 찾기" body="거래처·견적서·이전 대화에서 필요한 정보를 찾아요." action="기록 찾아보기 →" />
            <SuggestedAction title="문서 만들기" body="제품을 골라 펀딩 문서와 사업계획서를 작성해요." action="문서 선택 →" href={paths.docs} />
            <SuggestedAction title="할 일 정리" body="준비할 일을 제안받고 확인 후 등록해요." action="할 일 이야기하기 →" />
          </div>
        </div>
      </div>
      <form className="container composer-dock" onSubmit={send}>
        <div className="composer">
          <label className="visually-hidden" htmlFor="chat-message">메시지</label>
          <textarea id="chat-message" className="composer__input" rows={1}
            placeholder="이 프로젝트에서 찾거나 준비할 내용을 적어주세요."
            value={message} onChange={(e) => setMessage(e.target.value)} onKeyDown={onKeyDown} />
          <div className="composer__actions">
            <Button tone="ghost">참고 범위</Button>
            <p className="composer__scope">이 프로젝트의 자료와 브랜드 정보</p>
            <Button tone="ink" type="submit" disabled={!message.trim()}>보내기</Button>
          </div>
        </div>
      </form>
    </Shell>
  )
}
