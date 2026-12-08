// SNS 글: /sns/new(?from=대화) · /sns/:id
// Figma AI-16 작성 조건, AI-17 편집, AI-18 저장 완료, AI-19·20 게시할 날짜, AI-22 게시 이미지 선택
import { useRef, useState } from 'react'
import { CalendarPlus, Copy, ImagePlus } from 'lucide-react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, Empty, Field, Input, TextArea, dot, today } from '../../ui/kit.jsx'
import { Modal, toast } from '../../ui/overlay.jsx'
import { go, replace } from '../../lib/router.js'
import { add, alive, patch, simulate, uid, useCurrent, useStore } from '../../data/store.js'
import { mainProductOf } from './parts.jsx'
import { aiSuggest } from '../../api/ai.js'
import './ai.css'

const PURPOSES = ['제품 소개', '펀딩 안내', '제작 과정']
const TONES = ['브랜드 말투 사용', '담백하게', '친근하게']
const LENGTHS = ['짧게', '보통', '길게']
const DEFAULT_REQ = '제품의 색과 소재를 소개하고, 일상의 착용 장면을 담아주세요.'
const CUT_NAMES = ['대표 컷', '디테일 컷']
const cutName = (i) => CUT_NAMES[i] || `이미지 ${i + 1}`

export default function SnsPage({ params, query }) {
  const id = params.id
  const doc = useStore((s) => (id === 'new' ? null : alive(s.docs).find((d) => d.id === id)))
  if (id !== 'new' && (!doc || doc.kind !== 'sns')) {
    return (
      <AppShell nav="chat" width="wide" title="SNS 글">
        <Empty title="SNS 글을 찾을 수 없어요." body="지운 글이거나 다른 프로젝트의 글이에요." action={<Button onClick={() => go('/docs?kind=sns')}>SNS 글 목록</Button>} />
      </AppShell>
    )
  }
  const from = doc?.convId || query?.from || null
  // 본문이 없으면 작성 조건부터 정한다
  if (!doc || !doc.steps?.body?.caption) return <Conditions key={id} doc={doc} from={from} />
  return <Editor key={id} doc={doc} from={from} />
}

const backToChat = (from) => go(from ? `/chat/${from}` : '/chat')

function Choices({ label, options, value, onChange }) {
  return (
    <div className="ai-row" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" className="hf-btn hf-btn--secondary ai-choice" aria-pressed={value === o} onClick={() => onChange(o)}>
          {o}
        </button>
      ))}
    </div>
  )
}

// 조건에 맞춰 예시 캡션을 만든다 (실제 AI 대신)
function draftCaption(c, product) {
  const name = product?.name || '칠보 컬러 팔찌'
  const friendly = c.tone === '친근하게'
  const plain = c.tone === '담백하게'
  const lines = []
  if (c.purpose === '펀딩 안내') lines.push(friendly ? `${name}, 곧 펀딩으로 먼저 만나보실 수 있어요!` : `${name}을 펀딩으로 먼저 소개합니다.`)
  else if (c.purpose === '제작 과정') lines.push(plain ? '도안부터 소성까지, 한 점씩 손으로 만듭니다.' : '도안을 그리고 색을 입혀 굽기까지, 한 점씩 손으로 만들어요.')
  else lines.push(plain ? '옷차림에 작은 색 하나를 더합니다.' : '오늘의 옷차림에 작은 색 하나를 더해보세요.')
  if (c.length !== '짧게') {
    lines.push(
      friendly
        ? `직접 색을 입힌 칠보 장식과 은 체인으로 만든 ${name.replace(/^칠보 /, '')}를 소개해요!`
        : `직접 색을 입힌 칠보 장식과 은 체인으로 만든 ${name.replace(/^칠보 /, '')}를 소개합니다.`,
    )
  }
  if (c.length === '길게') {
    lines.push(product?.material ? `${product.material}으로 가볍게 만들어 일상에서 편하게 착용할 수 있어요.` : '가벼운 체인으로 일상에서 편하게 착용할 수 있어요.')
  }
  return lines.join('\n')
}

// ── AI-16 SNS 게시물 준비 ──
function Conditions({ doc, from }) {
  const { project, brand, state } = useCurrent()
  const product = (doc?.productIds?.length && alive(state.products).find((p) => p.id === doc.productIds[0])) || mainProductOf(state, project?.id)
  const conv = useStore((s) => (from ? alive(s.conversations).find((c) => c.id === from) : null))
  const saved = doc?.steps?.conditions || {}
  const [c, setC] = useState({ purpose: saved.purpose || '제품 소개', tone: saved.tone || '브랜드 말투 사용', length: saved.length || '보통', request: saved.request ?? DEFAULT_REQ })
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const set = (p) => setC((x) => ({ ...x, ...p }))

  const create = async () => {
    setBusy(true)
    setFailed(false)
    let caption
    try {
      const lastAi = (conv?.messages || []).filter((m) => m.role === 'assistant' && m.status !== 'error').pop()
      const r = await aiSuggest({
        projectId: project?.id,
        kind: 'sns',
        field: '이미지 게시물 캡션',
        text: doc?.steps?.body?.caption || '',
        request: `목적: ${c.purpose} · 말투: ${c.tone} · 길이: ${c.length}. ${c.request || ''}`.trim(),
        context: [
          product && { label: '제품', value: [product.name, product.summary, product.material && `소재: ${product.material}`, product.price != null && `판매가: ${product.price}원`].filter(Boolean).join(' / ') },
          brand && { label: '브랜드', value: [brand.name, brand.intro || brand.description].filter(Boolean).join(' / ') },
          conv && { label: '원본 대화', value: [conv.title, typeof lastAi?.text === 'string' ? lastAi.text.slice(0, 1500) : ''].filter(Boolean).join('\n') },
        ].filter(Boolean),
        fallback: () => draftCaption(c, product),
      })
      caption = r.text
    } catch (e) {
      setBusy(false)
      setFailed(e?.message || true)
      return
    }
    const steps = {
      ...(doc?.steps || {}),
      conditions: c,
      body: { caption, hashtags: doc?.steps?.body?.hashtags || [brand?.name, product?.name, '핸드메이드'].filter(Boolean).map((t) => `#${t.replace(/\s+/g, '')}`).join(' ') },
    }
    const images = doc?.images?.length
      ? doc.images
      : (product?.photos || []).slice(0, 2).map((src, i) => ({ id: uid('img'), src, original: src, edit: null, memo: cutName(i) }))
    if (doc) {
      patch('docs', doc.id, { steps, images, ...(from && !doc.convId ? { convId: from } : {}) })
    } else {
      const made = add('docs', {
        projectId: project?.id || null,
        kind: 'sns',
        title: `${product?.name || project?.name || 'SNS'} 첫 소개글`,
        purpose: 'SNS 홍보',
        productIds: product ? [product.id] : [],
        steps,
        step: 1,
        status: 'draft',
        images,
        review: {},
        convId: from,
      })
      replace(`/sns/${made.id}`)
    }
  }

  return (
    <AppShell nav="chat" width="wide" head={false}>
      <div className="ai-sns">
        <header className="ai-sns__head">
          <div className="ai-sns__title">
            <h1 className="t-30b">SNS 게시물 준비</h1>
            <Button onClick={() => backToChat(from)}>대화로 돌아가기</Button>
          </div>
          <p className="t-14r">이미지 게시물에 전할 내용과 브랜드 말투를 정해요. 게시할 채널은 활용할 때 선택할 수 있어요.</p>
        </header>
        <div className="ai-sns__scroll">
          <div className="ai-sns__form">
            <section className="ai-sns__sec">
              <h2 className="t-16s">글의 목적</h2>
              <Choices label="글의 목적" options={PURPOSES} value={c.purpose} onChange={(v) => set({ purpose: v })} />
            </section>
            <section className="ai-sns__sec">
              <h2 className="t-16s">말투</h2>
              <Choices label="말투" options={TONES} value={c.tone} onChange={(v) => set({ tone: v })} />
              <p className="t-14r" style={{ marginTop: -7 }}>
                브랜드에 기록한 표현과 피할 표현을 참고해요.
              </p>
            </section>
            <section className="ai-sns__sec">
              <h2 className="t-16s">길이</h2>
              <Choices label="길이" options={LENGTHS} value={c.length} onChange={(v) => set({ length: v })} />
            </section>
            <Field label="추가 요청">
              {({ id }) => <TextArea id={id} rows={3} className="ai-sns__area" value={c.request} onChange={(e) => set({ request: e.target.value })} />}
            </Field>
            <div className="ai-sns__box">
              <p className="t-16s">참고 제품 {product ? 1 : 0}개</p>
              {product ? (
                <div className="ai-sns__product">
                  <figure>
                    {product.photos?.[0] ? <img src={product.photos[0]} alt={`${product.name} 사진`} /> : <div className="ai-sns__noimg">사진 없음</div>}
                    <figcaption className="t-14r">제품에 등록된 사진</figcaption>
                  </figure>
                  <div className="ai-cap__row">
                    <p className="t-16s">{product.name}</p>
                    <p className="t-16r">
                      {[product.material?.replace(/\s·\s/g, '·'), (product.colors || []).join('·'), (product.sizes || []).map((x) => String(x).split(' ')[0]).join('·')].filter(Boolean).join(' / ')}
                    </p>
                    <div>
                      <Button onClick={() => go(`/products/${product.id}`)}>제품 정보 보기</Button>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="t-14r">등록한 제품이 없어요. 제품을 등록하면 사진과 정보를 함께 쓸 수 있어요.</p>
              )}
            </div>
            {conv && (
              <div className="ai-sns__box ai-sns__origin">
                <p className="t-16s">원본 대화 연결</p>
                <p className="t-14r" style={{ whiteSpace: 'pre-line' }}>
                  {`${conv.title}\n글을 저장해도 원본 제품과 대화로 돌아갈 수 있어요.`}
                </p>
              </div>
            )}
          </div>
        </div>
        <footer className="ai-sns__foot">
          {failed ? (
            <p className="t-14r hf-error" role="alert" style={{ flex: 1 }}>
              초안을 만들지 못했어요. {typeof failed === 'string' ? `${failed} ` : ''}입력한 조건은 그대로 있어요. 다시 시도해 주세요.
            </p>
          ) : (
            <p className="t-14r" style={{ flex: 1 }}>
              {busy ? '선택한 조건으로 초안을 만들고 있어요.' : '선택한 제품과 작성 조건으로 초안을 만들어요. 날짜는 저장한 뒤 정할 수 있어요.'}
            </p>
          )}
          <Button variant="primary" loading={busy} disabled={busy} onClick={create}>
            {failed ? '다시 시도' : '초안 만들기'}
          </Button>
        </footer>
      </div>
    </AppShell>
  )
}

// ── AI-17 SNS 글 편집 ──
function Editor({ doc, from }) {
  const { brand, state } = useCurrent()
  const product = alive(state.products).find((p) => p.id === doc.productIds?.[0]) || null
  const [caption, setCaption] = useState(doc.steps.body.caption || '')
  const [tags, setTags] = useState(doc.steps.body.hashtags || '')
  const [images, setImages] = useState(() => (doc.images || []).filter((x) => !x.deletedAt))
  const [sel, setSel] = useState(null)
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  const [modal, setModal] = useState(null) // 'pick' | 'saved' | 'post' | { type:'posted', task }
  const cond = doc.steps.conditions

  const errImages = tried && !images.length ? '게시할 사진을 한 장 이상 골라주세요.' : null
  const errCaption = tried && !caption.trim() ? '게시 캡션을 입력해주세요.' : null

  const copy = async () => {
    try {
      await navigator.clipboard.writeText([caption.trim(), tags.trim()].filter(Boolean).join('\n\n'))
      toast('본문과 해시태그를 복사했어요.')
    } catch {
      toast('복사하지 못했어요. 다시 시도해 주세요.', { tone: 'error' })
    }
  }

  const save = async () => {
    setTried(true)
    if (!images.length || !caption.trim()) return
    setBusy(true)
    try {
      await simulate()
    } catch {
      setBusy(false)
      toast('저장하지 못했어요. 입력한 내용은 그대로 있어요. 다시 시도해 주세요.', { tone: 'error' })
      return
    }
    setBusy(false)
    patch('docs', doc.id, (d) => ({
      images,
      steps: { ...d.steps, body: { ...d.steps.body, caption: caption.trim(), hashtags: tags.trim() } },
      status: 'done',
      review: { ...(d.review || {}), body: true },
    }))
    setModal('saved')
  }

  const setMemo = (i, memo) => setImages((list) => list.map((x, j) => (j === i ? { ...x, memo } : x)))
  const condText = cond ? `${cond.purpose} · ${cond.tone === '브랜드 말투 사용' ? '브랜드 말투' : cond.tone}\n${cond.length} 길이` : '제품 소개 · 브랜드 말투\n보통 길이'

  return (
    <AppShell nav="chat" width="wide" head={false}>
      <div className="ai-sns">
        <header className="ai-sns__head ai-sns__head--tight">
          <div className="ai-sns__title">
            <h1 className="t-30b">{doc.title}</h1>
            <Button onClick={() => backToChat(from)}>대화로 돌아가기</Button>
          </div>
        </header>
        <div className="ai-sns__scroll">
          <div className="ai-sns__grid">
            <div className="ai-sns__form">
              <section className="ai-sns__sec">
                <div className="ai-sns__label-row">
                  <span className="t-14r" id="sns-images-label">
                    게시 이미지(필수)
                  </span>
                  <Button icon={ImagePlus} onClick={() => setModal('pick')}>
                    사진 추가·선택
                  </Button>
                </div>
                {images.length ? (
                  <div className="ai-sns__images" role="group" aria-labelledby="sns-images-label">
                    {images.map((x, i) => (
                      <button key={x.id} type="button" className="ai-sns__img" aria-pressed={sel === x.id} onClick={() => setSel(sel === x.id ? null : x.id)}>
                        <img src={x.src} alt={x.memo || cutName(i)} />
                        <span className="t-14r">{x.memo || cutName(i)}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="ai-sns__empty">
                    <p className="t-14r">게시할 사진이 없어요. 제품 사진에서 고르거나 새 사진을 추가해주세요.</p>
                  </div>
                )}
                {errImages && (
                  <p className="hf-error" role="alert">
                    {errImages}
                  </p>
                )}
                {images.length > 0 && (
                  <div>
                    <Button
                      onClick={() => {
                        const target = sel || (images.length === 1 ? images[0].id : null)
                        if (!target) return toast('제외할 사진을 먼저 눌러 고르세요.')
                        setImages((l) => l.filter((x) => x.id !== target))
                        setSel(null)
                      }}
                    >
                      제외
                    </Button>
                  </div>
                )}
                {images.length > 0 && (
                  <div className="ai-sns__memos">
                    {images.map((x, i) => (
                      <Field key={x.id} label={`${cutName(i)} 작업 메모 · 비공개`}>
                        {({ id }) => <Input id={id} className="ai-sns__input" value={x.memo || ''} onChange={(e) => setMemo(i, e.target.value)} />}
                      </Field>
                    ))}
                  </div>
                )}
                <p className="t-14r">작업 메모는 비공개예요. 캡션 복사와 이미지 다운로드에 포함되지 않아요.</p>
              </section>
              <Field label="게시 캡션 · 공개" error={errCaption}>
                {({ id, invalid }) => <TextArea id={id} rows={3} className="ai-sns__area" invalid={invalid} value={caption} onChange={(e) => setCaption(e.target.value)} />}
              </Field>
              <Field label="해시태그">{({ id }) => <Input id={id} className="ai-sns__input" value={tags} onChange={(e) => setTags(e.target.value)} />}</Field>
            </div>
            <aside className="ai-sns__preview" aria-label="게시물 미리보기">
              <div className="ai-sns__pv-head">
                <p className="t-16s">게시물 미리보기</p>
                <p className="t-14r c-secondary">이미지 게시물 · 게시 전 확인</p>
              </div>
              {images[0] ? <img className="ai-sns__pv-img" src={images[0].src} alt="" /> : <div className="ai-sns__pv-img ai-sns__noimg">사진을 골라주세요</div>}
              <div className="ai-sns__pv-body">
                <p className="t-16s">{brand?.name}</p>
                <p className="t-16r" style={{ lineHeight: '22px', whiteSpace: 'pre-line' }}>
                  {caption || '게시 캡션을 입력하면 여기에 보여요.'}
                </p>
                {tags && <p className="t-14r c-secondary">{tags}</p>}
                <p className="t-14r c-secondary">실제 채널에서는 이미지와 글이 다르게 표시될 수 있어요.</p>
                <div className="ai-sns__cond">
                  <p className="t-14r c-secondary">작성 조건</p>
                  <p className="t-16r" style={{ lineHeight: '22px', whiteSpace: 'pre-line' }}>
                    {condText}
                  </p>
                  <p className="t-14r c-secondary">저장한 뒤 게시할 날짜를 정할 수 있어요.</p>
                </div>
                <p className="t-14r c-secondary">작성 중 → 확인하고 저장 → 게시 준비</p>
              </div>
            </aside>
          </div>
        </div>
        <footer className="ai-sns__foot">
          <p className="t-14r" style={{ flex: 1 }}>
            {busy ? '저장 중…' : '사진·문구·가격·날짜를 확인한 뒤 저장해주세요.'}
          </p>
          <Button icon={Copy} onClick={copy} disabled={!caption.trim() && !tags.trim()}>
            본문·해시태그 복사
          </Button>
          <Button variant="primary" loading={busy} disabled={busy} onClick={save}>
            확인하고 저장
          </Button>
        </footer>
      </div>

      {modal === 'pick' && (
        <PickModal
          product={product}
          current={images}
          onClose={() => setModal(null)}
          onApply={(next) => {
            setImages(next)
            setSel(null)
            setModal(null)
          }}
        />
      )}
      {modal === 'saved' && <SavedModal doc={doc} from={from} onPost={() => setModal('post')} onClose={() => setModal(null)} />}
      {modal === 'post' && <PostModal doc={doc} onClose={() => setModal(null)} onDone={(task) => setModal({ type: 'posted', task })} />}
      {modal?.type === 'posted' && <PostedModal task={modal.task} doc={doc} from={from} onClose={() => setModal(null)} />}
    </AppShell>
  )
}

// ── AI-22 게시할 사진 선택 ──
function PickModal({ product, current, onClose, onApply }) {
  // 제품 사진 + 이미 고른 사진(직접 추가한 사진 포함)을 한 목록으로
  const [pool, setPool] = useState(() => {
    const list = current.map((x) => ({ ...x }))
    ;(product?.photos || []).forEach((src, i) => {
      if (!list.some((x) => x.original === src && x.fromProduct === i) && !list.some((x, j) => x.src === src && j === i))
        list.push({ id: uid('img'), src, original: src, edit: null, memo: cutName(i), fromProduct: i })
    })
    return list
  })
  const [on, setOn] = useState(() => new Set(current.map((x) => x.id)))
  const file = useRef(null)
  const toggle = (id) =>
    setOn((s) => {
      const n = new Set(s)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })
  const addFile = (f) => {
    if (!f) return
    if (!f.type.startsWith('image/')) return toast('사진 파일만 올릴 수 있어요.', { tone: 'error' })
    if (f.size > 3 * 1024 * 1024) return toast('사진이 너무 커요. 3MB 이하로 올려 주세요.', { tone: 'error' })
    const r = new FileReader()
    r.onload = () => {
      const img = { id: uid('img'), src: r.result, original: r.result, edit: null, memo: '' }
      setPool((p) => [...p, img])
      setOn((s) => new Set(s).add(img.id))
    }
    r.readAsDataURL(f)
  }
  return (
    <Modal
      title="게시할 사진 선택"
      onClose={onClose}
      width={720}
      className="ai-modal"
      actions={
        <>
          <input ref={file} type="file" accept="image/*" hidden onChange={(e) => addFile(e.target.files?.[0])} />
          <Button icon={ImagePlus} onClick={() => file.current?.click()} style={{ marginRight: 'auto' }}>
            사진 추가
          </Button>
          <Button variant="ghost" onClick={onClose}>
            취소
          </Button>
          <Button variant="primary" onClick={() => onApply(pool.filter((x) => on.has(x.id)).map(({ fromProduct, ...x }) => x))}>
            선택한 이미지 적용
          </Button>
        </>
      }
    >
      <p className="ai-modal-sub">{product ? `${product.name} · 제품에 등록된 이미지` : '게시할 사진을 추가해주세요.'}</p>
      <div className="ai-pick">
        {pool.map((x, i) => (
          <div key={x.id} className="ai-pick__item">
            <img src={x.src} alt={x.memo || cutName(i)} />
            <p className="t-14r">{x.memo || cutName(i)}</p>
            <button type="button" className="ai-mini-btn ai-pick__use" aria-pressed={on.has(x.id)} onClick={() => toggle(x.id)}>
              {on.has(x.id) ? '게시 이미지로 사용 중' : '게시 이미지로 사용'}
            </button>
          </div>
        ))}
      </div>
      <p className="ai-note ai-note--sm">선택과 순서는 이 게시물에만 반영해요. 제품의 원본 사진은 유지해요.</p>
    </Modal>
  )
}

// ── AI-18 게시 준비를 마쳤어요 ──
function SavedModal({ doc, from, onPost, onClose }) {
  return (
    <Modal
      title="게시 준비를 마쳤어요"
      onClose={onClose}
      width={480}
      className="ai-modal ai-modal--actions3"
      actions={
        <>
          <Button onClick={() => backToChat(from)}>대화로 돌아가기</Button>
          <Button onClick={() => go(`/docs/${doc.id}/review`)}>저장된 글 보기</Button>
          <Button variant="primary" icon={CalendarPlus} onClick={onPost}>
            게시할 날짜 정하기
          </Button>
        </>
      }
    >
      <p className="ai-modal-sub">{doc.title} · SNS 글</p>
      <p className="t-16r" style={{ lineHeight: '22px' }}>
        고른 사진과 공개 캡션을 저장했어요. 복사·다운로드하거나 게시할 날짜를 정해보세요.
      </p>
      <p className="t-13r">게시 준비 완료 · SNS에 직접 게시한 뒤 실행 상태를 기록해요.</p>
    </Modal>
  )
}

const plusDays = (n) => {
  const d = new Date(`${today()}T00:00:00`)
  d.setDate(d.getDate() + n)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// ── AI-19 게시할 날짜 정하기 ──
function PostModal({ doc, onClose, onDone }) {
  const { project } = useCurrent()
  const [title, setTitle] = useState('SNS 소개글 직접 게시')
  const [date, setDate] = useState(plusDays(3))
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  const submit = async () => {
    setTried(true)
    if (!title.trim() || !date) return
    setBusy(true)
    try {
      await simulate()
    } catch {
      setBusy(false)
      toast('일정에 추가하지 못했어요. 다시 시도해 주세요.', { tone: 'error' })
      return
    }
    const task = add('tasks', {
      projectId: project?.id || doc.projectId || null,
      title: title.trim(),
      date,
      memo: `연결 문서 · ${doc.title}`,
      status: 'todo',
      color: '#6e0000',
      repeat: 'none',
      deletedAt: null,
      source: { kind: 'doc', id: doc.id },
    })
    onDone(task)
  }
  return (
    <Modal
      title="게시할 날짜 정하기"
      onClose={onClose}
      width={720}
      className="ai-modal"
      actions={
        <>
          <Button variant="ghost" onClick={onClose}>
            취소
          </Button>
          <Button variant="primary" loading={busy} disabled={busy} onClick={submit}>
            일정에 추가
          </Button>
        </>
      }
    >
      <p className="ai-modal-sub">연결 문서 · {doc.title}</p>
      <Field label="할 일 내용" required error={tried && !title.trim() ? '할 일 내용을 입력해주세요.' : null}>
        {({ id, invalid }) => <Input id={id} className="ai-sns__input" invalid={invalid} value={title} onChange={(e) => setTitle(e.target.value)} />}
      </Field>
      <Field label="게시할 날짜" required error={tried && !date ? '게시할 날짜를 골라주세요.' : null}>
        {({ id, invalid }) => <Input id={id} type="date" className="ai-sns__input" invalid={invalid} value={date} onChange={(e) => setDate(e.target.value)} />}
      </Field>
      <p className="t-16r" style={{ lineHeight: '22px' }}>
        작업 일정에 날짜를 추가해요. SNS에 자동 게시되지 않으며, 날짜는 나중에 바꿀 수 있어요.
      </p>
    </Modal>
  )
}

// ── AI-20 작업 일정에 추가했어요 ──
function PostedModal({ task, doc, from, onClose }) {
  return (
    <Modal
      title="작업 일정에 추가했어요"
      onClose={onClose}
      width={480}
      className="ai-modal"
      actions={
        <>
          <Button onClick={() => backToChat(from)}>대화로 돌아가기</Button>
          <Button variant="primary" onClick={() => go(`/docs/${doc.id}/review`)}>
            저장된 글 보기
          </Button>
        </>
      }
    >
      <button type="button" className="ai-sns__task" onClick={() => go(`/schedule/task/${task.id}`)}>
        <span className="t-18s">{task.title}</span>
        <span className="t-16r">{dot(task.date)} · 미완료 · SNS 홍보</span>
      </button>
      <p className="t-14r">게시 자료는 준비됐어요. SNS에 직접 게시한 뒤 할 일을 완료로 표시해주세요.</p>
    </Modal>
  )
}

