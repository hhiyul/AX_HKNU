// PRD-01 · PRD-02 · PRD-03 프로젝트 홈
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import {
  Button, Card, InfoCard, MetricCard, PageHeading, PhotoPlaceholder, Section, StatusCard, TextField,
} from '../components/ui.jsx'
import { draftProduct, product, project } from '../data/sample.js'
import { paths } from '../router.js'

// state: 'empty'(첫 제품 등록 전) | 'draft'(작성 중 제품) | 'registered'(등록 후)
export default function ProjectHome({ state = 'registered' }) {
  const registered = state === 'registered'
  const [memo, setMemo] = useState('')

  return (
    <Shell section="home" showHistory={registered}>
      <PageHeading title={project.title} subtitle={`목적 · ${project.purposes.join(' · ')}`} />
      <div className="viewport">
        <div className="container stack-32">
          {registered ? (
            <div className="cols-3">
              <MetricCard label="오늘 판매량" value={`${product.todaySold}개`} note="오늘 날짜의 판매 기록" />
              <MetricCard label="누적 판매량" value={`${product.totalSold}개`} note="등록 완료 제품 합계" />
              <MetricCard label="현재 재고" value={`${product.stock}개`} note="옵션별 재고 합계" />
            </div>
          ) : (
            <div className="cols-3">
              <InfoCard title="오늘 판매량 0개" body="오늘 날짜로 기록한 판매량" />
              <InfoCard title="누적 판매량 0개" body="현재까지 판매한 수량" />
              <InfoCard title="현재 재고 0개" body="현재 보유한 수량" />
            </div>
          )}

          {state === 'empty' && (
            <Card muted>
              <h2 className="t-section">첫 제품을 등록해보세요</h2>
              <p className="t-control">제품의 사진과 정보를 기록하면, AI와 함께 펀딩 문서나 SNS 글로 활용할 수 있어요.</p>
              <div className="btn-row">
                <Button variant="primary" href={paths.products}>첫 제품 등록</Button>
              </div>
            </Card>
          )}

          {state === 'draft' && (
            <Card muted>
              <h2 className="t-section">작성 중인 제품을 이어서 등록하세요</h2>
              <p className="t-control">
                {draftProduct.name} · {draftProduct.progress}<br />{draftProduct.next}
              </p>
              <div className="btn-row">
                <Button variant="primary" href={paths.products}>이어서 입력</Button>
                <p className="t-ui">작성 중 · 저장됨</p>
              </div>
            </Card>
          )}

          <div className="cols-2">
            <Section title="오늘과 기한 지난 할 일">
              <Card>
                <p className="t-row-title">아직 등록한 할 일이 없어요.</p>
                {registered ? (
                  <>
                    <p className="t-control">등록한 제품을 참고해 필요한 일을 정리해보세요.</p>
                    <div className="btn-row"><Button href={paths.chat}>AI에서 할 일 정리</Button></div>
                  </>
                ) : (
                  <p className="t-control">AI와 정리한 할 일을 확인하고 등록할 수 있어요.</p>
                )}
              </Card>
            </Section>
            <Section title="목적별 준비 상태">
              {project.purposes.map((p) => (
                <StatusCard key={p} title={p} state="시작 전"
                  body={registered ? '연결된 문서·할 일 없음' : '연결된 문서·할 일이 없어요.'} />
              ))}
            </Section>
          </div>

          <Section title="제품별 판매·재고 현황">
            <Card>
              {registered ? (
                <div className="product-row">
                  <PhotoPlaceholder label={product.name} width={160} />
                  <div className="product-row__summary">
                    <p className="t-row-title">{product.name}</p>
                    <p className="t-ui">{product.optionSummary}</p>
                    <p className="t-control">
                      오늘 판매량 {product.todaySold}개 · 누적 판매량 {product.totalSold}개 · 현재 재고 {product.stock}개 · 제작 수량 {product.produced}개
                    </p>
                  </div>
                  <Button href={paths.products}>제품 정보</Button>
                </div>
              ) : (
                <p className="t-control">
                  {state === 'draft'
                    ? '제품 등록을 완료하면 오늘 판매량·누적 판매량·재고를 확인할 수 있어요.'
                    : '제품을 등록하면 오늘 판매량·누적 판매량·재고가 여기에 보여요.'}
                </p>
              )}
            </Card>
          </Section>

          <div className="cols-2">
            <Section title="최근 작업">
              <Card>
                {state === 'empty' && <p className="t-control">아직 작업 기록이 없어요.</p>}
                {state === 'draft' && (
                  <>
                    <p className="t-control">{draftProduct.name} · 작성 중</p>
                    <div className="btn-row"><Button href={paths.products}>이어서 입력</Button></div>
                  </>
                )}
                {registered && (
                  <>
                    <p className="t-row-title">{product.name}</p>
                    <p className="t-ui">제품 등록 완료</p>
                    <div className="btn-row"><Button href={paths.chat}>AI 제안 이어보기</Button></div>
                  </>
                )}
              </Card>
            </Section>
            <Section title="메모 보드">
              <TextField id="home-memo" label="메모" placeholder="메모를 남겨보세요." help="홈의 메모 보드에 보관해요."
                value={memo} onChange={(e) => setMemo(e.target.value)} />
              <div className="btn-row"><Button disabled={!memo.trim()}>메모 추가</Button></div>
            </Section>
          </div>
        </div>
      </div>
    </Shell>
  )
}
