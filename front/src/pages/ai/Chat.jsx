// AI 어시 대화 화면: /chat (새 대화 · 제품 등록 후 시작), /chat/:id (대화 이어가기)
// Figma HF / 03 AI CHAT AI-01 ~ AI-24, AI-26 ~ 28
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, CalendarCheck, Contact, Copy, FileText, FileSearch, ListChecks, MessageSquarePlus, MessageSquareText, MessagesSquare, Search, SlidersHorizontal } from 'lucide-react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, Empty } from '../../ui/kit.jsx'
import { Modal, toast } from '../../ui/overlay.jsx'
import { go, replace } from '../../lib/router.js'
import { add, alive, patch, useCurrent, useStore } from '../../data/store.js'
import RichText, { plainText } from './RichText.jsx'
import { PRESETS, TASKS_REQUEST } from './responder.js'
import { REAL, addMessage, editRequest, markCopied, regenerate, send, setDraftScope, useEngine } from './engine.js'
import { loadMessages } from './remote.js'
import {
  Composer,
  CopyButton,
  HistoryAside,
  HistoryDrawer,
  InfoAside,
  InfoModal,
  NextModal,
  PositionNav,
  ScopeModal,
  SourcesModal,
  TaskDoneModal,
  TaskModal,
  dayKey,
  isToday,
  kdate,
  mainProductOf,
  projectConvs,
} from './parts.jsx'
import './ai.css'

const PRESET_ICONS = { search: FileSearch, intro: MessageSquareText, list: ListChecks }
const WAITING = '현재 프로젝트의 제품 정보와 선택한 자료를 확인하고 있어요.\n질문에 맞는 답변을 정리하는 중이에요.'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    toast('복사하지 못했어요. 다시 시도해 주세요.', { tone: 'error' })
    return false
  }
}

const focusComposer = () => document.getElementById('ai-composer')?.focus()

export default function ChatPage({ params, query }) {
  const id = params?.id || null
  return <ChatView key={id || 'new'} id={id} query={query || {}} />
}

function ChatView({ id, query }) {
  const { project, state } = useCurrent()
  const conv = useStore((s) => (id ? alive(s.conversations).find((c) => c.id === id) : null))
  const eng = useEngine()
  const [modal, setModal] = useState(null) // { type, ... }
  const close = useCallback(() => setModal(null), [])
  const convSid = conv?._sid
  // 서버에 남은 메시지(다른 기기·예전 화면에서 나눈 대화)를 합친다
  useEffect(() => {
    if (REAL && convSid && !eng.gen) loadMessages(conv.id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [convSid])

  if (id && !conv) {
    return (
      <AppShell nav="chat" width="wide" title="AI 어시">
        <Empty title="대화를 찾을 수 없어요." body="지운 대화이거나 다른 프로젝트의 대화예요." action={<Button onClick={() => go('/chat')}>새 대화</Button>} />
      </AppShell>
    )
  }

  const scope = conv ? conv.scope : eng.scope
  const applyScope = (next) => {
    if (conv) patch('conversations', conv.id, { scope: next })
    else setDraftScope(next)
    close()
  }
  const hasConvs = projectConvs(state, project?.id).length > 0
  const product = mainProductOf(state, project?.id)
  const startMode = !conv && product && (query.start === 'product' || !hasConvs)
  const old = conv && conv.messages?.length && !isToday(conv.messages[conv.messages.length - 1].createdAt)
  const placeholder = !conv
    ? '제품이나 작업에 관해 궁금한 점을 물어보세요.'
    : old
      ? '지난 대화에 이어서 요청할 내용을 적어주세요.'
      : conv.messages?.at(-1)?.card?.type === 'tasksDone'
        ? '등록한 일에 대해 더 요청하거나 다른 작업을 이어가세요.'
        : '이어서 질문하거나 다음 작업을 요청하세요.'

  const sendNew = (text) => {
    const nid = send(null, text)
    if (nid) replace(`/chat/${nid}`)
  }

  return (
    <AppShell nav="chat" width="wide" head={false}>
      <div className="ai-chat">
        <header className="ai-chat__head">
          <h1 className="ai-chat__title">{conv?.title || 'AI 어시'}</h1>
          <div className="ai-chat__actions">
            <Button icon={FileText} onClick={() => setModal({ type: 'info' })}>
              참고 정보
            </Button>
            <Button icon={MessagesSquare} onClick={() => setModal({ type: 'drawer' })}>
              지난 대화
            </Button>
            {conv && (
              <Button icon={MessageSquarePlus} onClick={() => go('/chat')}>
                새 대화
              </Button>
            )}
          </div>
        </header>
        <div className="ai-chat__body">
          <div className="ai-chat__main">
            {conv ? (
              <Conversation conv={conv} old={old} setModal={setModal} />
            ) : startMode ? (
              <div className="ai-viewport">
                <StartGuide product={product} onTasks={() => sendNew(TASKS_REQUEST)} />
              </div>
            ) : (
              <div className="ai-viewport ai-viewport--center">
                <Welcome onPick={sendNew} />
              </div>
            )}
            <Composer
              convId={conv?.id || null}
              scope={scope}
              placeholder={placeholder}
              onScope={() => setModal({ type: 'scope' })}
              onSent={(nid) => !conv && nid && replace(`/chat/${nid}`)}
            />
          </div>
          {conv ? <HistoryAside currentId={conv.id} /> : <InfoAside />}
        </div>
      </div>

      {modal?.type === 'info' && <InfoModal onClose={close} />}
      {modal?.type === 'scope' && (
        <ScopeModal scope={scope} onApply={applyScope} onClose={close} onSummary={() => setModal({ type: 'info' })} />
      )}
      {modal?.type === 'drawer' && <HistoryDrawer onClose={close} />}
      {modal?.type === 'sources' && <SourcesModal refs={modal.refs} onClose={close} />}
      {modal?.type === 'next' && <NextModal convId={conv?.id} onClose={close} />}
      {modal?.type === 'tasks' && (
        <TaskModal
          items={modal.items}
          onClose={close}
          onSubmit={(rows) => {
            const made = rows.map((r) =>
              add('tasks', {
                projectId: project?.id || null,
                title: r.title,
                date: r.date,
                memo: '',
                status: 'todo',
                color: '#6e0000',
                repeat: 'none',
                deletedAt: null,
                source: { kind: 'ai', id: conv.id },
              }),
            )
            addMessage(conv.id, {
              text: '선택한 할 일을 등록했어요.\n등록한 일정은 날짜별로 확인할 수 있어요.',
              card: { type: 'tasksDone', items: made.map((t) => ({ id: t.id, title: t.title, date: t.date })) },
            })
            const first = made.map((t) => t.date).filter(Boolean).sort()[0] || null
            setModal({ type: 'taskDone', firstDate: first })
          }}
        />
      )}
      {modal?.type === 'taskDone' && <TaskDoneModal firstDate={modal.firstDate} onClose={close} />}
    </AppShell>
  )
}

// AI-01 제품 등록 후 시작
function StartGuide({ product, onTasks }) {
  const cards = [
    { title: '펀딩 문서 만들기', body: '리워드와 제작 계획의 초안을 준비해요.', action: '제품 선택으로', onClick: () => go('/docs/new/funding') },
    { title: 'SNS 글 작성', body: '목적과 말투에 맞는 게시글을 준비해요.', action: 'SNS 초안 준비', onClick: () => go('/sns/new') },
    { title: '할 일 정리', body: '준비할 일을 확인하고 일정에 등록해요.', action: '할 일 제안받기', lead: ListChecks, onClick: onTasks },
  ]
  return (
    <div className="ai-start">
      <div>
        <h2 className="ai-start__title">제품으로 무엇을 준비할까요?</h2>
        <p className="t-14r" style={{ marginTop: 12 }}>
          {product.name} 정보로 초안을 만들거나, 필요한 할 일을 정리해요.
        </p>
      </div>
      <div className="ai-start__cards">
        {cards.map((c) => (
          <div key={c.title} className="ai-start__card">
            <div className="ai-cap__row">
              <p className="t-18s">{c.title}</p>
              <p className="t-14r">{c.body}</p>
            </div>
            <button type="button" className="ai-link-btn" onClick={c.onClick}>
              {c.lead && <c.lead size={16} aria-hidden />}
              {c.action}
              <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        ))}
      </div>
      <div>
        <Button onClick={() => go(`/products/${product.id}`)}>제품 정보 보기</Button>
      </div>
    </div>
  )
}

// AI-03 새 대화
function Welcome({ onPick }) {
  return (
    <div className="ai-welcome">
      <div>
        <h2 className="ai-welcome__title">무엇을 도와드릴까요?</h2>
        <p className="ai-welcome__sub">현재 프로젝트의 제품·문서·참고 자료를 바탕으로 답해드려요.</p>
      </div>
      <div className="ai-welcome__presets">
        <p className="t-16s" style={{ lineHeight: '26px' }}>
          이런 요청도 가능해요
        </p>
        {PRESETS.map((p) => {
          const Icon = PRESET_ICONS[p.icon]
          return (
            <Button key={p.text} icon={Icon} className="ai-preset" onClick={() => onPick(p.text)}>
              {p.text}
            </Button>
          )
        })}
      </div>
    </div>
  )
}

// 메시지를 질문 하나 + 이어진 답변들로 묶는다
function groupTurns(messages) {
  const turns = []
  for (const m of messages || []) {
    if (m.role === 'user' || !turns.length) turns.push({ id: m.id, q: m.role === 'user' ? m : null, answers: m.role === 'user' ? [] : [m] })
    else turns[turns.length - 1].answers.push(m)
  }
  return turns
}

const cut = (t, n) => {
  const s = plainText(t).replace(/\s+/g, ' ').trim()
  return s.length > n ? `${s.slice(0, n)}…` : s
}

function Conversation({ conv, old, setModal }) {
  const eng = useEngine()
  const gen = eng.gen && eng.gen.convId === conv.id ? eng.gen : null
  const turns = groupTurns(conv.messages)
  const vp = useRef(null)
  const refs = useRef([])
  const stick = useRef(true)
  const [current, setCurrent] = useState(Math.max(0, turns.length - 1))
  const [far, setFar] = useState(false)

  const onScroll = () => {
    const el = vp.current
    if (!el) return
    const gap = el.scrollHeight - el.scrollTop - el.clientHeight
    stick.current = gap < 80
    setFar(gap > 240)
    let cur = 0
    refs.current.forEach((t, i) => {
      if (t && t.offsetTop - 40 <= el.scrollTop) cur = i
    })
    setCurrent(gap < 8 ? turns.length - 1 : cur)
  }

  // 처음 열면 최신 메시지로, 답변이 이어지면 아래에 붙어 있을 때만 따라간다
  useLayoutEffect(() => {
    const el = vp.current
    if (el) el.scrollTop = el.scrollHeight
  }, [])
  useLayoutEffect(() => {
    const el = vp.current
    if (el && stick.current) el.scrollTop = el.scrollHeight
  }, [conv.messages?.length, gen?.shown, gen?.phase])

  const jump = (i) => {
    const el = vp.current
    const t = refs.current[i]
    if (el && t) el.scrollTo({ top: t.offsetTop - 24, behavior: 'smooth' })
    setCurrent(i)
  }
  const latest = () => {
    const el = vp.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }

  const last = conv.messages[conv.messages.length - 1]
  const nav = turns.map((t) => {
    const a = t.answers.find((x) => x.nav) || t.answers[0]
    return {
      id: t.id,
      title: a?.nav?.title || cut(t.q?.text || (t.q?.images?.length ? `사진 ${t.q.images.length}장` : '') || a?.text || '', 22),
      body: a?.nav?.body || cut(a?.text || '', 60),
    }
  })

  let prevDay = isToday(conv.messages[0]?.createdAt) ? dayKey(conv.messages[0].createdAt) : null
  const showNext = !gen && last?.role === 'assistant' && last.status === 'done' && !last.card

  return (
    <>
      <div className="ai-viewport" ref={vp} onScroll={onScroll}>
        <div className="ai-stream">
          {turns.map((t, i) => {
            const at = (t.q || t.answers[0])?.createdAt
            const dk = at ? dayKey(at) : null
            const showDate = dk && dk !== prevDay && !isToday(at)
            prevDay = dk
            const pending = gen && t.q && gen.qid === t.q.id
            return (
              <div key={t.id} className="ai-turn" ref={(el) => (refs.current[i] = el)}>
                {showDate && <p className="ai-date">{kdate(at)}</p>}
                {t.q && <Question q={t.q} />}
                {t.answers.map((m) => (
                  <Answer key={m.id} m={m} conv={conv} isLast={m.id === last?.id && !gen} copied={eng.copied === m.id} setModal={setModal} />
                ))}
                {pending && <Pending gen={gen} />}
              </div>
            )
          })}
          {showNext && (
            <div className="ai-row ai-row--8">
              <Button variant="primary" icon={ListChecks} className="ai-btn-36" onClick={() => send(conv.id, TASKS_REQUEST)}>
                할 일로 정리
              </Button>
              <button type="button" className="ai-mini-btn ai-mini-btn--wide" onClick={() => setModal({ type: 'next' })}>
                더보기
              </button>
            </div>
          )}
          {old && !gen && (
            <div className="ai-old">
              <p className="ai-note ai-note--sm">지난 답변은 당시 자료를 기준으로 했어요.</p>
              <button type="button" className="ai-mini-btn" style={{ padding: 0 }} onClick={() => setModal({ type: 'info' })}>
                <FileText size={20} aria-hidden />
                현재 참고 정보 확인
              </button>
            </div>
          )}
        </div>
      </div>
      <PositionNav turns={nav} current={current} onJump={jump} />
      {far && (
        <button type="button" className="ai-latest" onClick={latest}>
          최신 메시지
        </button>
      )}
    </>
  )
}

// 사용자 질문: 붙인 사진(누르면 크게) + 글
function Question({ q }) {
  const [big, setBig] = useState(null)
  const imgs = q.images || []
  return (
    <>
      {imgs.length > 0 && (
        <ul className={`ai-q__imgs ${imgs.length === 1 ? 'is-one' : ''}`} aria-label="붙인 사진">
          {imgs.map((x, i) => (
            <li key={x.id || i}>
              <button type="button" onClick={() => setBig(i)} aria-label={`붙인 사진 ${i + 1} 크게 보기`}>
                <img src={x.src} alt={`붙인 사진 ${i + 1}`} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {q.text && <div className="ai-q">{q.text}</div>}
      {big !== null && imgs[big] && (
        <Modal title={`붙인 사진 ${big + 1}/${imgs.length}`} onClose={() => setBig(null)} width={960} className="ai-imgview">
          <img src={imgs[big].src} alt={`붙인 사진 ${big + 1}`} />
          {imgs.length > 1 && (
            <div className="ai-imgview__nav">
              <Button disabled={big === 0} onClick={() => setBig(big - 1)}>
                이전 사진
              </Button>
              <Button disabled={big === imgs.length - 1} onClick={() => setBig(big + 1)}>
                다음 사진
              </Button>
            </div>
          )}
        </Modal>
      )}
    </>
  )
}

function Pending({ gen }) {
  return (
    <>
      {gen.phase === 'wait' || !gen.shown ? (
        <div className="ai-a ai-a--short" aria-live="polite">
          <RichText text={WAITING} />
        </div>
      ) : (
        <div className="ai-a" aria-live="polite" aria-busy="true">
          <RichText text={gen.shown} className="ai-cursor" />
        </div>
      )}
      <p className="ai-note">답변 작성 중 · 입력한 요청과 이전 대화는 유지돼요.</p>
    </>
  )
}

function Answer({ m, conv, isLast, copied, setModal }) {
  const short = m.text && !m.text.includes('\n\n')
  const copy = async () => {
    if (await copyText(plainText(m.text))) markCopied(m.id)
  }

  if (m.status === 'error') {
    return (
      isLast && (
        <div className="ai-box" role="alert">
          <p className="ai-box__title ai-box__title--20">답변을 불러오지 못했어요.</p>
          <p className="ai-box__text">{m.errorText || '입력한 요청과 이전 대화는 유지했어요. 다시 시도하거나 요청을 수정해주세요.'}</p>
          <div className="ai-row">
            <Button variant="primary" onClick={() => regenerate(conv.id, m.id)}>
              다시 시도
            </Button>
            <Button onClick={() => editRequest(conv.id, m.id)}>요청 수정하기</Button>
          </div>
        </div>
      )
    )
  }

  const body =
    m.status === 'stopped' && !m.text ? (
      <div className="ai-a ai-a--short">
        <RichText text="답변을 표시하기 전에 생성을 중지했어요." />
      </div>
    ) : (
      <div className={`ai-a ${short ? 'ai-a--short' : ''}`}>
        <RichText text={m.text} />
        <div className="ai-row ai-row--8">
          <CopyButton copied={copied} onClick={copy} />
          {m.refs?.length > 0 && (
            <button type="button" className="ai-mini-btn ai-mini-btn--muted" onClick={() => setModal({ type: 'sources', refs: m.refs })}>
              참고 자료 {m.refs.length}개 보기
            </button>
          )}
        </div>
        {m.files?.length > 0 && (
          <ul className="ai-files" aria-label="AI가 만든 파일">
            {m.files.map((f) => (
              <li key={f.id}>
                <a href={f.url} download={f.name}>
                  {f.name} 내려받기
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    )

  return (
    <>
      {body}
      {m.status === 'stopped' && isLast && (
        <div className="ai-box">
          <p className="ai-box__title">답변 생성을 중지했어요.</p>
          <p className="ai-box__text">입력한 요청은 남겨뒀어요. 같은 요청으로 다시 생성하거나 내용을 바꿔 보내세요.</p>
          <div>
            <Button onClick={() => regenerate(conv.id, m.id)}>다시 생성</Button>
          </div>
        </div>
      )}
      {m.card && <AnswerCard card={m.card} conv={conv} setModal={setModal} />}
    </>
  )
}

function AnswerCard({ card, conv, setModal }) {
  const { project } = useCurrent()
  const funding = useStore((s) => alive(s.docs).find((d) => d.projectId === project?.id && d.kind === 'funding'))

  if (card.type === 'record') {
    return (
      <>
        <div className="ai-box ai-box--16">
          <p className="ai-box__title">{card.title}</p>
          <p className="ai-box__text">{card.lines.join('\n')}</p>
          <p className="t-14r">{card.meta}</p>
          <div>
            <Button onClick={() => go(card.link)}>원본 보기</Button>
          </div>
        </div>
        <div className="ai-row">
          <Button variant="primary" icon={Contact} onClick={() => go(card.link)}>
            거래처 기록 열기
          </Button>
          <Button
            icon={Copy}
            onClick={async () => {
              const memo = card.lines.find((l) => l.startsWith('메모'))?.replace(/^메모:\s*/, '') || ''
              if (await copyText(`${card.title}\n${memo}`)) toast('거래처 이름과 메모를 복사했어요.')
            }}
          >
            거래처 이름·메모 복사
          </Button>
        </div>
        <p className="ai-note">기록에 없는 연락처는 임의로 채우지 않아요.</p>
      </>
    )
  }
  if (card.type === 'notFound') {
    return (
      <div className="ai-row">
        <Button icon={SlidersHorizontal} onClick={() => setModal({ type: 'scope' })}>
          참고 범위 확인
        </Button>
        <Button onClick={() => go('/docs/refs?tab=contact')}>거래처 자료 추가</Button>
        <Button icon={Search} onClick={() => go(`/chat/history?q=${encodeURIComponent(card.name)}`)}>
          대화 기록 검색
        </Button>
      </div>
    )
  }
  if (card.type === 'tasks') {
    const lines = card.items.map((x) => `${x.date ? kdate(`${x.date}T00:00:00`) : '날짜 미정'} · ${x.title}`).join('\n')
    return (
      <div className="ai-box">
        <p className="ai-box__title">AI가 제안한 할 일·날짜</p>
        <p className="ai-box__text">{lines}</p>
        <div className="ai-row">
          <Button variant="primary" icon={CalendarCheck} onClick={() => setModal({ type: 'tasks', items: card.items })}>
            내용·날짜 확인하기
          </Button>
          <Button onClick={focusComposer}>먼저 더 이야기하기</Button>
        </div>
      </div>
    )
  }
  if (card.type === 'tasksDone') {
    const first = card.items.map((x) => x.date).filter(Boolean).sort()[0] || null
    return (
      <div className="ai-box">
        <p className="ai-box__title">할 일 등록 완료</p>
        <p className="ai-box__text">
          {card.items.map((x) => `${x.date ? kdate(`${x.date}T00:00:00`) : '날짜 미정'} · ${x.title}`).join('\n')}
        </p>
        <div className="ai-row">
          <Button variant="primary" icon={ListChecks} onClick={() => setModal({ type: 'taskDone', firstDate: first })}>
            등록된 할 일 보기
          </Button>
          <Button onClick={() => go(funding ? `/docs/${funding.id}/edit/${Math.max(1, funding.step || 1)}` : '/docs/new/funding')}>
            펀딩 문서 이어가기
          </Button>
        </div>
      </div>
    )
  }
  return null
}

