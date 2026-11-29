// AI-01 AI 채팅 · 첫 제안
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Card, PageHeading, PhotoPlaceholder, Section, SuggestedAction, TextField } from '../components/ui.jsx'
import { brand, product } from '../data/sample.js'
import { paths } from '../router.js'

export default function ChatStart() {
  const [message, setMessage] = useState('')

  return (
    <Shell sidebar="chat" activeConversation="c1">
      <PageHeading title={`${product.name}로 다음 작업을 시작해보세요`}
        subtitle="제품 등록 완료 · 프로젝트 목적에 맞는 작업을 골라보세요." />
      <div className="viewport">
        <div className="container stack-32">
          <div className="row">
            <p className="t-ui" style={{ flex: 1 }}>기본 참고 · {brand.name} 브랜드 정보 + 현재 프로젝트의 모든 정보</p>
            <Button>참고 정보 보기</Button>
          </div>

          <Card muted>
            <div className="product-summary">
              <PhotoPlaceholder label={product.name} width={192} />
              <div className="product-summary__facts">
                <h2 className="t-section">{product.name}</h2>
                <p className="t-control">
                  {product.facts.map((f, i) => <span key={f}>{i > 0 && <br />}{f}</span>)}
                </p>
                <Button href={paths.products}>제품 정보 보기</Button>
              </div>
            </div>
          </Card>

          <Section title="이 제품으로 할 수 있는 작업">
            <div className="cols-3 cols-3--wide">
              <SuggestedAction title="펀딩 문서 만들기" body="활용할 제품을 선택하고 리워드와 제작 계획을 작성해요." href={paths.docs} />
              <SuggestedAction title="SNS 글 작성" body="글의 목적·말투·길이를 정하고 소개글 초안을 만들어요." />
              <SuggestedAction title="할 일 정리" body="프로젝트 준비에 필요한 일을 제안받고 확인해 등록해요." />
            </div>
          </Section>
        </div>
      </div>
      <div className="footer-composer">
        <form className="footer-composer__inner container" onSubmit={(e) => { e.preventDefault(); setMessage('') }}>
          <TextField id="ai-request" label="AI에게 요청하기" placeholder="제품을 어떻게 활용할지 물어보세요."
            value={message} onChange={(e) => setMessage(e.target.value)} />
          <button type="submit" className="btn" disabled={!message.trim()}>보내기</button>
        </form>
      </div>
    </Shell>
  )
}
