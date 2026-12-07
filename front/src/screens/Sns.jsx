// AI-16 SNS 글 작성 조건 · AI-17 SNS 글 편집 · AI-18 저장 완료 · AI-19 게시할 날짜 · AI-20 일정 추가 완료 · AI-22 게시 사진 선택
import { useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell } from '../components/Shell.jsx'
import { Button, ChipGroup, FormField, Modal, ModalHead, Toast } from '../components/ui.jsx'
import { brand } from '../data/sample.js'
import productPhoto from '../assets/img/product-bracelet.jpg'

function SnsLayout({ title, sub, children, footer, side }) {
  return (
    <div className="sns">
      <header className="row g16" style={{ padding: '32px 0 0' }}>
        <h1 className="t-30b grow">{title}</h1>
        <Button variant="secondary" onClick={() => go('/chat')}>
          대화로 돌아가기
        </Button>
      </header>
      {sub && <p className="t-14r" style={{ marginTop: 12 }}>{sub}</p>}
      <div className="sns__body scroll-y">
        <div className="row-top g24">
          <div className="col g24" style={{ width: 1080, flexShrink: 0 }}>
            {children}
          </div>
          {side}
        </div>
      </div>
      <footer className="row g16" style={{ height: 88, flexShrink: 0 }}>
        {footer}
      </footer>
    </div>
  )
}

/* AI-16 */
export function SnsSetup() {
  const [purpose, setPurpose] = useState(['제품 소개'])
  const [tone, setTone] = useState(['브랜드 말투 사용'])
  const [length, setLength] = useState(['보통'])
  const [extra, setExtra] = useState('제품의 색과 소재를 소개하고, 일상의 착용 장면을 담아주세요.')
  return (
    <AppShell scope="project" active="chat">
      <SnsLayout
        title="SNS 게시물 준비"
        sub="이미지 게시물에 전할 내용과 브랜드 말투를 정해요. 게시할 채널은 활용할 때 선택할 수 있어요."
        footer={
          <>
            <p className="t-14r grow">선택한 제품과 작성 조건으로 초안을 만들어요. 날짜는 저장한 뒤 정할 수 있어요.</p>
            <Button onClick={() => go('/chat/sns/edit')}>초안 만들기</Button>
          </>
        }
      >
        <div className="col g24">
          <p className="t-16sb">글의 목적</p>
          <ChipGroup options={['제품 소개', '펀딩 안내', '제작 과정']} value={purpose} onChange={setPurpose} multiple={false} />
        </div>
        <div className="col g24">
          <p className="t-16sb">말투</p>
          <ChipGroup options={['브랜드 말투 사용', '담백하게', '친근하게']} value={tone} onChange={setTone} multiple={false} />
          <p className="t-14r">브랜드에 기록한 표현과 피할 표현을 참고해요.</p>
        </div>
        <div className="col g24">
          <p className="t-16sb">길이</p>
          <ChipGroup options={['짧게', '보통', '길게']} value={length} onChange={setLength} multiple={false} />
        </div>
        <FormField multiline label="추가 요청" value={extra} onChange={setExtra} />
        <div className="card">
          <p className="t-16sb">참고 제품 1개</p>
          <div className="col g8">
            <img src={productPhoto} alt="" style={{ width: 240, height: 112, objectFit: 'cover', borderRadius: 12 }} />
            <p className="t-14r">제품에 등록된 사진</p>
          </div>
          <p className="t-16r">칠보 장식·은 체인 / 레드·블루 / S·M</p>
          <div>
            <Button variant="secondary" onClick={() => go('/products/bracelet')}>
              제품 정보 보기
            </Button>
          </div>
        </div>
        <div className="card">
          <p className="t-16sb">원본 대화 연결</p>
          <p className="t-14r">
            칠보 팔찌 활용 시작하기
            <br />
            글을 저장해도 원본 제품과 대화로 돌아갈 수 있어요.
          </p>
        </div>
      </SnsLayout>
    </AppShell>
  )
}

const CAPTION = '오늘의 옷차림에 작은 색 하나를 더해보세요.\n직접 색을 입힌 칠보 장식과 은 체인으로 만든 컬러 팔찌를 소개합니다.'
const TAGS = '#온결공방 #칠보팔찌 #핸드메이드'

function PhotoSelectDialog({ selected, onApply, onClose }) {
  const [sel, setSel] = useState(selected)
  const toggle = (c) => setSel((a) => (a.includes(c) ? a.filter((x) => x !== c) : [...a, c]))
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title="게시할 사진 선택" onClose={onClose}>
        칠보 컬러 팔찌 · 제품에 등록된 이미지
      </ModalHead>
      <div className="row-top g16" style={{ gap: 96 }}>
        {['대표 컷', '디테일 컷'].map((c) => (
          <div key={c} className="col g16">
            <div className="col g8">
              <img src={productPhoto} alt={c} style={{ width: 240, height: 112, objectFit: 'cover', borderRadius: 12 }} />
              <p className="t-14r">{c}</p>
            </div>
            <div>
              <button type="button" className="chip" aria-pressed={sel.includes(c)} onClick={() => toggle(c)}>
                {sel.includes(c) ? '게시 이미지로 사용' : '선택'}
              </button>
            </div>
          </div>
        ))}
      </div>
      <p className="t-13r">선택과 순서는 이 게시물에만 반영해요. 제품의 원본 사진은 유지해요.</p>
      <div className="row g16" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary">사진 추가</Button>
        <Button variant="text" onClick={onClose}>
          취소
        </Button>
        <Button onClick={() => onApply(sel)}>선택한 이미지 적용</Button>
      </div>
    </Modal>
  )
}

function SavedDialog({ onClose, onSchedule }) {
  return (
    <Modal width={480} radius={8} onClose={onClose}>
      <ModalHead title="게시 준비를 마쳤어요" onClose={onClose}>
        칠보 컬러 팔찌 첫 소개글 · SNS 글
      </ModalHead>
      <p className="t-16r">고른 사진과 공개 캡션을 저장했어요. 복사·다운로드하거나 게시할 날짜를 정해보세요.</p>
      <p className="t-13r">게시 준비 완료 · SNS에 직접 게시한 뒤 실행 상태를 기록해요.</p>
      <div className="row g12" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={() => go('/chat')}>
          대화로 돌아가기
        </Button>
        <Button variant="secondary" onClick={() => go('/docs/manage/sns')}>
          저장된 글 보기
        </Button>
        <Button onClick={onSchedule}>게시할 날짜 정하기</Button>
      </div>
    </Modal>
  )
}

function PostDateDialog({ onClose, onDone }) {
  const [task, setTask] = useState('SNS 소개글 직접 게시')
  const [date, setDate] = useState('2026.11.28')
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title="게시할 날짜 정하기" onClose={onClose}>
        연결 문서 · 칠보 컬러 팔찌 첫 소개글
      </ModalHead>
      <FormField label="할 일 내용" value={task} onChange={setTask} />
      <FormField label="게시할 날짜" value={date} onChange={setDate} />
      <p className="t-16r">작업 일정에 날짜를 추가해요. SNS에 자동 게시되지 않으며, 날짜는 나중에 바꿀 수 있어요.</p>
      <div className="row g16" style={{ justifyContent: 'flex-end' }}>
        <Button variant="text" onClick={onClose}>
          취소
        </Button>
        <Button icon="calendar-plus" onClick={() => onDone({ task, date })}>
          일정에 추가
        </Button>
      </div>
    </Modal>
  )
}

function PostDoneDialog({ task, onClose }) {
  return (
    <Modal width={480} radius={8} onClose={onClose}>
      <ModalHead title="작업 일정에 추가했어요" onClose={onClose} />
      <div className="card card--r8">
        <p className="t-18sb">{task.task}</p>
        <p className="t-16r">{`${task.date} · 미완료 · SNS 홍보`}</p>
      </div>
      <p className="t-13r">게시 자료는 준비됐어요. SNS에 직접 게시한 뒤 할 일을 완료로 표시해주세요.</p>
      <div className="row g12" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={() => go('/chat')}>
          대화로 돌아가기
        </Button>
        <Button onClick={() => go('/docs/manage/sns')}>저장된 글 보기</Button>
      </div>
    </Modal>
  )
}

/* AI-17 ~ AI-22 */
export function SnsEdit() {
  const [cuts, setCuts] = useState(['대표 컷', '디테일 컷'])
  const [memo, setMemo] = useState({ '대표 컷': '대표 컷', '디테일 컷': '디테일 컷' })
  const [caption, setCaption] = useState(CAPTION)
  const [tags, setTags] = useState(TAGS)
  const [dialog, setDialog] = useState(null)
  const [task, setTask] = useState(null)
  const [toast, setToast] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(`${caption}\n\n${tags}`).catch(() => {})
    setToast(true)
  }
  const overlay =
    dialog === 'photos' ? (
      <PhotoSelectDialog
        selected={cuts}
        onClose={() => setDialog(null)}
        onApply={(sel) => {
          setCuts(sel)
          setDialog(null)
        }}
      />
    ) : dialog === 'saved' ? (
      <SavedDialog onClose={() => setDialog(null)} onSchedule={() => setDialog('date')} />
    ) : dialog === 'date' ? (
      <PostDateDialog
        onClose={() => setDialog(null)}
        onDone={(t) => {
          setTask(t)
          setDialog('done')
        }}
      />
    ) : dialog === 'done' ? (
      <PostDoneDialog task={task} onClose={() => setDialog(null)} />
    ) : null
  return (
    <AppShell scope="project" active="chat" overlay={overlay}>
      <SnsLayout
        title="칠보 팔찌 소개"
        footer={
          <>
            <p className="t-14r grow">사진·문구·가격·날짜를 확인한 뒤 저장해주세요.</p>
            <Button variant="secondary" icon="copy" onClick={copy}>
              본문·해시태그 복사
            </Button>
            <Button onClick={() => setDialog('saved')}>확인하고 저장</Button>
          </>
        }
        side={
          <aside className="sns-preview">
            <div className="col g4" style={{ padding: 16 }}>
              <p className="t-16sb">게시물 미리보기</p>
              <p className="t-14r c-secondary">이미지 게시물 · 게시 전 확인</p>
            </div>
            {cuts[0] && <img src={productPhoto} alt="" style={{ width: '100%', height: 312, objectFit: 'cover' }} />}
            <div className="col g12" style={{ padding: 16 }}>
              <p className="t-16sb">{brand.name}</p>
              <p className="t-16r pre">{caption}</p>
              <p className="t-14r c-secondary">{tags}</p>
              <p className="t-13r c-secondary">실제 채널에서는 이미지와 글이 다르게 표시될 수 있어요.</p>
              <div className="col g8" style={{ padding: 12, background: 'var(--ax-bg-subtle)', borderRadius: 8 }}>
                <p className="t-14r c-secondary">작성 조건</p>
                <p className="t-16r">
                  제품 소개 · 브랜드 말투
                  <br />
                  보통 길이
                </p>
                <p className="t-14r c-secondary">저장한 뒤 게시할 날짜를 정할 수 있어요.</p>
              </div>
              <p className="t-14r c-secondary">작성 중 → 확인하고 저장 → 게시 준비</p>
            </div>
          </aside>
        }
      >
        <div className="row between">
          <p className="t-14r">게시 이미지(필수)</p>
          <Button variant="secondary" onClick={() => setDialog('photos')}>
            사진 추가·선택
          </Button>
        </div>
        <div className="row-top g16">
          {cuts.map((c, i) => (
            <div key={c} className="col g8 grow">
              <img src={productPhoto} alt={c} style={{ width: '100%', height: 248, objectFit: 'cover', borderRadius: 12, ...(i === 1 ? { transform: 'scale(1)', objectPosition: '45% 60%' } : null) }} />
              <p className="t-14r">{c}</p>
            </div>
          ))}
          {cuts.length === 0 && <p className="t-14r c-secondary">게시할 사진을 선택해주세요.</p>}
        </div>
        <div>
          <Button variant="secondary" onClick={() => setCuts((a) => a.slice(0, -1))}>
            제외
          </Button>
        </div>
        <div className="row-top g16">
          {cuts.map((c) => (
            <FormField key={c} label={`${c} 작업 메모 · 비공개`} value={memo[c]} onChange={(v) => setMemo((m) => ({ ...m, [c]: v }))} style={{ flex: 1 }} />
          ))}
        </div>
        <p className="t-14r">작업 메모는 비공개예요. 캡션 복사와 이미지 다운로드에 포함되지 않아요.</p>
        <FormField multiline label="게시 캡션 · 공개" value={caption} onChange={setCaption} />
        <FormField label="해시태그" value={tags} onChange={setTags} />
      </SnsLayout>
      {toast && <Toast onDone={() => setToast(false)}>복사했어요.</Toast>}
    </AppShell>
  )
}
