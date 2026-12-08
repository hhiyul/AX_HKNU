// 프로젝트 만들기(BR-02 QA 수정본, BR-02A·02B·02F)와 수정(BR-02E, 02E-A, 02E-P, 연결 제품 BR-02P, 나가기 확인 BR-02X)
import { useEffect, useId, useState } from 'react'
import { Check } from 'lucide-react'
import { go, replace } from '../../lib/router.js'
import { add, alive, patch, selectProject, simulate, useCurrent, useStore } from '../../data/store.js'
import { AppShell } from '../../ui/Shell.jsx'
import { Button } from '../../ui/kit.jsx'
import { toast } from '../../ui/overlay.jsx'
import { Choices, Dialog, MiniShell, TextField, temp, toggle } from './parts.jsx'
import './start.css'
import { settle } from '../../data/sync.js'

const PURPOSES = ['펀딩', 'SNS 홍보', '전시']
const RESULTS = ['상세페이지', 'SNS 글', '사업계획서', '일정']
const EMPTY = { name: '', outputs: [], customOn: false, custom: '', goal: '', description: '', targetDate: '', results: [], productIds: [] }

function fromProject(p) {
  const custom = (p.outputs || []).filter((o) => !PURPOSES.includes(o))
  return {
    name: p.name || '',
    outputs: (p.outputs || []).filter((o) => PURPOSES.includes(o)),
    customOn: custom.length > 0,
    custom: custom.join(', '),
    goal: p.goal || '',
    description: p.description || '',
    targetDate: p.targetDate || '',
    results: p.results || [],
    productIds: p.productIds || [],
  }
}

function toProject(d) {
  return {
    name: d.name.trim(),
    outputs: [...d.outputs, ...(d.customOn && d.custom.trim() ? [d.custom.trim()] : [])],
    goal: d.goal.trim(),
    description: d.description.trim(),
    targetDate: d.targetDate || null,
    results: d.results,
    productIds: d.productIds,
  }
}

function validate(d) {
  return {
    name: !d.name.trim() && '프로젝트명을 입력해 주세요.',
    custom: d.customOn && !d.custom.trim() && '직접 입력한 작업을 적어 주세요.',
    goal: !d.goal.trim() && '목표를 입력해 주세요.',
  }
}

// 비어 있으면 '날짜 미정'을 보여 주고, 누르면 날짜 고르기로 바뀐다
function DateField({ value, onChange, hint }) {
  const id = useId()
  const [focus, setFocus] = useState(false)
  return (
    <div className="st-field st-field--date">
      <label htmlFor={id}>목표일</label>
      <input
        id={id}
        className="hf-input"
        type={focus || value ? 'date' : 'text'}
        placeholder="날짜 미정"
        value={value}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={`${id}-h`}
      />
      <p id={`${id}-h`} className="st-hint">
        {hint}
      </p>
    </div>
  )
}

function ProjectFields({ d, set, err, brand, products, onPickProducts, edit }) {
  const linked = products.filter((p) => d.productIds.includes(p.id))
  return (
    <div className="st-fields st-fields--24">
      <section className="st-inherit" aria-label="연결된 브랜드">
        <p className="t-16s">연결된 브랜드 · 공통 정보</p>
        <p className="t-18s">{brand?.name}</p>
        {brand?.intro && <p className="t-16r">{brand.intro}</p>}
        <p className="t-14r c-secondary">저장한 브랜드 소개·말투·자산을 참고해요. 이번 프로젝트에서 다시 입력하지 않아도 돼요.</p>
      </section>
      <TextField label="프로젝트명(필수)" required placeholder="예: 칠보 팔찌 컬렉션" value={d.name} onChange={(e) => set({ name: e.target.value })} error={err.name || undefined} />
      <div className="st-group st-group--8">
        <div className="st-field">
          <span className="st-field__label" id="st-purpose">
            이번에 하려는 작업
          </span>
          <div className="st-choices" role="group" aria-labelledby="st-purpose">
            {PURPOSES.map((o) => (
              <button key={o} type="button" className="st-choice" aria-pressed={d.outputs.includes(o)} onClick={() => set({ outputs: toggle(d.outputs, o) })}>
                {o}
              </button>
            ))}
            <button type="button" className="st-choice" aria-pressed={d.customOn} onClick={() => set({ customOn: !d.customOn })}>
              직접 입력
            </button>
          </div>
          <p className="st-hint st-hint--dark">펀딩·SNS 등 필요한 작업을 함께 선택할 수 있어요.</p>
        </div>
        {d.customOn && (
          <TextField
            label="직접 입력한 작업(필수)"
            required
            placeholder="작업 내용을 입력하세요."
            value={d.custom}
            onChange={(e) => set({ custom: e.target.value })}
            error={err.custom || undefined}
            autoFocus={!d.custom}
          />
        )}
      </div>
      <TextField
        label="목표(필수)"
        required
        multiline
        placeholder="예: 칠보 팔찌의 첫 펀딩 공개와 SNS 홍보 콘텐츠 준비를 마칩니다."
        value={d.goal}
        onChange={(e) => set({ goal: e.target.value })}
        error={err.goal || undefined}
        hint="누구에게 무엇을 보여주거나 준비하려는지 적어주세요."
      />
      <TextField label="프로젝트 설명" multiline placeholder="추가 설명 입력" value={d.description} onChange={(e) => set({ description: e.target.value })} />
      <DateField value={d.targetDate} onChange={(v) => set({ targetDate: v })} hint={edit ? '날짜를 정하지 않았다면 비워 두세요.' : '미정이어도 프로젝트를 만들 수 있어요.'} />
      {edit && (
        <div className="st-group st-group--8">
          <p className="st-group__title">연결 제품</p>
          <p className="t-14r c-secondary">{linked.length ? `${linked.map((p) => p.name).join(' · ')} · 등록 완료 ${linked.length}개` : '연결한 제품이 없어요.'}</p>
          <Button onClick={onPickProducts}>연결 제품 변경</Button>
        </div>
      )}
      <div className="st-group">
        <p className="st-group__title" id="st-results">
          필요한 결과물
        </p>
        <Choices gap12 label="필요한 결과물" options={RESULTS} value={d.results} onToggle={(o) => set({ results: toggle(d.results, o) })} />
        <p className="t-14r c-secondary">선택한 결과물부터 준비해요. 다른 문서는 만든 뒤 필요할 때 추가할 수 있어요.</p>
      </div>
    </div>
  )
}

function ProjectPage({ title, sub, children, actions }) {
  return (
    <div className="st-proj">
      <header className="st-proj__head">
        <h1 className="t-30b">{title}</h1>
        <p>{sub}</p>
      </header>
      <div className="st-proj__body">{children}</div>
      <footer className="st-proj__foot">
        <div>{actions}</div>
      </footer>
    </div>
  )
}

function ProductDialog({ products, selected, onClose, onApply }) {
  const [ids, setIds] = useState(selected)
  return (
    <Dialog title="프로젝트에 연결할 제품을 선택하세요" onClose={onClose}>
      {products.length ? (
        <div className="st-pickrows">
          {products.map((p) => (
            <button key={p.id} type="button" className="st-pickrow" aria-pressed={ids.includes(p.id)} onClick={() => setIds(toggle(ids, p.id))}>
              <span>{p.name}</span>
              <Check size={20} aria-hidden />
            </button>
          ))}
        </div>
      ) : (
        <p className="st-dialog__text">등록을 마친 제품이 아직 없어요. 제품 관리에서 제품을 등록하면 여기에서 연결할 수 있어요.</p>
      )}
      <div className="st-dialog__actions">
        <Button onClick={onClose}>취소</Button>
        <Button variant="primary" onClick={() => onApply(ids)} disabled={!products.length}>
          선택한 제품 적용
        </Button>
      </div>
    </Dialog>
  )
}

export function ProjectNew() {
  const brands = useStore((s) => s.brands)
  const currentBrandId = useStore((s) => s.currentBrandId)
  const hasProjects = useStore((s) => alive(s.projects).length > 0)
  const brand = brands.find((b) => b.id === currentBrandId && !b.deletedAt) || brands.find((b) => !b.deletedAt) || null
  const [d, setD] = useState(() => ({ ...EMPTY, ...temp.get('project-new', {}) }))
  const [tried, setTried] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!brand) replace('/brand/new/1')
  }, [brand])
  if (!brand) return null

  const set = (changes) =>
    setD((o) => {
      const n = { ...o, ...changes }
      temp.set('project-new', n)
      return n
    })
  const err = tried ? validate(d) : {}

  const create = async () => {
    setTried(true)
    if (Object.values(validate(d)).some(Boolean)) {
      document.querySelector('.st-proj [aria-invalid="true"]')?.focus()
      return
    }
    setSaving(true)
    try {
      await simulate(600)
      const p = add('projects', { brandId: brand.id, ...toProject(d) })
      selectProject(p.id)
      temp.clear('project-new')
      await settle('프로젝트를 만들었어요.')
      go('/home')
    } catch (e) {
      setSaving(false)
      toast(e.message, { tone: 'error', action: '다시 시도', onAction: create })
    }
  }

  return (
    <MiniShell title={brand.name} sub={hasProjects ? '새 프로젝트 만들기' : '첫 프로젝트 만들기'}>
      <ProjectPage
        title="이번 작업의 목표를 정하고 시작해요"
        sub="프로젝트명과 목표부터 적어주세요. 제품·날짜·필요한 결과물은 나중에 바꿀 수 있어요."
        actions={
          <>
            <Button onClick={() => go('/brand/more/review')}>브랜드 공통 정보 보기</Button>
            <Button variant="primary" onClick={create} loading={saving} disabled={saving}>
              프로젝트 만들기
            </Button>
          </>
        }
      >
        <ProjectFields d={d} set={set} err={err} brand={brand} products={[]} />
      </ProjectPage>
    </MiniShell>
  )
}

export function ProjectEdit() {
  const { project, brand } = useCurrent()
  const allProducts = useStore((s) => s.products)
  const products = alive(allProducts).filter((p) => p.projectId === project?.id && p.status !== 'draft')
  const [d, setD] = useState(() => fromProject(project || {}))
  const [dirty, setDirty] = useState(false)
  const [tried, setTried] = useState(false)
  const [saving, setSaving] = useState(false)
  const [dialog, setDialog] = useState(null)

  if (!project) return null
  const set = (changes) => {
    setD((o) => ({ ...o, ...changes }))
    setDirty(true)
  }
  const err = tried ? validate(d) : {}

  const save = async () => {
    setTried(true)
    if (Object.values(validate(d)).some(Boolean)) {
      document.querySelector('.st-proj [aria-invalid="true"]')?.focus()
      return
    }
    setSaving(true)
    try {
      await simulate(600)
      patch('projects', project.id, toProject(d))
      await settle('프로젝트 정보를 저장했어요.')
      go('/home')
    } catch (e) {
      setSaving(false)
      toast(e.message, { tone: 'error', action: '다시 시도', onAction: save })
    }
  }

  return (
    <AppShell nav="home" width="full" head={false}>
      <ProjectPage
        title="프로젝트 정보를 수정하세요"
        sub="프로젝트명·작업 목적·목표·설명·목표일·필요한 결과물을 변경할 수 있어요."
        actions={
          <>
            <Button onClick={() => (dirty ? setDialog('leave') : go('/home'))}>취소</Button>
            <Button variant="primary" onClick={save} loading={saving} disabled={saving}>
              변경 사항 저장
            </Button>
          </>
        }
      >
        <ProjectFields d={d} set={set} err={err} brand={brand} products={products} onPickProducts={() => setDialog('products')} edit />
      </ProjectPage>
      {dialog === 'products' && (
        <ProductDialog
          products={products}
          selected={d.productIds}
          onClose={() => setDialog(null)}
          onApply={(ids) => {
            set({ productIds: ids })
            setDialog(null)
          }}
        />
      )}
      {dialog === 'leave' && (
        <Dialog width={720} label="저장하지 않고 나갈까요?" onClose={() => setDialog(null)}>
          <p className="st-dialog__big">저장하지 않고 나갈까요?</p>
          <p className="st-dialog__text">{'저장하지 않은 수정 내용만 취소해요.\n이전에 저장한 프로젝트 정보는 유지돼요.'}</p>
          <div className="st-dialog__actions">
            <Button onClick={() => setDialog(null)}>계속 수정</Button>
            <Button variant="primary" onClick={() => go('/home')}>
              나가기
            </Button>
          </div>
        </Dialog>
      )}
    </AppShell>
  )
}
