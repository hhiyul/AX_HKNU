// DOC-02~05 제품·흐름 선택 · DOC-06/06S/07/08/09 펀딩 작성 · DOC-10~12 사업계획서 작성
// 레이아웃: 본문 열 1216 (고정 헤더 199 + 독립 스크롤) + 오른쪽 AI 패널 400
// 백엔드 /projects/{id}/docs/{docId}/sections/*: 항목마다 임시 입력(입력칸을 벗어나면 저장) → 항목 저장 → 검토 화면에서 직접 확인.
import { useEffect, useRef, useState } from 'react'
import { go } from '../lib/router.js'
import { useProject, useSession } from '../lib/session.jsx'
import { useLoad } from '../api/client.js'
import {
  applyCandidate, assistSection, conflictMsg, createDoc, docState, getDoc, NEW_TYPES, proposeTasks, recallFlow, rememberFlow,
  saveDraft, saveSection, sectionMessages, stopRun, TEMPLATE, waitRun,
} from '../api/docs.js'
import { fileUrl, isImage, listFiles, uploadFile } from '../api/library.js'
import { listProducts, won } from '../api/products.js'
import { createTask, today } from '../api/tasks.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, Icon, Toast } from '../components/ui.jsx'
import { LoadCard, StateCard } from './Docs.jsx'
import { CompareDialog, ImageEditDialog } from './DocReview.jsx'

/* ── DOC-02 · 03 · 04 · 05 제품·흐름 선택 → 문서 만들기 ── */
function productLine(p) {
  const opts = (p.options || []).map((o) => [o.color, o.size, o.name].filter(Boolean).join('/')).filter(Boolean)
  return `등록 완료${opts.length ? ` · ${opts.slice(0, 3).join(', ')}` : ''}\n${p.sale_price != null ? `기본 판매가 ${won(p.sale_price)}` : '판매가 미정'}`
}

export function DocNew({ type }) {
  const project = useProject()
  const { projectBrand } = useSession()
  const cfg = NEW_TYPES[type] || NEW_TYPES.funding
  const plan = cfg.template === 'business_plan'
  const res = useLoad(() => listProducts(project.id), [project.id])
  const products = res.data || []
  const ready = products.filter((p) => p.status === 'registered')
  const drafts = products.filter((p) => p.status !== 'registered')
  const [picked, setPicked] = useState(null)
  const sel = picked ?? ready.map((p) => p.id)
  const toggle = (id) => setPicked(sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id])
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const start = async (flow) => {
    if (ready.length && sel.length === 0) return setToast('사용할 제품을 하나 이상 선택해 주세요.')
    setBusy(true)
    try {
      const first = ready.find((p) => p.id === sel[0])?.name
      const title =
        type === 'brand-plan' ? `${projectBrand?.name || project.name} 사업계획서` : plan ? `${project.name} 사업계획서` : `${first || project.name} 펀딩 상세페이지`
      const doc = await createDoc(project.id, { template_id: cfg.template, title, product_ids: sel })
      rememberFlow(doc.id, flow)
      go(`/docs/edit/${doc.id}`)
    } catch (err) {
      setBusy(false)
      setToast(err.message)
    }
  }
  return (
    <AppShell scope="project" active="docs">
      <Page
        title={plan ? '사업계획서에 담을 제품을 선택하세요' : '제품과 소개 흐름을 선택하세요'}
        sub={`${cfg.label} · 제품 ${sel.length}개 선택됨`}
        footerSurface
        footer={
          <>
            <p className="t-14r grow">{plan ? '선택한 제품의 정보로 문서를 만들어요.' : '두 흐름 모두 같은 제품 정보와 검토 기준을 사용해요.'}</p>
            {plan ? (
              <Button disabled={busy || res.loading} onClick={() => start()}>
                {ready.length ? '선택한 제품으로 시작' : '제품 없이 시작'}
              </Button>
            ) : (
              <Button variant="secondary" onClick={() => go('/docs?dialog=new')}>
                양식 다시 선택
              </Button>
            )}
          </>
        }
      >
        <div className="row g16">
          <button type="button" className="chip" aria-pressed="true">
            {cfg.scope}
          </button>
          {type === 'brand-plan' && <p className="t-14r">현재 프로젝트에 등록한 제품을 고를 수 있어요.</p>}
        </div>
        <LoadCard res={res} />
        {res.data &&
          (ready.length ? (
            <div className="row-top g16" style={{ flexWrap: 'wrap' }}>
              {ready.map((p) => (
                <label key={p.id} className="pick-card" aria-checked={sel.includes(p.id)}>
                  <div className="row between">
                    <p className="t-18sb">{p.name}</p>
                    <input type="checkbox" className="checkbox" checked={sel.includes(p.id)} onChange={() => toggle(p.id)} />
                  </div>
                  <p className="t-16r pre">{productLine(p)}</p>
                </label>
              ))}
            </div>
          ) : (
            <StateCard title="등록 완료한 제품이 없어요." body="제품 없이 시작하거나, 먼저 제품 정보를 등록해 보세요.">
              <div>
                <Button variant="secondary" onClick={() => go('/products/new/1')}>
                  제품 등록
                </Button>
              </div>
            </StateCard>
          ))}
        {!plan && (
          <section className="col g16">
            <p className="t-24sb">어떤 흐름으로 소개할까요?</p>
            <p className="t-14r">같은 항목을 화면에서 다른 순서로 보여줘요. 작성한 내용은 유지되고 나중에 바꿀 수 있어요.</p>
            <div className="row-top g16">
              {[
                ['제품 중심', '소개와 특징부터 보여주고, 구성과 가격을 명확하게 안내해요.', '소개 → 고객 가치 → 특징·구성 → 제작 이야기', '제품 중심으로 시작', 'product'],
                ['스토리 중심', '만들게 된 배경과 작가의 과정으로 시작해, 제품의 가치를 전해요.', '제작 배경 → 소개 → 고객 가치 → 특징·구성', '스토리 중심으로 시작', 'story'],
              ].map(([t, d, f, a, flow]) => (
                <div key={t} className="card grow" style={{ padding: 16, gap: 12 }}>
                  <p className="t-16sb">{t}</p>
                  <p className="t-14r">{d}</p>
                  <p className="t-13r c-secondary">{f}</p>
                  <div>
                    <Button size="sm" disabled={busy || res.loading} onClick={() => start(flow)}>
                      {a}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
        {drafts.length > 0 && (
          <section className="col g16">
            <p className="t-16sb">작성 중인 제품</p>
            {drafts.map((p) => (
              <div key={p.id} className="pick-card pick-card--disabled">
                <div className="row between">
                  <p className="t-18sb">{p.name || '이름 없는 제품'}</p>
                  <input type="checkbox" className="checkbox" disabled />
                </div>
                <p className="t-16r">제품 정보 입력 중</p>
                <p className="t-13r c-placeholder">입력 완료 후 선택 가능</p>
              </div>
            ))}
          </section>
        )}
        <div className="card">
          <p className="t-18sb">기록된 사실부터 가져와요.</p>
          <p className="t-14r">선택한 제품의 정보를 문서에 함께 담아요. 설명 글은 직접 쓰거나 오른쪽 AI 도움으로 작성할 수 있어요.</p>
        </div>
      </Page>
      {toast && <Toast onDone={() => setToast('')}>{toast}</Toast>}
    </AppShell>
  )
}

/* ── 작성 항목 ── */
const STATE = { UNWRITTEN: '미작성', WRITING: '직접 검토 필요', REVIEWED: '검토 완료' }

function SectionCard({ index, s, value, busy, onChange, onFocus, onBlur, onSave, onAi, children }) {
  const dirty = value !== s.text
  return (
    <section id={`sec-${index}`} className="doc-section">
      <p className="t-18sb" style={{ fontSize: 18 }}>
        {`${s.title}${s.required ? '' : ' · 선택'}`}
      </p>
      <p className="t-14r">{s.question}</p>
      {children}
      <div className="field">
        <label className="field__label" htmlFor={`sec-input-${s.section_id}`}>
          {s.required ? '내용(필수)' : '내용'}
        </label>
        <textarea
          id={`sec-input-${s.section_id}`}
          className="input textarea-104"
          style={{ minHeight: 160, resize: 'vertical' }}
          maxLength={20000}
          value={value}
          placeholder="내용을 입력하세요."
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
        />
        {s.guide && <span className="field__help">{s.guide}</span>}
      </div>
      <div className="row g16">
        <p className="t-13r grow">{dirty ? '임시 입력 · 항목 저장 전' : STATE[s.state]}</p>
        <Button variant="text" size="sm" disabled={busy || !dirty} onClick={onSave}>
          항목 저장
        </Button>
        <Button variant="text" size="sm" onClick={onAi}>
          AI 도움
        </Button>
      </div>
    </section>
  )
}

/* 사진 블록: 항목에 붙인 사진(material_ids) */
function PhotoBlock({ s, images, productPhotos, busy, onAdd, onEdit, onRemove, onImport }) {
  const photos = (s.material_ids || []).filter((m) => images.has(m))
  const [selected, setSelected] = useState(0)
  const input = useRef(null)
  const cur = photos[Math.min(selected, photos.length - 1)]
  const importable = productPhotos.filter((p) => !photos.includes(p))
  return (
    <>
      {photos.length ? (
        <div className="row-top g12" style={{ flexWrap: 'wrap' }}>
          {photos.map((m, i) => (
            <button key={m} type="button" className={`doc-photo ${cur === m ? 'is-selected' : ''}`} onClick={() => setSelected(i)}>
              <img src={fileUrl(m)} alt={images.get(m).file_name} />
              <span className="t-14r">{`${i === 0 ? '대표 이미지' : '상세 이미지'}${cur === m ? ' · 선택됨' : ''}`}</span>
            </button>
          ))}
        </div>
      ) : (
        <p className="t-14r c-secondary">아직 붙인 사진이 없어요. 대표 컷과 사용 장면 사진을 추가해 보세요.</p>
      )}
      <input
        ref={input}
        type="file"
        hidden
        accept="image/png,image/jpeg,image/webp"
        onChange={(e) => {
          const f = e.target.files[0]
          e.target.value = ''
          if (f) onAdd(f)
        }}
      />
      <div className="row g8" style={{ flexWrap: 'wrap' }}>
        <Button variant="secondary" className="btn--regular" disabled={busy} onClick={() => input.current.click()}>
          이미지 추가
        </Button>
        {importable.length > 0 && (
          <Button variant="secondary" className="btn--regular" disabled={busy} onClick={() => onImport(importable)}>
            제품 사진 가져오기
          </Button>
        )}
        <Button variant="secondary" className="btn--regular" disabled={busy || !cur} onClick={() => onEdit(cur)}>
          선택 이미지 편집
        </Button>
        <Button variant="secondary" className="btn--regular" disabled={busy || !cur} onClick={() => onRemove(cur)}>
          선택 이미지 제외
        </Button>
      </div>
      <p className="t-13r">사진을 바꾸면 이 항목의 지금 글도 함께 저장되고, 다시 검토해야 해요. 사진은 2MB까지 올릴 수 있어요.</p>
    </>
  )
}

/* ── 문서 AI 패널 ── */
function DocAiPanel({ section, history, run, onSend, onStop, onCompare, onPropose, onAddTask, onClose }) {
  const [draft, setDraft] = useState('')
  const box = useRef(null)
  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight })
  }, [history.length, run.text])
  const latest = [...history].reverse().find((m) => m.role === 'ASSISTANT')
  const send = () => {
    if (run.running) return
    onSend(draft.trim())
    setDraft('')
  }
  return (
    <aside className="doc-ai">
      <div className="col g16" style={{ padding: '32px 24px 16px' }}>
        <div className="row between">
          <p className="t-16sb">문서 AI</p>
          <div className="row g8">
            <Button variant="text" size="xs" className="btn--regular" onClick={() => go('/docs/library')}>
              참고 자료
            </Button>
            {/* 좁은 화면에서 아래 시트를 닫는 버튼(데스크톱에서는 CSS로 숨김) */}
            <button type="button" className="icon-btn doc-ai__close" aria-label="문서 AI 닫기" onClick={onClose}>
              <Icon name="x" size={20} />
            </button>
          </div>
        </div>
        <p className="t-13r c-secondary">{`선택 항목 · ${section.title}`}</p>
      </div>
      <div className="doc-ai__msgs scroll-y" ref={box}>
        {history.length === 0 && !run.running && <p className="t-13r c-secondary">바꿀 내용을 적어 보내면 이 항목의 수정안을 만들어요. 비워 보내면 초안이나 다듬은 글을 받아요.</p>}
        {history.map((m) =>
          m.role === 'USER' ? (
            <div key={m.id} className="row" style={{ justifyContent: 'flex-end' }}>
              <div className="bubble-q t-14r" style={{ padding: '12px 12px' }}>
                {m.content}
              </div>
            </div>
          ) : (
            <div key={m.id} className="col g8" style={{ padding: 12, background: 'var(--ax-bg-subtle)', borderRadius: 8 }}>
              <p className="t-14r pre">{m.candidate?.text || m.content}</p>
              {m.candidate?.references?.length > 0 && <p className="t-13r">{`참고 · 자료 ${m.candidate.references.length}개`}</p>}
              {(m.proposals || []).map((p) => (
                <div key={p.proposal_id} className="row g8">
                  <p className="t-13r grow">{`${p.title}${p.suggested_date ? ` · ${p.suggested_date}` : ''}`}</p>
                  {p.task_id ? (
                    <span className="t-13r c-secondary">일정에 등록됨</span>
                  ) : (
                    <Button variant="secondary" size="xs" onClick={() => onAddTask(m, p)}>
                      일정에 추가
                    </Button>
                  )}
                </div>
              ))}
              {m.id === latest?.id && m.candidate && (
                <div className="row g8">
                  <Button size="sm" onClick={() => onCompare(m)}>
                    수정안 비교
                  </Button>
                  <Button variant="secondary" size="sm" disabled={run.running} onClick={onPropose}>
                    할 일로 정리
                  </Button>
                </div>
              )}
            </div>
          ),
        )}
        {run.running && (
          <div className="col g8" style={{ padding: 12, background: 'var(--ax-bg-subtle)', borderRadius: 8 }}>
            <p className="t-14r pre">{run.text || run.note || '답변을 만들고 있어요…'}</p>
            <div>
              <Button variant="secondary" size="xs" onClick={onStop}>
                생성 중지
              </Button>
            </div>
          </div>
        )}
        {run.error && <p className="field__error">{run.error}</p>}
      </div>
      <div className="row g8" style={{ padding: 16, borderTop: '1px solid var(--ax-border-subtle)' }}>
        <textarea
          className="doc-ai__input"
          placeholder="바꿀 내용을 입력하세요."
          aria-label="AI에게 요청"
          maxLength={2000}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault()
              send()
            }
          }}
        />
        <Button style={{ height: 48 }} disabled={run.running} onClick={send}>
          보내기
        </Button>
      </div>
    </aside>
  )
}

// 스토리 중심: 제작 배경(F03)을 맨 앞으로
const ordered = (sections, story) => (story ? [...sections.filter((s) => s.section_id === 'F03'), ...sections.filter((s) => s.section_id !== 'F03')] : sections)
const PHOTO_SECTION = { funding: 'F04' }
const SHORT = {
  F01: '소개', F02: '고객 가치', F03: '제작 배경', F04: '특징·구성', F05: '리워드·가격', F06: '제작·배송', F07: '이용 안내', F08: '위험 요인',
  B01: '개요·목표', B02: '고객·문제', B03: '상품·차별점', B04: '시장·경쟁', B05: '수익·비용', B06: '홍보·판매', B07: '운영·일정', B08: '성과·위험',
}
// 스크롤 상자 안에서 항목의 위치
const topIn = (box, el) => box.scrollTop + el.getBoundingClientRect().top - box.getBoundingClientRect().top

function Editor({ initial, query, files }) {
  const project = useProject()
  const [doc, setDoc] = useState(initial)
  const [images, setImages] = useState(() => new Map(files.filter(isImage).map((f) => [f.id, f])))
  const flow = doc.template_id === 'funding' ? query.flow || recallFlow(doc.id) || 'product' : null
  const story = flow === 'story'
  const sections = ordered(doc.sections, story)
  const [values, setValues] = useState(() => Object.fromEntries(doc.sections.map((s) => [s.section_id, s.draft ?? s.text])))
  const startIdx = Math.max(0, sections.findIndex((s) => s.section_id === query.section))
  const [active, setActive] = useState(startIdx)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState(null)
  const [dialog, setDialog] = useState(null)
  const [dialogError, setDialogError] = useState('')
  const [aiOpen, setAiOpen] = useState(false) // 좁은 화면에서만 쓰는 AI 시트 열림 상태
  const [history, setHistory] = useState([])
  const [run, setRun] = useState({ running: false, text: '', note: '', error: '', runId: null })
  const scroller = useRef(null)
  const abort = useRef(null)
  const cur = sections[active] || sections[0]
  const st = docState(doc)
  const dirtyCount = doc.sections.filter((s) => (values[s.section_id] ?? '') !== s.text).length
  const productPhotos = (doc.product_snapshots || []).flatMap((p) => p.photo_ids || []).map(String)

  useEffect(() => () => abort.current?.abort(), [])
  useEffect(() => {
    if (!startIdx) return
    const el = scroller.current?.querySelector(`#sec-${startIdx}`)
    if (el) scroller.current.scrollTo({ top: topIn(scroller.current, el) - 32 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    let alive = true
    sectionMessages(project.id, doc.id, cur.section_id).then(
      (m) => alive && setHistory(m),
      () => alive && setHistory([]),
    )
    return () => {
      alive = false
    }
  }, [project.id, doc.id, cur.section_id])

  const putSection = (out) => {
    setDoc((d) => ({ ...d, sections: d.sections.map((s) => (s.section_id === out.section_id ? { ...s, ...out } : s)) }))
    return out
  }
  const refreshProgress = () =>
    getDoc(project.id, doc.id).then(
      (fresh) => setDoc((d) => ({ ...d, progress: fresh.progress, revision: fresh.revision })),
      () => null,
    )
  const sectionOf = (sid) => doc.sections.find((s) => s.section_id === sid)

  const flushDraft = async (s) => {
    const v = values[s.section_id] ?? ''
    if (v === (s.draft ?? s.text)) return s
    try {
      return putSection(await saveDraft(project.id, doc.id, s.section_id, v, s.draft_revision))
    } catch (err) {
      setToast(conflictMsg(err))
      throw err
    }
  }
  const save = async (s) => {
    setBusy(true)
    try {
      const out = putSection(await saveSection(project.id, doc.id, s.section_id, values[s.section_id] ?? '', s.revision))
      setValues((v) => ({ ...v, [s.section_id]: out.text }))
      await refreshProgress()
      setToast('항목을 저장했어요. 검토 화면에서 직접 확인해 주세요.')
    } catch (err) {
      setToast(conflictMsg(err))
    } finally {
      setBusy(false)
    }
  }
  // 사진 변경: 지금 글과 함께 항목을 저장한다(저장하면 임시 입력이 본문이 된다).
  const saveMaterials = async (s, ids, msg) => {
    const out = putSection(await saveSection(project.id, doc.id, s.section_id, values[s.section_id] ?? '', s.revision, ids))
    setValues((v) => ({ ...v, [s.section_id]: out.text }))
    await refreshProgress()
    setToast(msg)
  }
  const withBusy = async (job) => {
    setBusy(true)
    try {
      await job()
    } catch (err) {
      setToast(conflictMsg(err))
    } finally {
      setBusy(false)
    }
  }
  const addPhoto = (s, file) =>
    withBusy(async () => {
      const asset = await uploadFile(file, { projectId: project.id, assetType: 'product_image' })
      setImages((m) => new Map(m).set(asset.id, asset))
      await saveMaterials(s, [...(s.material_ids || []), asset.id], '사진을 추가했어요.')
    })
  const importPhotos = (s, ids) =>
    withBusy(async () => {
      const known = await listFiles(project.id)
      setImages(new Map(known.filter(isImage).map((f) => [f.id, f])))
      await saveMaterials(s, [...(s.material_ids || []), ...ids], '제품 사진을 가져왔어요.')
    })
  const removePhoto = (s, id) => withBusy(() => saveMaterials(s, (s.material_ids || []).filter((m) => m !== id), '사진을 이 항목에서 뺐어요. 원본 파일은 그대로 있어요.'))
  const applyEdited = async (blob) => {
    const { sid, assetId } = dialog
    setBusy(true)
    setDialogError('')
    try {
      const name = (images.get(assetId)?.file_name || 'photo').replace(/\.[^.]+$/, '')
      const asset = await uploadFile(new File([blob], `${name}-편집본.jpg`, { type: 'image/jpeg' }), { projectId: project.id, assetType: 'product_image' })
      setImages((m) => new Map(m).set(asset.id, asset))
      const s = sectionOf(sid)
      await saveMaterials(s, (s.material_ids || []).map((m) => (m === assetId ? asset.id : m)), '편집본을 저장해 적용했어요. 원본은 그대로 있어요.')
      setDialog(null)
    } catch (err) {
      setDialogError(conflictMsg(err))
    } finally {
      setBusy(false)
    }
  }

  const follow = async (start) => {
    abort.current?.abort()
    const ctrl = new AbortController()
    abort.current = ctrl
    setRun({ running: true, text: '', note: '', error: '', runId: null })
    try {
      const { run_id: runId } = await start()
      setRun((r) => ({ ...r, runId }))
      const result = await waitRun(
        project.id,
        runId,
        (ev) => {
          if (ev.kind === 'delta') setRun((r) => ({ ...r, text: r.text + ev.content }))
          else if (ev.kind === 'started' || ev.kind === 'generating') setRun((r) => ({ ...r, note: ev.content }))
        },
        ctrl.signal,
      )
      setHistory(await sectionMessages(project.id, doc.id, cur.section_id))
      setRun({ running: false, text: '', note: '', error: result?.status === 'completed' ? '' : '답변을 끝까지 만들지 못했어요. 다시 시도해 주세요.', runId: null })
    } catch (err) {
      if (err.name === 'AbortError') return
      setRun({ running: false, text: '', note: '', error: err.message, runId: null })
    }
  }
  const askAi = async (request) => {
    let s = cur
    try {
      s = await flushDraft(cur)
    } catch {
      return
    }
    const action = (values[s.section_id] ?? '').trim() ? 'refine' : 'draft'
    follow(() => assistSection(project.id, doc.id, s.section_id, action, request))
  }
  const propose = () => follow(() => proposeTasks(project.id, doc.id, cur.section_id))
  const addTask = async (msg, p) => {
    try {
      await createTask(project.id, {
        title: p.title,
        date: p.suggested_date || today(),
        note: p.note || '',
        source_doc_id: doc.id,
        source_section_id: cur.section_id,
        source_proposal_id: p.proposal_id,
      })
      setHistory(await sectionMessages(project.id, doc.id, cur.section_id))
      setToast(p.suggested_date ? '일정에 추가했어요.' : '날짜가 없어 오늘 날짜로 일정에 추가했어요.')
    } catch (err) {
      setToast(err.message)
    }
  }
  const apply = async () => {
    const { msg, outdated } = dialog
    const s = sectionOf(msg.candidate.section_id) || cur
    setBusy(true)
    try {
      const out = putSection(await applyCandidate(project.id, doc.id, s.section_id, msg.id, s.draft_revision, !!outdated))
      setValues((v) => ({ ...v, [s.section_id]: out.draft ?? out.text }))
      setDialog(null)
      setToast('수정안을 반영했어요. 확인한 뒤 항목을 저장해 주세요.')
    } catch (err) {
      if (err.code === 'CANDIDATE_OUTDATED') setDialog({ type: 'compare', msg, outdated: true })
      else {
        setDialog(null)
        setToast(conflictMsg(err))
      }
    } finally {
      setBusy(false)
    }
  }

  const overlay =
    dialog?.type === 'compare' ? (
      <CompareDialog
        sectionTitle={`${cur.section_id} · ${cur.title}`}
        before={values[cur.section_id]}
        after={dialog.msg.candidate.text}
        outdated={dialog.outdated}
        busy={busy}
        onClose={() => setDialog(null)}
        onApply={apply}
      />
    ) : dialog?.type === 'image' ? (
      <ImageEditDialog src={fileUrl(dialog.assetId)} busy={busy} error={dialogError} onClose={() => setDialog(null)} onApply={applyEdited} />
    ) : null
  const jump = (i) => {
    setActive(i)
    const el = scroller.current?.querySelector(`#sec-${i}`)
    if (el) scroller.current.scrollTo({ top: topIn(scroller.current, el) - 32, behavior: 'smooth' })
  }
  const onScroll = () => {
    const box = scroller.current
    if (!box) return
    let at = 0
    box.querySelectorAll('.doc-section').forEach((el, i) => {
      if (topIn(box, el) - 80 <= box.scrollTop) at = i
    })
    setActive(at)
  }
  const facts = (doc.product_snapshots || []).filter((p) => p.name)
  return (
    <AppShell scope="project" active="docs" overlay={overlay}>
      <div className={`doc-layout ${aiOpen ? 'doc-layout--ai' : ''}`}>
        <div className="doc-col">
          <header className="doc-head">
            <div className="row g16" style={{ alignItems: 'center' }}>
              <div className="col g8 grow">
                <h1 className="t-30b" style={{ fontSize: 30 }}>
                  {doc.title}
                </h1>
                <p className="t-14r">{`${project.name} · ${TEMPLATE[doc.template_id]?.label || '문서'}${flow ? ` · ${story ? '스토리 중심' : '제품 중심'}` : ''}`}</p>
              </div>
              {flow && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    const next = story ? 'product' : 'story'
                    rememberFlow(doc.id, next)
                    go(`/docs/edit/${doc.id}?flow=${next}`)
                  }}
                >
                  {story ? '제품 중심으로 보기' : '스토리 중심으로 보기'}
                </Button>
              )}
              <Button variant="secondary" onClick={() => go(`/docs/manage/${doc.id}`)}>
                문서 관리
              </Button>
              <Button onClick={() => go(`/docs/review/${doc.id}`)}>검토하기</Button>
            </div>
            <div className="row between">
              <p className="t-14r">{dirtyCount ? `저장하지 않은 항목 ${dirtyCount}개 · 입력은 임시로 보관돼요` : '변경 내용 저장됨'}</p>
              <p className="t-14r">{st.review}</p>
            </div>
            <nav className="doc-outline">
              {sections.map((s, i) => (
                <button key={s.section_id} type="button" aria-current={active === i ? 'true' : undefined} onClick={() => jump(i)}>
                  {`${SHORT[s.section_id] || s.title}${s.state === 'REVIEWED' ? ' ✓' : ''}`}
                </button>
              ))}
            </nav>
          </header>
          <div className="doc-scroll scroll-y" ref={scroller} onScroll={onScroll}>
            <div className="col g32" style={{ width: '100%', maxWidth: 1000, padding: '32px 0 64px' }}>
              {sections.map((s, i) => (
                <SectionCard
                  key={s.section_id}
                  index={i}
                  s={s}
                  value={values[s.section_id] ?? ''}
                  busy={busy}
                  onChange={(v) => setValues((cur0) => ({ ...cur0, [s.section_id]: v }))}
                  onFocus={() => setActive(i)}
                  onBlur={() => flushDraft(s).catch(() => null)}
                  onSave={() => save(s)}
                  onAi={() => {
                    setActive(i)
                    setAiOpen(true)
                  }}
                >
                  {i === 0 && facts.length > 0 && (
                    <>
                      <p className="t-16sb">{facts.map((p) => p.name).join(' · ')}</p>
                      {facts.some((p) => p.material) && <p className="t-16r">{`소재: ${facts.map((p) => p.material).filter(Boolean).join(' / ')}`}</p>}
                    </>
                  )}
                  {PHOTO_SECTION[doc.template_id] === s.section_id && (
                    <PhotoBlock
                      s={s}
                      images={images}
                      productPhotos={productPhotos}
                      busy={busy}
                      onAdd={(f) => addPhoto(s, f)}
                      onImport={(ids) => importPhotos(s, ids)}
                      onEdit={(assetId) => {
                        setDialogError('')
                        setDialog({ type: 'image', sid: s.section_id, assetId })
                      }}
                      onRemove={(id) => removePhoto(s, id)}
                    />
                  )}
                </SectionCard>
              ))}
            </div>
          </div>
        </div>
        <DocAiPanel
          section={cur}
          history={history}
          run={run}
          onSend={askAi}
          onStop={() => run.runId && stopRun(project.id, run.runId).catch(() => null)}
          onCompare={(msg) => setDialog({ type: 'compare', msg })}
          onPropose={propose}
          onAddTask={addTask}
          onClose={() => setAiOpen(false)}
        />
        <button type="button" className="btn btn--primary doc-ai-fab" onClick={() => setAiOpen(true)}>
          <Icon name="message-circle" size={20} color="var(--ax-icon-inverse)" />
          문서 AI
        </button>
      </div>
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AppShell>
  )
}

/* ── 문서 편집 화면 ── */
export function DocEditor({ id, query }) {
  const project = useProject()
  const res = useLoad(async () => {
    const [doc, files] = await Promise.all([getDoc(project.id, id), listFiles(project.id).catch(() => [])])
    return { doc, files }
  }, [project.id, id])
  if (!res.data) {
    return (
      <AppShell scope="project" active="docs">
        <Page title="문서 편집">
          <LoadCard res={res} />
        </Page>
      </AppShell>
    )
  }
  return <Editor key={res.data.doc.id} initial={res.data.doc} files={res.data.files} query={query} />
}
