// AI 어시 화면 부품: 입력창, 오른쪽 안내, 겹침 패널(참고 정보·참고 범위·지난 대화·참고 자료·다음 작업·할 일 등록)
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, CalendarDays, Check, Copy, ImagePlus, ListChecks, Send, SlidersHorizontal, Square, X } from 'lucide-react'
import { Button, Checkbox, Field, IconButton, Input, dot } from '../../ui/kit.jsx'
import { Drawer, Modal } from '../../ui/overlay.jsx'
import { go } from '../../lib/router.js'
import { shrinkImage } from '../../lib/image.js'
import { alive, uid, useCurrent, useStore } from '../../data/store.js'
import { ALL_SCOPES, SCOPES } from './responder.js'
import { fillComposer, send, stop, takeDraft, useEngine } from './engine.js'

export const projectConvs = (s, projectId) =>
  alive(s.conversations)
    .filter((c) => c.projectId === projectId)
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))

export function mainProductOf(s, projectId) {
  const list = alive(s.products).filter((p) => p.projectId === projectId && p.status !== 'draft')
  return list.find((p) => p.id === 'prd-1') || list[0] || null
}

export function scopeLabel(scope) {
  if (!scope || scope.length === ALL_SCOPES.length) return '선택한 자료만 참고'
  if (scope.length === 0) return '자료 없이 대화'
  return `선택한 자료만 참고 · ${scope.length}개`
}

const kdate = (iso) => {
  const d = new Date(iso)
  return `${d.getMonth() + 1}월 ${d.getDate()}일`
}
export const dayKey = (iso) => {
  const d = new Date(iso)
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
}
export const isToday = (iso) => iso && dayKey(iso) === dayKey(new Date().toISOString())
export { kdate }

// ── 입력창 (Composer dock) ──
// 채팅 사진: 한 번에 4장, 대화 하나에 담을 수 있는 사진 크기 합계
const MAX_IMAGES = 4
const CONV_IMAGE_BUDGET = 2_400_000
const imageSize = (messages = []) => messages.reduce((n, m) => n + (m.images || []).reduce((k, x) => k + (x.src?.length || 0), 0), 0)

export function Composer({ convId, scope, placeholder, onScope, onSent }) {
  const eng = useEngine()
  const [text, setText] = useState('')
  const [images, setImages] = useState([])
  const [note, setNote] = useState('')
  const [over, setOver] = useState(false)
  const ref = useRef(null)
  const fileRef = useRef(null)
  const busy = !!eng.gen
  const mine = busy && eng.gen.convId === convId
  const used = useStore((s) => (convId ? imageSize(s.conversations.find((c) => c.id === convId)?.messages) : 0))

  const addFiles = async (list) => {
    const files = [...(list || [])].filter((f) => f.type.startsWith('image/'))
    if (!files.length) {
      if (list?.length) setNote('사진 파일만 붙일 수 있어요. JPG·PNG 같은 사진을 골라주세요.')
      return
    }
    const room = MAX_IMAGES - images.length
    if (room <= 0) {
      setNote(`사진은 한 번에 ${MAX_IMAGES}장까지 붙일 수 있어요.`)
      return
    }
    setNote(files.length > room ? `사진은 한 번에 ${MAX_IMAGES}장까지 붙일 수 있어서 앞의 ${room}장만 넣었어요.` : '')
    const next = []
    for (const f of files.slice(0, room)) {
      try {
        next.push({ id: uid('img'), name: f.name || '사진', src: await shrinkImage(f, { max: 1024, quality: 0.8 }) })
      } catch {
        setNote(`‘${f.name}’ 사진을 열지 못했어요. 다른 사진으로 다시 골라주세요.`)
      }
    }
    setImages((cur) => [...cur, ...next].slice(0, MAX_IMAGES))
    requestAnimationFrame(() => ref.current?.focus())
  }

  // 요청 수정하기·생성 중지 때 넘겨받은 글
  useEffect(() => {
    if (eng.draft && (eng.draft.convId || null) === (convId || null)) {
      setText(eng.draft.text)
      setImages(eng.draft.images || [])
      takeDraft()
      requestAnimationFrame(() => ref.current?.focus())
    }
  }, [eng.draft, convId])

  // 글 길이에 맞춰 높이를 늘린다
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(240, Math.max(42, el.scrollHeight))}px`
  }, [text])

  const ready = !!text.trim() || images.length > 0
  const submit = () => {
    if (busy || !ready) return
    const size = images.reduce((n, x) => n + x.src.length, 0)
    if (images.length && used + size > CONV_IMAGE_BUDGET) {
      setNote('이 대화에는 사진을 더 담을 수 없어요. ‘＋ 새 대화’에서 사진을 붙여주세요.')
      return
    }
    const id = send(convId || null, text, images.length ? { images: images.map(({ id, name, src }) => ({ id, name, src })) } : {})
    setText('')
    setImages([])
    setNote('')
    onSent?.(id)
  }

  return (
    <div className="ai-dock">
      <label className="ai-dock__label" htmlFor="ai-composer">
        AI에게 질문하기
      </label>
      <div
        className={`ai-composer ${over ? 'is-over' : ''}`}
        onDragOver={(e) => {
          if (mine || ![...e.dataTransfer.types].includes('Files')) return
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget) && setOver(false)}
        onDrop={(e) => {
          if (mine) return
          e.preventDefault()
          setOver(false)
          addFiles(e.dataTransfer.files)
        }}
      >
        {images.length > 0 && !mine && (
          <ul className="ai-composer__imgs" aria-label="붙인 사진">
            {images.map((x, i) => (
              <li key={x.id}>
                <img src={x.src} alt={`붙인 사진 ${i + 1}`} />
                <IconButton label={`사진 ${i + 1} 빼기`} icon={X} size={14} className="ai-composer__imgx" onClick={() => setImages(images.filter((y) => y.id !== x.id))} />
              </li>
            ))}
          </ul>
        )}
        <textarea
          id="ai-composer"
          ref={ref}
          className="ai-composer__input"
          rows={1}
          value={mine ? '' : text}
          disabled={mine}
          placeholder={mine ? '답변을 작성하고 있어요.' : placeholder}
          onChange={(e) => setText(e.target.value)}
          onPaste={(e) => {
            const files = [...(e.clipboardData?.files || [])].filter((f) => f.type.startsWith('image/'))
            if (files.length) {
              e.preventDefault()
              addFiles(files)
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault()
              submit()
            }
          }}
        />
        <div className="ai-composer__bar">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => {
              addFiles(e.target.files)
              e.target.value = ''
            }}
          />
          <Button icon={ImagePlus} disabled={mine || images.length >= MAX_IMAGES} onClick={() => fileRef.current?.click()}>
            사진 첨부
          </Button>
          <Button icon={SlidersHorizontal} onClick={onScope}>
            참고 범위
          </Button>
          <span className="ai-composer__scope">{scopeLabel(scope)}</span>
          {mine ? (
            <Button icon={Square} onClick={stop}>
              생성 중지
            </Button>
          ) : (
            <Button variant="primary" icon={Send} className="ai-send" disabled={busy || !ready} onClick={submit}>
              보내기
            </Button>
          )}
        </div>
      </div>
      {note && (
        <p className="ai-dock__note" role="status">
          {note}
        </p>
      )}
      <p className="ai-dock__hint">AI 답변은 틀릴 수 있어요. 문서나 일정에 반영하기 전에 확인해주세요.</p>
    </div>
  )
}

// ── 오른쪽 안내: 참고 정보 (새 대화) ──
const CAPS = [
  ['자료 찾기', '제품·문서·참고 자료에서 필요한 기록 찾기'],
  ['요약·비교하기', '긴 메모와 여러 조건을 간단하게 정리하기'],
  ['소개 문구 다듬기', '제품 특징과 제작 의도가 드러나게 고치기'],
  ['펀딩·SNS 초안 만들기', '등록한 정보를 바탕으로 글의 초안 준비하기'],
  ['다음 할 일 정리하기', '준비할 일과 확인할 조건을 목록으로 만들기'],
  ['일정으로 연결하기', '제안한 내용과 날짜를 확인하고 직접 등록하기'],
]

export function InfoAside() {
  const { project } = useCurrent()
  return (
    <aside className="ai-aside" aria-label="참고 정보">
      <p className="t-14r c-secondary">현재 프로젝트</p>
      <div className="ai-cap__row">
        <p className="t-18s">{project?.name}</p>
        <p className="t-16r c-secondary">제품·문서·참고 자료를 바탕으로 답변해요. 참고 범위는 입력창에서 바꿀 수 있어요.</p>
      </div>
      <hr />
      <div className="ai-cap">
        <p className="t-18s">AI에게 요청할 수 있는 일</p>
        {CAPS.map(([t, b]) => (
          <div key={t} className="ai-cap__row">
            <p className="t-18s">{t}</p>
            <p className="t-14r c-secondary">{b}</p>
          </div>
        ))}
      </div>
      <p className="t-14r c-secondary">답변에 사용한 자료는 답변 아래에서 확인해요.</p>
    </aside>
  )
}

// ── 오른쪽 안내: 지난 대화 (대화 중) ──
export function HistoryAside({ currentId }) {
  const { project } = useCurrent()
  const convs = useStore((s) => projectConvs(s, project?.id))
  return (
    <aside className="ai-aside" aria-label="지난 대화">
      <div className="ai-cap__row">
        <p className="t-14r c-secondary">현재 프로젝트</p>
        <p className="t-16s">{project?.name}</p>
      </div>
      <hr />
      <div className="ai-hist__head">
        <h2 className="t-18s" style={{ flex: 1 }}>
          지난 대화
        </h2>
        <Button onClick={() => go('/chat/history')}>전체 대화 보기</Button>
      </div>
      <nav className="ai-hist ai-aside__grow" aria-label="최근 대화">
        {convs.slice(0, 8).map((c) => (
          <button
            key={c.id}
            type="button"
            className="ai-hist__item"
            aria-current={c.id === currentId ? 'page' : undefined}
            onClick={() => go(`/chat/${c.id}`)}
          >
            {c.title}
          </button>
        ))}
      </nav>
      <p className="t-14r c-secondary">제목을 누르면 이전 대화를 이어갈 수 있어요.</p>
    </aside>
  )
}

// ── AI-02 AI가 참고하는 자료 ──
export function InfoModal({ onClose }) {
  const { brand } = useCurrent()
  return (
    <Modal title="AI가 참고하는 자료" onClose={onClose} width={640} className="ai-modal">
      <div className="ai-box ai-box--16" style={{ gap: 4 }}>
        <p className="ai-box__title">브랜드 정보</p>
        <p className="t-14r">{brand?.name || '브랜드'} 소개 · 주요 제품 분야</p>
      </div>
      <div className="ai-box ai-box--16" style={{ gap: 4 }}>
        <p className="ai-box__title">프로젝트 자료</p>
        <p className="t-14r" style={{ whiteSpace: 'pre-line' }}>
          {'프로젝트 목적·목표, 제품·옵션\n문서·참고 자료, 할 일·정산'}
        </p>
      </div>
    </Modal>
  )
}

// ── AI-11 참고 범위 선택 ──
export function ScopeModal({ scope, onApply, onClose, onSummary }) {
  const { project, state } = useCurrent()
  const product = mainProductOf(state, project?.id)
  const [sel, setSel] = useState(() => new Set(scope || ALL_SCOPES))
  const toggle = (k) =>
    setSel((s) => {
      const n = new Set(s)
      n.has(k) ? n.delete(k) : n.add(k)
      return n
    })
  const label = (s) => (typeof s.label === 'function' ? s.label(product?.name) : s.label)
  const group = (g) =>
    SCOPES.filter((s) => s.group === g).map((s) => (
      <label key={s.key} className="ai-scope">
        <span className="hf-check">
          <input type="checkbox" checked={sel.has(s.key)} onChange={() => toggle(s.key)} />
          <span>{label(s)}</span>
        </span>
      </label>
    ))
  return (
    <Modal
      title="AI가 참고할 정보를 확인하세요."
      onClose={onClose}
      width={720}
      className="ai-modal"
      actions={
        <>
          <button type="button" className="ai-mini-btn ai-mini-btn--muted" style={{ marginRight: 'auto', marginLeft: 'auto' }} onClick={onSummary}>
            참고 자료 요약
          </button>
          <Button variant="ghost" onClick={onClose}>
            취소
          </Button>
          <Button variant="primary" onClick={() => onApply(ALL_SCOPES.filter((k) => sel.has(k)))}>
            선택한 범위 적용
          </Button>
        </>
      }
    >
      <p className="ai-modal-sub">AI가 답변할 때 참고할 자료를 선택하세요.</p>
      <div className="ai-scope-group">
        <p>브랜드 공통</p>
        {group('brand')}
      </div>
      <div className="ai-scope-group">
        <p>현재 프로젝트 · {project?.name}</p>
        {group('project')}
      </div>
      <p className="ai-note ai-note--sm">선택한 범위는 다음 요청부터 적용돼요. 모두 해제하면 자료 없이 대화해요.</p>
    </Modal>
  )
}

// ── GLOBAL 지난 대화 패널 ──
const TOPICS = ['전체', '촬영', '펀딩', 'SNS', '제작·발주', '사업계획·브랜드']

export function HistoryDrawer({ onClose }) {
  const { project } = useCurrent()
  const convs = useStore((s) => projectConvs(s, project?.id))
  const [topic, setTopic] = useState('전체')
  const list = topic === '전체' ? convs : convs.filter((c) => c.topic === topic)
  return (
    <Drawer onClose={onClose} width={464} label="지난 대화">
      <div className="ai-drawer">
        <div className="ai-drawer__head">
          <h2 className="t-24s" style={{ flex: 1 }}>
            지난 대화
          </h2>
          <button type="button" className="ai-mini-btn ai-mini-btn--wide" onClick={onClose}>
            닫기
          </button>
        </div>
        <div className="ai-cap__row">
          <p className="t-14m c-secondary">주제로 대화 찾기</p>
          <div className="ai-topics" role="group" aria-label="주제">
            {TOPICS.map((t) => (
              <button key={t} type="button" className="hf-btn hf-btn--secondary ai-choice ai-topic" aria-pressed={topic === t} onClick={() => setTopic(t)}>
                {t}
              </button>
            ))}
          </div>
          <p className="t-13r c-secondary">
            {topic === '전체' ? '전체' : topic} 대화 {list.length}개
          </p>
        </div>
        <div className="ai-drawer__list">
          {list.map((c) => (
            <button
              key={c.id}
              type="button"
              className="ai-drawer__item"
              onClick={() => {
                onClose()
                go(`/chat/${c.id}`)
              }}
            >
              <span className="t-14r">{c.title}</span>
              <span className="t-14r c-secondary">{dot(c.updatedAt)}</span>
              {c.summary && <span className="t-14r c-secondary">{c.summary}</span>}
            </button>
          ))}
          {!list.length && <p className="t-14r c-secondary" style={{ padding: '16px 4px' }}>이 주제의 대화가 아직 없어요.</p>}
        </div>
      </div>
    </Drawer>
  )
}

// ── AI-23 답변 참고 자료 ──
export function SourcesModal({ refs, onClose }) {
  return (
    <Modal title="답변 참고 자료" onClose={onClose} width={720} className="ai-modal">
      <p className="ai-modal-sub">{'답변에 사용한 자료와 확인한 내용을 함께 보세요.\n답변 작성 당시의 참고 자료이며, 현재 기록과 다를 수 있어요.'}</p>
      {refs.map((r) => (
        <div key={r.id} className="ai-box ai-box--16">
          <p className="ai-box__title">{r.title}</p>
          <p className="ai-box__text">{r.body}</p>
          <p className="t-14r">{r.scope}</p>
          <Button style={{ alignSelf: 'flex-start' }} onClick={() => go(r.link)}>
            원본 보기
          </Button>
        </div>
      ))}
    </Modal>
  )
}

// ── AI-24 이 답변으로 다음 작업 ──
export function NextModal({ convId, onClose }) {
  const items = [
    { title: '펀딩 문서 만들기', body: '제품을 선택하고, 기록된 정보를 바탕으로 항목별로 작성해요.', action: '제품 선택', to: '/docs/new/funding' },
    { title: 'SNS 글 작성', body: '목적·말투·길이를 정하고, 제품 소개글과 게시 이미지를 준비해요.', action: 'SNS 글 작성', to: `/sns/new${convId ? `?from=${convId}` : ''}` },
  ]
  return (
    <Modal title="이 답변으로 다음 작업" onClose={onClose} width={720} className="ai-modal">
      <p className="ai-modal-sub">대화의 내용을 필요한 문서 작업으로 이어가세요.</p>
      {items.map((x) => (
        <div key={x.title} className="ai-next">
          <p className="ai-box__title">{x.title}</p>
          <p className="t-16r">{x.body}</p>
          <button type="button" className="ai-link-btn" onClick={() => go(x.to)}>
            {x.action}
            <ArrowRight size={16} aria-hidden />
          </button>
        </div>
      ))}
    </Modal>
  )
}

// ── AI-13 할 일 등록 ──
export function TaskModal({ items, onClose, onSubmit }) {
  const [rows, setRows] = useState(() => items.map((x, i) => ({ key: i, on: true, title: x.title, date: x.date || '' })))
  const [tried, setTried] = useState(false)
  const set = (i, p) => setRows((r) => r.map((x, j) => (j === i ? { ...x, ...p } : x)))
  const picked = rows.filter((r) => r.on)
  const invalid = picked.some((r) => !r.title.trim())
  return (
    <Modal
      title="할 일 등록"
      onClose={onClose}
      width={720}
      className="ai-modal"
      actions={
        <>
          <Button variant="ghost" onClick={onClose}>
            취소
          </Button>
          <Button
            variant="primary"
            icon={ListChecks}
            disabled={!picked.length}
            onClick={() => {
              setTried(true)
              if (!invalid) onSubmit(picked.map((r) => ({ title: r.title.trim(), date: r.date || null })))
            }}
          >
            선택한 할 일 등록
          </Button>
        </>
      }
    >
      <p className="ai-modal-sub">등록할 항목을 하나 이상 선택하고 내용과 날짜를 확인해주세요.</p>
      {rows.map((r, i) => (
        <div key={r.key} className="ai-task-row">
          <Checkbox aria-label={`${r.title || '할 일'} 등록`} checked={r.on} onChange={(e) => set(i, { on: e.target.checked })} />
          <Field label="할 일 내용" required error={tried && r.on && !r.title.trim() ? '할 일 내용을 입력해주세요.' : null}>
            {({ id, invalid: inv }) => <Input id={id} invalid={inv} value={r.title} onChange={(e) => set(i, { title: e.target.value })} />}
          </Field>
          <Field label="날짜">{({ id }) => <Input id={id} type="date" value={r.date} onChange={(e) => set(i, { date: e.target.value })} />}</Field>
        </div>
      ))}
    </Modal>
  )
}

// ── AI-15 할 일을 등록했어요 ──
export function TaskDoneModal({ firstDate, onClose }) {
  return (
    <Modal
      title="할 일을 등록했어요."
      width={480}
      className="ai-modal"
      onClose={onClose}
      actions={
        <>
          <Button onClick={onClose}>돌아가기</Button>
          <Button variant="primary" icon={CalendarDays} onClick={() => go(firstDate ? `/schedule?view=list&date=${firstDate}` : '/schedule/undated')}>
            일정에서 확인
          </Button>
        </>
      }
    >
      <p className="ai-modal-sub">일정에서 확인하고 수정할 수 있어요.</p>
    </Modal>
  )
}

// ── AI-26~28 대화 위치 탐색 ──
export function PositionNav({ turns, current, onJump }) {
  const [hover, setHover] = useState(null)
  const shown = hover ?? null
  const top = useMemo(() => (shown == null ? 0 : shown * 36), [shown])
  if (turns.length < 2) return null
  return (
    <div className="ai-pos" onMouseLeave={() => setHover(null)}>
      <div className="ai-pos__marks" role="group" aria-label="대화 구간으로 이동">
        {turns.map((t, i) => (
          <button
            key={t.id}
            type="button"
            className="ai-pos__mark"
            aria-label={`${i + 1}번째 대화로 이동: ${t.title}`}
            aria-current={i === current ? 'true' : undefined}
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            onClick={() => onJump(i)}
          >
            <span />
          </button>
        ))}
      </div>
      {shown != null && turns[shown] && (
        <div className="ai-pos__preview" style={{ top: Math.max(0, top - 28) }} aria-hidden>
          <p className="t-14m">{turns[shown].title}</p>
          <p className="t-13r">{turns[shown].body}</p>
        </div>
      )}
    </div>
  )
}

export function CopyButton({ copied, onClick, label = '복사' }) {
  return (
    <button type="button" className="ai-mini-btn ai-a__copy" onClick={onClick} aria-live="polite">
      {copied ? <Check size={20} aria-hidden /> : <Copy size={20} aria-hidden />}
      {copied ? '복사 완료' : label}
    </button>
  )
}

export { fillComposer }
