// 11 SNS 글 · 이미지 · 게시할 일
// HF-AI-16 작성 조건 · AI-17 글 편집 · 이미지 순서 변경 · 이미지 누락 · AI-18 저장 완료
// HF-AI-19 게시할 일 연결 · AI-20 연결 완료 · AI-22 게시 이미지 선택
import { useState } from 'react'
import productPhoto from '../assets/product-bracelet.png'
import Shell from '../components/Shell.jsx'
import { Button, Choice, Dialog, Field, FormLayout, Page, Photo, Section, Toast } from '../components/ui.jsx'
import { go, paths } from '../router.js'

const BACK = `${paths.conversation('c1')}?s=answer`

function Pick({ title, options, value, onChange, help }) {
  return (
    <Section title={title}>
      <div className="choice-row">
        {options.map((o) => <Choice key={o} selected={value === o} onClick={() => onChange(o)}>{o}</Choice>)}
      </div>
      {help && <p className="t-ui">{help}</p>}
    </Section>
  )
}

// HF-AI-16 SNS 글 작성 조건
export function SnsSetup() {
  const [purpose, setPurpose] = useState('제품 소개')
  const [tone, setTone] = useState('브랜드 말투 사용')
  const [length, setLength] = useState('보통')
  return (
    <Shell section="chat">
      <Page title="SNS 글 작성 조건" subtitle="AI 채팅에서 선택한 제품을 참고해 글의 목적·말투·길이를 정하세요."
        actions={<Button href={BACK}>대화로 돌아가기</Button>}
        footer={{ note: '참고 제품·목적·말투·길이를 확인한 뒤 초안을 만들어요.', children: <Button tone="ink" href={paths.snsEdit}>초안 만들기</Button> }}>
        <FormLayout aside={
          <>
            <div className="card">
              <p className="t-row-title" style={{ fontSize: 16 }}>참고 제품 1개</p>
              <Photo src={productPhoto} meta="제품에 등록된 사진" />
              <p className="t-control">칠보 장식·은 체인 / 레드·블루 / S·M</p>
              <div className="btn-row"><Button href={paths.product('p1')}>제품 정보 보기</Button></div>
            </div>
            <div className="card">
              <p className="t-row-title" style={{ fontSize: 16 }}>원본 대화 연결</p>
              <p className="t-control">칠보 팔찌 활용 시작하기<br />글을 저장해도 원본 제품과 대화로 돌아갈 수 있어요.</p>
            </div>
          </>
        }>
          <Pick title="글의 목적" options={['제품 소개', '펀딩 안내', '제작 과정']} value={purpose} onChange={setPurpose} />
          <Pick title="말투" options={['브랜드 말투 사용', '담백하게', '친근하게']} value={tone} onChange={setTone} help="브랜드에 기록한 표현과 피할 표현을 참고해요." />
          <Pick title="길이" options={['짧게', '보통', '길게']} value={length} onChange={setLength} />
          <Field id="sns-extra" multiline label="추가 요청 · 선택" defaultValue="제품의 색과 소재를 소개하고, 일상의 착용 장면을 담아주세요." />
        </FormLayout>
      </Page>
    </Shell>
  )
}

const IMAGES = [
  { id: 'main', label: '대표 컷' },
  { id: 'detail', label: '디테일 컷' },
]

// HF-AI-17 SNS 글 편집 (+ 이미지 순서 변경 · 이미지 누락 · AI-22 · AI-18~20)
export function SnsEdit({ state, dialog }) {
  const [images, setImages] = useState(state === 'missing' ? [] : IMAGES)
  const [selected, setSelected] = useState(0)
  const [open, setOpen] = useState(dialog || null)
  const [toast, setToast] = useState('')
  const [memo, setMemo] = useState({ main: '대표 컷', detail: '디테일 컷' })
  const move = (dir) => {
    const to = selected + dir
    if (to < 0 || to >= images.length) return
    const next = [...images]
    ;[next[selected], next[to]] = [next[to], next[selected]]
    setImages(next)
    setSelected(to)
  }
  const ready = images.length > 0

  return (
    <Shell section="chat">
      <Page title="SNS 글 편집" subtitle="직접 수정한 본문과 게시 이미지를 문서에 저장하세요."
        actions={<Button href={BACK}>대화로 돌아가기</Button>}
        footer={{
          note: ready ? '본문과 게시 이미지가 준비되면 문서에 저장할 수 있어요.' : '게시 이미지를 1개 이상 선택하면 저장할 수 있어요.',
          children: <Button tone="blue" disabled={!ready} onClick={() => setOpen('saved')}>문서에 저장</Button>,
        }}>
        <FormLayout aside={
          <>
            <div className="card">
              <p className="t-row-title" style={{ fontSize: 16 }}>작성 조건</p>
              <p className="t-control">제품 소개 / 브랜드 말투 / 보통 길이<br />참고 제품 · 칠보 컬러 팔찌</p>
            </div>
            <div className="card">
              <p className="t-row-title" style={{ fontSize: 16 }}>SNS에 직접 게시해요.</p>
              <p className="t-control">본문·이미지를 준비하고 복사·내려받아 사용하세요.<br />플랫폼에서는 게시할 일과 완료 여부를 관리해요.</p>
              <div className="btn-row"><Button onClick={() => setToast('복사했어요.')}>본문·해시태그 복사</Button></div>
            </div>
          </>
        }>
          <Field id="sns-body" multiline label="본문 · 필수" defaultValue={'오늘의 옷차림에 작은 색 하나를 더해보세요.\n직접 색을 입힌 칠보 장식과 은 체인으로 만든 컬러 팔찌를 소개합니다.'} />
          <Field id="sns-tags" label="해시태그 · 선택" defaultValue="#온결공방 #칠보팔찌 #핸드메이드" />
          <Section title="게시 이미지 · 필수">
            {ready ? (
              <>
                <div className="row row--top">
                  {images.map((img, i) => (
                    <button key={img.id} type="button" className="photo-pick" aria-pressed={selected === i} onClick={() => setSelected(i)}>
                      <span className="photo__image"><img src={productPhoto} alt={img.label} /></span>
                      <span className="t-ui">{img.label}</span>
                    </button>
                  ))}
                </div>
                <div className="btn-row">
                  <Button onClick={() => setOpen('images')}>이미지 선택</Button>
                  <Button onClick={() => move(-1)} disabled={selected === 0}>앞으로</Button>
                  <Button onClick={() => move(1)} disabled={selected === images.length - 1}>뒤로</Button>
                  <Button onClick={() => { setImages(images.filter((_, i) => i !== selected)); setSelected(0) }}>제외</Button>
                </div>
                <div className="field-row">
                  {images.map((img, i) => (
                    <Field key={img.id} id={`memo-${img.id}`} label={`이미지 0${i + 1} 내부 메모 · 선택`} value={memo[img.id]}
                      onChange={(e) => setMemo({ ...memo, [img.id]: e.target.value })} />
                  ))}
                </div>
                <p className="t-ui">이미지 내부 메모는 공개 본문·복사·이미지 내려받기에 포함하지 않아요.</p>
              </>
            ) : (
              <div className="notice notice--roomy">
                <p className="t-control">게시할 이미지를 1개 이상 선택해 주세요.</p>
                <div className="btn-row"><Button tone="ink" onClick={() => setOpen('images')}>이미지 선택</Button></div>
              </div>
            )}
          </Section>
        </FormLayout>
      </Page>

      {open === 'images' && (
        <ImageSelectDialog value={images.map((i) => i.id)} onClose={() => setOpen(null)}
          onApply={(ids) => { setImages(IMAGES.filter((i) => ids.includes(i.id))); setSelected(0); setOpen(null) }} />
      )}
      {open === 'saved' && (
        <Dialog title="SNS 글을 문서에 저장했어요." size="sns" onClose={() => setOpen(null)}
          actions={<><Button size={44} href={BACK}>대화로 돌아가기</Button><Button size={44} href={paths.docManage('sns')}>저장된 글 보기</Button><Button size={44} tone="ink" onClick={() => setOpen('posting')}>게시할 일 연결</Button></>}>
          <p className="t-row-title" style={{ fontSize: 16 }}>칠보 컬러 팔찌 첫 소개글 · SNS 글</p>
          <p className="t-control">본문과 게시 이미지가 준비됐어요. 게시할 일을 연결하고, 저장한 글에서 복사·이미지 내려받기를 이어갈 수 있어요.</p>
          <p className="t-ui">글 작성 완료와 SNS 게시 완료는 별도로 관리해요. 자동으로 게시하지 않아요.</p>
        </Dialog>
      )}
      {open === 'posting' && (
        <Dialog title="게시할 내용을 확인하고 날짜를 정하세요." size="post" onClose={() => setOpen(null)}
          actions={<><Button onClick={() => setOpen(null)}>취소</Button><Button size={44} tone="ink" onClick={() => setOpen('posted')}>게시할 일 연결</Button></>}>
          <p className="t-control">연결 문서 · 칠보 컬러 팔찌 첫 소개글</p>
          <Field id="post-task" label="할 일 내용" defaultValue="SNS 소개글 직접 게시" />
          <Field id="post-date" label="게시할 날짜" defaultValue="2026.11.28" />
          <p className="t-ui">SNS에는 직접 게시한 뒤 할 일을 완료로 표시해요. 같은 문서에 이미 연결된 일이 있으면 기존 기록을 사용해요.</p>
        </Dialog>
      )}
      {open === 'posted' && (
        <Dialog title="게시할 일을 연결했어요." size="post" onClose={() => setOpen(null)}
          actions={<><Button size={44} href={BACK}>대화로 돌아가기</Button><Button size={44} tone="ink" href={paths.docManage('sns')}>저장된 글 보기</Button></>}>
          <div className="card">
            <p className="t-row-title" style={{ fontSize: 16 }}>SNS 소개글 직접 게시</p>
            <p className="t-control">2026.11.28 · 미완료 · SNS 홍보</p>
          </div>
          <p className="t-control">글 작성은 완료됐고, 직접 게시할 일은 남아 있어요.</p>
        </Dialog>
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

// HF-AI-22 SNS 게시 이미지 선택
function ImageSelectDialog({ value, onClose, onApply }) {
  const [ids, setIds] = useState(value.length ? value : IMAGES.map((i) => i.id))
  const toggle = (id) => setIds(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])
  return (
    <Dialog title="게시할 이미지를 선택하세요." size="sns" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button size={44} tone="ink" disabled={!ids.length} onClick={() => onApply(ids)}>선택한 이미지 적용</Button></>}>
      <p className="t-control">칠보 컬러 팔찌 · 제품에 등록된 이미지</p>
      <div className="cols-2">
        {IMAGES.map((img) => (
          <div key={img.id} className="stack-16">
            <Photo src={productPhoto} meta={img.label} width={240} />
            <div><Choice selected={ids.includes(img.id)} onClick={() => toggle(img.id)}>게시 이미지로 사용</Choice></div>
          </div>
        ))}
      </div>
      <p className="t-ui">게시 이미지 선택과 순서는 이 SNS 글에만 반영해요. 원본 제품 사진은 유지해요.</p>
    </Dialog>
  )
}
