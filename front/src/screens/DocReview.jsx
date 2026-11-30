// 10 검토 · 완료 · 미리보기·다운로드 — 백엔드 /docs/{id} · /review · /preview · /export
// HF-DOC-22~25 항목별 직접 확인 · DOC-18~20 검토 결과 · DOC-27/28 작성 완료 · DOC-29~31 미리보기·다운로드
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Choice, Dialog, Field, InfoCard, LoadState, Page, Toast } from '../components/ui.jsx'
import { createTask, listTasks, today } from '../api/tasks.js'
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
  const [open, setOpen] = useState(['result', 'task', 'batch'].includes(dialog) ? dialog : null)
  const [chip, setChip] = useState('필수 항목 누락')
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
                    <Button tone="ink" disabled={!st.done} onClick={() => setOpen('batch')}>{st.done ? '검토 완료 후 할 일 정리' : '모든 필수 항목을 확인해주세요'}</Button>
                  </div>
                ),
              }}>
              <div className="cols-3">
                <InfoCard title={`직접 확인 ${reviewed}/${total}`} body={`필수 ${p.required_reviewed}/${p.required_total} · 선택 ${p.optional_reviewed}/${p.optional_total}`} />
                <InfoCard title={`작성 전 필수 항목 ${unwritten.length}개`} body={unwritten.length ? '먼저 작성하고 저장해주세요.' : '모두 작성했어요.'} />
                <InfoCard title={`저장 전 임시 입력 ${drafts.length}개`} body={drafts.length ? '항목 저장 후 확인할 수 있어요.' : '저장하지 않은 입력 없음'} />
              </div>
              <div className="choice-row choice-row--tight">
                {[['필수 항목 누락', unwritten.length], ['원본 정보 차이', 0], ['일정·금액 불일치', 0], ['미확정 정보', drafts.length]].map(([l, n]) => (
                  <Choice key={l} selected={chip === l} onClick={() => setChip(l)}>{l} {n}</Choice>
                ))}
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
              <div className="btn-row"><Button onClick={() => setOpen('task')}>연결된 할 일 보기</Button></div>
            </Page>
          )
        })()}
      </LoadState>
      {open === 'result' && doc && <ReviewResult doc={doc} onClose={() => setOpen(null)} />}
      {open === 'task' && doc && <LinkedTask doc={doc} onClose={() => setOpen(null)} />}
      {open === 'batch' && doc && <BatchTasks doc={doc} onClose={() => setOpen(null)} />}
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

// HF-DOC-21 연결된 할 일 — 이 문서에서 등록한 일정(반복은 겉값)
function LinkedTask({ doc, onClose }) {
  const { project } = useWorkspace()
  const res = useLoad(() => listTasks(project.id).then((l) => l.filter((t) => t.source?.doc_id === doc.id)), [project.id, doc.id])
  const [repeat, setRepeat] = useState('없음')
  const first = res.data?.[0]
  return (
    <Dialog title="연결된 할 일" onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>문서로 돌아가기</Button><Button size={44} tone="ink" href={paths.schedule}>일정에서 보기</Button></>}>
      <LoadState res={res}>
        {first ? (
          <>
            <p className="t-ui">출처 · {doc.title}{first.source?.section_title ? ` / ${first.source.section_title}` : ''}</p>
            <Field id="lt-task" label="할 일" value={first.title} readOnly />
            <Field id="lt-date" label="날짜" value={first.date.replaceAll('-', '.')} readOnly />
            <div className="row">
              <p className="t-control" style={{ width: 120 }}>반복</p>
              {['없음', '매주', '매월'].map((r) => <Choice key={r} selected={repeat === r} onClick={() => setRepeat(r)}>{r}</Choice>)}
            </div>
            {res.data.length > 1 && <p className="t-ui">이 문서에 연결된 할 일 {res.data.length}개 중 첫 번째예요.</p>}
          </>
        ) : <p className="t-control">이 문서에 연결된 할 일이 없어요.</p>}
      </LoadState>
    </Dialog>
  )
}

// HF-DOC-26 남은 할 일 · 일괄 확인 — 고른 할 일을 이 문서에 연결해 일정에 등록한다.
function BatchTasks({ doc, onClose }) {
  const { project } = useWorkspace()
  const [rows, setRows] = useState([
    { on: true, text: `${doc.title} 공개 준비`, date: '' },
    { on: true, text: '최종 내용 확인', date: '' },
  ])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const set = (i, patch) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)))
  const picked = rows.filter((r) => r.on && r.text.trim())
  const finish = async (register) => {
    setBusy(true)
    try {
      if (register) {
        for (const r of picked) {
          await createTask(project.id, { title: r.text.trim(), date: r.date || today(), source_doc_id: doc.id })
        }
      }
      go(paths.done(doc.id))
    } catch (err) { setBusy(false); setError(err.message) }
  }
  return (
    <Dialog title="남은 실행할 일을 정리하세요." size="batch" onClose={onClose}>
      <p className="t-ui c-body">추가할 일을 골라 주세요. 날짜를 비우면 오늘로 등록해요.</p>
      <p className="t-control">{doc.title}</p>
      {rows.map((r, i) => (
        <div key={i} className="card">
          <div><Choice selected={r.on} onClick={() => set(i, { on: !r.on })}>추가할 일</Choice></div>
          <div className="field-row">
            <Field id={`bt-${i}`} label="할 일 내용" value={r.text} onChange={(e) => set(i, { text: e.target.value })} />
            <Field id={`bd-${i}`} type="date" label="날짜 · 선택" value={r.date} onChange={(e) => set(i, { date: e.target.value })} />
          </div>
        </div>
      ))}
      {error && <p className="t-ui auth-field__error">{error}</p>}
      <div className="dialog__actions dialog__actions--split">
        <p className="t-ui">{picked.length}개 선택됨 · 확인 후 등록</p>
        <span className="btn-row btn-row--tight">
          <Button size={44} disabled={busy} onClick={() => finish(false)}>추가 없이 완료</Button>
          <Button size={44} tone="ink" disabled={!picked.length || busy} onClick={() => finish(true)}>선택한 할 일 등록·완료</Button>
        </span>
      </div>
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

// 저장된 본문(마크다운)을 문서 한 장처럼 보여줌
const strip = (s) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/`(.+?)`/g, '$1')
function DocText({ text }) {
  const out = []
  let table = null
  const flush = () => { if (table) { out.push({ t: 'table', rows: table }); table = null } }
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (line.startsWith('|')) {
      const cells = line.replace(/^\||\|$/g, '').split('|').map((c) => strip(c.trim()))
      if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue
      ;(table ||= []).push(cells)
      continue
    }
    flush()
    if (!line) continue
    const h = line.match(/^(#{1,4})\s+(.*)$/)
    if (h) out.push({ t: `h${Math.min(h[1].length, 3)}`, v: strip(h[2]) })
    else if (/^[-*]\s+/.test(line)) out.push({ t: 'li', v: strip(line.replace(/^[-*]\s+/, '')) })
    else out.push({ t: 'p', v: strip(line) })
  }
  flush()
  return out.map((b, i) => {
    if (b.t === 'table') return (
      <table key={i} className="doc-page__table"><tbody>
        {b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => j === 0 ? <th key={k}>{c}</th> : <td key={k}>{c}</td>)}</tr>)}
      </tbody></table>
    )
    if (b.t === 'li') return <p key={i} className="doc-page__li">· {b.v}</p>
    const Tag = b.t === 'p' ? 'p' : b.t
    return <Tag key={i} className={`doc-page__${b.t}`}>{b.v}</Tag>
  })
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
              <div className="preview__sheet">
                <div className="doc-page">
                  {preview.text ? <DocText text={preview.text} /> : <p className="t-ui">아직 저장된 본문이 없어요.</p>}
                </div>
              </div>
              <div className="preview__side">
                <p className="t-row-title">파일 형식 선택</p>
                <div className="btn-row btn-row--tight">
                  <Button tone="ink" onClick={() => get('docx')}>Word 내려받기</Button>
                  <Button tone="ink" onClick={() => get('pdf')}>PDF 내려받기</Button>
                </div>
                <p className="t-control">표·칸·항목 순서와 페이지 구성을 유지해요.</p>
                <p className="t-ui">{doc.title} · {TEMPLATE[doc.template_id]?.label}</p>
                <div className="btn-row btn-row--tight">
                  <Button size={32} onClick={() => get('md')}>Markdown</Button>
                  <Button size={32} onClick={() => get('txt')}>텍스트</Button>
                </div>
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
