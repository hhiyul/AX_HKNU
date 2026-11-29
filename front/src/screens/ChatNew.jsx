// AI-03 새 대화
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Card, Section, SuggestedAction } from '../components/ui.jsx'
import { paths } from '../router.js'

export default function ChatNew() {
  const [message, setMessage] = useState('')
  const send = (e) => {
    e.preventDefault()
    if (!message.trim()) return
    setMessage('')
  }
  // 한글 조합 중 Enter는 전송하지 않는다.
  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e)
  }

  return (
    <Shell sidebar="chat">
      <div className="conversation-header container">
        <p className="conversation-header__title">새 대화</p>
        <Button>참고 정보</Button>
      </div>
      <div className="viewport">
        <div className="container conversation-stream">
          <Card muted>
            <h1 className="t-page">기록을 찾거나, 다음 작업을 정리해보세요.</h1>
            <p className="t-control">현재 프로젝트의 제품·문서·참고 자료를 바탕으로 대화를 시작할 수 있어요.</p>
          </Card>
          <Section title="바로 시작하기">
            <div className="cols-3">
              <SuggestedAction title="기록 찾기" body="거래처·견적서·이전 대화에서 필요한 정보를 찾아요." action="기록 찾아보기" />
              <SuggestedAction title="문서 만들기" body="제품을 골라 펀딩 문서와 사업계획서를 작성해요." action="문서 선택" href={paths.docs} />
              <SuggestedAction title="할 일 정리" body="준비할 일을 제안받고 확인 후 등록해요." action="할 일 이야기하기" />
            </div>
          </Section>
        </div>
      </div>
      <div className="composer-dock container">
        <form className="composer" onSubmit={send}>
          <textarea className="composer__input" rows={1} aria-label="메시지"
            placeholder="이 프로젝트에서 찾거나 준비할 내용을 적어주세요."
            value={message} onChange={(e) => setMessage(e.target.value)} onKeyDown={onKeyDown} />
          <div className="composer__actions">
            <Button variant="ghost">참고 범위</Button>
            <p className="composer__scope">현재 프로젝트 + 브랜드 공통</p>
            <button type="submit" className="btn btn--primary" disabled={!message.trim()}>보내기</button>
          </div>
        </form>
        <p className="t-caption">AI 제안은 내용을 확인한 뒤 문서·할 일에 반영해주세요.</p>
      </div>
    </Shell>
  )
}
