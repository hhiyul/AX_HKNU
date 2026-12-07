// PRD-01 첫 제품 등록 전 · PRD-02 작성 중인 제품 · PRD-03 첫 제품 등록 후 · PRD-03A 운영·재고 보충 · 프로토타입 홈
import { useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, Modal, ModalHead } from '../components/ui.jsx'
import { brand, project } from '../data/sample.js'
import productPhoto from '../assets/img/product-bracelet.jpg'

function Brief({ label, value }) {
  return (
    <div className="col g8 grow">
      <p className="t-14r c-secondary">{label}</p>
      <p className="t-16r">{value}</p>
    </div>
  )
}

function RegistrationSummary({ product }) {
  return (
    <div className="card">
      <p className="t-16sb">프로젝트 등록 정보</p>
      <div className="row-top g24">
        <Brief label="브랜드" value={brand.name} />
        <Brief label="목표일" value="날짜 미정" />
      </div>
      <div className="row-top g24">
        <Brief label="연결 제품" value={product} />
        <Brief label="필요한 결과물" value="상세페이지 · SNS 글" />
      </div>
      <div className="row-top g24">
        <Brief label="시작 방법" value="프로젝트 홈에서 선택" />
        <Brief label="목표" value="첫 펀딩 공개와 SNS 홍보 콘텐츠 준비" />
      </div>
    </div>
  )
}

/* AX / HF / Summary · 제목 한 줄 형태 */
function SummaryMetrics({ values = [0, 0, 0] }) {
  const items = [
    [`오늘 판매량 ${values[0]}개`, '오늘 날짜로 기록한 판매량'],
    [`누적 판매량 ${values[1]}개`, '현재까지 판매한 수량'],
    [`현재 재고 ${values[2]}개`, '현재 보유한 수량'],
  ]
  return (
    <div className="row g16">
      {items.map(([t, b]) => (
        <div key={t} className="metric">
          <p className="t-18sb">{t}</p>
          <p className="t-14r">{b}</p>
        </div>
      ))}
    </div>
  )
}

/* 숫자를 크게 보여주는 지표 */
function NumberMetrics({ items }) {
  return (
    <div className="row g16">
      {items.map(([t, n, b]) => (
        <div key={t} className="metric">
          <p className="t-16-title">{t}</p>
          <p className="t-24sb">{n}</p>
          <p className="t-13r">{b}</p>
        </div>
      ))}
    </div>
  )
}

function Section({ title, children, style }) {
  return (
    <section className="col g24 grow" style={style}>
      <p className="t-16sb">{title}</p>
      {children}
    </section>
  )
}

function TaskEmpty({ withAction }) {
  return (
    <div className="card card--r8" style={{ height: 232, justifyContent: 'center' }}>
      {withAction ? (
        <>
          <p className="t-14r">아직 등록한 할 일이 없어요.</p>
          <p className="t-16r">등록한 제품을 참고해 필요한 일을 정리해보세요.</p>
          <div>
            <Button variant="secondary" onClick={() => go('/chat/new')}>
              AI에서 할 일 정리
            </Button>
          </div>
        </>
      ) : (
        <>
          <p className="t-16sb">아직 등록한 할 일이 없어요.</p>
          <p className="t-14r">AI와 정리한 할 일을 확인하고 등록할 수 있어요.</p>
        </>
      )}
    </div>
  )
}

function Purposes({ big, empty = '연결된 문서·할 일이 없어요.' }) {
  return (
    <>
      {['펀딩', 'SNS 홍보'].map((p) => (
        <div key={p} className="card card--r8">
          <div className="row g16">
            <p className={`grow ${big ? 't-18sb' : 't-16sb'}`}>{p}</p>
            <p className="t-14r" style={{ width: 80 }}>
              시작 전
            </p>
          </div>
          <p className="t-14r">{empty}</p>
        </div>
      ))}
    </>
  )
}

function TasksAndPurposes({ withAction, big, empty }) {
  return (
    <div className="row-top g32" style={{ height: 280 }}>
      <Section title="오늘과 기한 지난 할 일">
        <TaskEmpty withAction={withAction} />
      </Section>
      <Section title="목적별 준비 상태">
        <Purposes big={big} empty={empty} />
      </Section>
    </div>
  )
}

function MemoBoard() {
  const [memos, setMemos] = useState([])
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const save = () => {
    if (draft.trim()) setMemos((m) => [draft.trim(), ...m])
    setDraft('')
    setOpen(false)
  }
  return (
    <Section title="메모 보드">
      <div className="col g8">
        <p className="t-14m">메모</p>
        {memos.length === 0 ? (
          <div className="memo-input">메모를 남겨보세요.</div>
        ) : (
          memos.map((m, i) => (
            <div key={i} className="memo-input">
              {m}
            </div>
          ))
        )}
      </div>
      <div>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          메모 추가
        </Button>
      </div>
      {open && (
        <Modal radius={12} onClose={() => setOpen(false)}>
          <ModalHead title="메모 추가" onClose={() => setOpen(false)}>
            이 프로젝트에서 다시 확인할 내용을 남겨주세요.
          </ModalHead>
          <div className="col g8">
            <p className="t-14m">메모</p>
            <input className="memo-input" autoFocus placeholder="메모를 남겨보세요." value={draft} onChange={(e) => setDraft(e.target.value)} />
          </div>
          <div className="row g16" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button onClick={save}>메모 저장</Button>
          </div>
        </Modal>
      )}
    </Section>
  )
}

function RecentAndMemo({ recent }) {
  return (
    <div className="row-top g32">
      <Section title="최근 작업">{recent}</Section>
      <MemoBoard />
    </div>
  )
}

function InventoryEmpty({ children }) {
  return (
    <Section title="제품별 판매·재고 현황">
      <div className="card card--r8">
        <p className="t-14r">{children}</p>
      </div>
    </Section>
  )
}

function ProductStockTable() {
  const rows = [
    ['칠보 컬러 팔찌', '컬러·크기별 옵션 · 기본 판매가 30,000원', '0개', '20개', '80개', '등록 완료', 'bracelet'],
    ['칠보 미니 참', '단일 옵션 · 보충 기준 5개', '0개', '7개', '3개', '보충 필요', 'charm'],
  ]
  return (
    <Section title="제품별 판매·재고 현황">
      <div className="col">
        <div className="table-row t-14r">
          <p className="grow">제품</p>
          <p style={{ width: 104 }}>오늘 판매량</p>
          <p style={{ width: 120 }}>누적 판매량</p>
          <p style={{ width: 104 }}>현재 재고</p>
          <p style={{ width: 120 }}>상태</p>
          <p style={{ width: 104 }} />
        </div>
        {rows.map(([name, desc, today, total, stock, status, id]) => (
          <div key={name} className="table-row table-row--line" style={{ height: 88 }}>
            <div className="col g8 grow">
              <p className="t-18sb">{name}</p>
              <p className="t-14r">{desc}</p>
            </div>
            <p className="t-16r" style={{ width: 104 }}>
              {today}
            </p>
            <p className="t-16r" style={{ width: 120 }}>
              {total}
            </p>
            <p className="t-16r" style={{ width: 104 }}>
              {stock}
            </p>
            <div className="row jcenter" style={{ width: 120 }}>
              <span className="badge">{status}</span>
            </div>
            <Button variant="secondary" size="sm" style={{ width: 96 }} onClick={() => go(`/products/${id}`)}>
              제품 정보
            </Button>
          </div>
        ))}
      </div>
    </Section>
  )
}

const HEAD_SUB = `목표 · ${project.goal}  /  목표일 · ${project.dueDate}`

/* PRD-01 */
function HomeEmpty() {
  return (
    <Page title={project.name} sub={HEAD_SUB}>
      <RegistrationSummary product="아직 연결한 제품 없음" />
      <div className="card card--r8">
        <p className="t-16sb">첫 제품의 사진과 정보부터 준비해요</p>
        <p className="t-14r">브랜드 정보는 이미 연결되어 있어요. 제품을 등록하면 선택한 상세페이지와 SNS 글을 준비할 수 있어요.</p>
        <div>
          <Button onClick={() => go('/products/new/1')}>첫 제품 등록하기</Button>
        </div>
      </div>
      <SummaryMetrics />
      <TasksAndPurposes />
      <InventoryEmpty>제품을 등록하면 오늘 판매량·누적 판매량·재고가 여기에 보여요.</InventoryEmpty>
      <RecentAndMemo
        recent={
          <div className="card card--r8" style={{ height: 141, justifyContent: 'center' }}>
            <p className="t-14r">아직 작업 기록이 없어요.</p>
          </div>
        }
      />
    </Page>
  )
}

/* PRD-02 */
function HomeDraft() {
  return (
    <Page title={project.name} sub={HEAD_SUB}>
      <RegistrationSummary product="칠보 컬러 팔찌 · 작성 중" />
      <div className="card card--r8">
        <p className="t-16sb">작성 중인 제품을 이어서 완성해요</p>
        <p className="t-14r">
          칠보 컬러 팔찌 · 기본 정보 입력 완료
          <br />
          옵션·가격부터 이어서 입력할 수 있어요.
        </p>
        <div className="row g16">
          <Button onClick={() => go('/products/new/2')}>이어서 입력</Button>
          <p className="t-14r grow">작성 중 · 저장됨</p>
        </div>
      </div>
      <SummaryMetrics />
      <TasksAndPurposes />
      <InventoryEmpty>제품 등록을 완료하면 오늘 판매량·누적 판매량·재고를 확인할 수 있어요.</InventoryEmpty>
      <RecentAndMemo
        recent={
          <div className="card card--r8" style={{ height: 141, justifyContent: 'center' }}>
            <p className="t-14r">칠보 컬러 팔찌 · 작성 중</p>
            <div>
              <Button variant="secondary" onClick={() => go('/products/new/2')}>
                이어서 입력
              </Button>
            </div>
          </div>
        }
      />
    </Page>
  )
}

function RecentProduct() {
  return (
    <div className="card card--r8">
      <p className="t-16sb">칠보 컬러 팔찌</p>
      <p className="t-14r">제품 등록 완료</p>
      <div>
        <Button variant="secondary" onClick={() => go('/chat')}>
          AI 제안 이어보기
        </Button>
      </div>
    </div>
  )
}

/* PRD-03 */
function HomeRegistered() {
  return (
    <Page title={project.name} sub={HEAD_SUB}>
      <RegistrationSummary product="칠보 컬러 팔찌 · 등록 완료" />
      <button type="button" className="record-row record-row--flat" onClick={() => go('/docs/new/funding')}>
        <span className="grow t-14m">상세페이지 초안 작성</span>
        <span className="t-14r" style={{ width: 200 }}>
          연결한 제품의 사진·소개를 활용해요.
        </span>
        <span className="t-14r" style={{ width: 160 }}>
          첫 문서 준비
        </span>
        <span className="t-14r right" style={{ width: 80 }}>
          시작하기
        </span>
      </button>
      <NumberMetrics
        items={[
          ['오늘 판매량', '0개', '오늘 날짜의 판매 기록'],
          ['누적 판매량', '20개', '등록 완료 제품 합계'],
          ['현재 재고', '80개', '옵션별 재고 합계'],
        ]}
      />
      <TasksAndPurposes withAction big empty="연결된 문서·할 일 없음" />
      <Section title="제품별 판매·재고 현황">
        <div className="card card--r8">
          <div className="row g16">
            <div className="col g8 grow">
              <img className="photo-tile" src={productPhoto} alt="칠보 컬러 팔찌" />
              <p className="t-14r">칠보 컬러 팔찌</p>
            </div>
            <div className="col g8 grow t-14r">
              <p className="t-14m">칠보 컬러 팔찌</p>
              <p>레드·블루 / S·M · 옵션 4개</p>
              <p>오늘 판매량 0개 · 누적 판매량 20개 · 현재 재고 80개 · 제작 수량 100개</p>
            </div>
            <Button variant="secondary" onClick={() => go('/products/bracelet')}>
              제품 정보
            </Button>
          </div>
        </div>
      </Section>
      <RecentAndMemo recent={<RecentProduct />} />
    </Page>
  )
}

/* PRD-03A */
function HomeOperating() {
  return (
    <Page title="첫 펀딩 공개와 SNS 홍보 준비" sub="목적 · 펀딩 · SNS 홍보">
      <NumberMetrics
        items={[
          ['오늘 판매량', '0개', '등록 완료 제품 합계'],
          ['누적 판매량', '27개', '팔찌 20 + 미니 참 7'],
          ['현재 재고', '83개', '팔찌 80 + 미니 참 3'],
        ]}
      />
      <div className="card card--r8" style={{ padding: '16px 24px', gap: 8 }}>
        <p className="t-18sb">재고 보충이 필요한 제품 1개</p>
        <p className="t-16r">칠보 미니 참 · 현재 재고 3개 / 보충 기준 5개</p>
      </div>
      <TasksAndPurposes withAction big empty="연결된 문서·할 일 없음" />
      <ProductStockTable />
      <RecentAndMemo recent={<RecentProduct />} />
      <div className="card card--r8">
        <p className="t-18sb">작성 중인 제품을 이어서 입력하세요</p>
        <p className="t-14r">새 컬러 팔찌 · 옵션·가격 작성 중 · 등록 완료 전에는 문서에서 선택할 수 없습니다.</p>
        <div>
          <Button variant="secondary" onClick={() => go('/products/new/2')}>
            이어서 입력
          </Button>
        </div>
      </div>
    </Page>
  )
}

/* 프로토타입 / 프로젝트 홈 */
function HomePrototype() {
  return (
    <Page title="첫 펀딩 공개와 SNS 홍보 준비" sub="목적 · 펀딩 · SNS 홍보">
      <SummaryMetrics />
      <div className="card card--r8">
        <p className="t-16sb">첫 제품을 등록해보세요</p>
        <p className="t-14r">제품의 사진과 정보를 기록하면, AI와 함께 펀딩 문서나 SNS 글로 활용할 수 있어요.</p>
        <div>
          <Button onClick={() => go('/products/new/1')}>첫 제품 등록</Button>
        </div>
      </div>
      <TasksAndPurposes />
      <InventoryEmpty>제품을 등록하면 오늘 판매량·누적 판매량·재고가 여기에 보여요.</InventoryEmpty>
      <RecentAndMemo
        recent={
          <div className="card card--r8" style={{ height: 141, justifyContent: 'center' }}>
            <p className="t-14r">아직 작업 기록이 없어요.</p>
          </div>
        }
      />
    </Page>
  )
}

const STATES = {
  empty: HomeEmpty,
  draft: HomeDraft,
  registered: HomeRegistered,
  operating: HomeOperating,
  prototype: HomePrototype,
}

/* /home?state=empty|draft|registered|operating|prototype */
export default function ProjectHome({ query }) {
  const View = STATES[query.state] || HomeRegistered
  return (
    <AppShell scope="project" active="home">
      <View />
    </AppShell>
  )
}
