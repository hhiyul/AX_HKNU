// HF-AI-12 전체 대화 · HF-AI-25 지난 대화 전체 보기 — 백엔드 /conversations (목록 · 이름 바꾸기 · 휴지통 · 복원) · /messages
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Choice, ConfirmDialog, Dialog, Field, LoadState, Page, Toast } from '../components/ui.jsx'
import { listConversations, listMessages, renameConversation, restoreConversation, trashConversation } from '../api/chat.js'
import { useLoad } from '../api/client.js'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const dotted = (iso) => (iso ? iso.slice(0, 10).replaceAll('-', '.') : '')
const titleOf = (c) => c.title || '제목 없는 대화'
const conflictText = (err) => (err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 바뀌었어요. 새로고침 후 다시 시도해주세요.' : err.message)

// 대화 이름 바꾸기 창. 대화 화면에서도 쓴다.
export function RenameDialog({ conversation, busy, onSave, onClose }) {
  const [title, setTitle] = useState(conversation.title || '')
  const trimmed = title.trim()
  return (
    <Dialog title="대화 이름 바꾸기" onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>취소</Button><Button size={44} tone="ink" disabled={busy || !trimmed} onClick={() => onSave(trimmed)}>저장</Button></>}>
      <Field id="conv-title" label="대화 이름" maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} />
    </Dialog>
  )
}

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
  const [tab, setTab] = useState('active')
  const res = useLoad(() => listConversations(project.id, tab), [project.id, tab])
  const all = (res.data || []).filter((c) => tab === 'trash' || c.message_count > 0)
  const [query, setQuery] = useState('')
  const [applied, setApplied] = useState('')
  const [open, setOpen] = useState(initial ? { type: 'past', id: initial } : null)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const rows = all.filter((c) => !applied || titleOf(c).includes(applied) || c.preview.includes(applied))
  const opened = open?.type === 'past' ? all.find((c) => c.id === open.id) : null

  const run = async (job, msg) => {
    setBusy(true)
    try { await job(); res.reload(); setOpen(null); setToast(msg) } catch (err) { setToast(conflictText(err)) } finally { setBusy(false) }
  }

  return (
    <Shell section="chat" activeConversation="all">
      <Page title="전체 대화" subtitle={`${project.name} · ${tab === 'trash' ? '휴지통' : '전체'} ${all.length}개 · 최근 업데이트순`}
        actions={<Button tone="ink" href={paths.chatNew}>＋ 새 채팅</Button>}>
        <div className="choice-row choice-row--tight">
          <Choice selected={tab === 'active'} onClick={() => setTab('active')}>대화</Choice>
          <Choice selected={tab === 'trash'} onClick={() => setTab('trash')}>휴지통</Choice>
        </div>
        <form className="search-row" onSubmit={(e) => { e.preventDefault(); setApplied(query.trim()) }}>
          <Field id="conv-search" label="대화 검색" placeholder="제목이나 대화 내용으로 검색" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Button type="submit">검색</Button>
        </form>
        <LoadState res={res}>
          <div>
            {rows.map((c) => (
              <div key={c.id} className="conv-row">
                {tab === 'active' ? (
                  <a className="conv-row__body" href={`#${paths.conversation(c.id)}`}>
                    <p className="t-row-title">{titleOf(c)}</p>
                    <p className="t-ui">{c.preview}</p>
                  </a>
                ) : (
                  <div className="conv-row__body">
                    <p className="t-row-title">{titleOf(c)}</p>
                    <p className="t-ui">{c.preview}</p>
                  </div>
                )}
                <p className="t-ui">{dotted(c.last_message_at || c.updated_at)}</p>
                <div className="btn-row btn-row--tight">
                  {tab === 'active' ? (
                    <>
                      <Button onClick={() => setOpen({ type: 'past', id: c.id })}>전체 보기</Button>
                      <Button onClick={() => setOpen({ type: 'rename', item: c })}>이름 바꾸기</Button>
                      <Button onClick={() => setOpen({ type: 'trash', item: c })}>휴지통</Button>
                    </>
                  ) : (
                    <Button disabled={busy} onClick={() => run(() => restoreConversation(project.id, c.id), '대화를 복원했어요.')}>복원</Button>
                  )}
                </div>
              </div>
            ))}
            {!rows.length && (
              <p className="t-control table__empty">
                {all.length ? '검색 결과가 없어요.' : tab === 'trash' ? '휴지통이 비어 있어요.' : '아직 나눈 대화가 없어요. 새 채팅을 시작해보세요.'}
              </p>
            )}
          </div>
        </LoadState>
      </Page>
      {open?.type === 'rename' && (
        <RenameDialog conversation={open.item} busy={busy} onClose={() => setOpen(null)}
          onSave={(title) => run(() => renameConversation(project.id, open.item.id, title, open.item.revision), '대화 이름을 바꿨어요.')} />
      )}
      {open?.type === 'trash' && (
        <ConfirmDialog title="대화를 휴지통으로 옮길까요?" confirm="휴지통으로 이동" busy={busy} onClose={() => setOpen(null)}
          body={`‘${titleOf(open.item)}’은 휴지통에서 언제든 복원할 수 있어요.`}
          onConfirm={() => run(() => trashConversation(project.id, open.item.id), '대화를 휴지통으로 옮겼어요.')} />
      )}
      {opened && <PastDialog conv={opened} onClose={() => setOpen(null)} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}
