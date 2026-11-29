// 10 검토 · 완료 · 미리보기·다운로드 — 백엔드 /docs/{id} · /review · /preview · /export
// HF-DOC-22~25 항목별 직접 확인 · DOC-18~20 검토 결과 · DOC-27/28 작성 완료 · DOC-29~31 미리보기·다운로드
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Dialog, InfoCard, LoadState, Page, Toast } from '../components/ui.jsx'
import { docState, exportUrl, getDoc, previewDoc, reviewSection, TEMPLATE } from '../api/docs.js'
import { useLoad } from '../api/client.js'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

function useDoc(id) {
  const { project } = useWorkspace()
  return useLoad(() => getDoc(project.id, id), [project.id, id])
}

const FORMATS = [['docx', 'Word'], ['pdf', 'PDF'], ['md', 'Markdown'], ['txt', '텍스트']]
function download(projectId, docId, fmt) {
  window.location.href = exportUrl(projectId, docId, fmt)
}

// HF-DOC-22~25 검토
export function Review({ id, dialog }) {
  const { project } = useWorkspace()
  const res = useDoc(id)
  const [open, setOpen] = useState(dialog === 'result' ? 'result' : null)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const doc = res.data

  const confirm = async (s) => {
    setBusy(true)
    try {
      await reviewSection(project.id, doc.id, s.section_id, s.revision)
      res.setData(await getDoc(project.id, doc.id))
    } catch (err) {
      setToast(err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 수정했어요. 새로고침 후 다시 시도해주세요.' : err.message)
    } finally { setBusy(false) }
  }

  return (
    <Shell section="docs">
      <LoadState res={res}>
        {doc && (() => {
          const st = docState(doc)
          const p = doc.progress
          const total = p.required_total + p.optional_total
          const reviewed = p.required_reviewed + p.optional_reviewed
          const unwritten = doc.sections.filter((s) => s.required && !s.text)
          const drafts = doc.sections.filter((s) => s.has_draft)
          return (
            <Page title={st.done ? '작성한 내용을 직접 확인했어요.' : '검토할 항목을 직접 확인하세요.'}
              subtitle={`${doc.title} · 작성한 내용과 근거를 항목별로 확인해주세요.`}
              footer={{
                note: st.done ? '필수 항목을 모두 확인했어요. 미리보기에서 내려받을 수 있어요.' : '필수 항목을 모두 확인하면 문서를 완료할 수 있어요.',
                children: (
                  <div className="btn-row btn-row--tight">
                    <Button href={paths.docEdit(doc.id, doc.sections[0].section_id)}>작성 화면으로</Button>
                    <Button onClick={() => setOpen('result')}>검토 결과 보기</Button>
                    <Button tone="ink" disabled={!st.done} onClick={() => go(paths.done(doc.id))}>{st.done ? '작성 완료' : '모든 필수 항목을 확인해주세요'}</Button>
                  </div>
                ),
              }}>
              <div className="cols-3">
                <InfoCard title={`직접 확인 ${reviewed}/${total}`} body={`필수 ${p.required_reviewed}/${p.required_total} · 선택 ${p.optional_reviewed}/${p.optional_total}`} />
                <InfoCard title={`작성 전 필수 항목 ${unwritten.length}개`} body={unwritten.length ? '먼저 작성하고 저장해주세요.' : '모두 작성했어요.'} />
                <InfoCard title={`저장 전 임시 입력 ${drafts.length}개`} body={drafts.length ? '항목 저장 후 확인할 수 있어요.' : '저장하지 않은 입력 없음'} />
              </div>
              <div>
                {doc.sections.map((s) => {
                  const done = s.state === 'REVIEWED'
                  const canCheck = s.text && !s.has_draft && !done
                  const status = done ? '확인 완료' : s.has_draft ? '임시 입력 저장 전' : !s.text ? (s.required ? '작성 필요' : '선택 · 미작성') : '확인 필요'
                  return (
                    <div key={s.section_id} className="review-row">
                      <div className="table__identity" style={{ flex: 1 }}>
                        <p className="t-row-title" style={{ fontSize: 16 }}>{s.section_id} · {s.title}{s.required ? '' : ' (선택)'}</p>
                        <p className="t-ui">{s.text ? s.text.slice(0, 80) + (s.text.length > 80 ? '…' : '') : s.question}</p>
                      </div>
                      <span className="t-ui" style={{ width: 152 }}>{status}</span>
                      <Button href={paths.docEdit(doc.id, s.section_id)}>항목 보기</Button>
                      <Button tone={done ? 'soft' : undefined} style={{ width: 118 }} disabled={!canCheck || busy} onClick={() => confirm(s)}>
                        {done ? '확인 완료' : '확인했어요'}
                      </Button>
                    </div>
                  )
                })}
              </div>
              <p className="t-ui">글을 다시 저장하면 그 항목은 다시 확인해야 해요.</p>
            </Page>
          )
        })()}
      </LoadState>
      {open === 'result' && doc && <ReviewResult doc={doc} onClose={() => setOpen(null)} />}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

// HF-DOC-18~20 검토 결과
export function ReviewResult({ doc, onClose }) {
  const st = docState(doc)
  const left = doc.sections.filter((s) => s.required && s.state !== 'REVIEWED')
  return (
    <Dialog title="검토 결과" onClose={onClose} actions={<Button size={44} tone="ink" onClick={onClose}>확인</Button>}>
      <p className="t-control">{doc.title} · {st.review} 항목 확인 완료</p>
      <p className="t-control">{st.done ? '필수 항목을 모두 작성하고 확인했어요. 남은 실행할 일은 일정에서 관리해요.' : `확인이 필요한 필수 항목: ${left.map((s) => s.title).join(' · ')}`}</p>
    </Dialog>
  )
}

// HF-DOC-27/28 작성 완료
export function Done({ id }) {
  const { project } = useWorkspace()
  const res = useDoc(id)
  const doc = res.data
  return (
    <Shell section="docs">
      <LoadState res={res}>
        {doc && (
          <Page title="문서 작성을 완료했어요." subtitle={`${doc.title} · ${TEMPLATE[doc.template_id]?.label}`}
            footer={{
              note: '완료한 문서는 문서 목록에서 언제든 다시 열 수 있어요.',
              children: (
                <div className="btn-row btn-row--tight">
                  <Button href={paths.docs}>문서 목록</Button>
                  <Button tone="ink" href={paths.preview(doc.id)}>미리보기·다운로드</Button>
                </div>
              ),
            }}>
            <div className="cols-3">
              <InfoCard title={`검토 ${docState(doc).review}`} body="직접 확인한 항목" />
              <InfoCard title="Word · PDF" body="미리보기에서 내려받을 수 있어요" />
              <InfoCard title={project.name} body="연결된 프로젝트" />
            </div>
            <div className="notice notice--roomy">
              <p className="t-row-title">남은 실행할 일은 일정에서 관리해요.</p>
              <p className="t-ui">문서에서 정리한 할 일은 일정에 등록되고, 문서 작성 상태와는 따로 관리돼요.</p>
              <div className="btn-row"><Button href={paths.schedule}>일정 보기</Button></div>
            </div>
          </Page>
        )}
      </LoadState>
    </Shell>
  )
}

// HF-DOC-29~31 미리보기·다운로드
export function Preview({ id, dialog }) {
  const { project } = useWorkspace()
  const res = useLoad(async () => {
    const [doc, preview] = await Promise.all([getDoc(project.id, id), previewDoc(project.id, id)])
    return { doc, preview }
  }, [project.id, id])
  const [open, setOpen] = useState(dialog === 'download')
  const [toast, setToast] = useState('')
  const doc = res.data?.doc
  const preview = res.data?.preview
  const get = (fmt) => { download(project.id, id, fmt); setToast('파일을 준비하고 있어요.'); setOpen(false) }

  return (
    <Shell section="docs">
      <LoadState res={res}>
        {doc && (
          <Page title="완성한 문서를 확인하고 내려받으세요." subtitle={`${doc.title} · 지금 저장된 본문으로 미리보기·내려받기를 해요.`}
            footer={{
              note: preview.has_unsaved_drafts ? '저장하지 않은 임시 입력은 포함되지 않아요.' : '저장된 본문 기준',
              children: (
                <div className="btn-row btn-row--tight">
                  <Button href={paths.docManage(doc.id)}>문서 관리</Button>
                  <Button tone="ink" onClick={() => setOpen(true)}>내려받기</Button>
                </div>
              ),
            }}>
            {preview.has_unsaved_drafts && (
              <div className="notice">
                <p className="t-row-title">저장하지 않은 임시 입력이 있어요.</p>
                <p className="t-ui">미리보기와 내려받기에는 저장된 본문만 들어가요. 작성 화면에서 항목을 저장해주세요.</p>
              </div>
            )}
            <div className="preview">
              <div className="preview__sheet paper">
                <p className="t-control pre">{preview.text || '아직 저장된 본문이 없어요.'}</p>
              </div>
              <div className="preview__side stack-16">
                <p className="t-row-title">내려받기</p>
                {FORMATS.map(([fmt, label]) => <Button key={fmt} tone={fmt === 'docx' ? 'ink' : undefined} onClick={() => get(fmt)}>{label} 내려받기</Button>)}
              </div>
            </div>
          </Page>
        )}
      </LoadState>
      {open && (
        <Dialog title="어떤 형식으로 내려받을까요?" onClose={() => setOpen(false)}>
          <p className="t-control">수정 가능한 Word 또는 PDF로 내려받을 수 있어요.</p>
          <div className="btn-row btn-row--tight">
            {FORMATS.map(([fmt, label]) => <Button key={fmt} size={44} tone={fmt === 'docx' ? 'ink' : undefined} onClick={() => get(fmt)}>{label}</Button>)}
          </div>
        </Dialog>
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}
