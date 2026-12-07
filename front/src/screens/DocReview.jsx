// DOC-15 수정안 비교 · DOC-17 이미지 편집 · DOC-18~26 검토 · DOC-29~31 미리보기·내려받기
// 백엔드 /projects/{id}/docs/{docId} · /inspection · /sections/*/review · /preview · /export/{fmt}
import { useState } from 'react'
import { go } from '../lib/router.js'
import { useProject } from '../lib/session.jsx'
import { useLoad } from '../api/client.js'
import { conflictMsg, docState, downloadExport, getDoc, inspectDoc, previewDoc, reviewSection } from '../api/docs.js'
import { fileUrl, isImage, listFiles } from '../api/library.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, Modal, ModalHead, Toast } from '../components/ui.jsx'
import { LoadCard } from './Docs.jsx'

/* DOC-15 기존 글과 수정안 비교 */
export function CompareDialog({ sectionTitle, before, after, outdated, busy, onClose, onApply }) {
  return (
    <Modal width={750} radius={8} onClose={onClose}>
      <ModalHead title="기존 글과 수정안을 비교하세요." onClose={onClose}>
        {sectionTitle}
      </ModalHead>
      {outdated && <p className="field__error">후보를 만든 뒤 글이 바뀌었어요. 반영하면 지금 입력한 글을 수정안으로 바꿔요.</p>}
      <div className="row-top g24">
        <div className="card card--r8 grow" style={{ minHeight: 140, gap: 12, padding: 18, flex: 1 }}>
          <p className="t-16sb">현재 작성 상태</p>
          <p className="t-13r pre">{before || '아직 작성한 내용이 없어요.\nAI 제안을 확인하고 첫 글로 반영할 수 있어요.'}</p>
        </div>
        <div className="card card--r8 grow" style={{ minHeight: 140, gap: 12, padding: 18, flex: 1 }}>
          <p className="t-16sb">AI 수정안</p>
          <p className="t-13r pre">{after}</p>
        </div>
      </div>
      <div className="row g16">
        <p className="t-13r grow">반영하면 임시 입력에 들어가요. 직접 확인한 뒤 항목을 저장해 주세요.</p>
        <Button variant="text" size="sm" onClick={onClose}>
          취소
        </Button>
        <Button size="sm" disabled={busy} onClick={onApply}>
          {outdated ? '그래도 반영' : '확인하고 반영'}
        </Button>
      </div>
    </Modal>
  )
}

/* DOC-17 이미지 편집 — 편집본은 새 파일로 올리고 원본은 그대로 둔다(저장은 부르는 쪽에서). */
const ADJUST = ['노출', '대비', '채도', '온도', '색조', '하이라이트', '그림자', '명도']
const ZERO = Object.fromEntries(ADJUST.map((k) => [k, 0]))

function filterCss(vals, preset) {
  const warm = vals['온도'] > 0 ? ` sepia(${vals['온도'] / 100})` : ''
  const cool = vals['온도'] < 0 ? ` hue-rotate(${vals['온도'] / 2}deg)` : ''
  const bright = 1 + vals['노출'] / 100 + vals['명도'] / 200 + vals['하이라이트'] / 300
  const contrast = 1 + vals['대비'] / 100 - vals['그림자'] / 300
  return (
    `brightness(${bright}) contrast(${contrast}) saturate(${1 + vals['채도'] / 100}) hue-rotate(${vals['색조']}deg)${warm}${cool}` +
    `${preset === '흑백' ? ' grayscale(1)' : ''}${preset === '따뜻한' ? ' sepia(.25)' : ''}`
  )
}

// 화면에 보이는 편집(비율 자르기·회전·보정)을 그대로 JPEG로 만든다.
function renderEdited(src, { ratio, rot, css }) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      const turned = Math.abs(rot % 180) === 90
      const w0 = turned ? img.naturalHeight : img.naturalWidth
      const h0 = turned ? img.naturalWidth : img.naturalHeight
      const r = ratio === '1:1' ? 1 : ratio === '4:3' ? 4 / 3 : w0 / h0
      const w = Math.min(w0, h0 * r)
      const h = w / r
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(w)
      canvas.height = Math.round(h)
      const ctx = canvas.getContext('2d')
      ctx.filter = css
      ctx.translate(w / 2, h / 2)
      ctx.rotate((rot * Math.PI) / 180)
      ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2)
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('편집본을 만들지 못했어요.'))), 'image/jpeg', 0.9)
    }
    img.onerror = () => reject(new Error('사진을 불러오지 못했어요.'))
    img.src = src
  })
}

export function ImageEditDialog({ src, busy, error, onClose, onApply }) {
  const [tab, setTab] = useState('보정')
  const [ratio, setRatio] = useState('원본 비율')
  const [rot, setRot] = useState(0)
  const [vals, setVals] = useState(ZERO)
  const [filter, setFilter] = useState('원본')
  const [localError, setLocalError] = useState('')
  const css = filterCss(vals, filter)
  const apply = async () => {
    setLocalError('')
    try {
      onApply(await renderEdited(src, { ratio, rot, css }))
    } catch (err) {
      setLocalError(err.message)
    }
  }
  return (
    <Modal width={650} radius={8} onClose={onClose}>
      <ModalHead title="이미지 편집" onClose={onClose} />
      <div className="row-top g16">
        <div className="col g12" style={{ width: 352 }}>
          <div className="img-edit__stage" style={{ aspectRatio: ratio === '1:1' ? '1 / 1' : ratio === '4:3' ? '4 / 3' : '352 / 243' }}>
            <img src={src} alt="선택한 사진" style={{ filter: css, transform: `rotate(${rot}deg)` }} />
          </div>
          <div className="row g8">
            <Button variant="secondary" size="sm" onClick={() => setRot((r) => r - 90)}>
              왼쪽 90°
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setRot((r) => r + 90)}>
              오른쪽 90°
            </Button>
          </div>
          <div className="row g8">
            {['원본 비율', '1:1', '4:3'].map((r) => (
              <button key={r} type="button" className="chip chip--sm" aria-pressed={ratio === r} onClick={() => setRatio(r)}>
                {r}
              </button>
            ))}
          </div>
        </div>
        <div className="col g8 grow">
          <div className="row g8">
            {['보정', '필터'].map((t) => (
              <button key={t} type="button" className="btn btn--text btn--xs" style={{ color: tab === t ? 'var(--ax-button-fg-accent)' : undefined }} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>
          {tab === '보정' ? (
            ADJUST.map((k) => (
              <label key={k} className="row g12 t-13r" style={{ height: 32 }}>
                <span style={{ width: 64 }}>{k}</span>
                <input type="range" min={-50} max={50} value={vals[k]} onChange={(e) => setVals((v) => ({ ...v, [k]: Number(e.target.value) }))} className="grow range" />
                <span style={{ width: 24 }}>{vals[k]}</span>
              </label>
            ))
          ) : (
            <div className="row g8">
              {['원본', '따뜻한', '흑백'].map((f) => (
                <button key={f} type="button" className="btn btn--text btn--xs" style={{ color: filter === f ? 'var(--ax-button-fg-accent)' : undefined }} onClick={() => setFilter(f)}>
                  {f}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      {(error || localError) && <p className="field__error">{error || localError}</p>}
      <div className="row g12">
        <p className="t-13r grow">원본은 보관하고, 편집본을 새 파일로 저장해 이 항목에 적용해요.</p>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setVals(ZERO)
            setRot(0)
            setRatio('원본 비율')
            setFilter('원본')
          }}
        >
          초기화
        </Button>
        <Button variant="text" size="sm" onClick={onClose}>
          취소
        </Button>
        <Button size="sm" disabled={busy} onClick={apply}>
          {busy ? '저장하는 중이에요…' : '편집본 적용'}
        </Button>
      </div>
    </Modal>
  )
}

/* DOC-18 · 22~26 검토 */
const ISSUE_TAG = {
  REQUIRED_EMPTY: '필수 항목 누락',
  UNSAVED_DRAFT: '저장 전 입력',
  UNCONFIRMED: '미확정 정보',
}
const SUMMARY = [
  ['REQUIRED_EMPTY', '필수 항목 누락', (n) => `필수 항목 ${n}개에 입력할 내용이 남아 있어요.`],
  ['SOURCE_CHANGED', '원본 제품 정보 변경', () => '문서를 만든 뒤 제품 정보가 바뀌었어요. 기존 문서와 비교하고 직접 반영해 주세요.'],
  ['SOURCE_UNAVAILABLE', '원본 제품 확인 불가', () => '선택한 제품의 원본을 지금 확인할 수 없어요. 문서 내용은 그대로 유지돼요.'],
  ['UNCONFIRMED', '미확정 정보', (n) => `'확인 필요' 표시가 ${n}개 항목에 남아 있어요. 확인한 뒤 확정된 내용으로 작성해 주세요.`],
  ['UNSAVED_DRAFT', '저장 전 임시 입력', (n) => `${n}개 항목에 저장하지 않은 입력이 있어요. 검토와 내려받기에는 저장한 글만 들어가요.`],
]

export function DocReview({ id, query }) {
  const project = useProject()
  const res = useLoad(async () => {
    const [doc, inspection] = await Promise.all([getDoc(project.id, id), inspectDoc(project.id, id).catch(() => null)])
    return { doc, inspection }
  }, [project.id, id])
  const [summary, setSummary] = useState(query.summary !== '0')
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const doc = res.data?.doc
  if (!doc) {
    return (
      <AppShell scope="project" active="docs">
        <Page title="검토할 항목을 직접 확인하세요.">
          <LoadCard res={res} />
        </Page>
      </AppShell>
    )
  }
  const st = docState(doc)
  const issues = res.data.inspection?.issues || []
  const issuesOf = (sid) => issues.filter((i) => i.section_id === sid)
  const byCode = (code) => issues.filter((i) => i.code === code)
  const confirm = async (s) => {
    setBusy(true)
    try {
      await reviewSection(project.id, doc.id, s.section_id, s.revision)
      const [fresh, inspection] = await Promise.all([getDoc(project.id, doc.id), inspectDoc(project.id, doc.id).catch(() => null)])
      res.setData({ doc: fresh, inspection })
    } catch (err) {
      setToast(conflictMsg(err))
    } finally {
      setBusy(false)
    }
  }
  const groups = SUMMARY.map(([code, t, body]) => [t, body(byCode(code).length), byCode(code).length]).filter(([, , n]) => n > 0)
  const overlay = summary && (
    <Modal width={562} radius={8} onClose={() => setSummary(false)}>
      <ModalHead title="검토할 내용을 확인하세요" onClose={() => setSummary(false)}>
        {`${doc.title} · ${st.reviewed}/${st.total} 항목 확인 완료`}
      </ModalHead>
      {groups.length ? (
        groups.map(([t, b]) => (
          <div key={t} className="card card--r8" style={{ padding: 18, gap: 12 }}>
            <p className="t-16sb">{t}</p>
            <p className="t-13r">{b}</p>
          </div>
        ))
      ) : (
        <div className="card card--r8" style={{ padding: 18, gap: 12 }}>
          <p className="t-16sb">남은 확인 사항이 없어요</p>
          <p className="t-13r">저장한 항목을 모두 직접 확인했어요.</p>
        </div>
      )}
      <p className="t-13r">모든 작성 항목과 검토 결과를 직접 확인해야 문서를 완료할 수 있어요.</p>
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <Button size="sm" onClick={() => setSummary(false)}>
          문서로 돌아가기
        </Button>
      </div>
    </Modal>
  )
  const unconfirmed = byCode('UNCONFIRMED').length
  return (
    <AppShell scope="project" active="docs" overlay={overlay}>
      <Page
        title={st.done ? '작성한 내용을 직접 확인했어요.' : '검토할 항목을 직접 확인하세요.'}
        sub={`${doc.title} · 작성한 내용과 근거를 확인해 주세요.`}
        footerSurface
        footer={
          <>
            <p className="t-14r grow">{st.done ? '필수 항목을 모두 확인했어요. 문서를 완료할 수 있어요.' : '확인할 정보가 남아 있어 완료할 수 없어요.'}</p>
            <Button variant="secondary" onClick={() => go(`/docs/edit/${doc.id}`)}>
              작성 화면으로
            </Button>
            {st.done ? <Button onClick={() => go(`/docs/preview/${doc.id}`)}>작성 완료</Button> : <Button onClick={() => go('/schedule')}>검토 완료 후 할 일 정리</Button>}
          </>
        }
      >
        <div className="row g16">
          {[
            [`직접 확인 ${st.reviewed}/${st.total}`, `필수 ${doc.progress.required_reviewed}/${doc.progress.required_total} · 선택 ${doc.progress.optional_reviewed}/${doc.progress.optional_total}`],
            [`미확정 정보 ${unconfirmed}개`, unconfirmed ? '확정된 내용으로 작성해야 해요.' : '남은 미확정 표시가 없어요.'],
            ['문서 상태', st.done ? '작성 완료 가능' : '아직 작성 중'],
          ].map(([t, b]) => (
            <div key={t} className="metric">
              <p className="t-18sb">{t}</p>
              <p className="t-14r">{b}</p>
            </div>
          ))}
        </div>
        <div className="col">
          {doc.sections.map((s) => {
            const done = s.state === 'REVIEWED'
            const canCheck = s.text.trim() && !s.has_draft && !done
            const own = issuesOf(s.section_id)
            const tag = own.map((i) => ISSUE_TAG[i.code]).find(Boolean) || (done ? '확인 완료' : '')
            const body = s.text ? s.text.slice(0, 80) + (s.text.length > 80 ? '…' : '') : s.question
            return (
              <div key={s.section_id} className="review-row">
                <div className="col g8 grow">
                  <p className="t-18sb">{`${s.section_id} · ${s.title}${s.required ? '' : ' (선택)'}`}</p>
                  <p className="t-14r">{body}</p>
                </div>
                <p className="t-14r" style={{ width: 120 }}>
                  {tag}
                </p>
                <Button variant="secondary" size="sm" onClick={() => go(`/docs/edit/${doc.id}?section=${s.section_id}`)}>
                  항목 보기
                </Button>
                {done ? (
                  <Button variant="secondary" size="sm" style={{ width: 96 }} disabled>
                    확인 완료
                  </Button>
                ) : canCheck ? (
                  <Button variant="secondary" size="sm" style={{ width: 96 }} disabled={busy} onClick={() => confirm(s)}>
                    확인했어요
                  </Button>
                ) : (
                  <Button variant="secondary" size="sm" disabled>
                    {s.has_draft ? '먼저 저장해 주세요' : '작성 필요'}
                  </Button>
                )}
              </div>
            )
          })}
        </div>
        <p className="t-14r">글을 다시 저장하면 그 항목은 다시 확인해야 해요.</p>
      </Page>
      {toast && <Toast onDone={() => setToast('')}>{toast}</Toast>}
    </AppShell>
  )
}

// 미리보기 본문(# 제목, ## 항목)을 항목별 블록으로 나눈다.
function splitPreview(text) {
  const blocks = []
  for (const line of (text || '').split('\n')) {
    if (line.startsWith('# ')) continue
    if (line.startsWith('## ')) blocks.push({ title: line.slice(3).trim(), lines: [] })
    else if (blocks.length) blocks[blocks.length - 1].lines.push(line)
  }
  return blocks.map((b) => ({ title: b.title, body: b.lines.join('\n').trim() }))
}

const FORMATS = [
  ['docx', 'Word 내려받기'],
  ['pdf', 'PDF 내려받기'],
  ['md', '텍스트(md) 내려받기'],
]

/* DOC-29 · 30 · 31 미리보기·내려받기 */
export function DocPreview({ id }) {
  const project = useProject()
  const res = useLoad(async () => {
    const [doc, preview, files] = await Promise.all([getDoc(project.id, id), previewDoc(project.id, id), listFiles(project.id).catch(() => [])])
    return { doc, preview, files }
  }, [project.id, id])
  const [toast, setToast] = useState(null)
  const [busy, setBusy] = useState(null)
  const doc = res.data?.doc
  const download = async (fmt) => {
    setBusy(fmt)
    try {
      await downloadExport(project.id, id, fmt, doc.title)
      setToast('파일을 내려받았어요.')
    } catch (err) {
      setToast(err.message)
    } finally {
      setBusy(null)
    }
  }
  if (!doc) {
    return (
      <AppShell scope="project" active="docs">
        <Page title="완성한 문서를 확인하고 내려받으세요.">
          <LoadCard res={res} />
        </Page>
      </AppShell>
    )
  }
  const { preview, files } = res.data
  const st = docState(doc)
  const plan = doc.template_id === 'business_plan'
  const images = new Map(files.filter(isImage).map((f) => [f.id, f]))
  const blocks = splitPreview(preview.text).map((b) => {
    const s = doc.sections.find((x) => x.title === b.title)
    return { ...b, photos: (s?.material_ids || []).filter((m) => images.has(m)) }
  })
  return (
    <AppShell scope="project" active="docs">
      <div className="work-scroll" style={{ alignItems: 'flex-start', padding: '32px 0 32px 270px' }}>
        <div className="col g12" style={{ width: 1080 }}>
          <h1 className="t-30b">완성한 문서를 확인하고 내려받으세요.</h1>
          <p className="t-14r">지금 저장된 본문으로 미리보기·내려받기를 해요. 저장하지 않은 임시 입력은 들어가지 않아요.</p>
        </div>
        <div className="row-top g32" style={{ marginTop: 24 }}>
          <article className="preview-paper">
            <p className="t-18sb">{plan ? '사업계획서' : '펀딩 상세페이지'}</p>
            <p className="t-20sb">{preview.title}</p>
            <p className="t-13r">{st.done ? '작성·검토 완료본' : `작성 중 · ${st.review}`}</p>
            <span className="hr" />
            {blocks.length ? (
              blocks.map((b) => (
                <div key={b.title} className="col g12">
                  <p className="t-18sb">{b.title}</p>
                  <p className="t-14r pre">{b.body}</p>
                  {b.photos.length > 0 && (
                    <div className="row-top g16">
                      {b.photos.slice(0, 2).map((m) => (
                        <div key={m} className="col g8 grow">
                          <img src={fileUrl(m)} alt={images.get(m).file_name} style={{ width: '100%', height: 252, objectFit: 'cover', borderRadius: 12 }} />
                          <p className="t-13r">본문 이미지</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p className="t-14r">아직 저장된 본문이 없어요. 작성 화면에서 항목을 저장해 주세요.</p>
            )}
          </article>
          <aside className="col g16" style={{ width: 272 }}>
            <div className="card" style={{ padding: 24, gap: 12 }}>
              <p className="t-16sb">파일 형식</p>
              {FORMATS.map(([fmt, label]) => (
                <div key={fmt}>
                  <Button variant="secondary" size="sm" disabled={!!busy} onClick={() => download(fmt)}>
                    {busy === fmt ? '준비하는 중이에요…' : label}
                  </Button>
                </div>
              ))}
              <p className="t-13r">{st.done ? '모든 필수 항목 작성·검토 완료' : '아직 검토하지 않은 필수 항목이 있어요.'}</p>
              {preview.has_unsaved_drafts && <p className="t-13r">저장하지 않은 임시 입력은 포함되지 않아요.</p>}
            </div>
            <div className="card" style={{ padding: 24, gap: 12 }}>
              <p className="t-16sb">문서와 실행 상태</p>
              <p className="t-13r">남은 할 일은 일정에서 계속 관리해요.</p>
              <div className="row g8">
                <Button variant="secondary" size="sm" onClick={() => go(`/docs/manage/${doc.id}`)}>
                  문서 관리
                </Button>
                <Button variant="secondary" size="sm" onClick={() => go('/docs')}>
                  문서 목록
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AppShell>
  )
}
