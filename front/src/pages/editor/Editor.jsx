// 문서 작성 (Figma HF / 06 · 06A · 07 · 08): 고정 머리(제목·단계 탭·진행) + 단계 내용 + 아래 줄 + 오른쪽 AI 어시
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AppShell } from '../../ui/Shell.jsx'
import { Button, Empty, Notice } from '../../ui/kit.jsx'
import { toast } from '../../ui/overlay.jsx'
import { useStore, alive, patch, add, simulate, uid } from '../../data/store.js'
import { stepDone } from '../../data/docSteps.js'
import { go, replace } from '../../lib/router.js'
import { stepsOf, tabLabel, stepCode, docSubtitle, headProgress, empty, factsOf, priceChanges, optionName, isFunding } from './lib.js'
import { aiTarget, proposalFor, askAi } from './ai.js'
import { TextField, TableField, RewardBlock, FinanceSummary, labelOf } from './fields.jsx'
import Images, { imageRole } from './Images.jsx'
import AiPanel from './AiPanel.jsx'
import ImageEditor from './ImageEditor.jsx'
import { CompareDialog, SourceChangeDialog, AddItemDialog, ConfigDialog } from './dialogs.jsx'
import './editor.css'

export function DocEdit({ params }) {
  return <EditorGate id={params.id} stepNo={Number(params.step) || 1} />
}

export function DocImageEdit({ params }) {
  return <EditorGate id={params.id} imageId={params.imageId} />
}

function EditorGate({ id, stepNo, imageId }) {
  const doc = useStore((s) => alive(s.docs).find((d) => d.id === id))
  const sns = doc?.kind === 'sns'
  useEffect(() => {
    if (sns) replace(`/sns/${id}`)
  }, [sns, id])
  if (!doc)
    return (
      <AppShell nav="docs" title="문서 관리">
        <Empty
          title="문서를 찾을 수 없어요."
          body="삭제했거나 주소가 바뀌었을 수 있어요. 문서 목록에서 다시 골라 주세요."
          action={
            <Button variant="primary" onClick={() => go('/docs')}>
              문서 목록
            </Button>
          }
        />
      </AppShell>
    )
  if (sns) return null
  return <Editor key={doc.id} doc={doc} stepNo={stepNo} imageId={imageId} />
}

const newTask = (doc, title, section) => ({
  projectId: doc.projectId,
  title,
  date: null,
  memo: '',
  status: 'todo',
  color: '#990000',
  repeat: 'none',
  deletedAt: null,
  source: { kind: 'doc', id: doc.id, section },
})

function Editor({ doc, stepNo, imageId }) {
  const project = useStore((s) => s.projects.find((p) => p.id === doc.projectId))
  const allProducts = useStore((s) => alive(s.products))
  const scopeProducts = useMemo(() => allProducts.filter((p) => !doc.projectId || p.projectId === doc.projectId), [allProducts, doc.projectId])
  const docProducts = useMemo(() => allProducts.filter((p) => (doc.productIds || []).includes(p.id)), [allProducts, doc.productIds])

  const [draft, setDraft] = useState(() => ({ steps: structuredClone(doc.steps || {}), images: structuredClone(doc.images || []) }))
  const [save, setSave] = useState('saved') // saved · dirty · saving · ai · error
  const [errors, setErrors] = useState({})
  const [msgs, setMsgs] = useState({})
  const [busy, setBusy] = useState(null)
  const [dialog, setDialog] = useState(null) // { type: 'compare' | 'source' | 'add' | 'config', ... }
  const [selId, setSelId] = useState(() => (doc.images || [])[0]?.id || null)
  const scroll = useRef(null)

  const steps = stepsOf(doc.kind)
  const photoIdx = Math.max(0, steps.findIndex((s) => s.key === 'photos'))
  const idx = imageId ? photoIdx : Math.min(Math.max(stepNo - 1, 0), steps.length - 1)
  const step = steps[idx]
  const view = { ...doc, steps: draft.steps, images: draft.images }
  const prog = headProgress(view)
  const value = draft.steps[step.key] || {}
  const optionalStep = /\(선택\)/.test(step.title || '')

  // 단계가 바뀌면 오류를 지우고 위로
  useEffect(() => {
    setErrors({})
    scroll.current?.scrollTo(0, 0)
  }, [idx])

  // 지금 내용을 바로 저장 (이동하기 전)
  const draftRef = useRef(draft)
  draftRef.current = draft
  const persist = useCallback(
    (extra = {}) => {
      patch('docs', doc.id, { steps: draftRef.current.steps, images: draftRef.current.images, ...extra })
      setSave('saved')
    },
    [doc.id],
  )

  // 입력하면 잠시 뒤 자동 저장 (AI 수정안을 반영한 직후는 직접 저장할 때까지 기다린다)
  useEffect(() => {
    if (save !== 'dirty') return
    const t = setTimeout(() => persist(), 700)
    return () => clearTimeout(t)
  }, [draft, save, persist])

  const edit = (fn) => {
    setDraft((d) => fn(structuredClone(d)))
    setSave('dirty')
  }
  const setField = (key, v) => {
    edit((d) => {
      d.steps[step.key] = { ...(d.steps[step.key] || {}), [key]: v }
      return d
    })
    if (errors[key]) setErrors((e) => ({ ...e, [key]: null }))
  }

  // 문서 원본(제품) 정보가 바뀌었는지 처음 열 때 확인
  useEffect(() => {
    if (imageId) return
    const ch = priceChanges(doc, allProducts)
    if (ch.length) setDialog({ type: 'source', change: ch[0] })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const moveTo = (i) => {
    persist({ step: i + 1 })
    go(`/docs/${doc.id}/edit/${i + 1}`)
  }

  function validate() {
    const e = {}
    for (const f of step.fields || []) {
      if (!f.required) continue
      if (f.type === 'images') {
        if (!draft.images.length) e.images = '이미지를 1장 이상 추가해 주세요.'
      } else if (f.type === 'rewards') {
        if (!(value.items || []).length) e.items = '구성 제품을 1개 이상 추가해 주세요.'
      } else if (empty(value[f.key])) e[f.key] = '내용을 입력해 주세요.'
    }
    setErrors(e)
    return !Object.keys(e).length
  }

  async function saveStep() {
    if (!validate()) {
      toast('필수 항목을 입력해 주세요.', { tone: 'error' })
      return
    }
    setSave('saving')
    try {
      await simulate(600)
      persist({ review: { ...(doc.review || {}), [step.key]: true } })
      toast('항목을 저장했어요.')
    } catch {
      setSave('error')
    }
  }

  // AI 어시
  const target = aiTarget(step)
  const stepMsgs = msgs[step.key] || []
  const proposal = [...stepMsgs].reverse().find((m) => m.proposal)?.proposal
  async function ask(text, { retry } = {}) {
    const key = step.key
    setMsgs((m) => {
      const list = (m[key] || []).filter((x) => !x.error)
      return { ...m, [key]: retry ? list : [...list, { role: 'user', text }] }
    })
    setBusy(key)
    let answer
    try {
      answer = await askAi({ step, target, value, doc, products: docProducts, request: text })
    } catch (e) {
      answer = { role: 'assistant', error: true, request: text, text: `수정안을 만들지 못했어요. ${e?.message || '잠시 후 다시 시도해 주세요.'}` }
    }
    setMsgs((m) => ({ ...m, [key]: [...(m[key] || []), answer] }))
    setBusy(null)
  }
  const askHelp = () => ask(`${step.label} 내용을 다듬어줘.`)
  const applyAi = (text) => {
    edit((d) => {
      d.steps[step.key] = { ...(d.steps[step.key] || {}), [target.key]: text }
      return d
    })
    setSave('ai')
    setDialog(null)
  }
  const aiTask = () => {
    add('tasks', newTask(doc, `${step.label} 내용 확인`, step.label))
    toast('할 일로 정리했어요.', { action: '일정 보기', onAction: () => go('/schedule/undated') })
  }
  const shippingTasks = () => {
    const rows = (value.rows || []).filter((r) => r.value === '미확정' || /미정/.test(r.date || '') || !r.date)
    if (!rows.length) return toast('확인할 일이 없어요. 모든 단계가 확정됐어요.')
    rows.forEach((r) => add('tasks', newTask(doc, `${r.item} 일정 확인`, step.label)))
    toast(`할 일 ${rows.length}개로 정리했어요.`, { action: '일정 보기', onAction: () => go('/schedule/undated') })
  }

  // 사진
  const selIdx = draft.images.findIndex((x) => x.id === selId)
  const addImages = (srcs) => {
    const items = srcs.map((src) => ({ id: uid('img'), src, original: src, edit: null }))
    edit((d) => ((d.images = [...d.images, ...items]), d))
    setSelId(items[0].id)
    if (errors.images) setErrors((e) => ({ ...e, images: null }))
  }
  const exclude = () => {
    const before = draftRef.current.images
    const next = before.filter((x) => x.id !== selId)
    edit((d) => ((d.images = next), d))
    setSelId(next[0]?.id || null)
    toast('문서에 선택한 이미지를 해제했어요.', {
      action: '되돌리기',
      onAction: () => {
        edit((d) => ((d.images = before), d))
        setSelId(selId)
      },
    })
  }
  const openImage = () => {
    persist()
    go(`/docs/${doc.id}/image/${selId}`)
  }

  // 리워드
  const reward = value
  const extras = reward.extras || []
  const setReward = (i, r) =>
    edit((d) => {
      const cur = d.steps.rewards || {}
      if (i === 0) d.steps.rewards = { ...r, extras: cur.extras || [] }
      else d.steps.rewards = { ...cur, extras: (cur.extras || []).map((x, j) => (j === i - 1 ? r : x)) }
      return d
    })
  const addReward = () =>
    edit((d) => {
      const cur = d.steps.rewards || {}
      d.steps.rewards = { ...cur, extras: [...(cur.extras || []), { id: uid('rw'), name: '', items: [], discountType: '할인율', discount: '', quantity: '' }] }
      return d
    })
  const removeReward = (i) => {
    const before = draftRef.current.steps.rewards
    edit((d) => {
      d.steps.rewards = { ...d.steps.rewards, extras: d.steps.rewards.extras.filter((_, j) => j !== i - 1) }
      return d
    })
    toast('리워드를 삭제했어요.', { action: '되돌리기', onAction: () => edit((d) => ((d.steps.rewards = before), d)) })
  }
  const pickItem = (p, o) => {
    const i = dialog.reward
    const r = i === 0 ? reward : extras[i - 1]
    setReward(i, { ...r, items: [...(r.items || []), { id: uid('ri'), productId: p.id, optionId: o.id, label: `${p.category || p.name} · ${optionName(o)}`, price: o.price, qty: 1 }] })
    if (errors.items) setErrors((e) => ({ ...e, items: null }))
    setDialog(null)
  }

  // 원본 정보 변경 확인
  const keepSource = () => {
    const { option } = dialog.change
    patch('docs', doc.id, { keepPrices: { ...(doc.keepPrices || {}), [option.id]: Number(option.price) } })
    setDialog(null)
  }
  const fixSource = () => {
    const { option } = dialog.change
    const fixItems = (r) => ({ ...r, items: (r.items || []).map((it) => (it.optionId === option.id ? { ...it, price: option.price } : it)) })
    const rw = draftRef.current.steps.rewards || {}
    const next = { ...fixItems(rw), extras: (rw.extras || []).map(fixItems) }
    draftRef.current = { ...draftRef.current, steps: { ...draftRef.current.steps, rewards: next } }
    setDraft(draftRef.current)
    setDialog(null)
    const ri = steps.findIndex((s) => s.key === 'rewards')
    toast('바뀐 제품 정보를 문서에 반영했어요. 내용을 확인해 주세요.')
    if (ri >= 0) moveTo(ri)
    else persist()
  }

  // 구성·제품 변경
  const saveConfig = ({ productIds, kind }) => {
    const picked = allProducts.filter((p) => productIds.includes(p.id))
    const changed = kind !== doc.kind
    persist({ productIds, kind, facts: factsOf(picked), ...(changed ? { step: 1 } : {}) })
    setDialog(null)
    toast('문서 구성을 저장했어요.')
    if (changed) go(`/docs/${doc.id}/edit/1`)
  }

  const facts = step.facts ? doc.facts || factsOf(docProducts) : null
  const code = stepCode(step)
  const saveText =
    save === 'saving' ? '저장 중…' : save === 'ai' ? 'AI 수정안 반영됨 · 저장 전' : save === 'error' ? '저장하지 못했어요.' : save === 'dirty' ? '변경 내용 저장 중…' : '변경 내용 저장됨'
  const done = stepDone(view, step.key)
  const last = idx === steps.length - 1
  const nextLabel = last ? '검토하기' : !step.required && !done ? '건너뛰고 다음' : '다음 단계'
  const toReview = () => {
    persist()
    go(`/docs/${doc.id}/review`)
  }
  const image = imageId ? draft.images.find((x) => x.id === imageId) : null
  const imgIdx = image ? draft.images.indexOf(image) : -1
  const photosSmall = step.key === 'photos'

  function renderField(f) {
    if (f.type === 'images')
      return (
        <Images
          key={f.key}
          images={draft.images}
          selId={selIdx >= 0 ? selId : null}
          onSelect={setSelId}
          onAdd={addImages}
          onEdit={openImage}
          onExclude={exclude}
          error={errors.images}
        />
      )
    if (f.type === 'table')
      return (
        <div key={f.key} className="ed-stack16">
          <TableField field={f} value={value[f.key]} onChange={(v) => setField(f.key, v)} />
          {step.key === 'finance' && f.key === 'costs' && <FinanceSummary value={value} />}
        </div>
      )
    if (f.type === 'text' || f.type === 'textarea')
      return (
        <TextField
          key={f.key}
          field={f}
          small={photosSmall}
          label={labelOf(f, optionalStep)}
          value={value[f.key]}
          error={errors[f.key]}
          onChange={(v) => setField(f.key, v)}
        />
      )
    return null
  }

  return (
    <AppShell
      nav="docs"
      width="full"
      head={false}
      className="ed-main"
      aside={<AiPanel step={step} code={code} messages={stepMsgs} busy={busy === step.key} onSend={ask} onCompare={() => setDialog({ type: 'compare' })} onTask={aiTask} onRetry={(m) => ask(m.request, { retry: true })} />}
    >
      <div className="ed-col">
        <header className="ed-head">
          <div className="ed-head__top">
            <div className="ed-head__id">
              <h1 className="t-30b">{doc.title}</h1>
              <p className="t-14r">{docSubtitle(doc, project)}</p>
            </div>
            <Button
              onClick={() => {
                persist()
                go('/docs')
                toast('문서 정보를 저장했어요.')
              }}
            >
              문서 관리
            </Button>
            <Button onClick={() => setDialog({ type: 'config' })}>{isFunding(doc.kind) ? '구성·제품 변경' : '참고 제품'}</Button>
            <Button variant="primary" onClick={toReview}>
              검토하기
            </Button>
          </div>
          <div className="ed-head__save">
            <span className="t-14r" role="status">
              {saveText}
            </span>
            <span className="t-14r">
              {prog.label} {prog.n}/{prog.total}
            </span>
          </div>
          <nav className="ed-tabs" aria-label="문서 단계">
            {steps.map((s, i) => (
              <button key={s.key} type="button" className={`ed-tab ${i === idx ? 'is-on' : ''}`} aria-current={i === idx ? 'step' : undefined} onClick={() => i !== idx && moveTo(i)}>
                {tabLabel(s, i)}
              </button>
            ))}
          </nav>
          <div className="ed-progress" role="progressbar" aria-label={prog.label} aria-valuemin={0} aria-valuemax={prog.total} aria-valuenow={prog.n}>
            <span style={{ width: `${(prog.n / prog.total) * 100}%` }} />
          </div>
        </header>

        <div className="ed-scroll" ref={scroll}>
          <section className={`ed-section ${photosSmall ? 'ed-section--photos' : ''}`} aria-labelledby="ed-step-title">
            <h2 id="ed-step-title" className={photosSmall ? 't-20s' : step.title?.startsWith('B') ? 't-18s' : 't-20s'}>
              {step.title || step.label}
            </h2>
            {step.desc && <p className={photosSmall ? 't-14r' : 't-16r'}>{step.desc}</p>}
            {facts && (
              <div className="ed-facts">
                <p className="t-18s">{facts.title}</p>
                <p className="t-16r">{facts.line}</p>
              </div>
            )}
            {save === 'error' && (
              <Notice tone="error" title="저장하지 못했어요." action={<Button onClick={saveStep}>다시 시도</Button>}>
                잠시 후 다시 시도해 주세요. 입력한 내용은 이 화면에 남아 있어요.
              </Notice>
            )}
            {step.key === 'rewards' ? (
              <>
                <RewardBlock reward={reward} errors={errors} onChange={(r) => setReward(0, r)} onAddItem={() => setDialog({ type: 'add', reward: 0 })} />
                {extras.map((x, i) => (
                  <RewardBlock
                    key={x.id}
                    reward={x}
                    onChange={(r) => setReward(i + 1, r)}
                    onAddItem={() => setDialog({ type: 'add', reward: i + 1 })}
                    onRemove={() => removeReward(i + 1)}
                  />
                ))}
                <div>
                  <Button onClick={addReward}>리워드 추가</Button>
                </div>
              </>
            ) : (
              (step.fields || []).map(renderField)
            )}
            {step.tasks && (
              <div>
                <Button onClick={shippingTasks}>확인할 일을 할 일로 정리</Button>
              </div>
            )}
            {step.source && <p className="t-14r">{step.source}</p>}
            <div className="ed-actions">
              <span className="t-14r">{doc.review?.[step.key] ? '직접 확인 완료' : '직접 검토 필요'}</span>
              <Button regular={photosSmall} loading={save === 'saving'} onClick={saveStep}>
                항목 저장
              </Button>
              <Button regular={photosSmall} onClick={askHelp} disabled={!!busy}>
                AI 도움
              </Button>
            </div>
          </section>
        </div>

        <footer className="ed-foot">
          <Button className="ed-foot__prev" disabled={idx === 0} onClick={() => moveTo(idx - 1)}>
            이전
          </Button>
          <p className="ed-foot__text t-14r c-secondary">
            현재 {step.label} · {idx + 1}/{steps.length}
            <span aria-hidden>{'   /   '}</span>
            {prog.label} {prog.n}/{prog.total}
          </p>
          <Button variant="primary" className="ed-foot__next" onClick={() => (last ? toReview() : moveTo(idx + 1))}>
            {nextLabel}
          </Button>
        </footer>
      </div>

      {dialog?.type === 'compare' && target && (
        <CompareDialog
          code={code || step.label}
          intro={step.key === 'intro'}
          before={typeof value[target.key] === 'string' ? value[target.key].trim() : ''}
          after={proposal ?? proposalFor(step, target, value[target.key])}
          onClose={() => setDialog(null)}
          onApply={() => applyAi(proposal ?? proposalFor(step, target, value[target.key]))}
        />
      )}
      {dialog?.type === 'source' && <SourceChangeDialog change={dialog.change} onClose={() => setDialog(null)} onKeep={keepSource} onFix={fixSource} />}
      {dialog?.type === 'add' && (
        <AddItemDialog products={docProducts.filter((p) => p.status === 'registered')} onClose={() => setDialog(null)} onPick={pickItem} />
      )}
      {dialog?.type === 'config' && <ConfigDialog doc={doc} products={scopeProducts} onClose={() => setDialog(null)} onSave={saveConfig} />}
      {imageId && image && (
        <ImageEditor
          image={image}
          subtitle={`${imageRole(imgIdx)} · ${docProducts[0]?.name || doc.title}`}
          onClose={() => go(`/docs/${doc.id}/edit/${photoIdx + 1}`)}
          onApply={(e) => {
            patch('docs', doc.id, { images: draft.images.map((x) => (x.id === image.id ? { ...x, edit: e } : x)) })
            toast('편집본을 적용했어요.')
            go(`/docs/${doc.id}/edit/${photoIdx + 1}`)
          }}
        />
      )}
      {imageId && !image && <MissingImage onBack={() => replace(`/docs/${doc.id}/edit/${photoIdx + 1}`)} />}
    </AppShell>
  )
}

function MissingImage({ onBack }) {
  useEffect(() => {
    toast('편집할 이미지를 찾을 수 없어요.', { tone: 'error' })
    onBack()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return null
}
