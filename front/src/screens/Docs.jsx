// 06 문서 · 자료 관리와 제품 선택
// HF-LIB-01 작성 전 · LIB-02 전체 문서 · 브랜드 전체 · LIB-03 참고 자료 · LIB-04~07 문서 관리
// LIB-08 거래처 · LIB-09 참고 파일 · LIB-10 참고 기록 · LIB-11 자료 추가 · EX-3 상태 필터
// DOC-01/01A 새 문서 · DOC-02/03/04 제품 선택 · DOC-05/05B 라인업 선택
import { useState } from 'react'
import productPhoto from '../assets/product-bracelet.png'
import Shell from '../components/Shell.jsx'
import { Button, Choice, Dialog, Field, FormLayout, Page, Section, SuggestedAction, Toast } from '../components/ui.jsx'
import { brand, project } from '../data/sample.js'
import { go, paths } from '../router.js'

export const DOCS = [
  {
    id: 'fund', type: 'fund', title: '칠보 팔찌 펀딩 상세페이지', kind: '펀딩 상세페이지', where: '칠보 팔찌 컬렉션 · 펀딩', updated: '오늘',
    state: '작성 중', review: '검토 2/8', tasks: '남은 할 일 3개', task: '공방 제작 수량 확인', brandOnly: false,
    status: { done: '2/8 항목 확인 완료', body: '필수 항목 누락 · 원본 제품 정보 변경 · 제작 일정 미확정', note: '확인할 내용을 모두 작성하고 직접 검토하면 완료로 표시할 수 있어요.' },
    section: ['프로젝트 소개', '일상의 옷차림에 작은 색을 더하는 칠보 컬러 팔찌를 만듭니다.\n제품의 특징과 리워드, 제작·배송 조건을 항목별로 정리하고 있어요.'],
    linked: [['공방 제작 수량 확인', '날짜 미정 · 미완료'], ['포장재 납기 확인', '11월 27일 · 미완료'], ['제품 사진 보완', '11월 28일 · 미완료']],
    download: 'locked', editLabel: '내용 편집', reviewLabel: '검토하기', footer: '작성 중 · 변경 내용 저장됨',
  },
  {
    id: 'business', type: 'business', title: '칠보 팔찌 제품 사업계획서', kind: '사업계획서', where: '칠보 팔찌 컬렉션 · 펀딩', updated: '오늘',
    state: '검토 필요', review: '검토 7/8', tasks: '남은 할 일 1개', task: '제작원가 근거 확인', brandOnly: false,
    status: { done: '7/8 항목 확인 완료', body: '제작원가의 근거 자료 확인 필요', note: '확인할 내용을 모두 작성하고 직접 검토하면 완료로 표시할 수 있어요.' },
    section: ['사업 요약', '온결 공방의 제품 라인업과 칠보 팔찌 개발·판매 사업을 소개합니다.\n고객·시장·차별점·판매 계획·비용·실행 계획을 정리합니다.'],
    linked: [['제작원가 근거 확인', '날짜 미정 · 미완료']],
    download: 'locked', editLabel: '내용 편집', reviewLabel: '검토하기', footer: '작성 중 · 변경 내용 저장됨',
  },
  {
    id: 'brand', type: 'brand', title: '온결 공방 사업계획서', kind: '사업계획서', where: '브랜드 전체 · 공통 문서', updated: '어제',
    state: '작성 완료', review: '검토 8/8', tasks: '남은 할 일 2개', task: '제안서 전달 준비', brandOnly: true,
    status: { done: '8/8 항목 확인 완료', body: '모든 작성 항목과 검토 결과를 확인했어요.', note: '문서 작성은 완료됐어요. 남은 실행할 일은 별도로 관리해요.' },
    section: ['브랜드와 사업 개요', '칠보 장신구를 만드는 온결 공방의 제품 라인업과 사업 운영을 소개합니다.\n선택한 프로젝트의 제품과 사업 계획을 종합해 정리했습니다.'],
    linked: [['제안서 전달 준비', '날짜 미정 · 미완료'], ['다음 실행 계획 확인', '11월 28일 · 미완료']],
    download: 'ready', editLabel: '내용 편집', reviewLabel: '검토 결과', footer: '문서 작성 완료 · 연결된 실행할 일은 별도 관리',
  },
  {
    id: 'sns', type: 'sns', title: '칠보 컬러 팔찌 첫 소개글', kind: 'SNS 글', where: '칠보 팔찌 컬렉션 · SNS 홍보', updated: '오늘',
    state: '작성 완료', review: '본문·이미지 확인 완료', tasks: '게시할 일 1개', task: '11월 28일 · 직접 게시', brandOnly: false,
    status: { done: '본문·게시 이미지 확인 완료', body: '필수 항목인 본문과 이미지가 준비됐어요.', note: '문서 작성은 완료됐어요. 남은 실행할 일은 별도로 관리해요.' },
    section: ['게시 본문', '오늘의 옷차림에 작은 색 하나를 더해보세요.\n직접 색을 입힌 칠보 장식과 은 체인으로 만든 컬러 팔찌를 소개합니다.\n\n#온결공방 #칠보팔찌 #핸드메이드'],
    linked: [['SNS 소개글 직접 게시', '11월 28일 · 미완료']],
    download: 'sns', editLabel: '글 편집', reviewLabel: '검토 결과', footer: '문서 작성 완료 · 연결된 실행할 일은 별도 관리',
  },
]

const KIND_FILTERS = [['all', '전체'], ['fund', '펀딩'], ['business', '사업계획서'], ['sns', 'SNS 글']]
const kindOf = (d) => (d.type === 'fund' ? 'fund' : d.type === 'sns' ? 'sns' : 'business')

const LIBRARY = [
  { id: 'file', title: '공방 시제품 견적서.pdf', meta: '파일 · 칠보 팔찌 컬렉션 · 연결 문서 2개', kind: '견적 자료', action: '자료 보기', type: '파일' },
  { id: 'note', title: '포장재 납기 확인', meta: '기록 · 칠보 팔찌 컬렉션 · 연결 문서 1개', kind: '제작 메모', action: '기록 보기', type: '기록' },
  { id: 'contact', title: '칠보 제작 공방', meta: '거래처 · 브랜드 공통 · 연결 문서 2개', kind: '담당자·연락처', action: '정보 보기', type: '거래처' },
]

// ── 공통 상단 도구 ──────────────────────────────────────
function DocTools({ tab, scope, count }) {
  const docsCount = count ? DOCS.length : 0
  const libCount = count ? LIBRARY.length : 0
  return (
    <div className="stack-16">
      <div className="choice-row">
        <Choice selected={tab === 'docs'} onClick={() => go(paths.docs + (scope === 'brand' ? '?scope=brand' : ''))}>전체 문서 {docsCount}</Choice>
        <Choice selected={tab === 'library'} onClick={() => go(paths.library)}>참고 자료 {libCount}</Choice>
      </div>
      <div className="choice-row choice-row--bar">
        {scope === 'brand' ? (
          <>
            <Choice selected>브랜드 전체</Choice>
            <Button href={paths.docs}>현재 프로젝트 보기</Button>
          </>
        ) : (
          <>
            <Choice selected>현재 프로젝트 + 브랜드 공통</Choice>
            <Button href={`${paths.docs}?scope=brand`}>브랜드 전체 보기</Button>
          </>
        )}
        <p className="t-ui choice-row__end">{brand.name}</p>
      </div>
    </div>
  )
}

// HF-DOC-01 새 문서 · 제공 양식 선택
export function NewDocDialog({ onClose }) {
  return (
    <Dialog title="어떤 문서를 만들까요?" size="medium" onClose={onClose}>
      <p className="t-control">제공하는 양식을 고르고, 활용할 제품과 자료를 선택해 시작하세요.</p>
      <div className="grid-2 grid-2--cards">
        <SuggestedAction title="펀딩 상세페이지" body="현재 프로젝트 · 제품 소개·리워드·제작·배송" action="펀딩 양식 선택 →" href={paths.docPick('fund')} />
        <SuggestedAction title="프로젝트 사업계획서" body="현재 프로젝트 · 브랜드 소개와 타 제품 라인업 포함" action="프로젝트 양식 선택 →" href={paths.docPick('business')} />
        <SuggestedAction title="브랜드 사업계획서" body="브랜드 전체 · 프로젝트·제품 전체 포함 후 제외 가능" action="브랜드 양식 선택 →" href={paths.docPick('brand')} />
        <SuggestedAction title="SNS 글" body="현재 프로젝트 · 목적·말투·길이 설정 후 초안 작성" action="SNS 초안 준비 →" href={paths.snsSetup} />
      </div>
      <p className="t-ui">제품 정보 입력을 마친 제품을 문서에 활용할 수 있어요.</p>
    </Dialog>
  )
}

// HF-EX-3 문서 상태 필터
function StatusFilterDialog({ value, onClose, onApply }) {
  const [v, setV] = useState(value)
  return (
    <Dialog title="문서 상태 필터" onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>취소</Button><Button size={44} tone="ink" onClick={() => onApply(v)}>필터 적용</Button></>}>
      <div className="choice-row choice-row--tight">
        {['전체', '작성 중', '작성 완료'].map((s) => <Choice key={s} selected={v === s} onClick={() => setV(s)}>{s}</Choice>)}
      </div>
    </Dialog>
  )
}

// HF-LIB-01 · LIB-02 · 브랜드 전체
export function DocsHome({ state, scope, dialog }) {
  const empty = state === 'empty'
  const [kind, setKind] = useState('all')
  const [status, setStatus] = useState('전체')
  const [open, setOpen] = useState(dialog || null)
  const [q, setQ] = useState('')
  const list = DOCS
    .filter((d) => kind === 'all' || kindOf(d) === kind)
    .filter((d) => status === '전체' || (status === '작성 완료' ? d.state === '작성 완료' : d.state !== '작성 완료'))
    .filter((d) => !q.trim() || d.title.includes(q.trim()))
  const count = (k) => DOCS.filter((d) => k === 'all' || kindOf(d) === k).length

  return (
    <Shell section="docs">
      <Page title={empty ? '첫 문서를 만들어보세요' : '문서를 한곳에서 관리하세요'}
        subtitle={empty ? '등록한 제품을 활용해 펀딩 문서·사업계획서·SNS 글을 작성할 수 있어요.' : '작성·검토·연결된 할 일·참고 자료·내려받기를 문서에서 이어갑니다.'}>
        <div className="stack-16">
          <DocTools tab="docs" scope={scope} count={!empty} />
          <div className="search-row">
            <Field id="doc-search" label="문서 검색" placeholder="제목이나 내용을 입력하세요." value={q} onChange={(e) => setQ(e.target.value)} />
            {!empty && <Button tone="ink" onClick={() => setOpen('new')}>새 문서</Button>}
          </div>
        </div>
        {empty ? (
          <>
            <div className="card card--muted">
              <p className="t-section">아직 작성한 문서가 없어요.</p>
              <p className="t-control">필요한 양식을 고르고, 활용할 제품을 선택해 시작하세요.</p>
              <div className="btn-row"><Button tone="ink" onClick={() => setOpen('new')}>새 문서 만들기</Button></div>
            </div>
            <p className="t-control">작성 중인 문서를 이어 쓰고, 검토 결과·남은 할 일·완료 문서를 같은 곳에서 확인할 수 있어요.</p>
          </>
        ) : (
          <>
            <div className="choice-row choice-row--bar">
              {KIND_FILTERS.map(([k, l]) => <Choice key={k} selected={kind === k} onClick={() => setKind(k)}>{l} {count(k)}</Choice>)}
              <Button onClick={() => setOpen('filter')}>{status === '전체' ? '전체 상태' : status}</Button>
              <p className="t-ui choice-row__end">최근 수정순</p>
            </div>
            <div className="table">
              {list.map((d) => (
                <a key={d.id} className="table__row doc-row" href={`#/docs/manage/${d.id}`}>
                  <span className="table__grow table__identity">
                    <span className="t-row-title">{d.title}</span>
                    <span className="t-ui c-body">{d.kind} · {d.where}</span>
                    <span className="t-ui">최근 수정 · {d.updated}</span>
                  </span>
                  <span className="table__identity" style={{ width: 152 }}>
                    <span className="t-control">{d.state}</span><span className="t-ui">{d.review}</span>
                  </span>
                  <span className="table__identity" style={{ width: 228 }}>
                    <span className="t-control">{d.tasks}</span><span className="t-ui">{d.task}</span>
                  </span>
                  <span className="btn">관리하기</span>
                </a>
              ))}
              {!list.length && <p className="t-control table__empty">조건에 맞는 문서가 없어요.</p>}
            </div>
          </>
        )}
      </Page>
      {open === 'new' && <NewDocDialog onClose={() => setOpen(null)} />}
      {open === 'filter' && <StatusFilterDialog value={status} onClose={() => setOpen(null)} onApply={(v) => { setStatus(v); setOpen(null) }} />}
    </Shell>
  )
}

// ── 참고 자료 팝업 ─────────────────────────────────────
function ContactDialog({ onClose }) {
  return (
    <Dialog title="거래처 정보" onClose={onClose}>
      <p className="t-ui c-body">브랜드 공통 자료</p>
      <Field id="c-name" label="거래처명" defaultValue="칠보 제작 공방" />
      <Field id="c-person" label="담당자" placeholder="담당자 이름" />
      <Field id="c-contact" label="연락처" placeholder="전화번호 또는 이메일" />
      <Field id="c-memo" multiline label="메모" defaultValue="시제품 제작과 제작 수량 확인 담당" />
      <div className="btn-row"><Button size={44} href={paths.docs}>연결된 문서 보기</Button></div>
    </Dialog>
  )
}

function LinkedDocsDialog({ title, meta, body, docs, onClose }) {
  return (
    <Dialog title={title} onClose={onClose} actions={<Button size={44} onClick={onClose}>닫기</Button>}>
      <p className="t-ui c-body">{meta}</p>
      <p className="t-control">{body}</p>
      <p className="t-row-title">연결된 문서</p>
      <div className="stack-8">
        {docs.map((d) => (
          <a key={d} className="linked-doc" href={`#/docs/manage/${d === '칠보 팔찌 펀딩 상세페이지' ? 'fund' : 'business'}`}>
            <span className="t-control">{d}</span><span className="c-blue" aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </Dialog>
  )
}

function AddReferenceDialog({ onClose, onSave }) {
  const [type, setType] = useState('기록')
  const [where, setWhere] = useState('현재 프로젝트')
  const [title, setTitle] = useState('')
  return (
    <Dialog title="참고 자료 추가" onClose={onClose}
      actions={<Button tone="blue" disabled={!title.trim()} onClick={onSave}>저장</Button>}>
      <div className="choice-row choice-row--tight">
        {['파일', '기록', '거래처'].map((t) => <Choice key={t} selected={type === t} onClick={() => setType(t)}>{t}</Choice>)}
      </div>
      <Field id="ref-title" label="제목 · 필수" placeholder={`${type} 제목 입력`} value={title} onChange={(e) => setTitle(e.target.value)} />
      <Field id="ref-body" multiline label="내용" placeholder="내용을 입력하세요." />
      <div className="choice-row choice-row--tight">
        {['현재 프로젝트', '브랜드 공통'].map((t) => <Choice key={t} selected={where === t} onClick={() => setWhere(t)}>{t}</Choice>)}
      </div>
    </Dialog>
  )
}

// HF-LIB-03 참고 자료 + LIB-08~11
export function Library({ dialog }) {
  const [open, setOpen] = useState(dialog || null)
  const [type, setType] = useState('전체')
  const [toast, setToast] = useState('')
  const list = LIBRARY.filter((l) => type === '전체' || l.type === type)
  return (
    <Shell section="docs">
      <Page title="문서에 활용할 자료를 관리하세요" subtitle="파일·기록·거래처 정보를 모으고, 연결된 문서에서 활용하세요.">
        <div className="stack-16">
          <DocTools tab="library" count />
          <div className="search-row">
            <Field id="lib-search" label="참고 자료 검색" placeholder="파일명·거래처명·내용을 입력하세요." />
            <Button tone="ink" onClick={() => setOpen('add')}>자료 추가</Button>
          </div>
        </div>
        <div className="choice-row choice-row--tight">
          {['전체', '파일', '기록', '거래처'].map((t) => (
            <Choice key={t} selected={type === t} onClick={() => setType(t)}>
              {t} {t === '전체' ? LIBRARY.length : LIBRARY.filter((l) => l.type === t).length}
            </Choice>
          ))}
        </div>
        <div>
          {list.map((l) => (
            <div key={l.id} className="lib-row">
              <div className="table__identity table__grow">
                <p className="t-row-title">{l.title}</p>
                <p className="t-ui c-body">{l.meta}</p>
              </div>
              <span className="t-control c-body" style={{ width: 135 }}>{l.kind}</span>
              <button type="button" className="link-btn" onClick={() => setOpen(l.id)}>{l.action}</button>
            </div>
          ))}
          <p className="t-ui" style={{ marginTop: 32 }}>제품 정보와 지난 AI 대화는 원래 위치에 두고, 문서에 참고한 항목으로 연결해요.</p>
        </div>
      </Page>
      {open === 'contact' && <ContactDialog onClose={() => setOpen(null)} />}
      {open === 'file' && <LinkedDocsDialog title="공방 시제품 견적서.pdf" meta="파일 · 칠보 팔찌 컬렉션"
        body="시제품 제작 조건과 예상 비용을 확인하는 참고 자료예요." docs={['칠보 팔찌 펀딩 상세페이지', '칠보 팔찌 제품 사업계획서']} onClose={() => setOpen(null)} />}
      {open === 'note' && <LinkedDocsDialog title="포장재 납기 확인" meta="기록 · 칠보 팔찌 컬렉션"
        body="포장재 납기를 공방에 확인하고 제작·배송 계획에 반영하기." docs={['칠보 팔찌 펀딩 상세페이지']} onClose={() => setOpen(null)} />}
      {open === 'add' && <AddReferenceDialog onClose={() => setOpen(null)} onSave={() => { setOpen(null); setToast('참고 자료를 저장했어요.') }} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

// HF-LIB-04~07 문서 관리
export function DocManage({ id }) {
  const doc = DOCS.find((d) => d.id === id) || DOCS[0]
  const [toast, setToast] = useState('')
  const [savedOpen, setSavedOpen] = useState(false)
  const editTo = doc.type === 'sns' ? paths.snsEdit : paths.doc(doc.type, doc.type === 'fund' ? 'f01' : 'b01')
  const reviewTo = doc.type === 'sns' ? paths.snsSaved : paths.review(doc.type)
  return (
    <Shell section="docs">
      <Page title={doc.title} subtitle={`${doc.kind} · ${doc.where}`}
        footer={{
          note: doc.footer,
          children: (
            <div className="btn-row btn-row--tight">
              <Button href={paths.docs}>문서 목록</Button>
              <Button tone="blue" onClick={() => setSavedOpen(true)}>문서 정보 저장</Button>
            </div>
          ),
        }}>
        <div className="choice-row choice-row--bar">
          <Button href={paths.docs}>문서 목록</Button>
          <Button href={editTo}>{doc.editLabel}</Button>
          <Button href={reviewTo}>{doc.reviewLabel}</Button>
          <p className="t-control choice-row__end">{doc.state}</p>
        </div>
        <FormLayout aside={
          <>
            <Section title="연결된 할 일">
              {doc.linked.map(([t, s]) => (
                <a key={t} className="card task-card" href={`#${paths.schedule}`}>
                  <p className="t-heading">{t}</p>
                  <p className="t-ui c-body">{s}</p>
                </a>
              ))}
            </Section>
            <div className="card">
              <p className="t-row-title">{doc.download === 'sns' ? '게시 준비' : '내려받기'}</p>
              {doc.download === 'locked' && (
                <>
                  <div className="btn-row"><Button href={paths.preview(doc.type)}>미리보기</Button></div>
                  <div className="btn-row"><Button disabled>Word·PDF 내려받기</Button></div>
                  <p className="t-ui">모든 항목의 작성·검토를 완료하면 내려받을 수 있어요.</p>
                </>
              )}
              {doc.download === 'ready' && (
                <>
                  <div className="btn-row"><Button tone="ink" href={paths.preview(doc.type)}>미리보기·다운로드</Button></div>
                  <p className="t-ui">제공 양식 유지 · Word / PDF</p>
                </>
              )}
              {doc.download === 'sns' && (
                <>
                  <div className="btn-row"><Button onClick={() => setToast('복사했어요.')}>본문·해시태그 복사</Button></div>
                  <div className="btn-row"><Button tone="ink" onClick={() => setToast('이미지를 내려받았어요.')}>게시 이미지 내려받기</Button></div>
                  <p className="t-ui">SNS에 직접 게시한 뒤, 연결된 게시할 일을 완료로 표시하세요.</p>
                </>
              )}
            </div>
          </>
        }>
          <div className="notice notice--roomy">
            <div className="status-row">
              <p className="t-row-title">작성·검토 상태</p>
              <p className="t-ui" style={{ width: 200 }}>{doc.status.done}</p>
            </div>
            <p className="t-ui">{doc.status.body}</p>
            <p className="t-caption">{doc.status.note}</p>
          </div>
          <Section title="문서 내용">
            <div className="card">
              <p className="t-row-title" style={{ fontSize: 16 }}>{doc.section[0]}</p>
              <p className="t-ui pre">{doc.section[1]}</p>
            </div>
            {doc.type === 'sns' && (
              <>
                <div className="row row--top">
                  <PhotoNote src={productPhoto} note="내부 메모: 대표 컷" />
                  <PhotoNote src={productPhoto} note="내부 메모: 디테일 컷" />
                </div>
                <p className="t-caption">이미지별 메모는 게시용 복사·다운로드에 포함하지 않아요.</p>
              </>
            )}
          </Section>
          <Section title="참고한 제품·자료">
            <div className="btn-row btn-row--tight">
              <Button href={paths.product('p1')}>칠보 컬러 팔찌 · 제품 정보</Button>
              <Button href={paths.library}>참고 자료 보기</Button>
            </div>
            <p className="t-caption">제품 정보·원본 자료의 위치와 연결을 유지해요.</p>
          </Section>
          <Section title="문서 정보">
            <Field id="doc-title" label="문서 제목" defaultValue={doc.title} />
          </Section>
        </FormLayout>
      </Page>
      {/* HF-DOC-14 문서 정보 저장 완료 */}
      {savedOpen && (
        <Dialog title="문서 정보를 저장했어요." size="small" onClose={() => setSavedOpen(false)}
          actions={<Button size={44} tone="ink" onClick={() => setSavedOpen(false)}>확인</Button>}>
          <p className="t-control c-body">문서 목록에서 작성 상태와 연결된 할 일을 이어서 확인할 수 있어요.</p>
        </Dialog>
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

function PhotoNote({ src, note }) {
  return (
    <div className="photo" style={{ width: 208 }}>
      <div className="photo__image"><img src={src} alt="" /></div>
      <p className="t-ui">{note}</p>
    </div>
  )
}

// HF-DOC-02/03/04 제품 선택 + DOC-05/05B 라인업 선택
const PICK = {
  fund: { kind: '펀딩 상세페이지', scope: '현재 프로젝트' },
  business: { kind: '프로젝트 사업계획서', scope: '현재 프로젝트' },
  brand: { kind: '브랜드 사업계획서', scope: '브랜드 전체' },
}
const PICK_PRODUCTS = [
  { id: 'p1', name: '칠보 컬러 팔찌', line: '등록 완료 · 레드·블루 / S·M', price: '기본 판매가 30,000원', where: '현재 프로젝트' },
  { id: 'p4', name: '칠보 미니 목걸이', line: '등록 완료 · 체인 45cm', price: '기본 판매가 50,000원', where: '브랜드의 다른 제품 라인업' },
]

export function ProductPick({ type = 'fund', dialog }) {
  const cfg = PICK[type] || PICK.fund
  const [selected, setSelected] = useState(PICK_PRODUCTS.map((p) => p.id))
  const [open, setOpen] = useState(dialog || null)
  const toggle = (id) => setSelected(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id])
  const start = type === 'fund' ? paths.doc('fund', 'f01') : paths.doc(type, 'b01')
  return (
    <Shell section="docs">
      <Page title="문서에 활용할 제품을 선택하세요" subtitle={`${cfg.kind} · ${cfg.scope}`}
        footer={{
          note: `제품 ${selected.length}개 선택됨`,
          children: (
            <div className="btn-row btn-row--tight">
              <Button href={`${paths.docs}?dialog=new`}>양식 다시 선택</Button>
              <Button tone="ink" href={selected.length ? start : undefined} aria-disabled={!selected.length || undefined}>선택한 제품으로 시작</Button>
            </div>
          ),
        }}>
        <div className="choice-row choice-row--bar">
          <Choice selected>{cfg.scope}</Choice>
          <Button onClick={() => setOpen('lineup')}>선택 범위 변경</Button>
          <p className="t-ui choice-row__end">입력 완료 제품 {selected.length}개 선택됨</p>
        </div>
        <div className="cols-2">
          {PICK_PRODUCTS.map((p) => <PickCard key={p.id} product={p} selected={selected.includes(p.id)} onToggle={() => toggle(p.id)} detail />)}
        </div>
        <Section title="작성 중인 제품">
          <div className="card pick-card--disabled">
            <p className="t-row-title" style={{ fontSize: 16 }}>칠보 브로치</p>
            <p className="t-ui c-body">가격·소재 정보 입력 중</p>
            <p className="t-ui c-body">입력 완료 후 선택 가능</p>
          </div>
        </Section>
        <div className="notice notice--roomy">
          <p className="t-row-title" style={{ fontSize: 16 }}>기록된 사실부터 가져와요.</p>
          <p className="t-ui">제품명·소재·규격·가격·사진을 해당 항목에 채워요. 설명 글은 직접 쓰거나 오른쪽 AI 도움으로 작성할 수 있어요.</p>
        </div>
        {type === 'brand' && <p className="t-caption">브랜드의 모든 등록 완료 제품·프로젝트가 기본 선택돼요. 필요 없는 항목은 제외할 수 있어요.</p>}
      </Page>
      {open === 'lineup' && (
        <Dialog title="소개할 제품 라인업을 선택하세요." size="medium" onClose={() => setOpen(null)}
          actions={<><Button onClick={() => setOpen(null)}>취소</Button><Button size={44} tone="ink" onClick={() => setOpen(null)}>선택한 라인업 적용</Button></>}>
          <p className="t-control c-body">브랜드 전체 · 다른 프로젝트의 제품도 소개에 활용할 수 있어요.</p>
          <div className="cols-2">
            {PICK_PRODUCTS.map((p) => <PickCard key={p.id} product={p} selected={selected.includes(p.id)} onToggle={() => toggle(p.id)} />)}
          </div>
        </Dialog>
      )}
    </Shell>
  )
}

function PickCard({ product, selected, onToggle, detail }) {
  return (
    <label className="pick-card">
      <span className="t-row-title" style={{ fontSize: 16 }}>{product.name}</span>
      <span className="t-ui">{detail ? <>{product.line}<br />{product.price}</> : product.where}</span>
      <span className="pick-card__check">
        <input type="checkbox" checked={selected} onChange={onToggle} />
        <span className="c-blue">{selected ? '선택됨' : '선택'}</span>
      </span>
    </label>
  )
}
