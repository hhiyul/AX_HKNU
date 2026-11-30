// HF-AI-12 전체 대화 · HF-AI-25 지난 대화 전체 보기 — 백엔드 /conversations · /messages
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Dialog, Field, LoadState, Page } from '../components/ui.jsx'
import { listConversations, listMessages } from '../api/chat.js'
import { useLoad } from '../api/client.js'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const dotted = (iso) => (iso ? iso.slice(0, 10).replaceAll('-', '.') : '')

// HF-AI-25 지난 대화 전체 보기
function PastDialog({ conv, onClose }) {
  const { project } = useWorkspace()
  const res = useLoad(() => listMessages(project.id, conv.id), [project.id, conv.id])
  const messages = res.data || []
  return (
    <Dialog title={conv.title || '제목 없는 대화'} size="large" onClose={onClose}
      actions={<Button size={44} tone="ink" onClick={() => go(paths.conversation(conv.id))}>이 대화 이어서 하기</Button>}>
      <p className="t-ui">{dotted(conv.last_message_at || conv.updated_at)} · 전체 대화 {conv.message_count}개 메시지</p>
      <LoadState res={res}>
        <div className="conversation-stream">
          {messages.map((m) => (
            m.role === 'USER'
              ? <div key={m.id} className="msg-user-row"><p className="msg-user pre" style={{ maxWidth: 760 }}>{m.content}</p></div>
              : <div key={m.id} className="msg-ai"><p className="pre">{m.content}</p></div>
          ))}
        </div>
      </LoadState>
    </Dialog>
  )
}

export default function AllConversations({ open: initial }) {
  const { project } = useWorkspace()
  const res = useLoad(() => listConversations(project.id), [project.id])
  const all = (res.data || []).filter((c) => c.message_count > 0)
  const [query, setQuery] = useState('')
  const [applied, setApplied] = useState('')
  const [open, setOpen] = useState(initial || null)
  const rows = all.filter((c) => !applied || (c.title || '').includes(applied) || c.preview.includes(applied))
  const opened = all.find((c) => c.id === open)

  return (
    <Shell section="chat" activeConversation="all">
      <Page title="전체 대화" subtitle={`${project.name} · 전체 ${all.length}개 · 최근 업데이트순`}
        actions={<Button tone="ink" href={paths.chatNew}>＋ 새 채팅</Button>}>
        <form className="search-row" onSubmit={(e) => { e.preventDefault(); setApplied(query.trim()) }}>
          <Field id="conv-search" label="대화 검색" placeholder="제목이나 대화 내용으로 검색" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Button type="submit">검색</Button>
        </form>
        <LoadState res={res}>
          <div>
            {rows.map((c) => (
              <div key={c.id} className="conv-row">
                <div className="conv-row__body">
                  <p className="t-row-title">{c.title || '제목 없는 대화'}</p>
                  <p className="t-ui">{c.preview}</p>
                </div>
                <span className="t-ui" style={{ width: 120 }}>{dotted(c.last_message_at || c.updated_at)}</span>
                <Button onClick={() => setOpen(c.id)}>열기</Button>
              </div>
            ))}
            {!rows.length && (
              <p className="t-control table__empty">{applied ? `‘${applied}’와 일치하는 대화가 없어요.` : '아직 나눈 대화가 없어요. 새 채팅을 시작해보세요.'}</p>
            )}
          </div>
        </LoadState>
      </Page>
      {opened && <PastDialog conv={opened} onClose={() => setOpen(null)} />}
    </Shell>
  )
}
