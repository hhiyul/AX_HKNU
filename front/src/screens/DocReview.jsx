// 10 검토 · 할 일 연결 · 완료 · 다운로드
// HF-DOC-22/23 펀딩 검토 · DOC-24/25 사업계획서 검토 · DOC-18/19/20 검토 결과 · DOC-21 연결된 할 일
// DOC-26 남은 할 일 일괄 확인 · DOC-27/28 작성 완료 · DOC-29 미리보기·다운로드 팝업 · DOC-30/31 미리보기·다운로드
import { useState } from 'react'
import productPhoto from '../assets/product-bracelet.png'
import Shell from '../components/Shell.jsx'
import { Button, Choice, Dialog, Field, InfoCard, Page, Section, Toast } from '../components/ui.jsx'
import { go, paths } from '../router.js'

const FUND_ITEMS = [
  ['F01 · 프로젝트 소개', '소개글 작성 후 확인해주세요.'],
  ['F02 · 제품 특징'], ['F03 · 제작 배경'], ['F04 · 리워드 구성'], ['F05 · 프로젝트 예산'],
  ['F06 · 제작·배송 계획', '포장·발송 일정을 확인해주세요.', 'pending'],
  ['F07 · 이미지·참고 자료'], ['F08 · 위험·후원자 안내'],
]
const BIZ_ITEMS = [
  ['B01 · 사업 요약·브랜드 소개'], ['B02 · 고객과 문제'], ['B03 · 시장과 기회'], ['B04 · 제품과 차별점'],
  ['B05 · 판매·홍보 전략'], ['B06 · 수익·비용 계획', '제작원가 근거 자료를 확인해주세요.', 'pending'], ['B07 · 추진 일정'], ['B08 · 운영·검증 계획'],
]

const META = {
  fund: { title: '칠보 팔찌 펀딩 상세페이지', items: FUND_ITEMS, sub: '칠보 팔찌 펀딩 상세페이지', editor: '/docs/fund/f01' },
  business: { title: '칠보 팔찌 제품 사업계획서', items: BIZ_ITEMS, sub: '사업계획서', editor: '/docs/business/b01' },
  brand: { title: '온결 공방 사업계획서', items: BIZ_ITEMS, sub: '사업계획서', editor: '/docs/brand/b01' },
}

// state: needs(확인 필요) | ready(완료 가능)
export function Review({ type = 'fund', state = 'needs', dialog }) {
  const meta = META[type] || META.fund
  const needs = state === 'needs'
  const initialChecked = needs
    ? (type === 'fund' ? [1, 2] : [0, 1, 2, 3, 4, 6, 7])
    : []
  const [checked, setChecked] = useState(initialChecked)
  const [filter, setFilter] = useState('필수 항목 누락')
  const [open, setOpen] = useState(dialog || null)
  const pending = needs ? meta.items.findIndex((i) => i[2] === 'pending') : -1
  const total = meta.items.length
  const all = checked.length === total
  const toggle = (i) => setChecked(checked.includes(i) ? checked.filter((x) => x !== i) : [...checked, i])
  const missing = needs && type === 'fund' ? 2 : 0

  return (
    <Shell section="docs">
      <Page title={needs ? '검토할 항목을 직접 확인하세요.' : '작성한 내용을 직접 확인해주세요.'}
        subtitle={type === 'fund' ? `${meta.sub} · 작성한 내용과 근거를 확인해주세요.` : '사업계획서 · 작성한 내용과 근거를 항목별로 확인해주세요.'}
        footer={{
          note: pending >= 0 ? '확인할 정보가 남아 있어 완료할 수 없어요.' : all ? '모든 항목을 확인했어요. 남은 실행할 일을 정리하세요.' : '모든 항목을 확인하면 남은 실행할 일을 정리할 수 있어요.',
          children: (
            <div className="btn-row btn-row--tight">
              <Button href={meta.editor}>작성 화면으로</Button>
              {pending >= 0
                ? <Button tone="ink" onClick={() => setOpen('result')}>검토 결과 보기</Button>
                : <Button tone="ink" disabled={!all} onClick={() => setOpen('batch')}>{all ? '검토 완료 후 할 일 정리' : '모든 항목을 확인해주세요'}</Button>}
            </div>
          ),
        }}>
        {type !== 'fund' && <p className="t-row-title" style={{ fontSize: 16, marginTop: -16 }}>{meta.title}</p>}
        <div className="cols-3">
          <InfoCard title={`직접 확인 ${checked.length}/${total}`} body={all ? '모든 항목을 확인했어요.' : needs ? '남은 항목을 확인해주세요.' : '각 항목의 내용과 근거를 확인해주세요.'} />
          <InfoCard title={`미확정 정보 ${pending >= 0 ? 1 : 0}개`} body={pending >= 0 ? '확정된 내용으로 작성해야 해요.' : '확인할 정보 없음'} />
          <InfoCard title="문서 상태" body={needs ? '아직 작성 중' : all ? '완료할 수 있어요' : '모든 항목을 직접 확인한 후 완료 가능'} />
        </div>
        <div className="choice-row choice-row--tight">
          {[['필수 항목 누락', missing], ['원본 정보 차이', 0], ['일정·금액 불일치', 0], ['미확정 정보', pending >= 0 ? 1 : 0]].map(([l, n]) => (
            <Choice key={l} selected={filter === l} onClick={() => setFilter(l)}>{l} {n}</Choice>
          ))}
        </div>
        <div>
          {meta.items.map(([t, desc, kind], i) => {
            const isPending = needs && kind === 'pending'
            const done = checked.includes(i)
            return (
              <div key={t} className="review-row">
                <div className="table__identity" style={{ flex: 1 }}>
                  <p className="t-row-title" style={{ fontSize: 16 }}>{t}</p>
                  <p className="t-ui">{isPending ? desc : done ? '직접 확인 완료' : needs ? (desc || '작성한 내용을 직접 확인해주세요.') : '내용과 원본 정보를 직접 확인해주세요.'}</p>
                </div>
                <span className="t-ui" style={{ width: 152 }}>{isPending ? '미확정 정보' : done ? '확인 완료' : needs ? '확인 필요' : '직접 확인 필요'}</span>
                <Button href={`${meta.editor.slice(0, -3)}${t.slice(0, 3).toLowerCase()}`}>항목 보기</Button>
                {isPending
                  ? <Button disabled style={{ width: 118 }}>정보 확인 필요</Button>
                  : <Button tone={done ? 'soft' : undefined} style={{ width: 118 }} onClick={() => toggle(i)}>{done ? '확인 해제' : '확인했어요'}</Button>}
              </div>
            )
          })}
        </div>
        {pending >= 0 && (
          <div className="btn-row">
            <Button onClick={() => setOpen('task')}>연결된 할 일 보기</Button>
          </div>
        )}
      </Page>
      {open === 'result' && <ReviewResult type={type} onClose={() => setOpen(null)} />}
      {open === 'completed' && <ReviewResult type={type} completed onClose={() => setOpen(null)} />}
      {open === 'task' && <LinkedTask onClose={() => setOpen(null)} />}
      {open === 'batch' && <BatchTasks title={meta.title} type={type} onClose={() => setOpen(null)} />}
    </Shell>
  )
}

// HF-DOC-18 / 19 / 20 검토 결과
export function ReviewResult({ type, completed, onClose }) {
  if (completed) {
    return (
      <Dialog title="검토 결과" onClose={onClose} actions={<Button size={44} tone="ink" onClick={onClose}>확인</Button>}>
        <p className="t-control">온결 공방 사업계획서 · 8/8 항목 확인 완료</p>
        <p className="t-control">모든 작성 항목과 검토 결과를 확인했어요. 남은 실행할 일은 일정에서 관리해요.</p>
      </Dialog>
    )
  }
  const items = type === 'fund'
    ? [['필수 항목 누락', '리워드 구성과 제작·배송 계획에 입력할 내용이 남아 있어요.'], ['원본 제품 정보 변경', '제품의 판매가가 변경됐어요. 기존 문서와 비교하고 직접 반영해주세요.'], ['미확정 정보', '제작 일정을 확인한 뒤 확정된 내용으로 작성해주세요.']]
    : [['근거 자료 확인', '수익·비용 계획의 제작원가 근거 자료를 확인해주세요.']]
  return (
    <Dialog title="검토할 내용을 확인하세요" size="review" onClose={onClose}
      actions={<Button size={44} tone="ink" onClick={onClose}>문서로 돌아가기</Button>}>
      <p className="t-control">{META[type]?.title || META.fund.title} · {type === 'fund' ? '2/8' : '7/8'} 항목 확인 완료</p>
      {items.map(([t, b]) => (
        <div key={t} className="card">
          <p className="t-row-title">{t}</p>
          <p className="t-control">{b}</p>
        </div>
      ))}
      <p className="t-ui">모든 작성 항목과 검토 결과를 직접 확인해야 문서를 완료할 수 있어요.</p>
    </Dialog>
  )
}

// HF-DOC-21 문서에 연결된 할 일
function LinkedTask({ onClose }) {
  const [repeat, setRepeat] = useState('없음')
  return (
    <Dialog title="연결된 할 일" onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>문서로 돌아가기</Button><Button size={44} tone="ink" onClick={onClose}>완료로 표시</Button></>}>
      <p className="t-ui">출처 · 칠보 팔찌 펀딩 상세페이지 / 제작·배송 계획</p>
      <Field id="lt-task" label="할 일" defaultValue="공방 제작 수량 확인" />
      <Field id="lt-date" label="날짜 · 선택" defaultValue="날짜 미정" />
      <div className="row">
        <p className="t-control" style={{ width: 120 }}>반복</p>
        {['없음', '매주', '매월'].map((r) => <Choice key={r} selected={repeat === r} onClick={() => setRepeat(r)}>{r}</Choice>)}
      </div>
    </Dialog>
  )
}

// HF-DOC-26 남은 할 일 · 일괄 확인
function BatchTasks({ title, type, onClose }) {
  const [rows, setRows] = useState([
    { on: true, text: '펀딩 안내글 게시', date: '12월 10일' },
    { on: true, text: '최종 포장 상태 확인', date: '12월 12일' },
  ])
  const set = (i, patch) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)))
  const count = rows.filter((r) => r.on).length
  const done = () => go(paths.done(type))
  return (
    <Dialog title="남은 실행할 일을 정리하세요." size="batch" onClose={onClose}>
      <p className="t-ui c-body">추가할 일을 골라 주세요. 날짜는 비워도 돼요.</p>
      <p className="t-control">{title}</p>
      {rows.map((r, i) => (
        <div key={i} className="card">
          <div><Choice selected={r.on} onClick={() => set(i, { on: !r.on })}>추가할 일</Choice></div>
          <div className="field-row">
            <Field id={`bt-${i}`} label="할 일 내용" value={r.text} onChange={(e) => set(i, { text: e.target.value })} />
            <Field id={`bd-${i}`} label="날짜 · 선택" value={r.date} onChange={(e) => set(i, { date: e.target.value })} />
          </div>
        </div>
      ))}
      <div className="dialog__actions dialog__actions--split">
        <p className="t-ui">{count}개 선택됨 · 확인 후 등록</p>
        <span className="btn-row btn-row--tight">
          <Button size={44} onClick={done}>추가 없이 완료</Button>
          <Button size={44} tone="ink" disabled={!count} onClick={done}>선택한 할 일 등록·완료</Button>
        </span>
      </div>
    </Dialog>
  )
}

// HF-DOC-27 / 28 문서 작성 완료
export function Done({ type = 'fund' }) {
  const meta = META[type] || META.fund
  return (
    <Shell section="docs">
      <Page title="문서 작성을 마쳤어요." subtitle={`${meta.title}의 작성·검토가 완료됐어요.`}>
        <div className="cols-3">
          <InfoCard title="문서 작성 완료" body="모든 항목 작성·직접 검토 완료" />
          <InfoCard title="남은 실행할 일" body="기존 할 일과 새로 등록한 일을 확인하세요." />
          <InfoCard title="프로젝트 준비 진행 중" body="문서 완료와 실행 상태는 별도로 관리해요." />
        </div>
        <div className="card card--muted">
          <p className="t-heading">정리된 문서를 확인하고 활용하세요.</p>
          <p className="t-ui">제공 양식에 맞춘 문서로 미리보고, 수정 가능한 Word 또는 PDF로 내려받을 수 있어요.</p>
          <div className="btn-row btn-row--tight">
            <Button tone="ink" href={paths.preview(type)}>미리보기·다운로드</Button>
            <Button href={paths.docs}>문서 목록</Button>
          </div>
        </div>
        <Section title="연결된 실행할 일">
          <p className="t-ui">이미 연결한 할 일과 방금 등록한 일을 일정에서 이어서 관리해요.</p>
          <div className="btn-row"><Button href={paths.schedule}>연결된 할 일 확인</Button></div>
        </Section>
      </Page>
    </Shell>
  )
}

function Paper({ type }) {
  if (type === 'fund') {
    return (
      <div className="paper">
        <p className="t-heading">펀딩 상세페이지</p>
        <p className="t-heading" style={{ fontSize: 24 }}>칠보 팔찌 펀딩 상세페이지</p>
        <p className="t-ui">작성·검토 완료본</p>
        <div className="divider" />
        <p className="t-heading" style={{ fontSize: 24 }}>프로젝트 소개</p>
        <p className="t-ui">칠보 컬러 팔찌와 미니 목걸이의 특징, 리워드와 제작·배송 계획을 정리합니다.</p>
        <div className="row row--top">
          {[0, 1].map((i) => (
            <div key={i} className="photo" style={{ width: 208 }}>
              <div className="photo__image" style={{ height: 96 }}><img src={productPhoto} alt="" /></div>
              <p className="t-caption">본문 이미지</p>
            </div>
          ))}
        </div>
        <p className="t-row-title" style={{ fontSize: 16 }}>리워드 구성</p>
        <div className="table">
          <div className="table__head t-ui"><span className="table__grow">항목</span><span style={{ width: 120 }}>금액</span></div>
          <div className="table__row t-ui" style={{ minHeight: 60 }}><span className="table__grow">팔찌 2개 + 목걸이 1개</span><span style={{ width: 120 }}>99,000원</span></div>
        </div>
        <p className="t-ui">제작 → 검수 → 포장·발송 / 확인한 일정과 후원자 안내를 함께 정리합니다.</p>
      </div>
    )
  }
  return (
    <div className="paper">
      <p className="t-heading">사업계획서</p>
      <p className="t-row-title">온결 공방</p>
      <p className="t-ui c-body">{type === 'brand' ? '브랜드 전체' : '칠보 팔찌 컬렉션'} · 작성 완료</p>
      <div className="divider" />
      <p className="t-row-title" style={{ fontSize: 16 }}>01  브랜드와 사업 개요</p>
      <p className="t-control">직접 만든 칠보 장신구로 일상에 작은 색을 더하는 공방입니다.</p>
      <p className="t-row-title" style={{ fontSize: 16 }}>02  제품 라인업</p>
      <div className="table">
        <div className="table__head t-ui"><span className="table__grow">제품</span><span className="table__grow">주요 특징</span></div>
        <div className="table__row t-ui" style={{ minHeight: 52 }}><span className="table__grow">칠보 컬러 팔찌</span><span className="table__grow">컬러·크기 4개 옵션</span></div>
      </div>
      <p className="t-ui" style={{ textAlign: 'center' }}>1</p>
    </div>
  )
}

// HF-DOC-30 / 31 미리보기·다운로드 (+ DOC-29 팝업)
export function Preview({ type = 'fund', dialog }) {
  const [format, setFormat] = useState('Word')
  const [open, setOpen] = useState(dialog === 'download')
  const [toast, setToast] = useState('')
  // HF / Toast / exportToast
  const download = () => setToast('파일을 준비하고 있어요.')
  return (
    <Shell section="docs">
      <Page title="완성한 문서를 확인하고 내려받으세요." subtitle="제공 양식의 표·항목 순서·페이지 구성을 유지한 Word·PDF로 활용하세요.">
        <div className="preview">
          <div className="preview__sheet"><Paper type={type} /></div>
          <div className="preview__side">
            <div className="card">
              <p className="t-row-title" style={{ fontSize: 16 }}>파일 형식</p>
              <div className="choice-row choice-row--tight">
                <Choice selected={format === 'Word'} onClick={() => setFormat('Word')}>Word · 수정 가능</Choice>
                <Choice selected={format === 'PDF'} onClick={() => setFormat('PDF')}>PDF</Choice>
              </div>
              <div className="btn-row btn-row--tight">
                <Button tone="ink" onClick={() => download('Word')}>Word 내려받기</Button>
                <Button tone="ink" onClick={() => download('PDF')}>PDF 내려받기</Button>
              </div>
              <p className="t-ui">모든 항목 작성·검토 완료</p>
            </div>
            <div className="card">
              <p className="t-row-title" style={{ fontSize: 16 }}>문서와 실행 상태</p>
              <p className="t-control">남은 할 일은 일정에서 계속 관리해요.</p>
              <div className="btn-row"><Button href={paths.docs}>문서 목록</Button></div>
            </div>
          </div>
        </div>
      </Page>
      {open && (
        <Dialog title="미리보기·다운로드" size="medium" onClose={() => setOpen(false)}>
          <p className="t-control">온결 공방 사업계획서 · 브랜드 전체</p>
          <div className="preview">
            <div className="preview__sheet preview__sheet--small"><Paper type="brand" /></div>
            <div className="preview__side">
              <p className="t-row-title" style={{ fontSize: 16 }}>파일 형식 선택</p>
              <div className="btn-row btn-row--tight">
                <Button size={44} tone="ink" onClick={() => download('Word')}>Word 내려받기</Button>
                <Button size={44} tone="ink" onClick={() => download('PDF')}>PDF 내려받기</Button>
              </div>
              <p className="t-control">표·칸·항목 순서와 페이지 구성을 유지해요.</p>
              <p className="t-ui">작성·검토 완료</p>
            </div>
          </div>
        </Dialog>
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}
