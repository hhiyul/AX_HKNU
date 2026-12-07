// DOC-27 / DOC-28 / DOC-27B 문서 작성 완료, DOC-29D 작성 중 문서 · 초안 미리보기(모달)
import { useState } from 'react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button } from '../../ui/kit.jsx'
import { Modal } from '../../ui/overlay.jsx'
import { alive, useCurrent, useStore } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { Sheets, Summary } from './parts.jsx'
import { reviewState, scopeName } from './lib.js'
import { Missing } from './DocManage.jsx'
import { Formats } from './DocPreview.jsx'
import './docs.css'

export default function DocDone({ params }) {
  const doc = useStore((s) => alive(s.docs).find((d) => d.id === params.id))
  if (!doc) return <Missing />
  return <Done key={doc.id} doc={doc} />
}

function Done({ doc }) {
  const { brand } = useCurrent()
  const projects = useStore((s) => alive(s.projects))
  const linked = useStore((s) => alive(s.tasks)).filter((t) => t.source?.kind === 'doc' && t.source?.id === doc.id)
  const [draftOpen, setDraftOpen] = useState(false)
  const done = doc.status === 'done'
  const r = reviewState(doc)
  const optSkip = r.optEmpty.length > 0
  const open = linked.filter((t) => t.status !== 'done').length

  const first = done
    ? optSkip
      ? { title: `필수 ${r.req.total}개 확인 완료`, body: `필수 ${r.req.done}/${r.req.total} · 선택 ${r.opt.done}/${r.opt.total} · 작성 완료` }
      : { title: '문서 작성 완료', body: '모든 항목 작성·직접 검토 완료' }
    : { title: '문서 작성 중', body: '저장한 항목만 미리보기에 반영돼요.' }

  return (
    <AppShell
      nav="docs"
      title={done ? '문서 작성을 마쳤어요.' : '문서를 작성하고 있어요.'}
      subtitle={done ? `${doc.title}의 작성·검토가 완료됐어요.` : '저장한 내용만 미리볼 수 있어요.'}
    >
      <div className="dc-page">
        <Summary
          items={[
            first,
            { title: open ? `남은 실행할 일 ${open}개` : '남은 실행할 일', body: '기존 할 일과 새로 등록한 일을 확인하세요.' },
            { title: '프로젝트 준비 진행 중', body: '문서 완료와 실행 상태는 별도로 관리해요.' },
          ]}
        />

        <div className="dc-box">
          <h2 className="t-20s">정리된 문서를 확인하고 활용하세요.</h2>
          <p className="t-14r">제공 양식에 맞춘 문서로 미리보고, 수정 가능한 Word 또는 PDF로 내려받을 수 있어요.</p>
          <div className="dc-row">
            {done ? (
              <Button variant="primary" onClick={() => go(`/docs/${doc.id}/preview`)}>
                미리보기·다운로드
              </Button>
            ) : (
              <Button variant="primary" onClick={() => setDraftOpen(true)}>
                초안 미리보기
              </Button>
            )}
            <Button onClick={() => go('/docs')}>문서 목록</Button>
          </div>
        </div>

        <section className="dc-stack dc-gap-24">
          <h2 className="t-16s">연결된 실행할 일</h2>
          <p className="t-16r">이미 연결한 할 일과 방금 등록한 일을 일정에서 이어서 관리해요.</p>
          <div>
            <Button onClick={() => go('/schedule?view=list')}>연결된 할 일 확인</Button>
          </div>
        </section>
      </div>

      {draftOpen && <DraftModal doc={doc} brandName={brand?.name} scope={scopeName(doc.projectId, projects) || '브랜드 전체'} onClose={() => setDraftOpen(false)} />}
    </AppShell>
  )
}

export function DraftModal({ doc, brandName, scope, onClose }) {
  return (
    <Modal title="초안 미리보기" width={960} onClose={onClose}>
      <p className="t-16r" style={{ marginTop: -16 }}>
        {doc.title} · {scope}
      </p>
      <div className="dc-modal-wrap">
        <div className="dc-modal-sheet">
          <Sheets doc={doc} brandName={brandName} scopeLabel={scope} mini draft />
        </div>
        <Formats doc={doc} locked compact />
      </div>
    </Modal>
  )
}
