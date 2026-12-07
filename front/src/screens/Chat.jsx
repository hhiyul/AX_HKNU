// AI 어시: AI-01 시작 · AI-02 참고 정보 · AI-03 새 대화 · AI-04 대화 · AI-06 기록 찾기 · AI-09/09A/10 생성 상태
// AI-11 참고 범위 · AI-12 전체 대화 · AI-13~15 할 일 등록 · AI-21 복사 · AI-23 참고 자료 · AI-24 다음 작업 · AI-25 지난 대화 보기
import { useEffect, useRef, useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell } from '../components/Shell.jsx'
import { Button, FormField, Icon, Modal, ModalHead, Toast } from '../components/ui.jsx'
import { project } from '../data/sample.js'
import { CONVERSATIONS, FALLBACK_ANSWER, TURNS } from '../data/conversations.js'

/* ── 오른쪽 패널 ── */
const CAPABILITIES = [
  ['자료 찾기', '제품·문서·참고 자료에서 필요한 기록 찾기'],
  ['요약·비교하기', '긴 메모와 여러 조건을 간단하게 정리하기'],
  ['소개 문구 다듬기', '제품 특징과 제작 의도가 드러나게 고치기'],
  ['펀딩·SNS 초안 만들기', '등록한 정보를 바탕으로 글의 초안 준비하기'],
  ['다음 할 일 정리하기', '준비할 일과 확인할 조건을 목록으로 만들기'],
  ['일정으로 연결하기', '제안한 내용과 날짜를 확인하고 직접 등록하기'],
]

function CapabilityPanel() {
  return (
    <aside className="chat-side">
      <p className="t-14r c-secondary">현재 프로젝트</p>
      <div className="col g8">
        <p className="t-18sb">{project.name}</p>
        <p className="t-16r c-secondary">제품·문서·참고 자료를 바탕으로 답변해요. 참고 범위는 입력창에서 바꿀 수 있어요.</p>
      </div>
      <span className="hr" style={{ background: 'var(--ax-border-default)' }} />
      <div className="col" style={{ gap: 20 }}>
        <p className="t-18sb">AI에게 요청할 수 있는 일</p>
        {CAPABILITIES.map(([t, d]) => (
          <div key={t} className="col g8">
            <p className="t-18sb">{t}</p>
            <p className="t-14r c-secondary">{d}</p>
          </div>
        ))}
      </div>
      <p className="t-14r c-secondary">답변에 사용한 자료는 답변 아래에서 확인해요.</p>
    </aside>
  )
}

function HistoryPanel({ current = 'c1', onPreview }) {
  return (
    <aside className="chat-side" style={{ height: 671 }}>
      <div className="col g8">
        <p className="t-14r c-secondary">현재 프로젝트</p>
        <p className="t-16sb">{project.name}</p>
      </div>
      <span className="hr" />
      <div className="row g16" style={{ height: 44 }}>
        <p className="t-18sb grow">지난 대화</p>
        <Button variant="secondary" size="xs" onClick={() => go('/chat/all')}>
          전체 대화 보기
        </Button>
      </div>
      <div className="col g8 grow" style={{ overflow: 'hidden' }}>
        {CONVERSATIONS.map((c) => (
          <button
            key={c.id}
            type="button"
            className="history-link"
            aria-current={c.id === current ? 'true' : undefined}
            onClick={() => (onPreview ? onPreview(c) : go(`/chat/c/${c.id}`))}
          >
            {c.title}
          </button>
        ))}
      </div>
      <p className="t-14r c-secondary">제목을 누르면 이전 대화를 이어갈 수 있어요.</p>
    </aside>
  )
}

/* ── 입력창 (Pinned chat composer) ── */
function Composer({ placeholder, value, onChange, onSend, onScope, busy, onStop }) {
  const ready = value.trim().length > 0
  return (
    <div className="composer-dock">
      <p className="t-14r" style={{ height: 20 }}>
        AI에게 질문하기
      </p>
      <div className="composer">
        <textarea
          className="composer__input"
          rows={2}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              if (ready && !busy) onSend()
            }
          }}
        />
        <div className="row g8" style={{ height: 44 }}>
          <Button variant="secondary" icon="sliders-horizontal" onClick={onScope}>
            참고 범위
          </Button>
          <p className="t-14r grow">선택한 자료만 참고</p>
          {busy ? (
            <Button variant="secondary" onClick={onStop}>
              생성 중지
            </Button>
          ) : (
            <Button icon="send" disabled={!ready} onClick={onSend} className={ready ? '' : 'btn--send-off'}>
              보내기
            </Button>
          )}
        </div>
      </div>
      <p className="t-13r">AI 답변은 틀릴 수 있어요. 문서나 일정에 반영하기 전에 확인해주세요.</p>
    </div>
  )
}

/* ── 대화 한 턴 ── */
function Turn({ q, a, onCopy, sources }) {
  return (
    <div className="col g16 wfull">
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <div className="bubble-q t-16r pre">{q}</div>
      </div>
      {a && (
        <div className="bubble-a">
          <p className="t-16r pre">{a}</p>
          <div className="row g8">
            <Button variant="text" size="xs" icon="copy" onClick={onCopy} style={{ padding: '0 8px' }}>
              복사
            </Button>
            {sources && (
              <Button variant="text" size="xs" icon="file-search" onClick={sources} style={{ padding: '0 8px' }}>
                참고 자료
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

/* ── 대화 위치 탐색 (AI-26 ~ 28) ── */
function PositionNavigator({ count, current, onJump, previews }) {
  const [hover, setHover] = useState(null)
  if (count < 2) return null
  return (
    <div className="pos-nav" onMouseLeave={() => setHover(null)}>
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          className="pos-nav__mark"
          aria-label={`${i + 1}번째 질문으로 이동`}
          aria-current={i === current ? 'true' : undefined}
          onMouseEnter={() => setHover(i)}
          onFocus={() => setHover(i)}
          onClick={() => onJump(i)}
        >
          <span />
        </button>
      ))}
      {hover !== null && previews[hover] && (
        <div className="pos-nav__preview" style={{ top: hover * 36 }}>
          <p className="t-14sb">{previews[hover].q}</p>
          <p className="t-13r c-secondary">{previews[hover].a.split('\n')[0]}</p>
        </div>
      )}
    </div>
  )
}

/* ── 대화상자들 ── */
function ContextDialog({ onClose }) {
  return (
    <Modal width={640} radius={8} onClose={onClose}>
      <ModalHead title="AI가 참고하는 자료" onClose={onClose} />
      <div className="card card--r8" style={{ padding: 16, gap: 4 }}>
        <p className="t-18sb">브랜드 정보</p>
        <p className="t-14r">온결 공방 소개 · 주요 제품 분야</p>
      </div>
      <div className="card card--r8" style={{ padding: 16, gap: 4 }}>
        <p className="t-18sb">프로젝트 자료</p>
        <p className="t-14r">
          프로젝트 목적·목표, 제품·옵션
          <br />
          문서·참고 자료, 할 일·정산
        </p>
      </div>
    </Modal>
  )
}

const SCOPE = [
  ['브랜드 공통', ['브랜드 소개·말투·공통 자료']],
  [`현재 프로젝트 · ${project.name}`, ['제품 정보 · 칠보 컬러 팔찌', '문서 · 펀딩·사업계획서·SNS 글', '참고 자료 · 포장 메모·견적서·거래처', '할 일·정산 기록']],
]

function ScopeDialog({ onClose }) {
  const all = SCOPE.flatMap(([, items]) => items)
  const [on, setOn] = useState(all)
  const toggle = (x) => setOn((a) => (a.includes(x) ? a.filter((y) => y !== x) : [...a, x]))
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title="AI가 참고할 정보를 확인하세요." onClose={onClose}>
        AI가 답변할 때 참고할 자료를 선택하세요.
      </ModalHead>
      {SCOPE.map(([group, items]) => (
        <div key={group} className="col g8">
          <p className="t-16r">{group}</p>
          {items.map((x) => (
            <label key={x} className="check-row">
              <input type="checkbox" className="checkbox" checked={on.includes(x)} onChange={() => toggle(x)} />
              <span className="t-16r">{x}</span>
            </label>
          ))}
        </div>
      ))}
      <p className="t-13r">선택한 범위는 다음 요청부터 적용돼요. 모두 해제하면 자료 없이 대화해요.</p>
      <div className="row g16" style={{ justifyContent: 'flex-end' }}>
        <Button variant="text" icon="file-search" className="btn--regular" onClick={() => go('/docs/library')}>
          참고 자료 요약
        </Button>
        <Button variant="text" onClick={onClose}>
          취소
        </Button>
        <Button onClick={onClose}>선택한 범위 적용</Button>
      </div>
    </Modal>
  )
}

function TaskDialog({ onClose, onDone }) {
  const [rows, setRows] = useState([
    { on: true, text: '공방 제작 수량·기간 확인', date: '2026.12.08' },
    { on: true, text: '제품 검수·포장·포장재 납기 확인', date: '2026.12.10' },
  ])
  const set = (i, k, v) => setRows((a) => a.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  const any = rows.some((r) => r.on && r.text.trim())
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title="할 일 등록" onClose={onClose}>
        등록할 항목을 하나 이상 선택하고 내용과 날짜를 확인해주세요.
      </ModalHead>
      {rows.map((r, i) => (
        <div key={i} className="row g16" style={{ alignItems: 'flex-end' }}>
          <input type="checkbox" className="checkbox" style={{ marginBottom: 16 }} checked={r.on} onChange={(e) => set(i, 'on', e.target.checked)} />
          <FormField label="할 일 내용(필수)" value={r.text} onChange={(v) => set(i, 'text', v)} style={{ flex: 1 }} />
          <FormField label="날짜" value={r.date} onChange={(v) => set(i, 'date', v)} style={{ width: 176 }} />
        </div>
      ))}
      <div className="row g16" style={{ justifyContent: 'flex-end' }}>
        <Button variant="text" onClick={onClose}>
          취소
        </Button>
        <Button icon="calendar-plus" disabled={!any} onClick={onDone}>
          선택한 할 일 등록
        </Button>
      </div>
    </Modal>
  )
}

function TaskDoneDialog({ onClose }) {
  return (
    <Modal width={480} radius={8} onClose={onClose}>
      <h2 className="t-24sb">할 일을 등록했어요.</h2>
      <p className="t-16r">일정에서 확인하고 수정할 수 있어요.</p>
      <div className="row g8" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" style={{ width: 120 }} onClick={onClose}>
          돌아가기
        </Button>
        <Button icon="l-calendar-days" onClick={() => go('/schedule?state=ai')}>
          일정에서 확인
        </Button>
      </div>
    </Modal>
  )
}

function SourcesDialog({ onClose }) {
  const items = [
    ['포장재 납기 확인', '발주·도착 시점 확인이 필요한 참고 기록이에요.', '현재 프로젝트 · 참고 기록', '/docs/library/record'],
    ['칠보 컬러 팔찌', '소재·제작 의도가 기록된 제품 정보예요. 원본에서 내용을 확인하세요.', '현재 프로젝트 · 제품 정보', '/products/bracelet'],
  ]
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title="답변 참고 자료" onClose={onClose}>
        {'답변에 사용한 자료와 확인한 내용을 함께 보세요.\n답변 작성 당시의 참고 자료이며, 현재 기록과 다를 수 있어요.'}
      </ModalHead>
      {items.map(([t, d, m, to]) => (
        <div key={t} className="card card--r8" style={{ padding: 16 }}>
          <p className="t-18sb">{t}</p>
          <p className="t-16r">{d}</p>
          <p className="t-14r">{m}</p>
          <div>
            <Button variant="secondary" onClick={() => go(to)}>
              원본 보기
            </Button>
          </div>
        </div>
      ))}
    </Modal>
  )
}

function MoreDialog({ onClose }) {
  const items = [
    ['펀딩 문서 만들기', '제품을 선택하고, 기록된 정보를 바탕으로 항목별\n로 작성해요.', '제품 선택', '/docs/new/funding'],
    ['SNS 글 작성', '목적·말투·길이를 정하고, 제품 소개글과 게시 이미\n지를 준비해요.', 'SNS 글 작성', '/chat/sns'],
  ]
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title="이 답변으로 다음 작업" onClose={onClose}>
        대화의 내용을 필요한 문서 작업으로 이어가세요.
      </ModalHead>
      {items.map(([t, d, a, to]) => (
        <button key={t} type="button" className="card card--r8 action-card" onClick={() => go(to)}>
          <p className="t-18sb">{t}</p>
          <p className="t-16r pre">{d}</p>
          <span className="row g8 t-14sb c-accent" style={{ alignSelf: 'flex-end' }}>
            {a}
            <Icon name="arrow-right" size={20} />
          </span>
        </button>
      ))}
    </Modal>
  )
}

export function PastConversationDialog({ conv, onClose }) {
  return (
    <Modal width={720} radius={8} onClose={onClose}>
      <ModalHead title={conv.title} onClose={onClose} />
      <p className="t-14r" style={{ marginTop: -8 }}>{`${conv.date} · 메시지 2개`}</p>
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <div className="bubble-q col g8" style={{ width: 560 }}>
          <p className="t-14r">내 질문</p>
          <p className="t-16r">공방에 제작 일정을 확인하려고 해. 어떤 내용을 준비하면 좋을까?</p>
        </div>
      </div>
      <div className="col g8" style={{ padding: 16, borderRadius: 8, background: 'var(--ax-bg-subtle)' }}>
        <p className="t-14r">AI 답변</p>
        <p className="t-16r">제품별 필요한 수량과 제작 소요 기간, 검수와 포장 일정을 구분해서 확인하면 좋아요. 포장재가 준비되는 날짜도 함께 기록해두세요.</p>
        <p className="t-14r">참고 자료 · 포장 메모</p>
      </div>
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <Button icon="messages-square" onClick={() => go(`/chat/c/${conv.id}`)}>
          이 대화 이어서 하기
        </Button>
      </div>
    </Modal>
  )
}

/* ── 채팅 화면 틀 ── */
const TOPICS = ['전체', '촬영', '펀딩', 'SNS', '제작·발주', '사업계획·브랜드']
const TOPIC_OF = { c2: '촬영', c3: '펀딩', c4: 'SNS', c5: '제작·발주', c6: '제작·발주', c7: '사업계획·브랜드', c8: '사업계획·브랜드' }

/* GLOBAL / 지난 대화 패널 */
function PastDrawer({ onClose }) {
  const [topic, setTopic] = useState('전체')
  const rows = CONVERSATIONS.filter((c) => topic === '전체' || TOPIC_OF[c.id] === topic)
  return (
    <div className="drawer-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="drawer" role="dialog" aria-label="지난 대화">
        <div className="row between">
          <h2 className="t-24sb">지난 대화</h2>
          <Button variant="text" size="xs" onClick={onClose}>
            닫기
          </Button>
        </div>
        <div className="col g8">
          <p className="t-13r">주제로 대화 찾기</p>
          <div className="row wrap g8" style={{ rowGap: 12 }}>
            {TOPICS.map((t) => (
              <button key={t} type="button" className="topic-chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <p className="t-13r">{`${topic === '전체' ? '전체 대화' : topic} ${rows.length}개`}</p>
        <div className="col grow scroll-y">
          {rows.map((c) => (
            <button key={c.id} type="button" className="drawer-row" onClick={() => go(`/chat/c/${c.id}`)}>
              <span className="row between">
                <span className="t-14r">{c.title}</span>
                <span className="t-14r">{c.date}</span>
              </span>
              <span className="t-13r c-secondary">{c.summary}</span>
            </button>
          ))}
        </div>
        <Button variant="secondary" block onClick={() => go('/chat/all')}>
          전체 대화 보기
        </Button>
      </aside>
    </div>
  )
}

function ChatHeader({ title, withNew, noContext }) {
  const [dialog, setDialog] = useState(null)
  return (
    <header className="chat-head">
      <h1 className="t-30b grow">{title}</h1>
      {!noContext && (
        <Button variant="secondary" icon="file-search" onClick={() => setDialog('context')}>
          참고 정보
        </Button>
      )}
      <Button variant="secondary" icon="messages-square" style={{ padding: '0 12px' }} onClick={() => setDialog('past')}>
        지난 대화
      </Button>
      {withNew && (
        <Button variant="secondary" icon="message-square-plus" style={{ padding: '0 12px' }} onClick={() => go('/chat/new')}>
          새 대화
        </Button>
      )}
      {dialog === 'context' && <ContextDialog onClose={() => setDialog(null)} />}
      {dialog === 'past' && <PastDrawer onClose={() => setDialog(null)} />}
    </header>
  )
}

function useComposer(initial = '') {
  const [draft, setDraft] = useState(initial)
  return [draft, setDraft]
}

/* AI-03 · AI-01 · 프로토타입 새 대화 */
export function ChatNew({ query }) {
  const start = query.from === 'product'
  const [draft, setDraft] = useComposer()
  const [scope, setScope] = useState(false)
  const send = (text) => go(`/chat?q=${encodeURIComponent(text || draft)}`)
  const PRESETS = [
    ['file-search', '포장 메모에서 확인할 내용만 찾아줘'],
    ['message-square-plus', '팔찌 소개를 더 짧고 쉽게 다듬어줘'],
    ['list-checks', '이 제품의 특징과 제작 의도를 정리해줘'],
  ]
  return (
    <AppShell scope="project" active="chat" overlay={scope && <ScopeDialog onClose={() => setScope(false)} />}>
      <div className="chat">
        <ChatHeader title="AI 어시" />
        <div className="chat-body">
          <div className="chat-main">
            <div className="chat-viewport scroll-y" style={start ? { justifyContent: 'flex-start' } : undefined}>
              {start ? (
                <div className="col g24" style={{ padding: '32px 32px 0', width: '100%' }}>
                  <div className="col g12">
                    <p className="t-24sb" style={{ fontSize: 24 }}>
                      제품으로 무엇을 준비할까요?
                    </p>
                    <p className="t-14r">칠보 컬러 팔찌 정보로 초안을 만들거나, 필요한 할 일을 정리해요.</p>
                  </div>
                  <div className="row-top g12">
                    {[
                      ['펀딩 문서 만들기', '리워드와 제작 계획의 초안을 준비해요.', '제품 선택으로', '/docs/new/funding'],
                      ['SNS 글 작성', '목적과 말투에 맞는 게시글을 준비해요.', 'SNS 초안 준비', '/chat/sns'],
                      ['할 일 정리', '준비할 일을 확인하고 일정에 등록해요.', '할 일 제안받기', '/chat?q=' + encodeURIComponent('준비할 일을 정리해줘')],
                    ].map(([t, d, a, to]) => (
                      <button key={t} type="button" className="card card--r8 action-card grow" style={{ padding: 16, gap: 8, minHeight: 144 }} onClick={() => go(to)}>
                        <p className="t-18sb">{t}</p>
                        <p className="t-14r">{d}</p>
                        <span className="row g8 t-14sb c-accent" style={{ alignSelf: 'flex-end', marginTop: 'auto' }}>
                          {a}
                          <Icon name="arrow-right" size={20} />
                        </span>
                      </button>
                    ))}
                  </div>
                  <div>
                    <Button variant="secondary" size="sm" onClick={() => go('/products/bracelet')}>
                      제품 정보 보기
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="col g32 icenter" style={{ padding: '0 32px', width: '100%' }}>
                  <div className="col g8 center">
                    <p className="t-24sb">무엇을 도와드릴까요?</p>
                    <p className="t-16r">현재 프로젝트의 제품·문서·참고 자료를 바탕으로 답해드려요.</p>
                  </div>
                  <div className="col g8 icenter">
                    <p className="t-16sb" style={{ lineHeight: '26px' }}>
                      이런 요청도 가능해요
                    </p>
                    {PRESETS.map(([icon, text]) => (
                      <button key={text} type="button" className="preset" onClick={() => send(text)}>
                        <Icon name={icon} size={20} />
                        <span className="t-14sb">{text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <Composer placeholder="제품이나 작업에 관해 궁금한 점을 물어보세요." value={draft} onChange={setDraft} onSend={() => send()} onScope={() => setScope(true)} />
          </div>
          <CapabilityPanel />
        </div>
      </div>
    </AppShell>
  )
}

/* AI-04 대화 (+ AI-06 기록 찾기 · AI-09 생성 중 · AI-09A 중지 · AI-10 실패 · AI-21 복사) */
export function Conversation({ query, id }) {
  if (id && id !== 'c1') return <PastConversation id={id} />
  return <CurrentConversation query={query} id={id} />
}

/* GLOBAL / 선택한 지난 대화 */
function PastConversation({ id }) {
  const conv = CONVERSATIONS.find((c) => c.id === id) || CONVERSATIONS[4]
  const [draft, setDraft] = useState('')
  const [scope, setScope] = useState(false)
  return (
    <AppShell scope="project" active="chat" overlay={scope && <ScopeDialog onClose={() => setScope(false)} />}>
      <div className="chat">
        <ChatHeader title={conv.title} withNew noContext />
        <div className="chat-body">
          <div className="chat-main">
            <div className="chat-viewport chat-viewport--stream scroll-y">
              <div className="col g32" style={{ padding: 32 }}>
                <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
                  <p className="t-18sb">{`${conv.date}의 대화`}</p>
                  <p className="t-14r">이전 질문과 답변을 그대로 불러왔어요. 이어서 이야기하거나 현재 참고 정보를 확인할 수 있어요.</p>
                </div>
                <div className="row" style={{ justifyContent: 'flex-end' }}>
                  <div className="bubble-q t-16r">공방에 제작 일정을 확인하려고 해. 어떤 내용을 준비하면 좋을까?</div>
                </div>
                <div className="bubble-a" style={{ padding: 16 }}>
                  <p className="t-14r">제품별 필요한 수량과 제작 소요 기간, 검수와 포장 일정을 구분해서 확인하면 좋아요. 포장재가 준비되는 날짜도 함께 기록해두세요.</p>
                </div>
                <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
                  <p className="t-16sb">기존 답변의 기준을 확인해주세요.</p>
                  <p className="t-14r">과거 답변은 당시의 기록을 기준으로 남아 있어요. 현재 제품·자료가 변경됐다면 원본을 확인한 뒤 이어서 요청하세요.</p>
                  <div>
                    <Button variant="secondary" size="xs" onClick={() => go('/docs/library')}>
                      현재 참고 정보 확인
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <Composer placeholder="지난 대화에 이어서 요청할 내용을 적어주세요." value={draft} onChange={setDraft} onSend={() => go(`/chat?q=${encodeURIComponent(draft)}`)} onScope={() => setScope(true)} />
          </div>
          <HistoryPanel current={conv.id} />
        </div>
      </div>
    </AppShell>
  )
}

function CurrentConversation({ query, id }) {
  const conv = CONVERSATIONS.find((c) => c.id === id) || CONVERSATIONS[0]
  const [turns, setTurns] = useState(() => {
    if (query.state === 'search') return []
    return query.q ? [] : TURNS
  })
  const [draft, setDraft] = useComposer(query.state === 'failed' || query.state === 'stopped' ? '포장 메모를 보고, 공방에 확인할 내용과 다음 할 일을 정리해줘.' : '')
  const [status, setStatus] = useState(query.state === 'failed' ? 'failed' : query.state === 'stopped' ? 'stopped' : 'idle')
  const [pending, setPending] = useState(query.state === 'failed' || query.state === 'stopped' ? '포장 메모를 보고, 공방에 확인할 내용과 다음 할 일을 정리해줘.' : null)
  const [dialog, setDialog] = useState(null)
  const [toast, setToast] = useState(false)
  const [preview, setPreview] = useState(null)
  const [current, setCurrent] = useState(TURNS.length - 1)
  const timer = useRef(null)
  const refs = useRef([])

  const ask = (text) => {
    if (!text.trim()) return
    setPending(text)
    setDraft('')
    setStatus('busy')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setTurns((t) => [...t, { q: text, a: FALLBACK_ANSWER }])
      setPending(null)
      setStatus('idle')
    }, 1600)
  }

  useEffect(() => {
    if (query.q) ask(query.q)
    return () => clearTimeout(timer.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const stop = () => {
    clearTimeout(timer.current)
    setStatus('stopped')
  }
  const jump = (i) => {
    setCurrent(i)
    refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const copy = (text) => {
    navigator.clipboard?.writeText(text).catch(() => {})
    setToast(true)
  }

  const overlay =
    dialog === 'scope' ? (
      <ScopeDialog onClose={() => setDialog(null)} />
    ) : dialog === 'task' ? (
      <TaskDialog onClose={() => setDialog(null)} onDone={() => setDialog('taskDone')} />
    ) : dialog === 'taskDone' ? (
      <TaskDoneDialog onClose={() => setDialog(null)} />
    ) : dialog === 'sources' ? (
      <SourcesDialog onClose={() => setDialog(null)} />
    ) : dialog === 'more' ? (
      <MoreDialog onClose={() => setDialog(null)} />
    ) : preview ? (
      <PastConversationDialog conv={preview} onClose={() => setPreview(null)} />
    ) : null

  return (
    <AppShell scope="project" active="chat" overlay={overlay}>
      <div className="chat">
        <ChatHeader title={conv.title} withNew />
        <div className="chat-body">
          <PositionNavigator count={turns.length} current={current} onJump={jump} previews={turns} />
          <div className="chat-main">
            <div className="chat-viewport chat-viewport--stream scroll-y">
              <div className="col g32" style={{ padding: 32 }}>
                {query.state === 'search' && <SearchResult />}
                {turns.map((t, i) => (
                  <div key={i} ref={(el) => (refs.current[i] = el)}>
                    <Turn q={t.q} a={t.a} onCopy={() => copy(t.a)} sources={i === turns.length - 1 ? () => setDialog('sources') : undefined} />
                  </div>
                ))}
                {pending && (
                  <div className="col g16 wfull">
                    <div className="row" style={{ justifyContent: 'flex-end' }}>
                      <div className="bubble-q t-16r">{pending}</div>
                    </div>
                    {status === 'busy' && (
                      <div className="bubble-a">
                        <p className="t-16r row g8">
                          <Icon name="loader" size={20} className="spin" />
                          답변을 만들고 있어요.
                        </p>
                      </div>
                    )}
                    {status === 'stopped' && (
                      <>
                        <div className="bubble-a" style={{ padding: '12px 12px' }}>
                          <p className="t-14r">답변을 표시하기 전에 생성을 중지했어요.</p>
                        </div>
                        <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
                          <p className="t-16sb">답변 생성을 중지했어요.</p>
                          <p className="t-14r">입력한 요청은 남겨뒀어요. 같은 요청으로 다시 생성하거나 내용을 바꿔 보내세요.</p>
                          <div>
                            <Button variant="secondary" size="sm" onClick={() => ask(pending)}>
                              다시 생성
                            </Button>
                          </div>
                        </div>
                      </>
                    )}
                    {status === 'failed' && (
                      <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
                        <p className="t-16sb">답변을 불러오지 못했어요.</p>
                        <p className="t-14r">입력한 요청과 이전 대화는 유지했어요. 다시 시도하거나 요청을 수정해주세요.</p>
                        <div className="row g12">
                          <Button size="sm" onClick={() => ask(pending)}>
                            다시 시도
                          </Button>
                          <Button variant="secondary" size="sm" onClick={() => setDraft(pending)}>
                            요청 수정하기
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                {turns.length > 0 && status === 'idle' && (
                  <div className="row g8">
                    <Button size="sm" icon="list-checks" onClick={() => setDialog('task')}>
                      할 일로 정리
                    </Button>
                    <Button variant="text" size="xs" onClick={() => setDialog('more')}>
                      더보기
                    </Button>
                  </div>
                )}
              </div>
            </div>
            <Composer
              placeholder={query.state === 'search' ? '찾은 기록에 대해 이어서 물어보세요.' : '이어서 질문하거나 다음 작업을 요청하세요.'}
              value={draft}
              onChange={setDraft}
              onSend={() => ask(draft)}
              onScope={() => setDialog('scope')}
              busy={status === 'busy'}
              onStop={stop}
            />
          </div>
          <HistoryPanel current={conv.id} onPreview={setPreview} />
        </div>
      </div>
      {toast && <Toast onDone={() => setToast(false)}>복사했어요.</Toast>}
    </AppShell>
  )
}

/* AI-06 기록 찾기 결과 */
function SearchResult() {
  return (
    <div className="col g24">
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <div className="bubble-q t-16r">지난번 공방 연락처를 어디에 적어뒀지?</div>
      </div>
      <div className="bubble-a" style={{ padding: '16px' }}>
        <p className="t-16r">
          브랜드 공통 자료에서 ‘칠보 제작 공방’ 거래처 기록을 찾았어요.
          <br />
          담당자와 연락처는 아직 입력되지 않았어요. 기록에 있는 메모를 확인하거나, 원본에서 연락처를 보완할 수 있어요.
        </p>
      </div>
      <div className="card card--r8" style={{ padding: 16, gap: 12 }}>
        <p className="t-18sb">칠보 제작 공방</p>
        <p className="t-16r">
          담당자·연락처: 미입력
          <br />
          메모: 시제품 제작과 제작 수량 확인 담당
        </p>
        <p className="t-14r">브랜드 공통 · 거래처 기록</p>
        <div>
          <Button variant="secondary" size="sm" onClick={() => go('/docs/library/contact')}>
            원본 보기
          </Button>
        </div>
      </div>
      <div className="row g12">
        <Button size="sm" icon="file-search" onClick={() => go('/docs/library/contact')}>
          거래처 기록 열기
        </Button>
        <Button variant="secondary" size="sm" icon="copy">
          거래처 이름·메모 복사
        </Button>
      </div>
      <p className="t-14r">기록에 없는 연락처는 임의로 채우지 않아요.</p>
    </div>
  )
}

/* AI-12 전체 대화 */
export function AllConversations() {
  const [q, setQ] = useState('')
  const rows = CONVERSATIONS.filter((c) => !q || c.title.includes(q) || c.summary.includes(q))
  return (
    <AppShell scope="project" active="chat">
      <div className="work-scroll" style={{ padding: '32px 88px' }}>
        <div className="col g24" style={{ width: 1440 }}>
          <div className="row g16">
            <h1 className="t-30b grow">전체 대화</h1>
            <Button icon="message-square-plus" size="sm" onClick={() => go('/chat/new')}>
              새 대화
            </Button>
          </div>
          <p className="t-14r">{`${project.name} · 전체 ${CONVERSATIONS.length}개 · 최근 업데이트순`}</p>
          <div className="row g24" style={{ alignItems: 'flex-end' }}>
            <FormField label="대화 검색" placeholder="제목이나 대화 내용으로 검색" value={q} onChange={setQ} style={{ width: 1000 }} />
            <div className="grow" />
            <Button variant="secondary" size="sm" icon="search">
              검색
            </Button>
          </div>
          <div className="col">
            {rows.map((c) => (
              <div key={c.id} className="conv-row">
                <div className="col g8 grow">
                  <p className="t-18sb">{c.title}</p>
                  <p className="t-14r">{c.summary}</p>
                </div>
                <p className="t-14r" style={{ width: 96 }}>
                  {c.date}
                </p>
                <Button variant="secondary" size="sm" onClick={() => go(`/chat/c/${c.id}`)}>
                  열기
                </Button>
              </div>
            ))}
            {rows.length === 0 && <p className="t-14r" style={{ padding: 16 }}>일치하는 대화가 없어요.</p>}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
