// DOC-02~05 제품·흐름 선택 · DOC-06/06S/07/08/09 펀딩 작성 · DOC-10~12 사업계획서 작성
// 레이아웃: 본문 열 1216 (고정 헤더 199 + 독립 스크롤) + 오른쪽 AI 패널 400
import { useRef, useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, FormField, Toast } from '../components/ui.jsx'
import { project } from '../data/sample.js'
import { DOCS } from './Docs.jsx'
import { CompareDialog, ImageEditDialog } from './DocReview.jsx'
import productPhoto from '../assets/img/product-bracelet.jpg'

/* ── DOC-02 · 03 · 04 · 05 제품·흐름 선택 ── */
const PICK_PRODUCTS = [
  { id: 'bracelet', name: '칠보 컬러 팔찌', desc: '등록 완료 · 레드·블루 / S·M\n기본 판매가 30,000원' },
  { id: 'necklace', name: '칠보 미니 목걸이', desc: '등록 완료 · 체인 45cm\n기본 판매가 50,000원' },
]

export function DocNew({ type }) {
  const [sel, setSel] = useState(['bracelet', 'necklace'])
  const toggle = (id) => setSel((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]))
  const plan = type === 'project-plan' || type === 'brand-plan'
  const label = type === 'brand-plan' ? '브랜드 사업계획서' : type === 'project-plan' ? '프로젝트 사업계획서' : '펀딩 상세페이지'
  const [toast, setToast] = useState(false)
  const start = (flow) => {
    if (sel.length === 0) return setToast(true)
    go(`/docs/edit/${type}${flow ? `?flow=${flow}` : ''}`)
  }
  return (
    <AppShell scope="project" active="docs">
      <Page
        title={plan ? '사업계획서에 담을 제품을 선택하세요' : '제품과 소개 흐름을 선택하세요'}
        sub={`${label} · 제품 ${sel.length}개 선택됨`}
        footerSurface
        footer={
          <>
            <p className="t-14r grow">{plan ? '선택한 제품의 정보로 초안을 만들어요. 제품은 작성 중에도 바꿀 수 있어요.' : '두 흐름 모두 같은 제품 정보와 검토 기준을 사용해요.'}</p>
            {plan ? (
              <Button onClick={() => start()}>선택한 제품으로 시작</Button>
            ) : (
              <Button variant="secondary" onClick={() => go('/docs?dialog=new')}>
                양식 다시 선택
              </Button>
            )}
          </>
        }
      >
        <div className="row g16">
          <button type="button" className="chip" aria-pressed="true">
            {type === 'brand-plan' ? '브랜드 전체' : '현재 프로젝트'}
          </button>
          <Button variant="secondary">선택 범위 변경</Button>
        </div>
        <div className="row-top g16">
          {PICK_PRODUCTS.map((p) => (
            <label key={p.id} className="pick-card" aria-checked={sel.includes(p.id)}>
              <div className="row between">
                <p className="t-18sb">{p.name}</p>
                <input type="checkbox" className="checkbox" checked={sel.includes(p.id)} onChange={() => toggle(p.id)} />
              </div>
              <p className="t-16r pre">{p.desc}</p>
            </label>
          ))}
        </div>
        {!plan && (
          <section className="col g16">
            <p className="t-24sb">어떤 흐름으로 소개할까요?</p>
            <p className="t-14r">같은 제품 정보를 가져와 글과 사진의 순서를 다르게 구성해요. 작성한 내용은 유지하고 나중에 바꿀 수 있어요.</p>
            <div className="row-top g16">
              {[
                ['제품 중심', '사진과 특징부터 보여주고, 규격과 옵션을 명확하게 안내해요.', '대표 사진 → 특징·사용 → 규격·옵션 → 제작자 이야기', '제품 중심으로 시작', 'product'],
                ['스토리 중심', '만들게 된 배경과 작가의 과정으로 시작해, 제품의 가치를 전해요.', '만든 배경 → 작가·과정 → 제품 가치 → 옵션·배송', '스토리 중심으로 시작', 'story'],
              ].map(([t, d, f, a, flow]) => (
                <div key={t} className="card grow" style={{ padding: 16, gap: 12 }}>
                  <p className="t-16sb">{t}</p>
                  <p className="t-14r">{d}</p>
                  <p className="t-13r c-secondary">{f}</p>
                  <div>
                    <Button size="sm" onClick={() => start(flow)}>
                      {a}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
        <section className="col g16">
          <p className="t-16sb">작성 중인 제품</p>
          <div className="pick-card pick-card--disabled">
            <div className="row between">
              <p className="t-18sb">칠보 브로치</p>
              <input type="checkbox" className="checkbox" disabled />
            </div>
            <p className="t-16r">가격·소재 정보 입력 중</p>
            <p className="t-13r c-placeholder">입력 완료 후 선택 가능</p>
          </div>
        </section>
        <div className="card">
          <p className="t-18sb">기록된 사실부터 가져와요.</p>
          <p className="t-14r">제품명·소재·규격·가격·사진은 해당 항목에 채워요. 설명 글은 직접 쓰거나 오른쪽 AI 도움으로 작성할 수 있어요.</p>
        </div>
      </Page>
      {toast && <Toast onDone={() => setToast(false)}>사용할 제품을 하나 이상 선택해주세요.</Toast>}
    </AppShell>
  )
}

/* ── 작성 항목 ── */
function SectionCard({ id, title, desc, children, refs }) {
  const [toast, setToast] = useState(false)
  return (
    <section id={id} className="doc-section">
      <p className="t-18sb" style={{ fontSize: 18 }}>
        {title}
      </p>
      {desc && <p className="t-14r">{desc}</p>}
      {children}
      {refs && <p className="t-13r">{refs}</p>}
      <div className="row g16">
        <p className="t-13r grow">직접 검토 필요</p>
        <Button variant="text" size="sm" onClick={() => setToast(true)}>
          항목 저장
        </Button>
        <Button variant="text" size="sm">
          AI 도움
        </Button>
      </div>
      {toast && <Toast onDone={() => setToast(false)}>문서에 저장했어요.</Toast>}
    </section>
  )
}

function CellRow({ label, cells }) {
  return (
    <div className="doc-table__row">
      <p className="t-16r grow">{label}</p>
      {cells.map(([v, w], i) => (
        <input key={i} className="cell-input" style={{ width: w, background: 'var(--ax-bg-surface)' }} defaultValue={v} />
      ))}
    </div>
  )
}

function DocTable({ head, rows }) {
  return (
    <div className="col">
      <div className="row g16 t-14r" style={{ height: 64, padding: '0 16px' }}>
        <p className="grow">{head[0]}</p>
        {head.slice(1).map(([h, w]) => (
          <p key={h} style={{ width: w }}>
            {h}
          </p>
        ))}
      </div>
      {rows.map(([label, ...cells]) => (
        <CellRow key={label} label={label} cells={cells} />
      ))}
    </div>
  )
}

const FUNDING_TABS = ['사진', '제품 소개', '특징·규격', '옵션·리워드', '제작자 이야기', '예산', '제작·배송', '안내']

function FundingSections({ story, open }) {
  const [desc, setDesc] = useState('칠보 장식의 색과 은 체인의 형태를 보여주는 대표 사진이에요.')
  const [selected, setSelected] = useState(0)
  const photo = (
    <SectionCard id="sec-0" title="대표 이미지와 사용 장면" desc="대표 컷과 디테일을 확인하세요. 착용·사용 사진을 추가하면 크기와 사용 모습을 더 잘 전할 수 있어요.">
      <div className="row-top g12">
        {['대표 이미지', '상세 이미지'].map((c, i) => (
          <button key={c} type="button" className={`doc-photo ${selected === i ? 'is-selected' : ''}`} onClick={() => setSelected(i)}>
            <img src={productPhoto} alt={c} />
            <span className="t-14r">{selected === i ? `${c} · 선택됨` : c}</span>
          </button>
        ))}
      </div>
      <div className="row g8">
        <Button variant="secondary" className="btn--regular" onClick={() => open('image')}>
          이미지 추가
        </Button>
        <Button variant="secondary" className="btn--regular" onClick={() => open('image')}>
          선택 이미지 편집
        </Button>
        <Button variant="secondary" className="btn--regular">
          선택 이미지 제외
        </Button>
      </div>
      <FormField label="이미지 설명(필수)" value={desc} onChange={setDesc} />
    </SectionCard>
  )
  const intro = (
    <SectionCard id="sec-1" title="한눈에 보는 제품" desc="선택한 제품의 사실을 바탕으로, 무엇이고 어떤 점이 좋은지 한눈에 소개하세요.">
      <p className="t-16sb">칠보 컬러 팔찌 · 칠보 미니 목걸이</p>
      <p className="t-16r">소재: 칠보 장식·은 체인 / 팔찌: S 16cm·M 18cm / 목걸이: 체인 45cm</p>
      <FormField multiline label="제품 한 줄 소개(필수)" placeholder="프로젝트를 시작한 배경과 소개를 작성해주세요." hint="기록된 사실을 참고하되, 설명 글은 직접 확인해 작성해요." />
    </SectionCard>
  )
  const spec = (
    <SectionCard id="sec-2" title="제품 특징·소재·규격" desc="소재·크기·색·사용 장면을 구체적으로 적고 선택 기준을 정리하세요.">
      <FormField label="소재·규격(필수)" value="칠보 장식·은 체인 / 팔찌 S·M, 목걸이 45cm" />
      <FormField label="컬러·구성(필수)" value="레드·블루 / 팔찌·목걸이" />
      <FormField multiline label="제품의 특징과 사용 장면(필수)" value="직접 색을 입힌 칠보 장식으로 일상의 옷차림에 색을 더합니다." />
    </SectionCard>
  )
  const reward = (
    <SectionCard id="sec-3" title="F04 · 리워드 구성" desc="제품·옵션과 포함 개수를 조합하고 할인 후 펀딩 가격을 정하세요.">
      <FormField label="리워드명(필수)" value="팔찌 2개 + 목걸이 1개 세트" />
      <DocTable
        head={['제품·옵션', ['기본 판매가', 144], ['포함 수량', 96], ['기본가 합계', 144]]}
        rows={[
          ['팔찌 · 레드/S', ['30,000원', 144], ['2개', 96], ['60,000원', 144]],
          ['미니 목걸이 · 기본', ['50,000원', 144], ['1개', 96], ['50,000원', 144]],
        ]}
      />
      <div>
        <Button variant="secondary">구성 제품 추가</Button>
      </div>
      <div className="row-top g16">
        <FormField label="할인 방식" value="할인율" style={{ flex: 1 }} />
        <FormField label="할인율" value="10%" style={{ flex: 1 }} />
        <FormField label="제공 수량(필수)" value="30세트" style={{ flex: 1 }} />
      </div>
      <div className="card" style={{ gap: 12 }}>
        <p className="t-14r">기본가 합계 110,000원 − 할인 11,000원</p>
        <p className="t-18sb">최종 펀딩 가격 99,000원</p>
        <p className="t-13r">제품의 기본 판매가는 유지하고 이 리워드에만 적용해요.</p>
      </div>
      <div>
        <Button variant="secondary">리워드 추가</Button>
      </div>
    </SectionCard>
  )
  const maker = (
    <SectionCard id="sec-4" title="만든 사람과 제작 이야기" desc="제품을 이해한 뒤, 누가 왜 만들었는지 작업의 배경과 과정을 전해보세요.">
      <FormField multiline label="제작 의도와 배경(필수)" value="매일 사용할 수 있는 작은 장신구로 칠보의 색을 전하고 싶었습니다." />
      <FormField label="제작 과정(필수)" value="도안 → 채색·소성 → 체인 조립 → 검수·포장" />
    </SectionCard>
  )
  const budget = (
    <SectionCard id="sec-5" title="F05 · 프로젝트 예산" desc="예상 비용과 산출 근거를 항목별로 확인하세요." refs="참고 · 제품 원가 · 공방 견적서">
      <FormField label="펀딩 목표금액(필수)" value="5,000,000원" />
      <DocTable
        head={['비용 항목', ['산출 기준', 144], ['기준 단위', 96], ['예상 비용', 144]]}
        rows={[
          ['제품 제작비', ['제품 원가 합계', 144], ['1세트', 96], ['42,000원', 144]],
          ['포장재', ['박스·완충재', 144], ['1세트', 96], ['2,000원', 144]],
          ['배송비', ['출고 배송', 144], ['1세트', 96], ['4,000원', 144]],
        ]}
      />
      <FormField multiline label="산출 근거와 확인 내용(필수)" value="선택한 제품 원가와 견적 자료를 참고해 비용을 확인합니다." hint="예산은 실제 입출금 내역과 구분해요." />
    </SectionCard>
  )
  const delivery = (
    <SectionCard id="sec-6" title="F06 · 제작·배송 계획" desc="단계별 일정과 확인할 조건을 적고 실행할 일을 연결하세요." refs="참고 · 제작 기록 · 포장재 납기 기록">
      <DocTable
        head={['단계', ['담당·확인처', 144], ['예정일', 96], ['확정 여부', 144]]}
        rows={[
          ['제작', ['온결 공방', 144], ['12월 1일', 96], ['확정', 144]],
          ['검수', ['온결 공방', 144], ['12월 8일', 96], ['확정', 144]],
          ['포장·발송', ['협력 공방', 144], ['미정', 96], ['미확정', 144]],
        ]}
      />
      <FormField multiline label="제작·배송 조건(필수)" value="확인한 제작 수량과 발송 조건을 기록해주세요." hint="미확정 정보가 남으면 문서를 완료할 수 없어요." />
      <div>
        <Button variant="secondary" onClick={() => go('/docs/review/funding?tab=tasks')}>
          확인할 일을 할 일로 정리
        </Button>
      </div>
    </SectionCard>
  )
  const notice = (
    <SectionCard id="sec-7" title="F08 · 위험·후원자 안내" desc="변동 가능한 조건과 대응 방법을 확인하세요.">
      <FormField multiline label="확인한 위험과 대응(필수)" placeholder="제작·배송 과정에서 변동 가능한 조건과 대응 방법을 작성해주세요." hint="확인되지 않은 내용을 사실처럼 기재하지 않도록 검토해요." />
      <FormField multiline label="후원자 안내(필수)" placeholder="진행 상황과 변경 사항을 알릴 방법을 작성해주세요." />
    </SectionCard>
  )
  return story ? [maker, photo, intro, spec, reward, budget, delivery, notice] : [photo, intro, spec, reward, maker, budget, delivery, notice]
}

const PLAN_TABS = ['브랜드', '라인업', '시장·고객', '수익·비용', '실행 계획', '위험']

function PlanSections({ brandWide }) {
  return [
    <SectionCard key="p0" id="sec-0" title={brandWide ? '브랜드 소개와 방향' : '브랜드와 프로젝트 소개'} desc="저장한 브랜드 정보를 바탕으로 사업의 출발점을 정리하세요.">
      <FormField multiline label="브랜드 소개(필수)" value="직접 만든 칠보 장신구로 일상에 작은 색을 더하는 공방입니다." />
      <FormField multiline label="이번 사업의 목표(필수)" value={brandWide ? '칠보 장신구 라인업을 정리해 꾸준한 판매 채널을 만듭니다.' : '칠보 팔찌의 첫 펀딩 공개와 SNS 홍보 콘텐츠 준비를 마칩니다.'} />
    </SectionCard>,
    <SectionCard key="p1" id="sec-1" title="제품 라인업" desc="선택한 제품의 구성과 가격을 확인하세요.">
      <DocTable
        head={['제품', ['상태', 144], ['옵션', 96], ['기본 판매가', 144]]}
        rows={[
          ['칠보 컬러 팔찌', ['등록 완료', 144], ['4개', 96], ['30,000원', 144]],
          ['칠보 미니 목걸이', ['등록 완료', 144], ['1개', 96], ['50,000원', 144]],
        ]}
      />
    </SectionCard>,
    <SectionCard key="p2" id="sec-2" title="시장과 고객" desc="주요 고객과 판매 채널을 구체적으로 적어주세요.">
      <FormField label="주요 고객(필수)" value="일상에서 자신의 취향을 표현하는 장신구를 찾는 사람" />
      <FormField multiline label="판매 채널과 경쟁 상황" placeholder="판매할 채널과 비슷한 제품의 상황을 적어주세요." />
    </SectionCard>,
    <SectionCard key="p3" id="sec-3" title="수익·비용 가정" desc="판매 수량과 원가를 바탕으로 예상 수익을 확인하세요." refs="참고 · 제품 원가 · 공방 견적서">
      <DocTable
        head={['항목', ['기준', 144], ['수량', 96], ['금액', 144]]}
        rows={[
          ['예상 매출', ['판매가 × 수량', 144], ['100개', 96], ['3,000,000원', 144]],
          ['제작 원가', ['원가 × 수량', 144], ['100개', 96], ['1,200,000원', 144]],
          ['포장·배송', ['세트 기준', 144], ['100개', 96], ['600,000원', 144]],
        ]}
      />
      <FormField multiline label="가정의 근거(필수)" value="등록한 제품 원가와 견적 자료를 기준으로 계산했어요." hint="실제 입출금 내역은 정산 관리에서 확인해요." />
    </SectionCard>,
    <SectionCard key="p4" id="sec-4" title="실행 계획" desc="단계별 일정과 담당을 정리하세요.">
      <DocTable
        head={['단계', ['담당', 144], ['시작', 96], ['상태', 144]]}
        rows={[
          ['제작', ['온결 공방', 144], ['12월 1일', 96], ['확정', 144]],
          ['펀딩 공개', ['작가', 144], ['12월 15일', 96], ['예정', 144]],
        ]}
      />
    </SectionCard>,
    <SectionCard key="p5" id="sec-5" title="위험과 대응" desc="변동 가능한 조건과 대응 방법을 확인하세요.">
      <FormField multiline label="확인한 위험과 대응(필수)" placeholder="제작·판매 과정에서 변동 가능한 조건을 작성해주세요." />
    </SectionCard>,
  ]
}

/* ── 문서 AI 패널 ── */
function DocAiPanel({ section, open }) {
  const [msgs, setMsgs] = useState([
    { role: 'me', text: '선택한 항목의 문구를 다듬어줘.' },
    { role: 'ai', text: '칠보 소재와 제작 의도를 바탕으로 문구를 정리했어요. 수정안을 비교한 뒤 문서에 반영해주세요.', src: '참고 · 제품 정보·브랜드 소개' },
  ])
  const [draft, setDraft] = useState('')
  const send = () => {
    if (!draft.trim()) return
    setMsgs((m) => [...m, { role: 'me', text: draft }, { role: 'ai', text: '요청한 내용으로 수정안을 준비했어요. 비교한 뒤 반영해주세요.', src: '참고 · 제품 정보' }])
    setDraft('')
  }
  return (
    <aside className="doc-ai">
      <div className="col g16" style={{ padding: '32px 24px 16px' }}>
        <div className="row between">
          <p className="t-16sb">문서 AI</p>
          <Button variant="text" size="xs" className="btn--regular" onClick={() => go('/docs/library')}>
            참고 자료
          </Button>
        </div>
        <p className="t-13r c-secondary">{`선택 항목 · ${section}`}</p>
      </div>
      <div className="doc-ai__msgs scroll-y">
        {msgs.map((m, i) =>
          m.role === 'me' ? (
            <div key={i} className="row" style={{ justifyContent: 'flex-end' }}>
              <div className="bubble-q t-14r" style={{ padding: '12px 12px' }}>
                {m.text}
              </div>
            </div>
          ) : (
            <div key={i} className="col g8" style={{ padding: 12, background: 'var(--ax-bg-subtle)', borderRadius: 8 }}>
              <p className="t-14r">{m.text}</p>
              <p className="t-13r">{m.src}</p>
            </div>
          ),
        )}
        <div className="row g8">
          <Button size="sm" onClick={() => open('compare')}>
            수정안 비교
          </Button>
          <Button variant="secondary" size="sm" onClick={() => go('/docs/review/funding?tab=tasks')}>
            할 일로 정리
          </Button>
        </div>
      </div>
      <div className="row g8" style={{ padding: 16, borderTop: '1px solid var(--ax-border-subtle)' }}>
        <textarea className="doc-ai__input" placeholder="바꿀 내용을 입력하세요." value={draft} onChange={(e) => setDraft(e.target.value)} />
        <Button style={{ height: 48 }} onClick={send}>
          보내기
        </Button>
      </div>
    </aside>
  )
}

/* ── 문서 편집 화면 ── */
export function DocEditor({ id, query }) {
  const d = DOCS[id] || DOCS.funding
  const plan = id === 'project-plan' || id === 'brand-plan'
  const tabs = plan ? PLAN_TABS : FUNDING_TABS
  const [active, setActive] = useState(0)
  const scroller = useRef(null)
  const story = query.flow === 'story'
  const [dialog, setDialog] = useState(query.dialog || null)
  const [toast, setToast] = useState(null)
  const sections = plan ? PlanSections({ brandWide: id === 'brand-plan' }) : FundingSections({ story, open: setDialog })
  const finish = (msg) => {
    setDialog(null)
    setToast(msg)
  }
  const overlay =
    dialog === 'compare' ? (
      <CompareDialog onClose={() => setDialog(null)} onApply={() => finish('문서에 저장했어요.')} />
    ) : dialog === 'image' ? (
      <ImageEditDialog onClose={() => setDialog(null)} onApply={() => finish('문서에 저장했어요.')} />
    ) : null
  const jump = (i) => {
    setActive(i)
    const el = scroller.current?.querySelector(`#sec-${i}`)
    if (el) scroller.current.scrollTo({ top: el.offsetTop - 32, behavior: 'smooth' })
  }
  const onScroll = () => {
    const box = scroller.current
    if (!box) return
    let cur = 0
    box.querySelectorAll('.doc-section').forEach((el, i) => {
      if (el.offsetTop - 80 <= box.scrollTop) cur = i
    })
    setActive(cur)
  }
  return (
    <AppShell scope="project" active="docs" overlay={overlay}>
      <div className="doc-layout">
        <div className="doc-col">
          <header className="doc-head">
            <div className="row g16" style={{ alignItems: 'center' }}>
              <div className="col g8 grow">
                <h1 className="t-30b" style={{ fontSize: 30 }}>
                  {d.title}
                </h1>
                <p className="t-14r">{`${project.name} · ${plan ? '사업계획서' : '펀딩용'} · ${plan ? (id === 'brand-plan' ? '브랜드 전체' : '프로젝트') : story ? '스토리 중심' : '제품 중심'}`}</p>
              </div>
              <Button variant="secondary" onClick={() => go(`/docs/manage/${id}`)}>
                문서 관리
              </Button>
              <Button variant="secondary" onClick={() => go(`/docs/new/${id}`)}>
                구성·제품 변경
              </Button>
              <Button onClick={() => go(`/docs/review/${id}`)}>검토하기</Button>
            </div>
            <div className="row between">
              <p className="t-14r">변경 내용 저장됨</p>
              <p className="t-14r">{d.review}</p>
            </div>
            <nav className="doc-outline">
              {tabs.map((t, i) => (
                <button key={t} type="button" aria-current={active === i ? 'true' : undefined} onClick={() => jump(i)}>
                  {t}
                </button>
              ))}
            </nav>
          </header>
          <div className="doc-scroll scroll-y" ref={scroller} onScroll={onScroll}>
            <div className="col g32" style={{ width: 1000, padding: '32px 0 64px' }}>
              {sections}
            </div>
          </div>
        </div>
        <DocAiPanel section={tabs[active]} open={setDialog} />
      </div>
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AppShell>
  )
}
