// 전체 대화: /chat/history (Figma AI-12 전체 대화, AI-25 지난 대화 전체 보기)
import { useState } from 'react'
import { MessageSquarePlus, MessagesSquare, Search } from 'lucide-react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, Empty, Field, Input, dot } from '../../ui/kit.jsx'
import { Modal } from '../../ui/overlay.jsx'
import { go, replace } from '../../lib/router.js'
import { useCurrent, useStore } from '../../data/store.js'
import { plainText } from './RichText.jsx'
import { projectConvs } from './parts.jsx'
import './ai.css'

// 검색어를 <mark>로 표시
function Hl({ text, q }) {
  if (!q) return text
  const i = text.toLowerCase().indexOf(q.toLowerCase())
  if (i < 0) return text
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  )
}

const hit = (c, q) => {
  const k = q.toLowerCase()
  if ((c.title || '').toLowerCase().includes(k) || (c.summary || '').toLowerCase().includes(k)) return true
  return (c.messages || []).some((m) => plainText(m.text || '').toLowerCase().includes(k))
}

export default function HistoryPage({ query }) {
  const { project } = useCurrent()
  const convs = useStore((s) => projectConvs(s, project?.id))
  const [text, setText] = useState(query?.q || '')
  const q = (query?.q || '').trim()
  const list = q ? convs.filter((c) => hit(c, q)) : convs
  const [open, setOpen] = useState(null)
  const sel = open && convs.find((c) => c.id === open)

  const search = (e) => {
    e.preventDefault()
    const v = text.trim()
    replace(v ? `/chat/history?q=${encodeURIComponent(v)}` : '/chat/history')
  }

  return (
    <AppShell
      nav="chat"
      width="wide"
      title="전체 대화"
      subtitle={`${project?.name || ''} · 전체 ${convs.length}개 · 최근 업데이트순`}
      actions={
        <Button variant="primary" icon={MessageSquarePlus} onClick={() => go('/chat')}>
          새 대화
        </Button>
      }
    >
      <div className="ai-all">
        <form className="ai-all__search" onSubmit={search} role="search">
          <Field label="대화 검색">
            {({ id }) => <Input id={id} value={text} onChange={(e) => setText(e.target.value)} placeholder="제목이나 대화 내용으로 검색" />}
          </Field>
          <Button type="submit" icon={Search}>검색</Button>
        </form>
        {q && (
          <p className="t-14r c-secondary" style={{ paddingBottom: 8 }} aria-live="polite">
            ‘{q}’ 검색 결과 {list.length}개
          </p>
        )}
        {list.length ? (
          <div role="list">
            {list.map((c) => (
              <div key={c.id} className="ai-all__row" role="listitem">
                <div className="ai-all__info">
                  <p className="t-18s">
                    <Hl text={c.title || '새 대화'} q={q} />
                  </p>
                  <p className="t-14r">
                    <Hl text={c.summary || ''} q={q} />
                  </p>
                </div>
                <span className="ai-all__date">{dot(c.updatedAt)}</span>
                <Button onClick={() => setOpen(c.id)} aria-label={`${c.title} 열기`}>
                  열기
                </Button>
              </div>
            ))}
          </div>
        ) : q ? (
          <Empty title="찾는 대화가 없어요." body="다른 낱말로 검색하거나 새 대화를 시작해보세요." action={<Button onClick={() => { setText(''); replace('/chat/history') }}>검색 지우기</Button>} />
        ) : (
          <Empty title="아직 대화가 없어요." body="AI 어시에게 제품이나 작업에 관해 물어보세요." action={<Button variant="primary" onClick={() => go('/chat')}>새 대화</Button>} />
        )}
      </div>
      {sel && <FullModal conv={sel} onClose={() => setOpen(null)} />}
    </AppShell>
  )
}

// AI-25 지난 대화 전체 보기
function FullModal({ conv, onClose }) {
  const msgs = (conv.messages || []).filter((m) => m.status !== 'error')
  return (
    <Modal
      title={conv.title}
      onClose={onClose}
      width={720}
      className="ai-modal"
      actions={
        <Button variant="primary" icon={MessagesSquare} onClick={() => go(`/chat/${conv.id}`)}>
          이 대화 이어서 하기
        </Button>
      }
    >
      <p className="t-14r" style={{ marginTop: -16 }}>
        {dot(conv.messages?.[0]?.createdAt || conv.createdAt)} · 메시지 {msgs.length}개
      </p>
      <div className="ai-full">
        {msgs.map((m) =>
          m.role === 'user' ? (
            <div key={m.id} className="ai-prev-q">
              <p className="t-14m">내 질문</p>
              <p className="t-16r" style={{ lineHeight: '22px' }}>{m.text}</p>
            </div>
          ) : (
            <div key={m.id} className="ai-prev-a">
              <p className="t-14m">AI 답변</p>
              <p className="t-16r" style={{ lineHeight: '22px', whiteSpace: 'pre-line' }}>
                {plainText(m.text) || '답변을 표시하기 전에 생성을 중지했어요.'}
              </p>
              {m.refs?.length > 0 && <p className="t-14r">참고 자료 · {m.refs.map((r) => r.title).join(', ')}</p>}
            </div>
          ),
        )}
      </div>
    </Modal>
  )
}
