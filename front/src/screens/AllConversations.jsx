// HF-AI-12 전체 대화 — 백엔드 /conversations
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Field, LoadState, Page } from '../components/ui.jsx'
import { listConversations } from '../api/chat.js'
import { useLoad } from '../api/client.js'
import { paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const dotted = (iso) => (iso ? iso.slice(0, 10).replaceAll('-', '.') : '')

export default function AllConversations() {
  const { project } = useWorkspace()
  const res = useLoad(() => listConversations(project.id), [project.id])
  const all = (res.data || []).filter((c) => c.message_count > 0)
  const [query, setQuery] = useState('')
  const [applied, setApplied] = useState('')
  const rows = all.filter((c) => !applied || (c.title || '').includes(applied) || c.preview.includes(applied))

  return (
    <Shell section="chat" activeConversation="all">
      <Page title="전체 대화" subtitle={`${project.name} · 전체 ${all.length}개 · 최근 업데이트순`}
        actions={<Button tone="ink" href={paths.chatNew}>＋ 새 채팅</Button>}>
        <form className="search-row" onSubmit={(e) => { e.preventDefault(); setApplied(query.trim()) }}>
          <Field id="conv-search" label="대화 검색" placeholder="제목이나 마지막 메시지로 검색" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Button type="submit">검색</Button>
        </form>
        <LoadState res={res}>
          <div>
            {rows.map((c) => (
              <a key={c.id} className="conv-row" href={`#${paths.conversation(c.id)}`}>
                <div className="conv-row__body">
                  <p className="t-row-title">{c.title || '제목 없는 대화'}</p>
                  <p className="t-ui">{c.preview}</p>
                </div>
                <p className="t-ui">{dotted(c.last_message_at || c.updated_at)}</p>
              </a>
            ))}
            {!rows.length && <p className="t-control table__empty">{all.length ? '검색 결과가 없어요.' : '아직 나눈 대화가 없어요. 새 채팅을 시작해보세요.'}</p>}
          </div>
        </LoadState>
      </Page>
    </Shell>
  )
}
