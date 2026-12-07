// LIB-01 작성 전 · LIB-02 전체 문서 · LIB-03 참고 자료 · LIB-04~07 문서 관리 · LIB-08~11 자료 대화상자 · DOC-01 새 문서
// 백엔드 /projects/{id}/docs · /assets · /items/record · /contacts
import { useRef, useState } from 'react'
import { go } from '../lib/router.js'
import { useProject, useSession } from '../lib/session.jsx'
import { useLoad } from '../api/client.js'
import { ago, conflictMsg, docState, getDoc, inspectDoc, listDocs, renameDoc, TEMPLATE, trashDoc } from '../api/docs.js'
import {
  createContact, createRecord, deleteFile, deleteRecord, fileKind, fileUrl, listContacts, listFiles, listRecords,
  updateContact, updateRecord, uploadFile,
} from '../api/library.js'
import { listTasks } from '../api/tasks.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, ChipGroup, FormField, Icon, Modal, ModalHead, Toast } from '../components/ui.jsx'

const SCOPES = ['현재 프로젝트 + 브랜드 공통', '브랜드 전체 보기']

function TextTabs({ tabs, value, onChange, height = 40 }) {
  return (
    <div className="row g16">
      {tabs.map((t) => (
        <button
          key={t}
          type="button"
          className="btn"
          style={{ height, color: value === t ? 'var(--ax-button-fg-accent)' : 'var(--ax-text-primary)' }}
          onClick={() => onChange(t)}
        >
          {t}
        </button>
      ))}
    </div>
  )
}

// 상태 문구(불러오는 중·오류·빈 목록)를 같은 카드 모양으로
export function StateCard({ title, body, children }) {
  return (
    <div className="card card--r8">
      <p className="t-20sb" style={{ letterSpacing: '-0.4px' }}>
        {title}
      </p>
      {body && <p className="t-14r">{body}</p>}
      {children}
    </div>
  )
}

export function LoadCard({ res }) {
  if (res.loading && !res.data) return <StateCard title="불러오는 중이에요…" />
  if (res.error)
    return (
      <StateCard title="불러오지 못했어요." body={res.error.message}>
        <div>
          <Button variant="secondary" onClick={res.reload}>
            다시 불러오기
          </Button>
        </div>
      </StateCard>
    )
  return null
}

function DocsTools({ tab, docCount, refCount, scope, onScope, children }) {
  const { projectBrand } = useSession()
  const docTab = `전체 문서${docCount != null ? ` ${docCount}` : ''}`
  const refTab = `참고 자료${refCount != null ? ` ${refCount}` : ''}`
  return (
    <div className="col g16">
      <TextTabs tabs={[docTab, refTab]} value={tab === 'docs' ? docTab : refTab} onChange={(t) => go(t === docTab ? '/docs' : '/docs/library')} />
      <div className="row g16">
        <TextTabs tabs={onScope ? SCOPES : SCOPES.slice(0, 1)} value={scope || SCOPES[0]} onChange={(t) => onScope?.(t)} height={44} />
        <p className="t-14r grow right">{projectBrand?.name || ''}</p>
      </div>
      {children}
    </div>
  )
}

/* DOC-01 새 문서 */
export function NewDocDialog({ onClose }) {
  const items = [
    ['펀딩 상세페이지', '현재 프로젝트 · 제품 소개·리워드·제작·배송', '펀딩 양식 선택', '/docs/new/funding'],
    ['프로젝트 사업계획서', '현재 프로젝트 · 고객·시장·수익·실행 계획', '프로젝트 양식 선택', '/docs/new/project-plan'],
    ['브랜드 사업계획서', '브랜드 전체 · 브랜드 소개와 제품 라인업 중심', '브랜드 양식 선택', '/docs/new/brand-plan'],
    ['SNS 글', '현재 프로젝트 · 목적·말투·길이 설정 후 초안 작성', 'SNS 초안 준비', '/chat/sns'],
  ]
  return (
    <Modal width={960} radius={8} onClose={onClose}>
      <ModalHead title="어떤 문서를 만들까요?" onClose={onClose}>
        제공하는 양식을 고르고, 활용할 제품과 자료를 선택해 시작하세요.
      </ModalHead>
      <div className="grid-2">
        {items.map(([t, d, a, to]) => (
          <button key={t} type="button" className="card card--r8 action-card" onClick={() => go(to)}>
            <p className="t-18sb">{t}</p>
            <p className="t-16r">{d}</p>
            <span className="row g8 t-14sb c-accent" style={{ alignSelf: 'flex-end' }}>
              {a}
              <Icon name="arrow-right" size={20} />
            </span>
          </button>
        ))}
      </div>
      <p className="t-13r">제품 정보 입력을 마친 제품을 문서에 활용할 수 있어요.</p>
    </Modal>
  )
}

const STATUS_CYCLE = ['전체 상태', '작성 중', '작성 완료']

/* LIB-01 · LIB-02 */
export function DocsHome({ query }) {
  const project = useProject()
  const { projects, selectProject } = useSession()
  const [scope, setScope] = useState(SCOPES[0])
  const brandWide = scope === SCOPES[1]
  // 브랜드 전체: 같은 브랜드의 모든 프로젝트 문서를 모아 본다.
  const scopeProjects = brandWide ? projects.filter((p) => p.brand_id && p.brand_id === project.brand_id) : [project]
  const res = useLoad(async () => {
    const lists = await Promise.all(
      scopeProjects.map(async (p) => {
        const [docs, tasks] = await Promise.all([listDocs(p.id), listTasks(p.id).catch(() => [])])
        return docs.map((d) => ({ ...d, projectName: p.name, tasks: tasks.filter((t) => t.source?.doc_id === d.id && !t.done) }))
      }),
    )
    return lists.flat().sort((a, b) => b.updated_at.localeCompare(a.updated_at))
  }, [project.id, brandWide])
  const docs = res.data || []
  const [kind, setKind] = useState('all')
  const [status, setStatus] = useState(STATUS_CYCLE[0])
  const [q, setQ] = useState('')
  const [dialog, setDialog] = useState(query.dialog === 'new')
  const count = (k) => docs.filter((d) => k === 'all' || d.template_id === k).length
  const kindTabs = [
    ['all', `전체 ${count('all')}`],
    ['funding', `펀딩 ${count('funding')}`],
    ['business_plan', `사업계획서 ${count('business_plan')}`],
  ]
  const list = docs
    .filter((d) => kind === 'all' || d.template_id === kind)
    .filter((d) => status === STATUS_CYCLE[0] || docState(d).label === status)
    .filter((d) => !q.trim() || d.title.includes(q.trim()))
  const empty = !res.loading && !res.error && docs.length === 0
  const open = (d) => {
    if (d.project_id !== project.id) selectProject(d.project_id)
    go(`/docs/manage/${d.id}`)
  }
  return (
    <AppShell scope="project" active="docs" overlay={dialog && <NewDocDialog onClose={() => setDialog(false)} />}>
      <Page title="문서를 한곳에서 관리하세요">
        <DocsTools tab="docs" docCount={res.data ? docs.length : null} scope={scope} onScope={setScope}>
          <div className="row g16" style={{ alignItems: 'flex-end' }}>
            <FormField label="문서 검색" placeholder="제목을 입력하세요." value={q} onChange={setQ} style={{ flex: 1 }} />
            <Button onClick={() => setDialog(true)}>새 문서</Button>
          </div>
        </DocsTools>
        <LoadCard res={res} />
        {empty ? (
          <StateCard title="아직 작성한 문서가 없어요." body="제공 양식을 골라 펀딩 상세페이지·사업계획서를 시작해 보세요.">
            <div>
              <Button onClick={() => setDialog(true)}>새 문서</Button>
            </div>
          </StateCard>
        ) : (
          res.data && (
            <>
              <div className="row g16">
                <TextTabs
                  tabs={[...kindTabs.map(([, l]) => l), status]}
                  value={kindTabs.find(([k]) => k === kind)[1]}
                  onChange={(t) => {
                    const hit = kindTabs.find(([, l]) => l === t)
                    if (hit) setKind(hit[0])
                    else setStatus((s) => STATUS_CYCLE[(STATUS_CYCLE.indexOf(s) + 1) % STATUS_CYCLE.length])
                  }}
                />
                <p className="t-14r grow right">최근 수정순</p>
              </div>
              <div className="col">
                {list.map((d) => {
                  const st = docState(d)
                  return (
                    <div key={d.id} className="doc-row">
                      <div className="col g8 grow">
                        <p className="t-18sb">{d.title}</p>
                        <p className="t-14r">{`${TEMPLATE[d.template_id]?.label || '문서'} · ${d.projectName}`}</p>
                        <p className="t-14r">{`최근 수정 · ${ago(d.updated_at)}`}</p>
                      </div>
                      <div className="col g8" style={{ width: 152 }}>
                        <p className="t-16r">{st.label}</p>
                        <p className="t-14r">{st.review}</p>
                      </div>
                      <div className="col g8" style={{ width: 228 }}>
                        <p className="t-16r">{d.tasks.length ? `남은 할 일 ${d.tasks.length}개` : '남은 할 일 없음'}</p>
                        <p className="t-14r">{d.tasks[0]?.title || d.last_section_title || '첫 항목부터 작성해 보세요'}</p>
                      </div>
                      <Button variant="secondary" onClick={() => open(d)}>
                        관리하기
                      </Button>
                    </div>
                  )
                })}
                {!list.length && <p className="t-14r">조건에 맞는 문서가 없어요.</p>}
              </div>
            </>
          )
        )}
      </Page>
    </AppShell>
  )
}

/* LIB-08 거래처 정보 (추가·수정) */
function ContactDialog({ item, busy, error, onClose, onSave }) {
  const [f, setF] = useState({
    name: item?.name || '',
    category: item?.category || '',
    contact: item?.contact || '',
    note: item?.note || '',
    scope: item?.scope || 'project',
  })
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }))
  return (
    <Modal width={640} radius={8} onClose={onClose}>
      <ModalHead title={item ? '거래처 정보' : '거래처 추가'} onClose={onClose} />
      {item && (
        <p className="t-14r" style={{ marginTop: -16 }}>
          {item.scope === 'brand' ? '브랜드 공통 자료' : '현재 프로젝트 자료'}
        </p>
      )}
      <FormField label="거래처명(필수)" placeholder="거래처명 입력" value={f.name} onChange={set('name')} />
      <FormField label="구분" placeholder="예: 제작 공방, 포장재 업체" value={f.category} onChange={set('category')} />
      <FormField label="담당자·연락처" placeholder="담당자 이름, 전화번호 또는 이메일" value={f.contact} onChange={set('contact')} />
      <div className="field">
        <span className="field__label">메모</span>
        <input className="memo-input" placeholder="메모를 남겨보세요." value={f.note} onChange={(e) => set('note')(e.target.value)} />
      </div>
      <ChipGroup
        options={['현재 프로젝트', '브랜드 공통']}
        value={[f.scope === 'brand' ? '브랜드 공통' : '현재 프로젝트']}
        onChange={(v) => v[0] && set('scope')(v[0] === '브랜드 공통' ? 'brand' : 'project')}
        multiple={false}
      />
      {error && <p className="field__error">{error}</p>}
      <div className="row g12" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={onClose}>
          닫기
        </Button>
        <Button disabled={busy || !f.name.trim()} onClick={() => onSave({ ...f, name: f.name.trim() })}>
          저장
        </Button>
      </div>
    </Modal>
  )
}

/* LIB-09 참고 파일 정보 */
function FileDialog({ item, busy, error, onClose, onDelete }) {
  const project = useProject()
  return (
    <Modal width={640} radius={8} onClose={onClose}>
      <ModalHead title="참고 파일 정보" onClose={onClose} />
      <p className="t-14r" style={{ marginTop: -16 }}>{`${project.name} · 파일`}</p>
      <div className="field">
        <span className="field__label">파일명</span>
        <p className="t-16r">{item.file_name}</p>
      </div>
      <div className="field">
        <span className="field__label">종류 · 올린 날</span>
        <p className="t-16r">{`${fileKind(item)} · ${new Date(item.created_at).toLocaleDateString('ko-KR')}`}</p>
      </div>
      {error && <p className="field__error">{error}</p>}
      <div className="row g12">
        <Button variant="secondary" onClick={() => window.open(fileUrl(item.id), '_blank', 'noopener')}>
          원본 열기
        </Button>
        <Button variant="secondary" disabled={busy} onClick={onDelete}>
          파일 삭제
        </Button>
      </div>
    </Modal>
  )
}

/* LIB-10 참고 기록 정보 (수정 가능) */
function RecordDialog({ item, busy, error, onClose, onSave, onDelete }) {
  const project = useProject()
  const [title, setTitle] = useState(item.title || '')
  const [content, setContent] = useState(item.content || '')
  const dirty = title !== (item.title || '') || content !== (item.content || '')
  return (
    <Modal width={640} radius={8} onClose={onClose}>
      <ModalHead title="참고 기록 정보" onClose={onClose} />
      <p className="t-14r" style={{ marginTop: -16 }}>{`${project.name} · 기록`}</p>
      <FormField label="제목" value={title} onChange={setTitle} />
      <FormField multiline label="내용" value={content} onChange={setContent} />
      {error && <p className="field__error">{error}</p>}
      <div className="row g12">
        <Button variant="secondary" disabled={busy} onClick={onDelete}>
          기록 삭제
        </Button>
        <span className="grow" />
        <Button disabled={busy || !dirty || !title.trim() || !content.trim()} onClick={() => onSave(title.trim(), content.trim())}>
          저장
        </Button>
      </div>
    </Modal>
  )
}

/* LIB-11 참고 자료 추가 */
function AddRefDialog({ initialKind = '기록', busy, error, onClose, onSave }) {
  const [kind, setKind] = useState([initialKind])
  const [scope, setScope] = useState(['현재 프로젝트'])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [file, setFile] = useState(null)
  const input = useRef(null)
  const k = kind[0]
  const ok = k === '파일' ? !!file : k === '기록' ? title.trim() && content.trim() : title.trim()
  return (
    <Modal width={640} radius={8} onClose={onClose}>
      <ModalHead title="참고 자료 추가" onClose={onClose} />
      <ChipGroup options={['파일', '기록', '거래처']} value={kind} onChange={(v) => v[0] && setKind(v)} multiple={false} />
      {k === '파일' ? (
        <div className="field">
          <span className="field__label">파일(필수)</span>
          <input ref={input} type="file" hidden accept=".txt,.md,.docx,.pdf,.png,.jpg,.jpeg,.webp" onChange={(e) => setFile(e.target.files[0] || null)} />
          <div className="row g12">
            <Button variant="secondary" onClick={() => input.current.click()}>
              파일 고르기
            </Button>
            <p className="t-14r">{file ? file.name : 'PDF·Word·텍스트·이미지, 2MB까지 올릴 수 있어요.'}</p>
          </div>
        </div>
      ) : (
        <>
          <FormField label="제목(필수)" placeholder={k === '거래처' ? '거래처명 입력' : '기록 제목 입력'} value={title} onChange={setTitle} />
          <FormField multiline label={k === '기록' ? '내용(필수)' : '메모'} placeholder="내용을 입력하세요." value={content} onChange={setContent} />
        </>
      )}
      {k === '거래처' ? (
        <ChipGroup options={['현재 프로젝트', '브랜드 공통']} value={scope} onChange={(v) => v[0] && setScope(v)} multiple={false} />
      ) : (
        <p className="t-13r">파일과 기록은 현재 프로젝트에 저장돼요.</p>
      )}
      {error && <p className="field__error">{error}</p>}
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <Button disabled={busy || !ok} onClick={() => onSave({ kind: k, title: title.trim(), content: content.trim(), file, scope: scope[0] === '브랜드 공통' ? 'brand' : 'project' })}>
          저장
        </Button>
      </div>
    </Modal>
  )
}

const ROUTE_KIND = { file: '파일', record: '기록', contact: '거래처' }

/* LIB-03 참고 자료 (+ LIB-08~11) */
export function Library({ dialog: initial }) {
  const project = useProject()
  const { projectBrand } = useSession()
  const res = useLoad(async () => {
    const [files, records, contacts] = await Promise.all([listFiles(project.id), listRecords(project.id), listContacts(project.id)])
    return [
      ...files
        .filter((f) => f.asset_type === 'document')
        .map((f) => ({ key: `f-${f.id}`, type: '파일', title: f.file_name, kind: fileKind(f), scope: 'project', raw: f, at: f.updated_at })),
      ...records.map((r) => ({ key: `r-${r.key}`, type: '기록', title: r.title || '제목 없는 기록', kind: '참고 기록', scope: 'project', raw: r, at: r.updated_at })),
      ...contacts.map((c) => ({ key: `c-${c.id}`, type: '거래처', title: c.name, kind: c.category || '거래처', scope: c.scope, raw: c, at: c.updated_at })),
    ].sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')))
  }, [project.id])
  const items = res.data || []
  const [filter, setFilter] = useState('전체')
  const [q, setQ] = useState('')
  // { type: 'add'|'file'|'record'|'contact', item?, kind? }
  const [dialog, setDialog] = useState(initial ? { type: 'add', kind: ROUTE_KIND[initial] || '기록' } : null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const close = () => {
    setDialog(null)
    setError('')
    if (initial) go('/docs/library')
  }
  const run = async (job, msg) => {
    setBusy(true)
    setError('')
    try {
      await job()
      res.reload()
      close()
      setToast(msg)
    } catch (err) {
      setError(conflictMsg(err))
    } finally {
      setBusy(false)
    }
  }
  const counts = (t) => (t === '전체' ? items.length : items.filter((l) => l.type === t).length)
  const tabs = ['전체', '파일', '기록', '거래처'].map((t) => `${t} ${counts(t)}`)
  const rows = items.filter((r) => (filter === '전체' || r.type === filter) && (!q.trim() || r.title.includes(q.trim()) || (r.raw.content || r.raw.note || '').includes(q.trim())))
  const addSave = ({ kind, title, content, file, scope }) => {
    if (kind === '파일') return run(() => uploadFile(file, { projectId: project.id }), '파일을 올렸어요.')
    if (kind === '기록') return run(() => createRecord(project.id, title, content), '참고 기록을 저장했어요.')
    return run(() => createContact(project.id, { name: title, note: content, scope }), '거래처를 추가했어요.')
  }
  const d = dialog
  const overlay = !d ? null : d.type === 'contact' ? (
    <ContactDialog
      item={d.item}
      busy={busy}
      error={error}
      onClose={close}
      onSave={(f) => run(() => updateContact(project.id, d.item.id, { ...f, revision: d.item.revision }), '거래처 정보를 저장했어요.')}
    />
  ) : d.type === 'file' ? (
    <FileDialog item={d.item} busy={busy} error={error} onClose={close} onDelete={() => run(() => deleteFile(d.item.id), '파일을 삭제했어요.')} />
  ) : d.type === 'record' ? (
    <RecordDialog
      item={d.item}
      busy={busy}
      error={error}
      onClose={close}
      onSave={(title, content) => run(() => updateRecord(project.id, d.item.key, { title, content, revision: d.item.revision }), '참고 기록을 저장했어요.')}
      onDelete={() => run(() => deleteRecord(project.id, d.item.key, d.item.revision), '참고 기록을 삭제했어요.')}
    />
  ) : (
    <AddRefDialog initialKind={d.kind} busy={busy} error={error} onClose={close} onSave={addSave} />
  )
  return (
    <AppShell scope="project" active="docs" overlay={overlay}>
      <Page title="문서에 활용할 자료를 관리하세요" sub="파일·기록·거래처 정보를 모으고, 문서 작성에 활용하세요.">
        <DocsTools tab="library" refCount={res.data ? items.length : null}>
          <div className="row g16" style={{ alignItems: 'flex-end' }}>
            <FormField label="참고 자료 검색" placeholder="파일명·거래처명·내용을 입력하세요." value={q} onChange={setQ} style={{ flex: 1 }} />
            <Button onClick={() => setDialog({ type: 'add', kind: '기록' })}>자료 추가</Button>
          </div>
        </DocsTools>
        <LoadCard res={res} />
        {res.data && (
          <>
            <TextTabs tabs={tabs} value={tabs.find((t) => t.startsWith(filter))} onChange={(t) => setFilter(t.split(' ')[0])} />
            <div className="col">
              {rows.map((r) => (
                <div key={r.key} className="ref-row">
                  <div className="col g8 grow">
                    <p className="t-14m">{r.title}</p>
                    <p className="t-14r">{`${r.type} · ${r.scope === 'brand' ? `브랜드 공통${projectBrand ? ` · ${projectBrand.name}` : ''}` : project.name}`}</p>
                  </div>
                  <p className="t-14r" style={{ width: 132 }}>
                    {r.kind}
                  </p>
                  <button type="button" className="row g4 t-14r" onClick={() => setDialog({ type: r.type === '파일' ? 'file' : r.type === '기록' ? 'record' : 'contact', item: r.raw })}>
                    {r.type === '파일' ? '자료 보기' : r.type === '기록' ? '기록 보기' : '정보 보기'} →
                  </button>
                </div>
              ))}
              {!rows.length && <p className="t-14r">{items.length ? '조건에 맞는 자료가 없어요.' : '아직 모은 자료가 없어요. 파일·기록·거래처를 추가해 보세요.'}</p>}
            </div>
          </>
        )}
        <p className="t-14r">제품 정보와 지난 AI 대화는 원래 위치에 두고, 문서 작성 때 참고해요.</p>
      </Page>
      {toast && <Toast onDone={() => setToast('')}>{toast}</Toast>}
    </AppShell>
  )
}

// 문서 점검 결과를 한 줄 요약으로
const ISSUE_LABEL = {
  REQUIRED_EMPTY: '필수 항목 누락',
  SOURCE_CHANGED: '원본 제품 정보 변경',
  SOURCE_UNAVAILABLE: '원본 제품 확인 불가',
  UNCONFIRMED: '미확정 정보',
  UNSAVED_DRAFT: '저장 전 임시 입력',
  UNREVIEWED: '검토 전 항목',
}
function issueSummary(issues = []) {
  const codes = [...new Set(issues.map((i) => i.code))].filter((c) => ISSUE_LABEL[c])
  return codes.length ? codes.map((c) => ISSUE_LABEL[c]).join(' · ') : '모든 항목 확인 완료'
}

/* LIB-04 · 05 · 06 · 07 문서 관리 */
export function DocManage({ id }) {
  const project = useProject()
  const res = useLoad(async () => {
    const [doc, tasks, inspection] = await Promise.all([
      getDoc(project.id, id),
      listTasks(project.id).catch(() => []),
      inspectDoc(project.id, id).catch(() => null),
    ])
    return { doc, tasks: tasks.filter((t) => t.source?.doc_id === id), inspection }
  }, [project.id, id])
  const [title, setTitle] = useState(null)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const [confirmTrash, setConfirmTrash] = useState(false)
  const doc = res.data?.doc
  if (!doc) {
    return (
      <AppShell scope="project" active="docs">
        <Page title="문서 관리">
          <LoadCard res={res} />
        </Page>
      </AppShell>
    )
  }
  const st = docState(doc)
  const linked = res.data.tasks
  const issues = res.data.inspection?.issues
  const written = doc.sections.find((s) => s.text)
  const first = doc.sections.find((s) => s.state !== 'REVIEWED') || doc.sections[0]
  const value = title ?? doc.title
  const dirty = value.trim() && value.trim() !== doc.title
  const saveTitle = async () => {
    setBusy(true)
    try {
      const updated = await renameDoc(project.id, doc.id, value.trim(), doc.revision)
      res.setData((d) => ({ ...d, doc: { ...d.doc, ...updated } }))
      setTitle(null)
      setToast('문서 정보를 저장했어요.')
    } catch (err) {
      setToast(conflictMsg(err))
    } finally {
      setBusy(false)
    }
  }
  const trash = async () => {
    setBusy(true)
    try {
      await trashDoc(project.id, doc.id)
      go('/docs')
    } catch (err) {
      setBusy(false)
      setConfirmTrash(false)
      setToast(err.message)
    }
  }
  const overlay = confirmTrash && (
    <Modal width={480} radius={8} onClose={() => setConfirmTrash(false)}>
      <ModalHead title="문서를 휴지통으로 옮길까요?" onClose={() => setConfirmTrash(false)}>
        연결된 할 일은 일정에 그대로 남아요.
      </ModalHead>
      <div className="row g12" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={() => setConfirmTrash(false)}>
          취소
        </Button>
        <Button disabled={busy} onClick={trash}>
          휴지통으로 이동
        </Button>
      </div>
    </Modal>
  )
  return (
    <AppShell scope="project" active="docs" overlay={overlay}>
      <Page
        title={doc.title}
        sub={`${TEMPLATE[doc.template_id]?.label || '문서'} · ${project.name}`}
        headExtra={
          <div className="row g16">
            <Button variant="secondary" onClick={() => go('/docs')}>
              문서 목록
            </Button>
            <Button variant="secondary" onClick={() => go(`/docs/edit/${doc.id}?section=${first.section_id}`)}>
              내용 편집
            </Button>
            <Button variant="secondary" onClick={() => go(`/docs/review/${doc.id}`)}>
              검토하기
            </Button>
            <p className="t-16r grow right">{st.label}</p>
          </div>
        }
        footerSurface
        footer={
          <>
            <p className="t-14r grow">{dirty ? `${st.label} · 문서 정보 저장 전` : `${st.label} · 항목 내용은 작성 화면에서 항목별로 저장돼요`}</p>
            <Button variant="secondary" onClick={() => go('/docs')}>
              문서 목록
            </Button>
            <Button variant="secondary" disabled={!dirty || busy} onClick={saveTitle}>
              문서 정보 저장
            </Button>
          </>
        }
      >
        <div className="card">
          <div className="row g16">
            <p className="t-16sb grow">작성·검토 상태</p>
            <p className="t-16r" style={{ width: 240 }}>
              {`${st.reviewed}/${st.total} 항목 확인 완료`}
            </p>
          </div>
          <p className="t-16r">{issues ? issueSummary(issues) : `필수 ${doc.progress.required_reviewed}/${doc.progress.required_total} 확인`}</p>
          <p className="t-14r">확인할 내용을 모두 작성하고 직접 검토하면 완료로 표시할 수 있어요.</p>
        </div>
        <section className="col g24">
          <p className="t-16sb">문서 내용</p>
          <div className="card">
            {written ? (
              <>
                <p className="t-18sb">{written.title}</p>
                <p className="t-16r pre">{written.text}</p>
              </>
            ) : (
              <p className="t-16r">아직 저장한 항목이 없어요. 내용 편집에서 시작해 보세요.</p>
            )}
          </div>
        </section>
        <section className="col g24">
          <p className="t-16sb">참고한 제품·자료</p>
          <div className="row g16" style={{ flexWrap: 'wrap' }}>
            {(doc.product_snapshots || []).map((s) => (
              <Button key={s._id || s.id} variant="secondary" onClick={() => go(`/products/${s._id || s.id}`)}>
                {`${s.name} · 제품 정보`}
              </Button>
            ))}
            <Button variant="text" className="btn--regular" onClick={() => go('/docs/library')}>
              참고 자료 보기
            </Button>
          </div>
          <p className="t-14r">{doc.product_snapshots?.length ? '문서를 만들 때의 제품 정보를 기준으로 작성해요.' : '이 문서에 연결한 제품이 없어요.'}</p>
        </section>
        <section className="col g24">
          <p className="t-16sb">문서 정보</p>
          <FormField label="문서 제목" value={value} onChange={setTitle} />
          <div className="row g24">
            <p className="t-14r" style={{ width: 120 }}>
              연결된 목적
            </p>
            <button type="button" className="chip" aria-pressed="true">
              {TEMPLATE[doc.template_id]?.short || '문서'}
            </button>
          </div>
          <div>
            <Button variant="secondary" onClick={() => setConfirmTrash(true)}>
              휴지통으로 이동
            </Button>
          </div>
        </section>
        <section className="col g24">
          <p className="t-16sb">연결된 할 일</p>
          {linked.length ? (
            linked.map((t) => (
              <button key={t.id} type="button" className="card action-card" onClick={() => go('/schedule')}>
                <p className="t-18sb">{t.title}</p>
                <p className="t-14r">{`${t.date ? t.date.replaceAll('-', '.') : '날짜 미정'} · ${t.done ? '완료' : '미완료'}`}</p>
              </button>
            ))
          ) : (
            <p className="t-14r">연결된 할 일이 없어요.</p>
          )}
        </section>
        <div className="card">
          <p className="t-16sb">내려받기</p>
          <div>
            <Button variant="secondary" onClick={() => go(`/docs/preview/${doc.id}`)}>
              미리보기
            </Button>
          </div>
          <div>
            <Button variant="secondary" disabled={!st.done} onClick={() => go(`/docs/preview/${doc.id}`)}>
              Word·PDF 내려받기
            </Button>
          </div>
          <p className="t-14r">필수 항목의 작성·검토를 완료하면 내려받을 수 있어요.</p>
        </div>
      </Page>
      {toast && <Toast onDone={() => setToast('')}>{toast}</Toast>}
    </AppShell>
  )
}
