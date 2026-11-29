// HF-AI-12 전체 대화 · HF-AI-25 지난 대화 전체 보기
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Dialog, Field, Page } from '../components/ui.jsx'
import { project } from '../data/sample.js'
import { go, paths } from '../router.js'

const ALL = [
  ['c1', '칠보 팔찌 활용 시작하기', '공방에 확인할 내용과 다음 할 일 정리', '2026.11.25'],
  ['c2', '제품 촬영 준비', '촬영할 제품과 준비 사항 확인', '2026.11.25'],
  ['c3', '펀딩 리워드 구성', '단품·세트 리워드 구성 정리', '2026.11.24'],
  ['c4', 'SNS 소개글 다듬기', '제품 소개글의 말투와 길이 검토', '2026.11.23'],
  ['c5', '공방 제작 일정 확인', '제작 수량·기간과 검수·포장 일정 확인', '2026.11.22'],
  ['c6', '포장재 발주 확인', '포장재 준비와 확인할 사항 정리', '2026.11.20'],
  ['c7', '사업계획서 구성', '사업계획서 항목과 필요한 자료 확인', '2026.11.19'],
  ['c8', '브랜드 소개 정리', '브랜드 소개와 제품 라인업 정리', '2026.11.18'],
]

export default function AllConversations({ open: initial }) {
  const [query, setQuery] = useState('')
  const [applied, setApplied] = useState('')
  const [open, setOpen] = useState(initial || null)
  const rows = ALL.filter(([, t, s]) => !applied || t.includes(applied) || s.includes(applied))
  const opened = ALL.find(([id]) => id === open)

  return (
    <Shell section="chat" activeConversation="all">
      <Page title="전체 대화" subtitle={`${project.name} · 전체 ${ALL.length}개 · 최근 업데이트순`}
        actions={<Button tone="ink" href={paths.chatNew}>＋ 새 채팅</Button>}>
        <form className="search-row" onSubmit={(e) => { e.preventDefault(); setApplied(query.trim()) }}>
          <Field id="conv-search" label="대화 검색" placeholder="제목이나 대화 내용으로 검색" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Button type="submit">검색</Button>
        </form>
        <div>
          {rows.map(([id, t, s, d]) => (
            <div key={id} className="conv-row">
              <div className="conv-row__body">
                <p className="t-row-title">{t}</p>
                <p className="t-ui">{s}</p>
              </div>
              <span className="t-ui" style={{ width: 120 }}>{d}</span>
              <Button onClick={() => setOpen(id)}>열기</Button>
            </div>
          ))}
          {!rows.length && <p className="t-control table__empty">‘{applied}’와 일치하는 대화가 없어요.</p>}
        </div>
      </Page>
      {opened && (
        <Dialog title={opened[1]} size="large" onClose={() => setOpen(null)}
          actions={<Button size={44} tone="ink" onClick={() => go(`${paths.conversation(opened[0])}?s=past`)}>이 대화 이어서 하기</Button>}>
          <p className="t-ui">{opened[3]} · 전체 대화 2개 메시지</p>
          <div className="conversation-stream">
            <div className="msg-user-row"><p className="msg-user" style={{ maxWidth: 760 }}>공방에 제작 일정을 확인하려고 해. 어떤 내용을 준비하면 좋을까?</p></div>
            <div className="msg-ai">
              <p>제품별 필요한 수량과 제작 소요 기간, 검수와 포장 일정을 구분해서 확인하면 좋아요. 포장재가 준비되는 날짜도 함께 기록해두세요.</p>
              <p className="t-ui">이전 답변의 참고 기록 · 포장 메모</p>
            </div>
          </div>
        </Dialog>
      )}
    </Shell>
  )
}
