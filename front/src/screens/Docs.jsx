// LIB-01 작성 전 · LIB-02 전체 문서 · LIB-03 참고 자료 · LIB-04~07 문서 관리 · LIB-08~11 자료 대화상자 · DOC-01 새 문서
import { useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, ChipGroup, FormField, Icon, Modal, ModalHead } from '../components/ui.jsx'
import { brand, project } from '../data/sample.js'

export const DOCS = {
  funding: {
    title: '칠보 팔찌 펀딩 상세페이지',
    meta: `펀딩 상세페이지 · ${project.name} · 펀딩`,
    edited: '오늘',
    state: '작성 중',
    review: '검토 2/8',
    tasks: ['남은 할 일 3개', '공방 제작 수량 확인'],
    purpose: '펀딩',
    statusLine: '필수 항목 누락 · 원본 제품 정보 변경 · 제작 일정 미확정',
    checked: '2/8 항목 확인 완료',
    intro: ['프로젝트 소개', '일상의 옷차림에 작은 색을 더하는 칠보 컬러 팔찌를 만듭니다.\n제품의 특징과 리워드, 제작·배송 조건을 항목별로 정리하고 있어요.'],
    linked: [
      ['공방 제작 수량 확인', '날짜 미정 · 미완료'],
      ['포장재 납기 확인', '11월 27일 · 미완료'],
      ['제품 사진 보완', '11월 28일 · 미완료'],
    ],
  },
  'project-plan': {
    title: '칠보 팔찌 제품 사업계획서',
    meta: `사업계획서 · ${project.name} · 펀딩`,
    edited: '오늘',
    state: '검토 필요',
    review: '검토 7/8',
    tasks: ['남은 할 일 1개', '제작원가 근거 확인'],
    purpose: '펀딩',
    statusLine: '수익·비용 가정 확인 필요',
    checked: '7/8 항목 확인 완료',
    intro: ['사업 개요', '온결 공방의 칠보 팔찌 라인업으로 첫 펀딩과 온라인 판매를 준비합니다.'],
    linked: [['제작원가 근거 확인', '11월 29일 · 미완료']],
  },
  'brand-plan': {
    title: '온결 공방 사업계획서',
    meta: '사업계획서 · 브랜드 전체 · 공통 문서',
    edited: '어제',
    state: '작성 완료',
    review: '검토 8/8',
    tasks: ['남은 할 일 2개', '제안서 전달 준비'],
    purpose: '브랜드 공통',
    statusLine: '모든 항목 확인 완료',
    checked: '8/8 항목 확인 완료',
    intro: ['브랜드 개요', '직접 만든 칠보 장신구로 일상에 작은 색을 더하는 공방입니다.'],
    linked: [
      ['제안서 전달 준비', '12월 2일 · 미완료'],
      ['협업처 미팅 일정 확인', '날짜 미정 · 미완료'],
    ],
  },
  sns: {
    title: '칠보 컬러 팔찌 첫 소개글',
    meta: `SNS 글 · ${project.name} · SNS 홍보`,
    edited: '오늘',
    state: '작성 완료',
    review: '본문·이미지 확인 완료',
    tasks: ['게시할 일 1개', '11월 28일 · 직접 게시'],
    purpose: 'SNS 홍보',
    statusLine: '게시 준비 완료 · SNS에 직접 게시한 뒤 할 일을 완료로 표시해주세요.',
    checked: '본문·이미지 확인 완료',
    intro: ['게시 캡션', '오늘의 옷차림에 작은 색 하나를 더해보세요.\n직접 색을 입힌 칠보 장식과 은 체인으로 만든 컬러 팔찌를 소개합니다.'],
    linked: [['SNS 소개글 직접 게시', '11월 28일 · 미완료']],
  },
}

const DOC_ORDER = ['funding', 'project-plan', 'brand-plan', 'sns']

const REFS = [
  { title: '공방 시제품 견적서.pdf', meta: `파일 · ${project.name} · 연결 문서 2개`, kind: '견적 자료', action: '자료 보기', type: '파일', to: '/docs/library/file' },
  { title: '포장재 납기 확인', meta: `기록 · ${project.name} · 연결 문서 1개`, kind: '제작 메모', action: '기록 보기', type: '기록', to: '/docs/library/record' },
  { title: '칠보 제작 공방', meta: '거래처 · 브랜드 공통 · 연결 문서 2개', kind: '담당자·연락처', action: '정보 보기', type: '거래처', to: '/docs/library/contact' },
]

function TextTabs({ tabs, value, onChange, height = 40 }) {
  return (
    <div className="row g16">
      {tabs.map((t) => (
        <button
          key={t}
          type="button"
          className="btn"
          style={{ height, color: value === t ? 'var(--ax-button-fg-accent)' : 'var(--ax-text-primary)' }}
          onClick={() => onChange(t)}
        >
          {t}
        </button>
      ))}
    </div>
  )
}

function DocsTools({ tab, sub, children }) {
  return (
    <div className="col g16">
      <TextTabs tabs={['전체 문서 4', '참고 자료 3']} value={tab} onChange={(t) => go(t.startsWith('전체') ? '/docs' : '/docs/library')} />
      <div className="row g16">
        <TextTabs tabs={['현재 프로젝트 + 브랜드 공통', '브랜드 전체 보기']} value="현재 프로젝트 + 브랜드 공통" onChange={() => {}} height={44} />
        <p className="t-14r grow right">{brand.name}</p>
      </div>
      {children}
      {sub}
    </div>
  )
}

/* DOC-01 새 문서 */
export function NewDocDialog({ onClose }) {
  const items = [
    ['펀딩 상세페이지', '현재 프로젝트 · 제품 소개·리워드·제작·배송', '펀딩 양식 선택', '/docs/new/funding'],
    ['프로젝트 사업계획서', '현재 프로젝트 · 브랜드 소개와 타 제품 라인업 포함', '프로젝트 양식 선택', '/docs/new/project-plan'],
    ['브랜드 사업계획서', '브랜드 전체 · 프로젝트·제품 전체 포함 후 제외 가능', '브랜드 양식 선택', '/docs/new/brand-plan'],
    ['SNS 글', '현재 프로젝트 · 목적·말투·길이 설정 후 초안 작성', 'SNS 초안 준비', '/chat/sns'],
  ]
  return (
    <Modal width={960} radius={8} onClose={onClose}>
      <ModalHead title="어떤 문서를 만들까요?" onClose={onClose}>
        제공하는 양식을 고르고, 활용할 제품과 자료를 선택해 시작하세요.
      </ModalHead>
      <div className="grid-2">
        {items.map(([t, d, a, to]) => (
          <button key={t} type="button" className="card card--r8 action-card" onClick={() => go(to)}>
            <p className="t-18sb">{t}</p>
            <p className="t-16r">{d}</p>
            <span className="row g8 t-14sb c-accent" style={{ alignSelf: 'flex-end' }}>
              {a}
              <Icon name="arrow-right" size={20} />
            </span>
          </button>
        ))}
      </div>
      <p className="t-13r">제품 정보 입력을 마친 제품을 문서에 활용할 수 있어요.</p>
    </Modal>
  )
}

/* LIB-01 · LIB-02 · 프로토타입 문서 관리 */
export function DocsHome({ query }) {
  const empty = query.state === 'empty'
  const [filter, setFilter] = useState('전체 4')
  const [q, setQ] = useState('')
  const [dialog, setDialog] = useState(query.dialog === 'new')
  const keys = DOC_ORDER.filter((k) => {
    const d = DOCS[k]
    if (q && !d.title.includes(q)) return false
    if (filter.startsWith('펀딩')) return k === 'funding'
    if (filter.startsWith('사업계획서')) return k.endsWith('plan')
    if (filter.startsWith('SNS')) return k === 'sns'
    return true
  })
  return (
    <AppShell scope="project" active="docs" overlay={dialog && <NewDocDialog onClose={() => setDialog(false)} />}>
      <Page title="문서를 한곳에서 관리하세요">
        <DocsTools tab="전체 문서 4">
          <div className="row g16" style={{ alignItems: 'flex-end' }}>
            <FormField label="문서 검색" placeholder="제목이나 내용을 입력하세요." value={q} onChange={setQ} style={{ flex: 1 }} />
            <Button onClick={() => setDialog(true)}>새 문서</Button>
          </div>
        </DocsTools>
        {empty ? (
          <div className="card card--r8">
            <p className="t-20sb" style={{ letterSpacing: '-0.4px' }}>
              아직 작성한 문서가 없어요.
            </p>
            <p className="t-14r">제공 양식을 골라 펀딩 상세페이지·사업계획서·SNS 글을 시작해보세요.</p>
            <div>
              <Button onClick={() => setDialog(true)}>새 문서</Button>
            </div>
          </div>
        ) : (
          <>
            <div className="row g16">
              <TextTabs tabs={['전체 4', '펀딩 1', '사업계획서 2', 'SNS 글 1', '전체 상태']} value={filter} onChange={setFilter} />
              <p className="t-14r grow right">최근 수정순</p>
            </div>
            <div className="col">
              {keys.map((k) => {
                const d = DOCS[k]
                return (
                  <div key={k} className="doc-row">
                    <div className="col g8 grow">
                      <p className="t-18sb">{d.title}</p>
                      <p className="t-14r">{d.meta}</p>
                      <p className="t-14r">{`최근 수정 · ${d.edited}`}</p>
                    </div>
                    <div className="col g8" style={{ width: 152 }}>
                      <p className="t-16r">{d.state}</p>
                      <p className="t-14r">{d.review}</p>
                    </div>
                    <div className="col g8" style={{ width: 228 }}>
                      <p className="t-16r">{d.tasks[0]}</p>
                      <p className="t-14r">{d.tasks[1]}</p>
                    </div>
                    <Button variant="secondary" onClick={() => go(`/docs/manage/${k}`)}>
                      관리하기
                    </Button>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </Page>
    </AppShell>
  )
}

/* LIB-08 · 09 · 10 · 11 */
function ContactDialog({ onClose }) {
  return (
    <Modal width={640} radius={8} onClose={onClose}>
      <ModalHead title="거래처 정보" onClose={onClose} />
      <p className="t-14r" style={{ marginTop: -16 }}>
        브랜드 공통 자료
      </p>
      <FormField label="거래처명" value="칠보 제작 공방" />
      <FormField label="담당자" placeholder="담당자 이름" />
      <FormField label="연락처" placeholder="전화번호 또는 이메일" />
      <div className="field">
        <span className="field__label">메모</span>
        <input className="memo-input" placeholder="메모를 남겨보세요." />
      </div>
      <div>
        <Button variant="secondary" onClick={() => go('/docs')}>
          연결된 문서 보기
        </Button>
      </div>
    </Modal>
  )
}

function RefInfoDialog({ kind, onClose }) {
  const file = kind === 'file'
  return (
    <Modal width={640} radius={8} onClose={onClose}>
      <ModalHead title={file ? '참고 파일 정보' : '참고 기록 정보'} onClose={onClose} />
      <p className="t-14r" style={{ marginTop: -16 }}>{`${project.name} · ${file ? '파일' : '기록'}`}</p>
      <FormField label={file ? '파일명' : '제목'} value={file ? '공방 시제품 견적서.pdf' : '포장재 납기 확인'} />
      <FormField multiline label={file ? '설명' : '내용'} value={file ? '시제품 10개 기준 제작 견적. 수량별 단가 확인용.' : '포장 상자·완충재 도착 예정일을 공방 일정과 맞춰 확인해요.'} />
      <div className="row g12">
        <Button variant="secondary" onClick={() => go('/docs')}>
          연결된 문서 보기
        </Button>
        {file && <Button variant="secondary">원본 열기</Button>}
      </div>
    </Modal>
  )
}

function AddRefDialog({ onClose }) {
  const [kind, setKind] = useState(['기록'])
  const [scope, setScope] = useState(['현재 프로젝트'])
  return (
    <Modal width={640} radius={8} onClose={onClose}>
      <ModalHead title="참고 자료 추가" onClose={onClose} />
      <ChipGroup options={['파일', '기록', '거래처']} value={kind} onChange={setKind} multiple={false} />
      <FormField label="제목(필수)" placeholder={kind[0] === '거래처' ? '거래처명 입력' : kind[0] === '파일' ? '파일 이름 입력' : '기록 제목 입력'} />
      <FormField multiline label="내용" placeholder="내용을 입력하세요." />
      <ChipGroup options={['현재 프로젝트', '브랜드 공통']} value={scope} onChange={setScope} multiple={false} />
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <Button onClick={onClose}>저장</Button>
      </div>
    </Modal>
  )
}

/* LIB-03 참고 자료 (+ LIB-08~11) */
export function Library({ dialog: initial }) {
  const [filter, setFilter] = useState('전체 3')
  const [q, setQ] = useState('')
  const [dialog, setDialog] = useState(initial || null)
  const close = () => {
    setDialog(null)
    if (initial) go('/docs/library')
  }
  const rows = REFS.filter((r) => (filter.startsWith('전체') || filter.startsWith(r.type)) && (!q || r.title.includes(q)))
  const overlay =
    dialog === 'contact' ? (
      <ContactDialog onClose={close} />
    ) : dialog === 'file' || dialog === 'record' ? (
      <RefInfoDialog kind={dialog} onClose={close} />
    ) : dialog === 'add' ? (
      <AddRefDialog onClose={close} />
    ) : null
  return (
    <AppShell scope="project" active="docs" overlay={overlay}>
      <Page title="문서에 활용할 자료를 관리하세요" sub="파일·기록·거래처 정보를 모으고, 연결된 문서에서 활용하세요.">
        <DocsTools tab="참고 자료 3">
          <div className="row g16" style={{ alignItems: 'flex-end' }}>
            <FormField label="참고 자료 검색" placeholder="파일명·거래처명·내용을 입력하세요." value={q} onChange={setQ} style={{ flex: 1 }} />
            <Button onClick={() => setDialog('add')}>자료 추가</Button>
          </div>
        </DocsTools>
        <TextTabs tabs={['전체 3', '파일 1', '기록 1', '거래처 1']} value={filter} onChange={setFilter} />
        <div className="col">
          {rows.map((r) => (
            <div key={r.title} className="ref-row">
              <div className="col g8 grow">
                <p className="t-14m">{r.title}</p>
                <p className="t-14r">{r.meta}</p>
              </div>
              <p className="t-14r" style={{ width: 132 }}>
                {r.kind}
              </p>
              <button type="button" className="row g4 t-14r" onClick={() => setDialog(r.to.split('/').pop())}>
                {r.action} →
              </button>
            </div>
          ))}
        </div>
        <p className="t-14r">제품 정보와 지난 AI 대화는 원래 위치에 두고, 문서에 참고한 항목으로 연결해요.</p>
      </Page>
    </AppShell>
  )
}

/* LIB-04 · 05 · 06 · 07 문서 관리 */
export function DocManage({ id }) {
  const d = DOCS[id] || DOCS.funding
  const [title, setTitle] = useState(d.title)
  const done = d.state === '작성 완료'
  return (
    <AppShell scope="project" active="docs">
      <Page
        title={d.title}
        sub={d.meta}
        headExtra={
          <div className="row g16">
            <Button variant="secondary" onClick={() => go('/docs')}>
              문서 목록
            </Button>
            <Button variant="secondary" onClick={() => go(id === 'sns' ? '/chat/sns/edit' : `/docs/edit/${id}`)}>
              내용 편집
            </Button>
            <Button variant="secondary" onClick={() => go(`/docs/review/${id}`)}>
              검토하기
            </Button>
            <p className="t-16r grow right">{d.state}</p>
          </div>
        }
        footerSurface
        footer={
          <>
            <p className="t-14r grow">{`${d.state} · 변경 내용 저장됨`}</p>
            <Button variant="secondary" onClick={() => go('/docs')}>
              문서 목록
            </Button>
            <Button variant="secondary">문서 정보 저장</Button>
          </>
        }
      >
        <div className="card">
          <div className="row g16">
            <p className="t-16sb grow">작성·검토 상태</p>
            <p className="t-16r" style={{ width: 240 }}>
              {d.checked}
            </p>
          </div>
          <p className="t-16r">{d.statusLine}</p>
          <p className="t-14r">확인할 내용을 모두 작성하고 직접 검토하면 완료로 표시할 수 있어요.</p>
        </div>
        <section className="col g24">
          <p className="t-16sb">문서 내용</p>
          <div className="card">
            <p className="t-18sb">{d.intro[0]}</p>
            <p className="t-16r pre">{d.intro[1]}</p>
          </div>
        </section>
        <section className="col g24">
          <p className="t-16sb">참고한 제품·자료</p>
          <div className="row g16">
            <Button variant="secondary" onClick={() => go('/products/bracelet')}>
              칠보 컬러 팔찌 · 제품 정보
            </Button>
            <Button variant="text" className="btn--regular" onClick={() => go('/docs/library')}>
              참고 자료 보기
            </Button>
          </div>
          <p className="t-14r">제품 정보·원본 자료의 위치와 연결을 유지해요.</p>
        </section>
        <section className="col g24">
          <p className="t-16sb">문서 정보</p>
          <FormField label="문서 제목" value={title} onChange={setTitle} />
          <div className="row g24">
            <p className="t-14r" style={{ width: 120 }}>
              연결된 목적
            </p>
            <button type="button" className="chip" aria-pressed="true">
              {d.purpose}
            </button>
          </div>
        </section>
        <section className="col g24">
          <p className="t-16sb">연결된 할 일</p>
          {d.linked.map(([t, m]) => (
            <button key={t} type="button" className="card action-card" onClick={() => go('/schedule')}>
              <p className="t-18sb">{t}</p>
              <p className="t-14r">{m}</p>
            </button>
          ))}
        </section>
        <div className="card">
          <p className="t-16sb">내려받기</p>
          <div>
            <Button variant="secondary" onClick={() => go(`/docs/preview/${id}`)}>
              미리보기
            </Button>
          </div>
          <div>
            <Button variant="secondary" disabled={!done} onClick={() => go(`/docs/preview/${id}`)}>
              Word·PDF 내려받기
            </Button>
          </div>
          <p className="t-14r">모든 항목의 작성·검토를 완료하면 내려받을 수 있어요.</p>
        </div>
      </Page>
    </AppShell>
  )
}
