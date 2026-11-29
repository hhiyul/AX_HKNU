// HF-AI-04~10·14 대화 장면 + 대화 안의 팝업
// HF-AI-02 기본 참고 정보 · HF-AI-11 참고 범위 · HF-AI-13 할 일 등록 · HF-AI-15 등록된 할 일
// HF-AI-21 복사 토스트 · HF-AI-23 답변 참고 자료 · HF-AI-24 이 답변으로 다음 작업 · HF-AI 문서에 넣기
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Choice, Dialog, SuggestedAction, Toast } from '../components/ui.jsx'
import { contextStarts, scenarios } from '../data/conversations.js'
import { recentConversations } from '../data/sample.js'
import { go, paths } from '../router.js'

const FUND_SECTIONS = ['프로젝트 소개', '제품 특징', '제작 배경', '리워드 구성', '프로젝트 예산', '제작·배송', '이미지·참고 자료', '위험·후원자 안내']
const INSERT_TEXT = scenarios.answer.blocks[1].text

// ── 팝업들 ─────────────────────────────────────────────
export function ContextDialog({ onClose }) {
  return (
    <Dialog title="AI가 참고하는 자료" onClose={onClose} actions={<Button tone="ink" onClick={onClose}>닫기</Button>}>
      <div className="mini-card">
        <p className="t-row-title">브랜드 정보</p>
        <p className="t-control">온결 공방 소개 · 주요 제품 분야</p>
      </div>
      <div className="mini-card">
        <p className="t-row-title">프로젝트 자료</p>
        <p className="t-control">프로젝트 목적·목표, 제품·옵션<br />문서·참고 자료, 할 일·정산</p>
      </div>
    </Dialog>
  )
}

const SCOPE_ITEMS = ['브랜드 소개·말투·공통 자료', '제품 정보 · 칠보 컬러 팔찌', '문서 · 펀딩·사업계획서·SNS 글', '참고 자료 · 포장 메모·견적서·거래처', '할 일·정산 기록']

export function ScopeDialog({ onClose, onApply }) {
  const [groups, setGroups] = useState(['브랜드 공통', '현재 프로젝트'])
  const [items, setItems] = useState(SCOPE_ITEMS)
  const toggle = (list, set, v) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v])
  return (
    <Dialog title="AI가 참고할 정보를 확인하세요." size="wide" onClose={onClose}>
      <p className="t-control">온결 공방과 칠보 팔찌 컬렉션에서 참고할 자료를 고르세요.</p>
      <div className="choice-row">
        {['브랜드 공통', '현재 프로젝트'].map((g) => <Choice key={g} selected={groups.includes(g)} onClick={() => toggle(groups, setGroups, g)}>{g}</Choice>)}
      </div>
      <div className="stack-8">
        {SCOPE_ITEMS.map((i) => (
          <button key={i} type="button" className="scope-item" aria-pressed={items.includes(i)} onClick={() => toggle(items, setItems, i)}>
            <span>{i}</span>{items.includes(i) && <span aria-hidden="true">✓</span>}
          </button>
        ))}
      </div>
      <p className="t-ui">선택한 범위는 다음 요청부터 적용돼요.</p>
      <div className="dialog__actions dialog__actions--split">
        <Button size={44} onClick={() => go(`${paths.chat}?dialog=context`)}>참고 자료 요약</Button>
        <span className="btn-row btn-row--tight">
          <Button onClick={onClose}>취소</Button>
          <Button size={44} tone="ink" disabled={!items.length} onClick={onApply}>선택한 범위 적용</Button>
        </span>
      </div>
    </Dialog>
  )
}

export function TaskDialog({ onClose, onSave }) {
  const [rows, setRows] = useState([
    { on: true, text: '공방에 납품일 최종 확인', date: '2026.11.27' },
    { on: true, text: '촬영 준비 사항 정리', date: '2026.11.28' },
  ])
  const set = (i, patch) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)))
  const count = rows.filter((r) => r.on && r.text.trim() && r.date.trim()).length
  return (
    <Dialog title="할 일 등록" size="task" onClose={onClose}
      actions={<><Button onClick={onClose}>취소</Button><Button size={44} tone="ink" disabled={!count} onClick={onSave}>할 일 {count}개 등록</Button></>}>
      <p className="t-control">일정에 추가할 일을 고르고 날짜를 확인해 주세요.</p>
      <div className="task-grid">
        <span /><span className="t-ui">할 일</span><span className="t-ui">날짜</span>
        {rows.map((r, i) => (
          <div key={i} className="task-grid__row">
            <input type="checkbox" checked={r.on} aria-label={`${r.text} 선택`} onChange={(e) => set(i, { on: e.target.checked })} />
            <input className="field__input field__input--line" aria-label="할 일" value={r.text} onChange={(e) => set(i, { text: e.target.value })} />
            <input className="field__input field__input--line" aria-label="날짜" value={r.date} onChange={(e) => set(i, { date: e.target.value })} />
          </div>
        ))}
      </div>
    </Dialog>
  )
}

export function RegisteredDialog({ onClose }) {
  return (
    <Dialog title="등록한 할 일" size="task" onClose={onClose} actions={<Button size={44} tone="ink" onClick={onClose}>닫기</Button>}>
      {[['공방에 납품일 최종 확인', '2026.11.27'], ['촬영 준비 사항 정리', '2026.11.28']].map(([t, d]) => (
        <a key={t} className="mini-card mini-card--row" href={`#${paths.schedule}`}>
          <span className="t-row-title">{t}</span><span className="t-ui c-body">{d}</span>
        </a>
      ))}
    </Dialog>
  )
}

export function SourcesDialog({ onClose }) {
  return (
    <Dialog title="답변 참고 자료" size="wide" onClose={onClose}>
      <p className="t-control c-body">이 답변에 참고한 원본을 확인하세요.</p>
      {[
        ['포장재 납기 확인', '발주·도착 시점 확인이 필요한 참고 기록이에요.', '현재 프로젝트 · 참고 기록', paths.libraryNote],
        ['칠보 컬러 팔찌', '누적 판매량 20개 · 현재 재고 80개', '현재 프로젝트 · 제품 정보', paths.product('p1')],
      ].map(([t, b, m, to]) => (
        <div key={t} className="card">
          <p className="t-row-title">{t}</p>
          <p className="t-control">{b}</p>
          <p className="t-ui c-body">{m}</p>
          <div className="btn-row"><Button href={to}>원본 보기</Button></div>
        </div>
      ))}
    </Dialog>
  )
}

export function MoreDialog({ onClose }) {
  return (
    <Dialog title="이 답변으로 다음 작업" size="wide" onClose={onClose}>
      <p className="t-control c-body">대화의 내용을 필요한 문서 작업으로 이어가세요.</p>
      <SuggestedAction title="펀딩 문서 만들기" body="제품을 선택하고, 기록된 정보를 바탕으로 항목별로 작성해요." action="제품 선택 →" href={paths.docPick('fund')} />
      <SuggestedAction title="SNS 글 작성" body="목적·말투·길이를 정하고, 제품 소개글과 게시 이미지를 준비해요." action="SNS 글 작성 →" href={paths.snsSetup} />
    </Dialog>
  )
}

// 문서에 넣기: 문서 → 항목 → 확인
function InsertDialog({ onClose, onSaved }) {
  const [step, setStep] = useState(1)
  const [section, setSection] = useState('제작·배송')
  if (step === 1) {
    return (
      <Dialog title="답변을 넣을 문서를 골라주세요" size="insert" onClose={onClose} actions={<Button onClick={onClose}>취소</Button>}>
        <button type="button" className="mini-card mini-card--pick" onClick={() => setStep(2)}>
          <span className="t-row-title">칠보 팔찌 펀딩 상세페이지</span>
          <span className="t-ui c-body">펀딩 상세페이지 · 칠보 팔찌 컬렉션 · 작성 중</span>
          <span className="t-ui"><b>이 문서 선택</b></span>
        </button>
      </Dialog>
    )
  }
  if (step === 2) {
    return (
      <Dialog title="어느 항목에 넣을까요?" size="insert" onClose={onClose} actions={<Button onClick={() => setStep(1)}>이전</Button>}>
        <p className="t-row-title">칠보 팔찌 펀딩 상세페이지</p>
        <div className="grid-2">
          {FUND_SECTIONS.map((s) => <Button key={s} onClick={() => { setSection(s); setStep(3) }}>{s}</Button>)}
        </div>
      </Dialog>
    )
  }
  return (
    <Dialog title="문서에 넣기 전에 확인하세요" size="insert" onClose={onClose}
      actions={<><Button onClick={() => setStep(2)}>이전</Button><Button tone="blue" onClick={() => onSaved(section)}>저장하고 대화로 돌아가기</Button></>}>
      <p className="t-control">칠보 팔찌 펀딩 상세페이지 › {section}</p>
      <div className="notice">
        <p className="t-control"><b>넣을 내용</b></p>
        <p className="t-control pre">{INSERT_TEXT}</p>
      </div>
      <p className="t-ui c-body">기존 본문 아래에 이 답변을 추가해요.</p>
    </Dialog>
  )
}

// ── 대화 블록 ───────────────────────────────────────────
function Block({ block, run, savedTo }) {
  switch (block.type) {
    case 'user':
      return <div className="msg-user-row"><p className="msg-user">{block.text}</p></div>
    case 'ai':
      return (
        <div className="msg-ai">
          <p className="pre">{block.text}</p>
          {block.source && <p className="t-ui">{block.source}</p>}
        </div>
      )
    case 'sources':
      return <div><Button tone="ghost" onClick={() => run('sources')}>{block.label}</Button></div>
    case 'answerActions':
      return (
        <>
          <div className="btn-row btn-row--tight">
            <Button tone="ink" onClick={() => run('insert')}>문서에 넣기</Button>
            <Button onClick={() => run('task')}>할 일로 정리</Button>
            <Button tone="ghost" onClick={() => run('copy')}>복사</Button>
            <Button tone="ghost" onClick={() => run('more')}>더보기</Button>
          </div>
          {savedTo && (
            <div className="notice notice--pale">
              <p className="t-row-title c-blue">문서에 답변을 넣었어요.</p>
              <p className="t-ui">펀딩 상세페이지 · {savedTo}</p>
              <div className="btn-row"><Button href={paths.doc('fund', 'f06')}>문서에서 확인</Button></div>
            </div>
          )}
        </>
      )
    case 'notice':
    case 'card':
      return (
        <div className={block.type === 'notice' ? 'notice notice--roomy' : 'card'}>
          <p className={block.big ? 't-heading' : 't-row-title'}>{block.title}</p>
          <p className="t-ui pre">{block.body}</p>
          {block.actions && (
            <div className="btn-row btn-row--tight">
              {block.actions.map(([label, act, tone]) => <Button key={label} tone={tone} onClick={() => run(act)}>{label}</Button>)}
            </div>
          )}
        </div>
      )
    case 'record':
      return (
        <div className="card record-card">
          <p className="t-row-title">{block.title}</p>
          <p className="t-ui pre">{block.body}</p>
          <p className="t-caption c-body">{block.meta}</p>
          <div className="btn-row"><Button href={block.action[1]}>{block.action[0]}</Button></div>
        </div>
      )
    case 'buttons':
      return (
        <div className="btn-row btn-row--tight">
          {block.items.map(([label, act, tone]) => <Button key={label} tone={tone} onClick={() => run(act)}>{label}</Button>)}
        </div>
      )
    case 'note':
      return <p className="t-caption">{block.text}</p>
    case 'context':
      return (
        <div className="notice notice--row">
          <div>
            <p className="t-ui"><b>{block.title}</b></p>
            <p className="t-ui c-body">{block.body}</p>
          </div>
          <Button href={block.action[1]}>{block.action[0]}</Button>
        </div>
      )
    case 'editRequest':
      return <EditRequest text={block.text} />
    default:
      return null
  }
}

// HF-AI · 실패한 요청을 대화에서 수정
function EditRequest({ text }) {
  const [value, setValue] = useState(text)
  return (
    <div className="notice notice--roomy">
      <p className="t-section">요청 수정</p>
      <div className="field">
        <label className="t-ui" htmlFor="edit-request">요청 내용</label>
        <textarea id="edit-request" className="field__input" value={value} onChange={(e) => setValue(e.target.value)} />
      </div>
      <div className="btn-row btn-row--tight">
        <Button onClick={() => setValue('포장 메모를 보고, 공방에 납품일을 확인할 질문만 정리해줘.')}>납품일만 확인하기</Button>
        <Button onClick={() => setValue(text)}>원래 요청</Button>
      </div>
      <div className="dialog__actions">
        <Button onClick={() => go(`${paths.conversation('c1')}?s=error`)}>취소</Button>
        <Button size={44} tone="ink" disabled={!value.trim()} onClick={() => go(`${paths.conversation('c1')}?s=editGenerating`)}>수정해서 다시 보내기</Button>
      </div>
    </div>
  )
}

// ── 대화 화면 ──────────────────────────────────────────
export function Composer({ placeholder, scope = '이 프로젝트의 자료와 브랜드 정보', generating, draft = '', onSend, onStop, onScope }) {
  const [message, setMessage] = useState(draft)
  const send = (e) => {
    e?.preventDefault()
    if (!message.trim()) return
    onSend?.(message)
    setMessage('')
  }
  return (
    <form className="container composer-dock" onSubmit={send}>
      <div className="composer">
        <label className="visually-hidden" htmlFor="chat-message">메시지</label>
        <textarea id="chat-message" className="composer__input" rows={1} placeholder={placeholder}
          value={message} onChange={(e) => setMessage(e.target.value)} readOnly={generating}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e) }} />
        <div className="composer__actions">
          <Button tone="ghost" onClick={onScope}>참고 범위</Button>
          <p className="composer__scope">{scope}</p>
          {generating
            ? <Button onClick={onStop}>생성 중지</Button>
            : <Button tone={message.trim() ? 'ink' : undefined} type="submit" disabled={!message.trim()}>보내기</Button>}
        </div>
      </div>
    </form>
  )
}

export default function Conversation({ id = 'c1', s = 'answer', dialog }) {
  const scene = scenarios[s] || scenarios.answer
  const title = scene.title || recentConversations.find((c) => c.id === id)?.title || '새 채팅'
  const [open, setOpen] = useState(dialog || null)
  const [toast, setToast] = useState('')
  const [savedTo, setSavedTo] = useState(null)
  const to = (scenario) => go(`${paths.conversation(id)}?s=${scenario}`)

  const run = (act) => {
    if (!act) return
    if (act.startsWith('/')) return go(act)
    if (act === 'copy') return setToast('복사했어요.')
    if (act === 'retry' || act === 'resume') return to(s.startsWith('edit') ? 'editGenerating' : 'generating')
    if (act === 'edit') return to('edit')
    if (act === 'focus') return document.getElementById('chat-message')?.focus()
    if (act === 'search') return go(paths.conversations)
    setOpen(act)
  }

  return (
    <Shell section="chat" activeConversation={id}>
      <header className="conversation-header container">
        <h1 className="t-chat-title conversation-header__title">{title}</h1>
        {scene.headerAction && <Button onClick={() => setOpen('context')}>참고 정보</Button>}
      </header>
      <div className="viewport">
        <div className="container conversation-stream">
          {scene.blocks.map((b, i) => <Block key={i} block={b} run={run} savedTo={savedTo} />)}
        </div>
      </div>
      {!scene.hideComposer && (
        <Composer key={s} placeholder={scene.placeholder} scope={scene.scope} generating={scene.generating}
          draft={scene.keepDraft} onScope={() => setOpen('scope')}
          onStop={() => to(s === 'editGenerating' ? 'editStopped' : 'stopped')}
          onSend={() => to(s === 'scheduleAnswer' ? 'scheduleAnswer' : 'generating')} />
      )}

      {open === 'context' && <ContextDialog onClose={() => setOpen(null)} />}
      {open === 'scope' && <ScopeDialog onClose={() => setOpen(null)} onApply={() => setOpen(null)} />}
      {open === 'task' && <TaskDialog onClose={() => setOpen(null)} onSave={() => to('taskSaved')} />}
      {open === 'registered' && <RegisteredDialog onClose={() => setOpen(null)} />}
      {open === 'sources' && <SourcesDialog onClose={() => setOpen(null)} />}
      {open === 'more' && <MoreDialog onClose={() => setOpen(null)} />}
      {open === 'insert' && <InsertDialog onClose={() => setOpen(null)} onSaved={(sec) => { setSavedTo(sec); setOpen(null) }} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

// HF · 일정·정산에서 새 채팅
export function ContextChat({ from = 'schedule' }) {
  const start = contextStarts[from] || contextStarts.schedule
  return (
    <Shell section="chat">
      <header className="conversation-header container">
        <h1 className="t-chat-title conversation-header__title">새 대화</h1>
      </header>
      <div className="viewport">
        <div className="container conversation-stream">
          <div className="chat-intro__heading">
            <p className="t-prompt" style={{ fontSize: 26, lineHeight: 1.4 }}>{start.title}</p>
            <p className="t-ui c-body">아래 질문을 고쳐서 보낼 수 있어요.</p>
          </div>
          <Block block={start.context} run={() => {}} />
        </div>
      </div>
      <Composer placeholder="" draft={start.draft} scope={start.scope}
        onSend={() => go(`${paths.conversation('c1')}?s=${start.next}`)} />
    </Shell>
  )
}
