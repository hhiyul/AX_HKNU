// LIB-03 참고 자료 / LIB-08 거래처 정보 / LIB-09 참고 파일 정보 / LIB-10 참고 기록 정보 / LIB-11 참고 자료 추가
import { useRef, useState } from 'react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, Field, Input, TextArea } from '../../ui/kit.jsx'
import { Modal, toast } from '../../ui/overlay.jsx'
import { add, alive, patch, remove, restore, simulate, useCurrent, useStore } from '../../data/store.js'
import { go, replace } from '../../lib/router.js'
import { Choice, DocTabs, Pick, useScoped } from './parts.jsx'
import './docs.css'

export const REF_KINDS = {
  file: { label: '파일', type: '파일 자료', go: '자료 보기 →' },
  record: { label: '기록', type: '기록 메모', go: '기록 보기 →' },
  contact: { label: '거래처', type: '담당자·연락처', go: '정보 보기 →' },
}

const scopeOf = (ref, projects) => (ref.projectId ? projects.find((p) => p.id === ref.projectId)?.name || '프로젝트' : '브랜드 공통')

export default function References({ params = {}, query = {} }) {
  const [scope, setScope] = useState('mine')
  const { brand, projects, docs, refs } = useScoped(scope)
  const allRefs = useStore((s) => alive(s.references))
  const [q, setQ] = useState('')
  const [adding, setAdding] = useState(false)
  const tab = REF_KINDS[query.tab] ? query.tab : 'all'
  const text = q.trim()
  const list = refs
    .filter((r) => tab === 'all' || r.kind === tab)
    .filter((r) => !text || [r.title, r.body, r.fileName, r.contact?.name, r.contact?.phone, r.contact?.email].filter(Boolean).join(' ').includes(text))
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))
  const count = (k) => refs.filter((r) => k === 'all' || r.kind === k).length
  const open = params.id ? allRefs.find((r) => r.id === params.id) : null
  const back = () => go(query.tab ? `/docs/refs?tab=${query.tab}` : '/docs/refs')

  return (
    <AppShell nav="docs" title="문서에 활용할 자료를 관리하세요" subtitle="파일·기록·거래처 정보를 모으고, 연결된 문서에서 활용하세요.">
      <div className="dc-page">
        <div className="dc-tools">
          <DocTabs tab="refs" scope={scope} onScope={setScope} docCount={docs.length} refCount={refs.length} brandName={brand?.name} />
          <div className="dc-search">
            <input
              className="dc-search__input"
              type="search"
              aria-label="참고 자료 검색"
              placeholder="파일명·거래처명·내용을 입력하세요."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <Button variant="primary" onClick={() => setAdding(true)}>
              자료 추가
            </Button>
          </div>
        </div>

        <div className="dc-filters">
          {[['all', '전체'], ...Object.entries(REF_KINDS).map(([k, v]) => [k, v.label])].map(([k, label]) => (
            <Choice key={k} pressed={tab === k} onClick={() => replace(k === 'all' ? '/docs/refs' : `/docs/refs?tab=${k}`)}>
              {label} {count(k)}
            </Choice>
          ))}
        </div>

        {list.length ? (
          <div className="dc-list">
            {list.map((r) => (
              <button key={r.id} type="button" className="dc-ref" onClick={() => go(`/docs/refs/${r.id}${query.tab ? `?tab=${query.tab}` : ''}`)}>
                <span className="dc-ref__id">
                  <span className="t-14m">{r.title}</span>
                  <span className="t-14r">
                    {REF_KINDS[r.kind]?.label} · {scopeOf(r, projects)} · 연결 문서 {(r.docIds || []).length}개
                  </span>
                </span>
                <span className="dc-ref__type">{r.label || REF_KINDS[r.kind]?.type}</span>
                <span className="dc-ref__go">{REF_KINDS[r.kind]?.go}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="dc-empty-box">
            <p className="t-16s">{refs.length ? '조건에 맞는 자료가 없어요.' : '아직 추가한 참고 자료가 없어요.'}</p>
            <p className="t-14r">{refs.length ? '검색어나 필터를 바꿔 보세요.' : '견적서·작업 기록·거래처 연락처를 모아 두고 문서를 쓸 때 활용하세요.'}</p>
            {!refs.length && (
              <Button variant="primary" onClick={() => setAdding(true)}>
                자료 추가
              </Button>
            )}
          </div>
        )}
        <p className="t-14r">제품 정보와 지난 AI 대화는 원래 위치에 두고, 문서에 참고한 항목으로 연결해요.</p>
      </div>

      {adding && <AddModal initial={REF_KINDS[tab] ? tab : 'record'} onClose={() => setAdding(false)} />}
      {open && (open.kind === 'contact' ? <ContactModal key={open.id} ref_={open} onClose={back} /> : <InfoModal ref_={open} projects={projects} onClose={back} />)}
    </AppShell>
  )
}

function LinkedDocs({ ref_ }) {
  const docs = useStore((s) => alive(s.docs)).filter((d) => (ref_.docIds || []).includes(d.id))
  if (!docs.length) return <p className="t-14r">아직 연결된 문서가 없어요.</p>
  return docs.map((d) => (
    <div key={d.id}>
      <Button onClick={() => go(`/docs/${d.id}`)}>{d.title}</Button>
    </div>
  ))
}

function trash(ref_, onClose) {
  remove('references', ref_.id)
  onClose()
  toast('참고 자료를 휴지통으로 옮겼어요.', { action: '되돌리기', onAction: () => restore('references', ref_.id) })
}

const size = (n) => (!n ? '' : n > 1048576 ? `${(n / 1048576).toFixed(1)}MB` : `${Math.max(1, Math.round(n / 1024))}KB`)

// LIB-09 파일 · LIB-10 기록
function InfoModal({ ref_, projects, onClose }) {
  return (
    <Modal title={ref_.title} onClose={onClose}>
      <p className="t-14r" style={{ marginTop: -16 }}>
        {REF_KINDS[ref_.kind]?.label} · {scopeOf(ref_, projects)}
        {ref_.kind === 'file' && ref_.size ? ` · ${size(ref_.size)}` : ''}
      </p>
      {ref_.body && (
        <p className="t-16r" style={{ whiteSpace: 'pre-line' }}>
          {ref_.body}
        </p>
      )}
      <section className="dc-stack dc-gap-24">
        <h3 className="t-16s">연결된 문서</h3>
        <LinkedDocs ref_={ref_} />
      </section>
      <div className="dc-row">
        <button type="button" className="dc-link dc-grow" style={{ justifyContent: 'flex-start' }} onClick={onClose}>
          참고 자료 목록
        </button>
        <Button variant="ghost" onClick={() => trash(ref_, onClose)}>
          휴지통으로 이동
        </Button>
      </div>
    </Modal>
  )
}

// LIB-08 거래처 정보: 칸을 고치면 바로 저장
function ContactModal({ ref_, onClose }) {
  const c = ref_.contact || {}
  const [form, setForm] = useState({ title: ref_.title, name: c.name || '', reach: c.phone || c.email || '', body: ref_.body || '' })
  const [showDocs, setShowDocs] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const commit = () => {
    const reach = form.reach.trim()
    const email = reach.includes('@')
    const next = { title: form.title.trim() || ref_.title, body: form.body, contact: { ...c, name: form.name.trim(), phone: email ? '' : reach, email: email ? reach : '' } }
    if (next.title !== ref_.title || next.body !== (ref_.body || '') || next.contact.name !== (c.name || '') || reach !== (c.phone || c.email || '')) patch('references', ref_.id, next)
  }
  const close = () => {
    commit()
    onClose()
  }
  return (
    <Modal title="거래처 정보" onClose={close}>
      <p className="t-14r" style={{ marginTop: -16 }}>
        {ref_.projectId ? '현재 프로젝트 자료' : '브랜드 공통 자료'}
      </p>
      <Field label="거래처명">{({ id }) => <Input id={id} large value={form.title} onChange={set('title')} onBlur={commit} />}</Field>
      <Field label="담당자">{({ id }) => <Input id={id} large placeholder="담당자 이름" value={form.name} onChange={set('name')} onBlur={commit} />}</Field>
      <Field label="연락처">{({ id }) => <Input id={id} large placeholder="전화번호 또는 이메일" value={form.reach} onChange={set('reach')} onBlur={commit} />}</Field>
      <Field label="메모">{({ id }) => <Input id={id} placeholder="메모를 남겨보세요." value={form.body} onChange={set('body')} onBlur={commit} />}</Field>
      <div className="dc-row">
        <div className="dc-grow">
          <Button aria-expanded={showDocs} onClick={() => setShowDocs((v) => !v)}>
            연결된 문서 보기
          </Button>
        </div>
        <Button variant="ghost" onClick={() => trash(ref_, onClose)}>
          휴지통으로 이동
        </Button>
      </div>
      {showDocs && (
        <div className="dc-stack dc-gap-8">
          <LinkedDocs ref_={ref_} />
        </div>
      )}
    </Modal>
  )
}

// LIB-11 참고 자료 추가: 파일 · 기록 · 거래처 중 골라 한 번에
function AddModal({ initial, onClose }) {
  const { project } = useCurrent()
  const [kind, setKind] = useState(initial)
  const [form, setForm] = useState({ title: '', body: '', name: '', reach: '' })
  const [file, setFile] = useState(null)
  const [scope, setScope] = useState(project ? 'project' : 'brand')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const picker = useRef(null)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  async function save() {
    const title = form.title.trim() || (kind === 'file' ? file?.name || '' : '')
    if (kind === 'file' && !file) return setErr('올릴 파일을 골라 주세요.')
    if (!title) return setErr(kind === 'contact' ? '거래처명을 입력해 주세요.' : '제목을 입력해 주세요.')
    setErr('')
    setBusy(true)
    try {
      await simulate()
      const reach = form.reach.trim()
      add('references', {
        projectId: scope === 'project' ? project?.id || null : null,
        kind,
        title,
        body: form.body.trim(),
        fileName: file?.name || '',
        fileType: file?.type || '',
        size: file?.size || 0,
        contact: kind === 'contact' ? { name: form.name.trim(), phone: reach.includes('@') ? '' : reach, email: reach.includes('@') ? reach : '', role: '' } : null,
        label: REF_KINDS[kind].type,
        docIds: [],
      })
      toast('참고 자료를 추가했어요.')
      onClose()
    } catch (e) {
      toast(e.message, { tone: 'error' })
      setBusy(false)
    }
  }

  return (
    <Modal
      title="참고 자료 추가"
      onClose={onClose}
      actions={
        <Button variant="primary" loading={busy} disabled={busy} onClick={save}>
          {busy ? '저장 중' : '저장'}
        </Button>
      }
    >
      <div className="dc-row" role="group" aria-label="자료 종류">
        {Object.entries(REF_KINDS).map(([k, v]) => (
          <Pick
            key={k}
            pressed={kind === k}
            onClick={() => {
              setKind(k)
              setErr('')
            }}
          >
            {v.label}
          </Pick>
        ))}
      </div>

      {kind === 'file' && (
        <>
          <Field label="파일(필수)" error={err && !file ? err : ''}>
            {({ id }) => (
              <div className="dc-row">
                <input
                  id={id}
                  ref={picker}
                  type="file"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0]
                    if (f && f.size > 20 * 1048576) {
                      setErr('파일이 너무 커요. 20MB 이하로 올려 주세요.')
                      return
                    }
                    setFile(f || null)
                    setErr('')
                  }}
                />
                <Button onClick={() => picker.current?.click()}>파일 선택</Button>
                <span className="t-14r dc-grow">{file ? `${file.name} · ${size(file.size)}` : '선택한 파일이 없어요.'}</span>
              </div>
            )}
          </Field>
          <Field label="제목" hint="비워 두면 파일 이름을 써요.">
            {({ id }) => <Input id={id} large placeholder="파일 제목 입력" value={form.title} onChange={set('title')} />}
          </Field>
          <Field label="설명">{({ id }) => <TextArea id={id} rows={3} placeholder="내용을 입력하세요." value={form.body} onChange={set('body')} />}</Field>
        </>
      )}
      {kind === 'record' && (
        <>
          <Field label="제목(필수)" error={err}>
            {({ id, invalid }) => <Input id={id} large invalid={invalid} placeholder="기록 제목 입력" value={form.title} onChange={set('title')} />}
          </Field>
          <Field label="내용">{({ id }) => <TextArea id={id} rows={3} placeholder="내용을 입력하세요." value={form.body} onChange={set('body')} />}</Field>
        </>
      )}
      {kind === 'contact' && (
        <>
          <Field label="거래처명(필수)" error={err}>
            {({ id, invalid }) => <Input id={id} large invalid={invalid} placeholder="거래처 이름 입력" value={form.title} onChange={set('title')} />}
          </Field>
          <Field label="담당자">{({ id }) => <Input id={id} large placeholder="담당자 이름" value={form.name} onChange={set('name')} />}</Field>
          <Field label="연락처">{({ id }) => <Input id={id} large placeholder="전화번호 또는 이메일" value={form.reach} onChange={set('reach')} />}</Field>
          <Field label="메모">{({ id }) => <Input id={id} placeholder="메모를 남겨보세요." value={form.body} onChange={set('body')} />}</Field>
        </>
      )}

      <div className="dc-row" role="group" aria-label="자료 범위">
        <Pick pressed={scope === 'project'} disabled={!project} onClick={() => setScope('project')}>
          현재 프로젝트
        </Pick>
        <Pick pressed={scope === 'brand'} onClick={() => setScope('brand')}>
          브랜드 공통
        </Pick>
      </div>
    </Modal>
  )
}
