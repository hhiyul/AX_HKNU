// 11 SNS 글 — 백엔드에 SNS 글 문서 양식이 아직 없어 안내만 한다.
// 초안은 AI 채팅에서 받을 수 있다.
import Shell from '../components/Shell.jsx'
import { Button, Page } from '../components/ui.jsx'
import { paths } from '../router.js'

function NotReady() {
  return (
    <Shell section="docs">
      <Page title="SNS 글 문서는 준비 중이에요" subtitle="지금은 AI 채팅에서 SNS 소개글 초안을 받아볼 수 있어요."
        actions={<Button href={paths.docs}>문서 목록</Button>}>
        <div className="notice notice--roomy">
          <p className="t-row-title">AI 채팅에서 초안 받기</p>
          <p className="t-control">"등록한 제품을 소개하는 SNS 글 초안을 써줘"처럼 물어보면, 프로젝트의 제품 정보를 참고해 초안을 만들어요.</p>
          <div className="btn-row"><Button tone="ink" href={paths.chatNew}>새 채팅 열기</Button></div>
        </div>
      </Page>
    </Shell>
  )
}

export function SnsSetup() {
  return <NotReady />
}

export function SnsEdit() {
  return <NotReady />
}
