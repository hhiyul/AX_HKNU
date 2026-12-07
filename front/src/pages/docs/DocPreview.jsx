// DOC-29 / DOC-30 / DOC-31 / DOC-30B 문서 미리보기·다운로드 (작성 중이면 초안 미리보기, 내려받기 잠금)
import { useState } from 'react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button } from '../../ui/kit.jsx'
import { toast } from '../../ui/overlay.jsx'
import { alive, useCurrent, useStore } from '../../data/store.js'
import { go } from '../../lib/router.js'
import { Pick, Sheets } from './parts.jsx'
import { downloadMd, downloadWord, printPdf, reviewState, scopeName } from './lib.js'
import { Missing } from './DocManage.jsx'
import './docs.css'

export default function DocPreview({ params }) {
  const doc = useStore((s) => alive(s.docs).find((d) => d.id === params.id))
  const { brand } = useCurrent()
  const projects = useStore((s) => alive(s.projects))
  if (!doc) return <Missing />
  const done = doc.status === 'done'
  const scope = scopeName(doc.projectId, projects) || '브랜드 전체'
  return (
    <AppShell
      nav="docs"
      title={done ? '완성한 문서를 확인하고 내려받으세요.' : '문서를 작성하고 있어요.'}
      subtitle={done ? undefined : `${doc.title} · 저장한 내용만 미리볼 수 있어요.`}
    >
      <div className="dc-preview">
        <div className="dc-sheets dc-sheets--bg">
          <Sheets doc={doc} brandName={brand?.name} scopeLabel={scope} draft={!done} />
        </div>
        <div className="dc-side">
          <Formats doc={doc} locked={!done} />
          <div className="dc-side__box" style={{ gap: 16 }}>
            <strong className="t-18s">문서와 실행 상태</strong>
            <span className="t-14r">남은 할 일은 일정에서 계속 관리해요.</span>
            <div className="dc-row">
              <Button onClick={() => go('/docs')}>문서 목록</Button>
              {!done && <Button onClick={() => go(`/docs/${doc.id}/review`)}>검토하기</Button>}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

// 파일 형식 고르기 + 내려받기. locked = 작성·검토 전(모두 잠금), compact = 모달 안
export function Formats({ doc, locked, compact }) {
  const [format, setFormat] = useState('word')
  const r = reviewState(doc)
  const note = locked
    ? '작성·검토 후 다운로드할 수 있어요.'
    : r.optEmpty.length
      ? `필수 ${r.req.total}개 확인 완료 · 선택 ${r.optEmpty.length}개 미작성`
      : '모든 항목 작성·검토 완료'

  function run(kind) {
    try {
      if (kind === 'word') downloadWord(doc)
      else if (kind === 'pdf') printPdf(doc)
      else downloadMd(doc)
      toast(kind === 'pdf' ? '인쇄 창에서 PDF로 저장을 선택해 주세요.' : `${kind === 'word' ? 'Word' : '텍스트'} 파일을 내려받았어요.`)
    } catch {
      toast('내려받지 못했어요. 다시 시도해 주세요.', { tone: 'error' })
    }
  }

  const help = (
    <span className="dc-help" role="img" aria-label="제공 양식 유지: 문서 양식을 그대로 담아 내려받아요." title="제공 양식 유지: 문서 양식을 그대로 담아 내려받아요.">
      ?
    </span>
  )

  if (compact)
    return (
      <div className="dc-stack dc-gap-24 dc-modal-formats">
        <div className="dc-row" style={{ gap: 8 }}>
          <strong className="t-18s">파일 형식 선택</strong>
          {help}
        </div>
        <div className="dc-stack dc-gap-8">
          <Button block disabled={locked} onClick={() => run('word')}>
            Word 내려받기
          </Button>
          <Button block disabled={locked} onClick={() => run('pdf')}>
            PDF 내려받기
          </Button>
          <span className="t-14r">{note}</span>
          <Button block disabled={locked} onClick={() => run('md')}>
            텍스트(.md) 내려받기
          </Button>
        </div>
      </div>
    )

  return (
    <div className="dc-side__box">
      <div className="dc-row" style={{ gap: 8 }}>
        <strong className="t-18s">파일 형식</strong>
        {help}
      </div>
      <Pick block pressed={format === 'word'} onClick={() => setFormat('word')}>
        Word · 수정 가능
      </Pick>
      <Pick block pressed={format === 'pdf'} onClick={() => setFormat('pdf')}>
        PDF
      </Pick>
      <Button block variant={format === 'word' && !locked ? 'primary' : 'secondary'} disabled={locked} onClick={() => run('word')}>
        Word 내려받기
      </Button>
      <Button block variant={format === 'pdf' && !locked ? 'primary' : 'secondary'} disabled={locked} onClick={() => run('pdf')}>
        PDF 내려받기
      </Button>
      <span className="t-14r">{note}</span>
      <Button block disabled={locked} onClick={() => run('md')}>
        텍스트(.md) 내려받기
      </Button>
    </div>
  )
}
