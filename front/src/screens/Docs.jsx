// 06 문서 · 자료 관리와 제품 선택 — 백엔드 /docs · /assets · /items/record · /contacts
// HF-LIB-01 작성 전 · LIB-02 전체 문서 · LIB-03 참고 자료 · LIB-04~07 문서 관리
// LIB-08 거래처 · LIB-09 참고 파일 · LIB-10 참고 기록 · LIB-11 자료 추가 · EX-3 상태 필터
// DOC-01/01A 새 문서 · DOC-02/03 제품 선택
// SNS 글은 /sns-posts 에 따로 저장하고 문서 목록에 함께 보여준다. 라인업은 같은 브랜드의 다른 프로젝트 제품도 고를 수 있다.
import { useRef, useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Choice, ConfirmDialog, Dialog, Field, FormLayout, LoadState, Page, Section, SuggestedAction, Toast } from '../components/ui.jsx'
import { createDoc, docState, exportUrl, getDoc, listDocs, renameDoc, restoreDoc, TEMPLATE, trashDoc } from '../api/docs.js'
import TrashDialog from '../components/TrashDialog.jsx'
import { deleteItem, documentExportUrl, listItems } from '../api/items.js'
import Markdown from '../components/Markdown.jsx'
import { createContact, createRecord, deleteFile, fileLinks, fileUrl, listContacts, listFiles, listRecords, updateContact, uploadFile } from '../api/library.js'
import { listBrandProducts, listProducts, summarize } from '../api/products.js'
import { listPosts } from '../api/sns.js'
import { listTasks } from '../api/tasks.js'
import { useLoad } from '../api/client.js'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const KIND_FILTERS = [['all', '전체'], ['funding', '펀딩'], ['business_plan', '사업계획서'], ['sns', 'SNS 글']]
const SNS_STATE = { draft: '작성 중', saved: '저장 완료' }
const ago = (iso) => {
  if (!iso) return ''
  const days = Math.floor((Date.now() - new Date(iso)) / 86400000)
  return days <= 0 ? '오늘' : days === 1 ? '어제' : `${days}일 전`
}

// ── 목록 불러오기 (탭 개수에도 사용) ─────────────────────
async function loadDocs(projectId) {
  const [docs, tasks, posts] = await Promise.all([listDocs(projectId), listTasks(projectId), listPosts(projectId)])
  const sns = posts.map((p) => ({
    ...p, template_id: 'sns', sns: true, tasks: tasks.filter((t) => t.id === p.task_id && !t.done),
  }))
  return [...docs.map((d) => ({ ...d, tasks: tasks.filter((t) => t.source?.doc_id === d.id && !t.done) })), ...sns]
}

async function loadRefs(projectId) {
  const [files, records, contacts, outputs] = await Promise.all([
    listFiles(projectId), listRecords(projectId), listContacts(projectId), listItems(projectId, 'document').catch(() => []),
  ])
  return [
    ...files.filter((f) => f.asset_type === 'document').map((f) => ({ key: `f-${f.id}`, type: '파일', title: f.file_name, kind: f.mime_type.split('/').pop(), raw: f })),
    ...outputs.map((o) => ({ key: `o-${o.key}`, type: '산출물', title: o.title || '제목 없는 산출물', kind: 'AI 산출물', raw: o })),
    ...records.map((r) => ({ key: `r-${r.key}`, type: '기록', title: r.title || '제목 없는 기록', kind: '참고 기록', raw: r })),
    ...contacts.map((c) => ({ key: `c-${c.id}`, type: '거래처', title: c.name, kind: c.category || '거래처', scope: c.scope, raw: c })),
  ]
}

// ── 공통 상단 도구 ──────────────────────────────────────
function DocTools({ tab, docs, refs, scope }) {
  const { brand, project } = useWorkspace()
  // 지금 보지 않는 탭의 개수도 HF처럼 보여준다
  const other = useLoad(() => (tab === 'docs' ? loadRefs(project.id) : loadDocs(project.id)).then((l) => l.length), [project.id, tab])
  if (tab === 'docs') refs = other.data
  else docs = other.data
  return (
    <div className="stack-16">
      <div className="choice-row">
        <Choice selected={tab === 'docs'} onClick={() => go(paths.docs)}>전체 문서{docs != null ? ` ${docs}` : ''}</Choice>
        <Choice selected={tab === 'library'} onClick={() => go(paths.library)}>참고 자료{refs != null ? ` ${refs}` : ''}</Choice>
      </div>
      <div className="choice-row choice-row--bar">
        {scope === 'brand' ? (
          <>
            <Choice selected>브랜드 전체</Choice>
            <Button href={paths.docs}>현재 프로젝트 보기</Button>
          </>
        ) : (
          <>
            <Choice selected>현재 프로젝트 + 브랜드 공통</Choice>
            <Button href={`${paths.docs}?scope=brand`}>브랜드 전체 보기</Button>
          </>
        )}
        <p className="t-ui choice-row__end">{brand?.name}</p>
      </div>
    </div>
  )
}

// HF-DOC-01 새 문서 · 제공 양식 선택
export function NewDocDialog({ onClose }) {
  return (
    <Dialog title="어떤 문서를 만들까요?" size="medium" onClose={onClose}>
      <p className="t-control">제공하는 양식을 고르고, 활용할 제품과 자료를 선택해 시작하세요.</p>
      <div className="grid-2 grid-2--cards">
        <SuggestedAction title="펀딩 상세페이지" body="현재 프로젝트 · 제품 소개·리워드·제작·배송" action="펀딩 양식 선택 →" href={paths.docPick('fund')} />
        <SuggestedAction title="프로젝트 사업계획서" body="현재 프로젝트 · 고객·시장·수익·실행 계획" action="사업계획서 양식 선택 →" href={paths.docPick('business')} />
        <SuggestedAction title="브랜드 사업계획서" body="브랜드 전체 · 프로젝트·제품 전체 포함 후 제외 가능" action="브랜드 양식 선택 →" href={paths.docPick('brand')} />
        <SuggestedAction title="SNS 글" body="현재 프로젝트 · 목적·말투·길이 설정 후 초안 작성" action="SNS 초안 준비 →" href={paths.snsSetup} />
      </div>
      <p className="t-ui">제품 정보 입력을 마친 제품을 문서에 활용할 수 있어요.</p>
    </Dialog>
  )
}

// HF-EX-3 문서 상태 필터
function StatusFilterDialog({ value, onClose, onApply }) {
  const [v, setV] = useState(value)
  return (
    <Dialog title="문서 상태 필터" onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>취소</Button><Button size={44} tone="ink" onClick={() => onApply(v)}>필터 적용</Button></>}>
      <div className="choice-row choice-row--tight">
        {['전체', '작성 중', '작성 완료'].map((s) => <Choice key={s} selected={v === s} onClick={() => setV(s)}>{s}</Choice>)}
      </div>
    </Dialog>
  )
}

// HF-LIB-01 · LIB-02
export function DocsHome({ dialog, scope }) {
  const { project } = useWorkspace()
  const res = useLoad(() => loadDocs(project.id), [project.id])
  const docs = [...(res.data || [])].sort((a, b) => b.updated_at.localeCompare(a.updated_at))
  const [kind, setKind] = useState('all')
  const [status, setStatus] = useState('전체')
  const [open, setOpen] = useState(dialog || null)
  const [q, setQ] = useState('')
  const empty = !res.loading && !res.error && docs.length === 0
  const list = docs
    .filter((d) => kind === 'all' || d.template_id === kind)
    .filter((d) => status === '전체' || (d.sns ? SNS_STATE[d.status] === status || (status === '작성 완료' && d.status === 'saved') : docState(d).label === status))
    .filter((d) => !q.trim() || d.title.includes(q.trim()))
  const count = (k) => docs.filter((d) => k === 'all' || d.template_id === k).length

  return (
    <Shell section="docs">
      <Page title={empty ? '첫 문서를 만들어보세요' : '문서를 한곳에서 관리하세요'}
        subtitle={empty ? '등록한 제품을 활용해 펀딩 문서·사업계획서를 작성할 수 있어요.' : undefined}>
        <div className="stack-16">
          <DocTools tab="docs" docs={docs.length} scope={scope} />
          <div className="search-row">
            <Field id="doc-search" label="문서 검색" placeholder="제목을 입력하세요." value={q} onChange={(e) => setQ(e.target.value)} />
            <Button onClick={() => setOpen('trash')}>휴지통</Button>
            {!empty && <Button tone="ink" onClick={() => setOpen('new')}>새 문서</Button>}
          </div>
        </div>
        <LoadState res={res}>
          {empty ? (
            <>
              <div className="card card--muted">
                <p className="t-section">아직 작성한 문서가 없어요.</p>
                <p className="t-control">필요한 양식을 고르고, 활용할 제품을 선택해 시작하세요.</p>
                <div className="btn-row"><Button tone="ink" onClick={() => setOpen('new')}>새 문서 만들기</Button></div>
              </div>
              <p className="t-control">작성 중인 문서를 이어 쓰고, 검토 결과와 완료 문서를 같은 곳에서 확인할 수 있어요.</p>
            </>
          ) : (
            <>
              <div className="choice-row choice-row--bar">
                {KIND_FILTERS.map(([k, l]) => <Choice key={k} selected={kind === k} onClick={() => setKind(k)}>{l} {count(k)}</Choice>)}
                <Button onClick={() => setOpen('filter')}>{status === '전체' ? '전체 상태' : status}</Button>
                <p className="t-ui choice-row__end">최근 수정순</p>
              </div>
              <div className="table">
                {list.map((d) => {
                  if (d.sns) {
                    return (
                      <a key={d.id} className="table__row doc-row" href={`#${paths.snsEdit(d.id)}`}>
                        <span className="table__grow table__identity">
                          <span className="t-row-title">{d.title}</span>
                          <span className="t-ui c-body">SNS 글 · {d.purpose} · {project.name}</span>
                          <span className="t-ui">최근 수정 · {ago(d.updated_at)}</span>
                        </span>
                        <span className="table__identity" style={{ width: 152 }}>
                          <span className="t-control">{SNS_STATE[d.status] || d.status}</span><span className="t-ui">게시 이미지 {d.images.length}개</span>
                        </span>
                        <span className="table__identity" style={{ width: 228 }}>
                          <span className="t-control">{d.task_id ? (d.tasks.length ? '게시할 일 남음' : '게시할 일 완료') : '게시할 일 미연결'}</span>
                          <span className="t-ui">{d.tasks[0]?.title || '직접 게시 후 할 일을 완료로 표시해요'}</span>
                        </span>
                        <span className="btn">열기</span>
                      </a>
                    )
                  }
                  const st = docState(d)
                  return (
                    <a key={d.id} className="table__row doc-row" href={`#${paths.docManage(d.id)}`}>
                      <span className="table__grow table__identity">
                        <span className="t-row-title">{d.title}</span>
                        <span className="t-ui c-body">{TEMPLATE[d.template_id]?.label} · {project.name}</span>
                        <span className="t-ui">최근 수정 · {ago(d.updated_at)}</span>
                      </span>
                      <span className="table__identity" style={{ width: 152 }}>
                        <span className="t-control">{st.label}</span><span className="t-ui">{st.review}</span>
                      </span>
                      <span className="table__identity" style={{ width: 228 }}>
                        <span className="t-control">{d.tasks.length ? `남은 할 일 ${d.tasks.length}개` : '남은 할 일 없음'}</span>
                        <span className="t-ui">{d.tasks[0] ? d.tasks[0].title : (d.last_section_title || '첫 항목부터 작성해보세요')}</span>
                      </span>
                      <span className="btn">관리하기</span>
                    </a>
                  )
                })}
                {!list.length && <p className="t-control table__empty">조건에 맞는 문서가 없어요.</p>}
              </div>
            </>
          )}
        </LoadState>
      </Page>
      {open === 'new' && <NewDocDialog onClose={() => setOpen(null)} />}
      {open === 'trash' && (
        <TrashDialog title="문서 휴지통" onClose={() => setOpen(null)} onRestored={res.reload}
          load={() => listDocs(project.id, 'trash')}
          describe={(d) => ({ title: d.title, meta: TEMPLATE[d.template_id]?.label })}
          restore={(d) => restoreDoc(project.id, d.id)} />
      )}
      {open === 'filter' && <StatusFilterDialog value={status} onClose={() => setOpen(null)} onApply={(v) => { setStatus(v); setOpen(null) }} />}
    </Shell>
  )
}

// ── 참고 자료 팝업 ─────────────────────────────────────
function ContactDialog({ initial, busy, onClose, onSave }) {
  const [f, setF] = useState({
    name: initial?.name || '', category: initial?.category || '', contact: initial?.contact || '',
    note: initial?.note || '', scope: initial?.scope || 'project',
  })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  return (
    <Dialog title={initial ? '거래처 정보' : '거래처 추가'} onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>닫기</Button><Button size={44} tone="blue" disabled={!f.name.trim() || busy} onClick={() => onSave(f)}>저장</Button></>}>
      <Field id="c-name" label="거래처명 · 필수" value={f.name} onChange={set('name')} />
      <Field id="c-category" label="구분" placeholder="예: 제작 공방, 포장재 업체" value={f.category} onChange={set('category')} />
      <Field id="c-contact" label="담당자·연락처" placeholder="담당자 이름, 전화번호 또는 이메일" value={f.contact} onChange={set('contact')} />
      <Field id="c-memo" multiline label="메모" value={f.note} onChange={set('note')} />
      <div className="choice-row choice-row--tight">
        {[['project', '현재 프로젝트'], ['brand', '브랜드 공통']].map(([k, l]) => <Choice key={k} selected={f.scope === k} onClick={() => setF({ ...f, scope: k })}>{l}</Choice>)}
      </div>
    </Dialog>
  )
}

// HF-LIB-09 참고 파일 정보 · 이 파일을 쓰는 문서(항목 자료·문서 이미지)·SNS 글·정산 증빙
function FileDialog({ item, onClose }) {
  const { project } = useWorkspace()
  const res = useLoad(() => fileLinks(item.id), [item.id])
  const links = res.data || { docs: [], sns_posts: [], ledger_entries: [] }
  const none = !links.docs.length && !links.sns_posts.length && !links.ledger_entries.length
  return (
    <Dialog title={item.file_name} onClose={onClose}
      actions={<><Button size={44} onClick={onClose}>닫기</Button><Button size={44} tone="ink" onClick={() => window.open(fileUrl(item.id), '_blank', 'noopener')}>파일 열기</Button></>}>
      <p className="t-ui c-body">파일 · {project.name}</p>
      <p className="t-control">문서 작성과 견적 확인에 참고하는 자료예요.</p>
      <p className="t-row-title">연결된 문서</p>
      <LoadState res={res}>
        {none && <p className="t-ui c-body">아직 연결된 문서가 없어요. 문서 항목의 참고 자료나 정산 증빙으로 연결할 수 있어요.</p>}
        {links.docs.map((d) => (
          <a key={d.id} className="link-btn link-btn--ink" href={`#${paths.docManage(d.id)}`}>{TEMPLATE[d.template_id]?.short || '문서'} · {d.title}</a>
        ))}
        {links.sns_posts.map((p) => <a key={p.id} className="link-btn link-btn--ink" href={`#${paths.snsEdit(p.id)}`}>SNS 글 · {p.title}</a>)}
        {links.ledger_entries.map((e) => (
          <a key={e.id} className="link-btn link-btn--ink" href={`#${paths.finance}`}>정산 증빙 · {e.title} · {e.date.replaceAll('-', '.')}</a>
        ))}
      </LoadState>
    </Dialog>
  )
}

function RecordDialog({ item, onClose }) {
  return (
    <Dialog title={item.title || '참고 기록'} onClose={onClose} actions={<Button size={44} onClick={onClose}>닫기</Button>}>
      <p className="t-ui c-body">기록 · 현재 프로젝트</p>
      <p className="t-control pre">{item.content}</p>
    </Dialog>
  )
}

// AI 답변에서 저장한 산출물: 내용 보기 · 내려받기(md·docx·pdf)
function OutputDialog({ item, onClose }) {
  const { project } = useWorkspace()
  const download = (fmt) => { window.location.href = documentExportUrl(project.id, item.key, fmt) }
  return (
    <Dialog title={item.title || '산출물'} size="large" onClose={onClose}
      actions={<>
        <Button size={44} onClick={() => download('md')}>Markdown</Button>
        <Button size={44} onClick={() => download('pdf')}>PDF로 받기</Button>
        <Button size={44} tone="ink" onClick={() => download('docx')}>Word로 받기</Button>
      </>}>
      <p className="t-ui c-body">산출물 · 저장된 내용만 내려받아요.</p>
      <div className="t-control"><Markdown>{item.content}</Markdown></div>
    </Dialog>
  )
}

function AddRecordDialog({ busy, onClose, onSave }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  return (
    <Dialog title="참고 기록 추가" onClose={onClose}
      actions={<Button tone="blue" disabled={!title.trim() || !content.trim() || busy} onClick={() => onSave(title.trim(), content.trim())}>저장</Button>}>
      <Field id="ref-title" label="제목 · 필수" placeholder="기록 제목 입력" value={title} onChange={(e) => setTitle(e.target.value)} />
      <Field id="ref-body" multiline label="내용 · 필수" placeholder="내용을 입력하세요." value={content} onChange={(e) => setContent(e.target.value)} />
    </Dialog>
  )
}

// HF-LIB-03 참고 자료 + LIB-08~11
export function Library({ dialog }) {
  const { project, brand } = useWorkspace()
  const res = useLoad(() => loadRefs(project.id), [project.id])
  const items = res.data || []
  const [open, setOpen] = useState(dialog === 'add' || dialog === 'contact' ? { type: dialog === 'add' ? 'add-record' : 'add-contact' } : null)
  const [type, setType] = useState('전체')
  const [q, setQ] = useState('')
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const input = useRef(null)
  const list = items.filter((l) => type === '전체' || l.type === type).filter((l) => !q.trim() || l.title.includes(q.trim()))

  const run = async (job, msg) => {
    setBusy(true)
    try { await job(); res.reload(); setOpen(null); setToast(msg) } catch (err) { setToast(err.message) } finally { setBusy(false) }
  }
  const upload = (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (file) run(() => uploadFile(file, { projectId: project.id, brandId: brand?.id }), '파일을 올렸어요.')
  }
  const view = (l) => {
    if (l.type === '산출물') setOpen({ type: 'output', item: l.raw })
    else setOpen({ type: l.type === '파일' ? 'file' : l.type === '기록' ? 'record' : 'contact', item: l.raw })
  }

  return (
    <Shell section="docs">
      <Page title="문서에 활용할 자료를 관리하세요" subtitle="파일·기록·거래처 정보를 모으고, 문서 작성에 활용하세요.">
        <div className="stack-16">
          <DocTools tab="library" refs={items.length} />
          <div className="search-row">
            <Field id="lib-search" label="참고 자료 검색" placeholder="파일명·거래처명·내용을 입력하세요." value={q} onChange={(e) => setQ(e.target.value)} />
            <div className="btn-row btn-row--tight">
              <input ref={input} type="file" hidden accept=".txt,.md,.docx,.pdf,.png,.jpg,.jpeg,.webp" onChange={upload} />
              <Button tone="ink" disabled={busy} onClick={() => setOpen({ type: 'add' })}>자료 추가</Button>
            </div>
          </div>
        </div>
        <div className="choice-row choice-row--tight">
          {['전체', '파일', '산출물', '기록', '거래처'].map((t) => (
            <Choice key={t} selected={type === t} onClick={() => setType(t)}>
              {t} {t === '전체' ? items.length : items.filter((l) => l.type === t).length}
            </Choice>
          ))}
        </div>
        <LoadState res={res}>
          <div>
            {list.map((l) => (
              <div key={l.key} className="lib-row">
                <div className="table__identity table__grow">
                  <p className="t-row-title">{l.title}</p>
                  <p className="t-ui c-body">{l.type} · {l.scope === 'brand' ? '브랜드 공통' : project.name}</p>
                </div>
                <span className="t-control c-body" style={{ width: 135 }}>{l.kind}</span>
                <button type="button" className="link-btn" onClick={() => view(l)}>{{ 파일: '파일 열기', 산출물: '내려받기', 기록: '기록 보기' }[l.type] || '정보 보기'}</button>
                {['파일', '산출물', '기록'].includes(l.type) && (
                  <button type="button" className="link-btn" onClick={() => setOpen({ type: 'delete', entry: l })}>삭제</button>
                )}
              </div>
            ))}
            {!list.length && <p className="t-control table__empty">{items.length ? '조건에 맞는 자료가 없어요.' : '아직 모은 자료가 없어요. 파일·기록·거래처를 추가해보세요.'}</p>}
            <p className="t-ui" style={{ marginTop: 32 }}>제품 정보와 지난 AI 대화는 원래 위치에 두고, 문서 작성 때 참고해요.</p>
          </div>
        </LoadState>
      </Page>
      {open?.type === 'contact' && (
        <ContactDialog initial={open.item} busy={busy} onClose={() => setOpen(null)}
          onSave={(f) => run(() => updateContact(project.id, open.item.id, { ...f, revision: open.item.revision }), '거래처 정보를 저장했어요.')} />
      )}
      {open?.type === 'add-contact' && (
        <ContactDialog busy={busy} onClose={() => setOpen(null)} onSave={(f) => run(() => createContact(project.id, f), '거래처를 추가했어요.')} />
      )}
      {open?.type === 'delete' && (
        <ConfirmDialog title={`${open.entry.type}을 삭제할까요?`} confirm="삭제" busy={busy} onClose={() => setOpen(null)}
          body={`‘${open.entry.title}’을 지우면 되돌릴 수 없어요.${open.entry.type === '파일' ? ' AI가 참고하던 파일 목록에서도 빠져요.' : ''}`}
          onConfirm={() => run(() => (open.entry.type === '파일'
            ? deleteFile(open.entry.raw.id)
            : deleteItem(project.id, open.entry.type === '산출물' ? 'document' : 'record', open.entry.raw.key, open.entry.raw.revision)), `${open.entry.type}을 삭제했어요.`)} />
      )}
      {open?.type === 'add' && (
        <Dialog title="참고 자료 추가" onClose={() => setOpen(null)}>
          <p className="t-control c-body">어떤 자료를 추가할지 골라주세요.</p>
          <div className="choice-row">
            <Choice onClick={() => { setOpen(null); input.current.click() }}>파일</Choice>
            <Choice onClick={() => setOpen({ type: 'add-record' })}>기록</Choice>
            <Choice onClick={() => setOpen({ type: 'add-contact' })}>거래처</Choice>
          </div>
          <p className="t-ui c-body">파일은 TXT·MD·DOCX·PDF·이미지를 올릴 수 있어요.</p>
        </Dialog>
      )}
      {open?.type === 'output' && <OutputDialog item={open.item} onClose={() => setOpen(null)} />}
      {open?.type === 'record' && <RecordDialog item={open.item} onClose={() => setOpen(null)} />}
      {open?.type === 'file' && <FileDialog item={open.item} onClose={() => setOpen(null)} />}
      {open?.type === 'add-record' && (
        <AddRecordDialog busy={busy} onClose={() => setOpen(null)} onSave={(t, c) => run(() => createRecord(project.id, t, c), '참고 기록을 저장했어요.')} />
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

// HF-LIB-04~05 문서 관리
export function DocManage({ id }) {
  const { project } = useWorkspace()
  const res = useLoad(async () => {
    const [doc, tasks] = await Promise.all([getDoc(project.id, id), listTasks(project.id)])
    return { doc, tasks: tasks.filter((t) => t.source?.doc_id === id) }
  }, [project.id, id])
  const [title, setTitle] = useState(null)
  const [savedOpen, setSavedOpen] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [toast, setToast] = useState('')
  const doc = res.data?.doc
  const linked = res.data?.tasks || []

  const save = async () => {
    try {
      const updated = await renameDoc(project.id, doc.id, title.trim(), doc.revision)
      res.setData((d) => ({ ...d, doc: updated }))
      setTitle(null)
      setSavedOpen(true)
    } catch (err) { setToast(err.code === 'REVISION_CONFLICT' ? '다른 곳에서 먼저 수정했어요. 새로고침 후 다시 저장해주세요.' : err.message) }
  }
  const trash = async () => {
    try { await trashDoc(project.id, doc.id); go(paths.docs) } catch (err) { setToast(err.message) }
  }

  return (
    <Shell section="docs">
      <LoadState res={res}>
        {doc && (() => {
          const st = docState(doc)
          const first = doc.sections.find((s) => s.state !== 'REVIEWED') || doc.sections[0]
          const written = doc.sections.find((s) => s.text)
          const p = doc.progress
          return (
            <Page title={doc.title} subtitle={`${TEMPLATE[doc.template_id]?.label} · ${project.name}`}
              footer={{
                note: st.done ? '문서 작성 완료 · 연결된 실행할 일은 별도 관리' : '작성 중 · 변경 내용은 항목별로 저장돼요',
                children: (
                  <div className="btn-row btn-row--tight">
                    <Button href={paths.docs}>문서 목록</Button>
                    <Button tone="blue" disabled={!title || !title.trim() || title.trim() === doc.title} onClick={save}>문서 정보 저장</Button>
                  </div>
                ),
              }}>
              <div className="choice-row choice-row--bar">
                <Button href={paths.docs}>문서 목록</Button>
                <Button href={paths.docEdit(doc.id, first.section_id)}>내용 편집</Button>
                <Button href={paths.review(doc.id)}>{st.done ? '검토 결과' : '검토하기'}</Button>
                <p className="t-control choice-row__end">{st.label}</p>
              </div>
              <FormLayout aside={
                <>
                  <Section title="연결된 할 일">
                    {linked.length ? linked.map((t) => (
                      <a key={t.id} className="card task-card" href={`#${paths.schedule}`}>
                        <p className="t-heading">{t.title}</p>
                        <p className="t-ui c-body">{t.date.replaceAll('-', '.')} · {t.done ? '완료' : '미완료'}</p>
                      </a>
                    )) : <p className="t-ui c-body">연결된 할 일이 없어요.</p>}
                  </Section>
                  <div className="card">
                    <p className="t-row-title">내려받기</p>
                    <div className="btn-row"><Button tone={st.done ? 'ink' : undefined} href={paths.preview(doc.id)}>{st.done ? '미리보기·다운로드' : '미리보기'}</Button></div>
                    {st.done
                      ? <div className="btn-row btn-row--tight">
                        <Button onClick={() => { window.location.href = exportUrl(project.id, doc.id, 'docx') }}>Word</Button>
                        <Button onClick={() => { window.location.href = exportUrl(project.id, doc.id, 'pdf') }}>PDF</Button>
                      </div>
                      : <>
                        <div className="btn-row"><Button disabled>Word·PDF 내려받기</Button></div>
                        <p className="t-ui">모든 항목의 작성·검토를 완료하면 내려받을 수 있어요.</p>
                      </>}
                  </div>
                </>
              }>
                <div className="notice notice--roomy">
                  <div className="status-row">
                    <p className="t-row-title">작성·검토 상태</p>
                    <p className="t-ui" style={{ width: 200 }}>필수 {p.required_reviewed}/{p.required_total} · 선택 {p.optional_reviewed}/{p.optional_total} 확인 완료</p>
                  </div>
                  <p className="t-ui">{st.done ? '필수 항목을 모두 작성하고 확인했어요.' : `남은 항목: ${doc.sections.filter((s) => s.required && s.state !== 'REVIEWED').map((s) => s.title).join(' · ') || '없음'}`}</p>
                  <p className="t-caption">확인할 내용을 모두 작성하고 직접 검토하면 완료로 표시할 수 있어요.</p>
                </div>
                <Section title="문서 내용">
                  <div className="card">
                    {written ? (
                      <>
                        <p className="t-row-title" style={{ fontSize: 16 }}>{written.title}</p>
                        <p className="t-ui pre">{written.text}</p>
                      </>
                    ) : <p className="t-ui c-body">아직 저장한 항목이 없어요. 내용 편집에서 시작해보세요.</p>}
                  </div>
                </Section>
                <Section title="참고한 제품·자료">
                  <div className="btn-row btn-row--tight">
                    {(doc.product_snapshots || []).map((s) => <Button key={s._id || s.id} href={paths.product(s._id || s.id)}>{s.name} · 제품 정보</Button>)}
                    <Button href={paths.library}>참고 자료 보기</Button>
                  </div>
                  <p className="t-caption">문서를 만들 때의 제품 정보를 기준으로 작성해요.</p>
                </Section>
                <Section title="문서 정보">
                  <Field id="doc-title" label="문서 제목" value={title ?? doc.title} maxLength={200} onChange={(e) => setTitle(e.target.value)} />
                  <div className="btn-row"><Button onClick={() => setConfirm(true)}>휴지통으로 이동</Button></div>
                </Section>
              </FormLayout>
            </Page>
          )
        })()}
      </LoadState>
      {/* HF-DOC-14 문서 정보 저장 완료 */}
      {savedOpen && (
        <Dialog title="문서 정보를 저장했어요." size="small" onClose={() => setSavedOpen(false)}
          actions={<Button size={44} tone="ink" onClick={() => setSavedOpen(false)}>확인</Button>}>
          <p className="t-control c-body">문서 목록에서 작성 상태와 연결된 할 일을 이어서 확인할 수 있어요.</p>
        </Dialog>
      )}
      {confirm && (
        <Dialog title="문서를 휴지통으로 옮길까요?" size="small" onClose={() => setConfirm(false)}
          actions={<><Button size={44} onClick={() => setConfirm(false)}>취소</Button><Button size={44} tone="ink" onClick={trash}>휴지통으로 이동</Button></>}>
          <p className="t-control c-body">문서 목록에서 사라지고, 연결된 일정은 그대로 남아요.</p>
        </Dialog>
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

// HF-DOC-02/03 제품 선택 → 문서 만들기
const PICK = {
  fund: { template: 'funding', kind: '펀딩 상세페이지', scope: '현재 프로젝트' },
  business: { template: 'business_plan', kind: '프로젝트 사업계획서', scope: '현재 프로젝트' },
  // 브랜드 사업계획서는 사업계획서와 같은 B01~B08 양식으로 만든다.
  brand: { template: 'business_plan', kind: '브랜드 사업계획서', scope: '브랜드 전체' },
}

export function ProductPick({ type = 'fund' }) {
  const { project, brand } = useWorkspace()
  const [lineup, setLineup] = useState(false)
  const cfg = PICK[type]
  const res = useLoad(() => listProducts(project.id), [project.id])
  const brandRes = useLoad(() => (brand ? listBrandProducts(brand.id) : Promise.resolve([])), [brand?.id])
  const products = res.data || []
  const ready = products.filter((p) => p.status === 'registered')
  const others = (brandRes.data || []).filter((p) => p.project_id !== project.id)
  const lineupNames = Object.fromEntries([...ready, ...others].map((p) => [p.id, p.name]))
  const drafts = products.filter((p) => p.status !== 'registered')
  const [selected, setSelected] = useState(null)
  const chosen = selected ?? ready.map((p) => p.id)
  const [title, setTitle] = useState('')
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const toggle = (id) => setSelected(chosen.includes(id) ? chosen.filter((x) => x !== id) : [...chosen, id])

  if (!cfg) {
    return (
      <Shell section="docs">
        <Page title="없는 문서 양식이에요" subtitle="펀딩 상세페이지와 프로젝트 사업계획서를 만들 수 있어요."
          actions={<Button href={`${paths.docs}?dialog=new`}>양식 다시 선택</Button>} />
      </Shell>
    )
  }

  const start = async () => {
    setBusy(true)
    try {
      const name = title.trim() || (type === 'brand' ? `${brand?.name} 사업계획서` : `${lineupNames[chosen[0]] || project.name} ${cfg.kind}`)
      const doc = await createDoc(project.id, { template_id: cfg.template, title: name, product_ids: chosen })
      go(paths.docEdit(doc.id, doc.sections[0].section_id))
    } catch (err) { setBusy(false); setToast(err.message) }
  }

  return (
    <Shell section="docs">
      <Page title="문서에 활용할 제품을 선택하세요" subtitle={`${cfg.kind} · ${cfg.scope}`}
        footer={{
          note: `제품 ${chosen.length}개 선택됨`,
          children: (
            <div className="btn-row btn-row--tight">
              <Button href={`${paths.docs}?dialog=new`}>양식 다시 선택</Button>
              <Button tone="ink" disabled={busy} onClick={start}>{chosen.length ? '선택한 제품으로 시작' : '제품 없이 시작'}</Button>
            </div>
          ),
        }}>
        <Field id="doc-new-title" label="문서 제목 · 선택" placeholder={`비우면 "${ready[0]?.name || project.name} ${cfg.kind}"`}
          value={title} maxLength={200} onChange={(e) => setTitle(e.target.value)} />
        <LoadState res={res}>
          <div className="choice-row choice-row--bar">
            <Choice selected>{cfg.scope}</Choice>
            <Button onClick={() => setLineup(true)}>선택 범위 변경</Button>
            <p className="t-ui choice-row__end">입력 완료 제품 {chosen.length}개 선택됨{chosen.some((id) => others.some((o) => o.id === id)) ? ' · 다른 프로젝트 제품 포함' : ''}</p>
          </div>
          {ready.length ? (
            <div className="cols-2">
              {ready.map((p) => {
                const s = summarize(p)
                return <PickCard key={p.id} name={s.name} line={`등록 완료 · ${s.summary}`} selected={chosen.includes(p.id)} onToggle={() => toggle(p.id)} />
              })}
            </div>
          ) : (
            <div className="card card--muted">
              <p className="t-row-title">등록 완료한 제품이 없어요.</p>
              <p className="t-ui">제품 없이 시작하거나, 먼저 제품을 등록해보세요.</p>
              <div className="btn-row"><Button href={paths.productNew}>제품 등록</Button></div>
            </div>
          )}
          {drafts.length > 0 && (
            <Section title="작성 중인 제품">
              {drafts.map((p) => (
                <div key={p.id} className="card pick-card--disabled">
                  <p className="t-row-title" style={{ fontSize: 16 }}>{p.name || '이름 없는 제품'}</p>
                  <p className="t-ui c-body">입력 완료 후 선택 가능</p>
                </div>
              ))}
            </Section>
          )}
        </LoadState>
        <div className="notice notice--roomy">
          <p className="t-row-title" style={{ fontSize: 16 }}>기록된 사실부터 가져와요.</p>
          <p className="t-ui">선택한 제품의 정보를 문서에 함께 담아요. 설명 글은 직접 쓰거나 오른쪽 AI 도움으로 작성할 수 있어요.</p>
        </div>
        {type === 'brand' && <p className="t-caption">브랜드의 모든 등록 완료 제품·프로젝트가 기본 선택돼요. 필요 없는 항목은 제외할 수 있어요.</p>}
      </Page>
      {/* HF-DOC-05 라인업 선택 · 같은 브랜드의 다른 프로젝트 등록 완료 제품도 고를 수 있다 */}
      {lineup && (
        <Dialog title="소개할 제품 라인업을 선택하세요." size="medium" onClose={() => setLineup(false)}
          actions={<><Button onClick={() => setLineup(false)}>취소</Button><Button size={44} tone="ink" onClick={() => setLineup(false)}>선택한 라인업 적용</Button></>}>
          <p className="t-control c-body">브랜드 전체 · 다른 프로젝트의 제품도 소개에 활용할 수 있어요.</p>
          <LoadState res={brandRes}>
            <div className="cols-2">
              {ready.map((p) => <PickCard key={p.id} name={p.name} line={project.name} selected={chosen.includes(p.id)} onToggle={() => toggle(p.id)} />)}
              {others.map((p) => <PickCard key={p.id} name={p.name} line={p.project_name} selected={chosen.includes(p.id)} onToggle={() => toggle(p.id)} />)}
            </div>
            {!ready.length && !others.length && <p className="t-control">브랜드에 등록 완료한 제품이 없어요.</p>}
          </LoadState>
        </Dialog>
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}

function PickCard({ name, line, selected, onToggle }) {
  return (
    <label className="pick-card">
      <span className="t-row-title" style={{ fontSize: 16 }}>{name}</span>
      <span className="t-ui">{line}</span>
      <span className="pick-card__check">
        <input type="checkbox" checked={selected} onChange={onToggle} />
        <span className="c-blue">{selected ? '선택됨' : '선택'}</span>
      </span>
    </label>
  )
}
