// 첫 제품 등록 3단계 (PRD-06 기본 정보 · PRD-07 옵션과 가격 · PRD-08 수량과 등록 확인 · PRD-09 필수 입력 안내 · PRD-08S 초안 저장 중)
import { useEffect, useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { AppShell, PageHead } from '../../ui/Shell.jsx'
import { Button, Field, IconButton, Input, TextArea, num, today } from '../../ui/kit.jsx'
import { toast } from '../../ui/overlay.jsx'
import ContextAiPanel from '../../ui/ContextAi.jsx'
import { add, patch, simulate, useCurrent, useStore } from '../../data/store.js'
import { go, replace } from '../../lib/router.js'
import { Footer, Photo, PhotoAddModal, StepBar, Summary, photoCaption } from './parts.jsx'
import { buildOptions, firstTodo, optionLabel, registerProduct, stepDone, toNum } from './model.js'
import './products.css'
import { settle } from '../../data/sync.js'

// 단계별 필수 항목: [키, 이름, 안내 문구]
const NEEDS = {
  1: [
    ['photos', '제품 사진', '제품 사진을 추가해주세요.'],
    ['name', '제품명', '제품명을 적어주세요.'],
    ['summary', '제작 의도', '제작 의도를 적어주세요.'],
    ['material', '소재', '소재를 적어주세요.'],
    ['process', '제작 과정', '제작 과정을 적어주세요.'],
  ],
  2: [
    ['cost', '기본 제작원가', '기본 제작원가를 적어주세요.'],
    ['price', '기본 판매가', '기본 판매가를 적어주세요.'],
    ['colors', '컬러', '컬러를 하나 이상 추가해주세요.'],
    ['sizes', '크기·규격', '크기·규격을 하나 이상 추가해주세요.'],
    ['optionPrices', '옵션별 가격', '모든 옵션의 제작원가와 판매가를 적어주세요.'],
  ],
  3: [
    ['baseDate', '기초 수량 기준일', '기초 수량 기준일을 선택해주세요.'],
    ['quantities', '옵션별 수량', '누적 판매량은 제작 수량보다 많을 수 없어요.'],
  ],
}

function missing(p, n) {
  const empty = (k) => {
    if (k === 'photos' || k === 'colors' || k === 'sizes') return !(p[k] || []).length
    if (k === 'cost' || k === 'price') return toNum(p[k]) <= 0
    if (k === 'optionPrices') return !(p.options || []).length || p.options.some((o) => toNum(o.cost) <= 0 || toNum(o.price) <= 0)
    if (k === 'quantities') return (p.options || []).some((o) => toNum(o.baseSold) > toNum(o.baseMade))
    return !String(p[k] || '').trim()
  }
  return NEEDS[n].filter(([k]) => empty(k))
}

const BLANK = { name: '', summary: '', material: '', process: '', photos: [], colors: [], sizes: [], options: [], cost: '', price: '', priceBasis: 'actual', memo: '' }

// 금액 입력: 입력 중에는 숫자만, 벗어나면 '12,000원'
export function WonInput({ value, onChange, className = '', ...rest }) {
  const [focus, setFocus] = useState(false)
  const n = toNum(value)
  const shown = value === '' || value === null || value === undefined ? '' : focus ? String(n) : `${n.toLocaleString('ko-KR')}원`
  return (
    <Input
      {...rest}
      className={className}
      inputMode="numeric"
      value={shown}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      onChange={(e) => {
        const raw = e.target.value.replace(/[^\d]/g, '')
        onChange(raw === '' ? '' : Number(raw))
      }}
    />
  )
}

export function NumInput({ value, onChange, className = '', ...rest }) {
  return (
    <Input
      {...rest}
      className={className}
      inputMode="numeric"
      value={value === '' || value === undefined || value === null ? '' : String(value)}
      onChange={(e) => {
        const raw = e.target.value.replace(/[^\d]/g, '')
        onChange(raw === '' ? '' : Number(raw))
      }}
    />
  )
}

export default function Register({ params, query }) {
  const step = Math.min(3, Math.max(1, Number(params.step) || 1))
  const { project } = useCurrent()
  const [draftId, setDraftId] = useState(query.draft || null)
  const stored = useStore((s) => (draftId ? (s.products || []).find((p) => p.id === draftId) : null))
  const [shown, setShown] = useState(false)
  const [saving, setSaving] = useState(false)
  const done = stored?.status === 'registered'
  useEffect(() => {
    if (done && !saving) replace(`/products/${draftId}`)
  }, [done, saving, draftId])

  if (!project) return null
  if (draftId && !stored)
    return (
      <AppShell nav="products" title="작성 중인 제품을 찾을 수 없어요" subtitle="휴지통으로 옮겼거나 이미 등록한 제품일 수 있어요.">
        <div>
          <Button onClick={() => go('/products')}>제품 목록으로</Button>
        </div>
      </AppShell>
    )
  if (done && !saving) return null
  const p = stored || { ...BLANK, baseDate: today() }

  // 입력하면 바로 작성 중인 제품으로 보관한다
  const set = (changes) => {
    if (draftId) {
      patch('products', draftId, changes)
      return draftId
    }
    const created = add('products', { ...BLANK, baseDate: today(), ...changes, projectId: project.id, status: 'draft', step })
    setDraftId(created.id)
    // 화면을 다시 그리지 않고 주소에 초안 id 만 남긴다
    window.history.replaceState(null, '', `#/products/new/${step}?draft=${created.id}`)
    return created.id
  }

  const miss = missing(p, step)
  const showErr = shown && miss.length > 0
  const errOf = (k) => (showErr ? miss.find((m) => m[0] === k) : null)
  const errText = (k) => {
    const m = errOf(k)
    return m ? `입력 필요 · ${m[2]}` : undefined
  }

  const goStep = async (n) => {
    if (n > step && miss.length) {
      setShown(true)
      return
    }
    setSaving(true)
    const id = set({ step: Math.max(p.step || 1, n) })
    await simulate(350).catch(() => {})
    setSaving(false)
    setShown(false)
    go(`/products/new/${n}?draft=${id}`)
  }

  const finish = async () => {
    if (miss.length) return setShown(true)
    if (!stepDone(p, 1) || !stepDone(p, 2)) {
      toast('앞 단계에 입력할 정보가 남아 있어요.', { tone: 'error' })
      return go(`/products/new/${firstTodo(p)}?draft=${draftId}`)
    }
    setSaving(true)
    try {
      await simulate(700)
      registerProduct(draftId)
      await settle(`${p.name}을 등록했어요.`)
      go(`/chat?product=${draftId}`)
    } catch (e) {
      setSaving(false)
      toast(e.message, { tone: 'error', action: '다시 시도', onAction: finish })
    }
  }

  const titles = {
    1: ['제품의 기본 정보를 기록하세요', showErr ? `${project.name} · 입력할 항목을 확인해주세요.` : `${project.name} · 내용을 입력하면 작성 중인 제품으로 보관해요.`],
    2: ['컬러·크기별 옵션과 가격을 정리하세요', `${p.name || '새 제품'} · 기본 금액을 적용하고 필요한 옵션만 수정할 수 있어요.`],
    3: ['제작 수량과 판매량을 확인하세요', `${p.name || '새 제품'} · 실제 제작 수량과 현재까지 판매한 수량을 입력해주세요.`],
  }
  const footText = showErr ? `입력 필요 · ${miss.map((m) => m[1]).join('·')}` : draftId ? '작성 중 · 내용 저장됨' : ''

  return (
    <AppShell
      nav="products"
      head={
        <PageHead title={titles[step][0]} subtitle={titles[step][1]}>
          <StepBar product={stored} current={step} onGo={goStep} />
        </PageHead>
      }
    >
      <div className="prd-page">
        {step === 1 && <StepBasic p={p} set={set} errText={errText} />}
        {step === 2 && <StepOptions p={p} set={set} errText={errText} />}
        {step === 3 && <StepQuantity p={p} set={set} errText={errText} />}

        {step === 1 && (
          <div className="prd-box">
            <p className="prd-box__title">제품 등록</p>
            <hr className="prd-divider" />
            {showErr && <p className="prd-text">작성 중 · 내용 저장됨</p>}
            <p className="prd-text-16">중간에 나가도 프로젝트 홈에서 이어서 입력할 수 있어요.</p>
          </div>
        )}
        {showErr && (
          <div className="prd-validation" role="alert">
            <strong>입력할 정보가 남아 있어요.</strong>
            <p>{miss.map((m) => m[1]).join(' · ')}</p>
            <span className="prd-note">입력을 마치면 {step === 3 ? '등록할 수 있어요.' : '다음 단계로 이동할 수 있어요.'}</span>
          </div>
        )}
      </div>

      <Footer text={step === 3 && !showErr ? undefined : footText} error={false}>
        {step === 3 && !showErr && <span style={{ flex: 1 }} />}
        <Button onClick={() => go('/home')}>나가기</Button>
        {step > 1 && <Button onClick={() => goStep(step - 1)}>이전: {step === 2 ? '기본 정보' : '옵션·가격'}</Button>}
        {step < 3 ? (
          <Button variant="primary" className={showErr ? 'prd-btn-off' : ''} aria-disabled={showErr || undefined} loading={saving} onClick={() => goStep(step + 1)}>
            {saving ? '초안 저장 중' : `다음: ${step === 1 ? '옵션·가격' : '수량·확인'}`}
          </Button>
        ) : (
          <Button variant="primary" className={showErr ? 'prd-btn-off' : ''} aria-disabled={showErr || undefined} loading={saving} onClick={finish}>
            {saving ? '초안 저장 중' : '등록하고 AI로 이어가기'}
          </Button>
        )}
      </Footer>
    </AppShell>
  )
}

function StepBasic({ p, set, errText }) {
  const [adding, setAdding] = useState(false)
  const [ai, setAi] = useState(false)
  const photos = p.photos || []
  const photoErr = errText('photos')
  return (
    <div className="prd-stack">
      <div className="prd-stack--16 prd-stack">
        <p className="hf-label">
          제품 사진<span className="hf-req">필수</span>
        </p>
        <div className="prd-photos">
          {(photos.length ? photos : [null, null]).map((src, i) => (
            <div key={i} className="prd-photo-item">
              <Photo src={src} alt={`${p.name || '제품'} ${photoCaption(i)}`} />
              <span>{photoCaption(i)}</span>
              {src && (
                <IconButton
                  className="prd-photo-item__remove"
                  label={`${photoCaption(i)} 빼기`}
                  icon={X}
                  onClick={() => set({ photos: photos.filter((_, j) => j !== i) })}
                />
              )}
            </div>
          ))}
        </div>
        <div>
          <Button icon={ImagePlus} onClick={() => setAdding(true)}>
            사진 추가
          </Button>
        </div>
        {photoErr && <p className="hf-error">{photoErr}</p>}
      </div>

      <Field label="제품명" required error={errText('name')}>
        {({ id, invalid }) => (
          <Input id={id} className="prd-input" invalid={invalid} value={p.name} onChange={(e) => set({ name: e.target.value })} placeholder="제품명을 입력하세요." />
        )}
      </Field>
      <Field label="제작 의도" required error={errText('summary')}>
        {({ id, invalid }) => (
          <TextArea id={id} className="prd-input" invalid={invalid} value={p.summary} onChange={(e) => set({ summary: e.target.value })} placeholder="제작 의도를 입력하세요." />
        )}
      </Field>
      <div>
        <Button variant="quiet" onClick={() => setAi(true)}>
          이 항목 AI 도움
        </Button>
      </div>
      <Field label="소재" required error={errText('material')}>
        {({ id, invalid }) => (
          <Input id={id} className="prd-input" invalid={invalid} value={p.material} onChange={(e) => set({ material: e.target.value })} placeholder="소재를 입력하세요." />
        )}
      </Field>
      <Field label="제작 과정" required error={errText('process')} hint="순서대로 정리하면 제작 계획에 활용할 수 있어요.">
        {({ id, invalid }) => (
          <TextArea id={id} className="prd-input" invalid={invalid} value={p.process} onChange={(e) => set({ process: e.target.value })} placeholder="제작 과정을 입력하세요." />
        )}
      </Field>

      {adding && <PhotoAddModal count={photos.length} onClose={() => setAdding(false)} onAdd={(urls) => set({ photos: [...photos, ...urls] })} />}
      <ContextAiPanel
        open={ai}
        onClose={() => setAi(false)}
        kind="product"
        title="제작 의도 다듬기"
        field="제작 의도"
        original={p.summary}
        projectId={p.projectId}
        context={[
          { label: '제품 이름', value: p.name },
          { label: '소재', value: p.material },
          { label: '제작 과정', value: p.process },
        ]}
        onApply={(text) => {
          set({ summary: text })
          setAi(false)
        }}
      />
    </div>
  )
}

function ValueAdder({ label, placeholder, values, onAdd, onRemove, error }) {
  const [text, setText] = useState('')
  const submit = () => {
    const v = text.trim()
    if (!v) return
    if (values.includes(v)) return toast(`이미 추가한 ${label}예요.`, { tone: 'error' })
    onAdd(v)
    setText('')
  }
  return (
    <div className="prd-dim">
      <p className="hf-label">
        {label}
        <span className="hf-req">필수</span>
      </p>
      <div className="prd-vals">
        {values.map((v) => (
          <span key={v} className="prd-val">
            {v}
            <IconButton label={`${v} 빼기`} icon={X} size={24} onClick={() => onRemove(v)} />
          </span>
        ))}
        {!values.length && <span className="prd-hint-muted">아직 추가한 {label}가 없어요.</span>}
      </div>
      <div className="prd-add-val">
        <Input
          className="prd-input-48"
          aria-label={placeholder}
          aria-invalid={!!error || undefined}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
              e.preventDefault()
              submit()
            }
          }}
          placeholder={placeholder}
        />
        <Button onClick={submit}>{label} 추가</Button>
      </div>
      {error && <p className="hf-error">{error}</p>}
    </div>
  )
}

function StepOptions({ p, set, errText }) {
  const colors = p.colors || []
  const sizes = p.sizes || []
  const options = p.options || []
  const withValues = (changes) => {
    const next = { ...p, ...changes }
    set({ ...changes, options: buildOptions(next) })
  }
  // 기본 금액을 바꾸면 개별 금액이 아닌 옵션도 같이 바뀐다
  const setBase = (k, v) => set({ [k]: v, options: options.map((o) => (o.custom ? o : { ...o, [k]: v })) })
  const setOpt = (id, k, v) =>
    set({
      options: options.map((o) => {
        if (o.id !== id) return o
        const n = { ...o, [k]: v }
        return { ...n, custom: toNum(n.cost) !== toNum(p.cost) || toNum(n.price) !== toNum(p.price) }
      }),
    })
  const optErr = errText('optionPrices')

  return (
    <>
      <section className="prd-section">
        <h2 className="prd-section__title">기본 가격</h2>
        <div className="prd-fields3" style={{ alignItems: 'start' }}>
          <Field label="기본 제작원가" required error={errText('cost')}>
            {({ id, invalid }) => <WonInput id={id} className="prd-input" invalid={invalid} value={p.cost} onChange={(v) => setBase('cost', v)} placeholder="예: 12,000원" />}
          </Field>
          <Field label="기본 판매가" required error={errText('price')}>
            {({ id, invalid }) => <WonInput id={id} className="prd-input" invalid={invalid} value={p.price} onChange={(v) => setBase('price', v)} placeholder="예: 30,000원" />}
          </Field>
          <div className="hf-field">
            <p className="hf-label">
              가격 정보 기준<span className="hf-req">필수</span>
            </p>
            <div className="prd-choice" role="group" aria-label="가격 정보 기준">
              <Button selected={p.priceBasis !== 'expected'} onClick={() => set({ priceBasis: 'actual' })}>
                실제 기록
              </Button>
              <Button selected={p.priceBasis === 'expected'} onClick={() => set({ priceBasis: 'expected' })}>
                예상값
              </Button>
            </div>
            <p className="prd-note">제작 전이라면 예상 가격으로 기록할 수 있어요.</p>
          </div>
        </div>
      </section>

      <section className="prd-section">
        <h2 className="prd-section__title">옵션 구성</h2>
        <div className="prd-dims">
          <ValueAdder
            label="컬러"
            placeholder="컬러 이름 입력"
            values={colors}
            error={errText('colors')}
            onAdd={(v) => withValues({ colors: [...colors, v] })}
            onRemove={(v) => withValues({ colors: colors.filter((x) => x !== v) })}
          />
          <ValueAdder
            label="크기·규격"
            placeholder="규격명·치수 입력"
            values={sizes}
            error={errText('sizes')}
            onAdd={(v) => withValues({ sizes: [...sizes, v] })}
            onRemove={(v) => withValues({ sizes: sizes.filter((x) => x !== v) })}
          />
        </div>
        <p className="prd-text" style={{ lineHeight: '22px' }}>
          {options.length
            ? `컬러 ${colors.length}개 × 크기 ${sizes.length}개 = 옵션 ${options.length}개 · 아래에서 조합과 가격을 확인하세요.`
            : '컬러와 크기·규격을 하나씩 이상 추가하면 옵션 조합이 만들어져요.'}
        </p>
        <p className="prd-text">값을 추가하면 조합이 생성됩니다. 제작·판매 이력이 있는 옵션은 삭제 대신 사용 중지로 관리합니다.</p>
      </section>

      <section className="prd-section">
        <h2 className="prd-section__title">옵션별 가격</h2>
        <div className="prd-otable">
          <div className="prd-orow prd-orow--head">
            <span className="prd-o-name">옵션</span>
            <span className="prd-o-255">
              제작원가<span className="hf-req">필수</span>
            </span>
            <span className="prd-o-255">
              판매가<span className="hf-req">필수</span>
            </span>
            <span className="prd-o-168" style={{ fontWeight: 500 }}>
              금액 기준
            </span>
          </div>
          {options.map((o) => (
            <div key={o.id} className="prd-orow">
              <span className="prd-o-name">{optionLabel(o)}</span>
              <span className="prd-o-255">
                <WonInput
                  className="prd-input-48"
                  aria-label={`${optionLabel(o)} 제작원가`}
                  invalid={!!optErr && toNum(o.cost) <= 0}
                  value={o.cost}
                  onChange={(v) => setOpt(o.id, 'cost', v)}
                />
              </span>
              <span className="prd-o-255">
                <WonInput
                  className="prd-input-48"
                  aria-label={`${optionLabel(o)} 판매가`}
                  invalid={!!optErr && toNum(o.price) <= 0}
                  value={o.price}
                  onChange={(v) => setOpt(o.id, 'price', v)}
                />
              </span>
              <span className="prd-o-168">{o.custom ? '개별 금액' : '기본 금액 적용'}</span>
            </div>
          ))}
          {!options.length && (
            <div className="prd-orow">
              <span className="prd-c2">옵션 조합이 아직 없어요.</span>
            </div>
          )}
        </div>
        {optErr && <p className="hf-error">{optErr}</p>}
        <p className="prd-text">옵션의 금액을 수정해도 다른 옵션의 금액은 유지돼요.</p>
      </section>
    </>
  )
}

function StepQuantity({ p, set, errText }) {
  const options = p.options || []
  const made = options.reduce((a, o) => a + toNum(o.baseMade), 0)
  const sold = options.reduce((a, o) => a + toNum(o.baseSold), 0)
  const setOpt = (id, k, v) => set({ options: options.map((o) => (o.id === id ? { ...o, [k]: v } : o)) })
  const qErr = errText('quantities')
  const ready = stepDone(p, 1) && stepDone(p, 2) && stepDone(p, 3)
  return (
    <>
      <div className="prd-two prd-two--16" style={{ alignItems: 'center' }}>
        <Field label="기초 수량 기준일" required error={errText('baseDate')}>
          {({ id, invalid }) => (
            <Input id={id} type="date" className="prd-input" style={{ width: 400, maxWidth: '100%' }} invalid={invalid} max={today()} value={p.baseDate || ''} onChange={(e) => set({ baseDate: e.target.value })} />
          )}
        </Field>
        <p className="prd-text prd-pre">{'이미 보유한 수량과 기존 누적 판매량을 등록합니다.\n일자가 없는 기존 판매량은 오늘 판매량과 새 정산에 다시 반영하지 않습니다.'}</p>
      </div>

      <div className="prd-metrics">
        <Summary title={`제작 수량 ${num(made)}개`} sub="실제로 제작한 수량" />
        <Summary title={`누적 판매량 ${num(sold)}개`} sub="현재까지 판매한 수량" />
        <Summary title={`현재 재고 ${num(made - sold)}개`} sub={`제작 수량 ${num(made)} − 누적 판매량 ${num(sold)}`} />
      </div>

      <section className="prd-section">
        <h2 className="prd-section__title">옵션별 수량</h2>
        <div className="prd-otable">
          <div className="prd-orow prd-orow--head">
            <span className="prd-o-200">옵션</span>
            <span className="prd-o-196">제작 수량</span>
            <span className="prd-o-196">누적 판매량</span>
            <span className="prd-o-196">현재 재고</span>
            <span className="prd-o-196">보충 기준</span>
          </div>
          {options.map((o) => {
            const bad = toNum(o.baseSold) > toNum(o.baseMade)
            return (
              <div key={o.id} className="prd-orow">
                <span className="prd-o-200">{optionLabel(o)}</span>
                <span className="prd-o-196">
                  <NumInput className="prd-input-48 prd-input-num" aria-label={`${optionLabel(o)} 제작 수량`} value={o.baseMade} onChange={(v) => setOpt(o.id, 'baseMade', v)} />
                </span>
                <span className="prd-o-196">
                  <NumInput
                    className="prd-input-48 prd-input-num"
                    aria-label={`${optionLabel(o)} 누적 판매량`}
                    invalid={!!qErr && bad}
                    value={o.baseSold}
                    onChange={(v) => setOpt(o.id, 'baseSold', v)}
                  />
                </span>
                <span className={`prd-o-196 prd-o-val ${bad ? 'prd-low' : ''}`}>{num(toNum(o.baseMade) - toNum(o.baseSold))}</span>
                <span className="prd-o-196">
                  <NumInput className="prd-input-48 prd-input-num" aria-label={`${optionLabel(o)} 보충 기준`} value={o.min} onChange={(v) => setOpt(o.id, 'min', v)} />
                </span>
              </div>
            )
          })}
          {!options.length && (
            <div className="prd-orow">
              <span className="prd-c2">옵션·가격 단계에서 옵션을 먼저 만들어주세요.</span>
            </div>
          )}
        </div>
        {qErr && <p className="hf-error">{qErr}</p>}
        <p className="prd-text">현재 재고는 제작 수량과 누적 판매량을 기준으로 계산해요. 반품·불량 등은 제품 정보의 재고 조정에서 기록해요.</p>
        <p className="prd-text">보충 기준은 재고가 줄었을 때 확인할 기준이에요. 오늘 판매량은 날짜별 판매 기록으로 집계해요.</p>
      </section>

      <div className="prd-box">
        <div className="prd-row-actions">
          <p className="prd-box__title prd-box__title--18" style={{ flex: 1 }}>
            등록할 정보 확인
          </p>
          <span className="prd-text">{ready ? '필수 정보 입력 완료' : '입력할 정보가 남아 있어요'}</span>
        </div>
        <p className="prd-text-16 prd-pre">
          {`사진 ${(p.photos || []).length}장 · 제작 의도·소재·제작 과정 ${stepDone(p, 1) ? '입력 완료' : '입력 필요'}\n등록한 컬러·크기 옵션 · 원가·판매가·수량 ${stepDone(p, 2) && stepDone(p, 3) ? '입력 완료' : '입력 필요'}`}
        </p>
        <p className="prd-text">등록 후 AI에서 제품을 확인하고 다음 작업을 선택할 수 있어요.</p>
      </div>
    </>
  )
}
