// HF-AI-03 새 대화 — 첫 메시지를 보내면 대화를 만들고 답변 생성을 시작한다.
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, SuggestedAction, Toast } from '../components/ui.jsx'
import { paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'
import { Composer, ContextDialog, startConversation } from './Conversation.jsx'

export default function ChatNew() {
  const { project } = useWorkspace()
  const [busy, setBusy] = useState(false)
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState('')
  const send = async (text, assets = []) => {
    setBusy(true)
    try {
      await startConversation(project.id, text, assets)
      return true
    } catch (err) {
      setBusy(false)
      setToast(err.message)
      return false
    }
  }
  return (
    <Shell section="chat">
      <header className="conversation-header container">
        <h1 className="t-chat-title conversation-header__title">새 대화</h1>
        <div className="btn-row btn-row--tight">
          <Button href={paths.conversations}>지난 대화</Button>
          <Button href={paths.chatNew}>＋ 새 대화</Button>
        </div>
      </header>
      <div className="viewport">
        <div className="container conversation-stream">
          <p className="t-prompt">무엇을 도와드릴까요?</p>
          <div className="cols-3">
            <SuggestedAction title="기록 찾기" body="거래처·견적서·이전 대화에서 필요한 정보를 찾아요."
              action="기록 찾아보기 →" onClick={() => !busy && send('이 프로젝트의 거래처와 참고 기록을 정리해서 보여줘.')} />
            <SuggestedAction title="문서 만들기" body="제품을 골라 펀딩 문서와 사업계획서를 작성해요." action="문서 선택 →" href={`${paths.docs}?dialog=new`} />
            <SuggestedAction title="할 일 정리" body="준비할 일을 제안받고 확인 후 등록해요."
              action="할 일 이야기하기 →" onClick={() => !busy && send('이 프로젝트에서 준비할 일을 할 일 후보로 제안해줘.')} />
          </div>
        </div>
      </div>
      <Composer placeholder="이 프로젝트에서 찾거나 준비할 내용을 적어주세요." busy={busy} onSend={send} onScope={() => setOpen(true)} />
      {open && <ContextDialog onClose={() => setOpen(false)} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}
