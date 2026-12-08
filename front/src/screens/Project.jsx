// BR-02 프로젝트 만들기 · BR-02A/B 직접 입력 · BR-02E 프로젝트 정보 수정 · BR-02P 연결 제품 선택 · BR-02X 수정 취소 확인
// 연결 제품 선택은 화면 안에서만 기억한다(프로젝트에 제품 연결을 따로 저장하는 API가 없다).
import { useEffect, useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, ChipGroup, FormField, Icon, Modal, ModalHead } from '../components/ui.jsx'
import { useSession } from '../lib/session.jsx'
import { createProject, updateProject } from '../api/workspace.js'
import { listProducts } from '../api/products.js'
import { DIRECT, useDirectChoices } from './directChoices.js'
import '../styles/start.css'

const PURPOSES = ['펀딩', 'SNS 홍보', '전시']
const RESULTS = ['상세페이지', 'SNS 글', '사업계획서', '일정']
const METHODS = [
  ['직접 작성', '제품 정보와 문서 폼에 아는 내용부터 적고 저장해요.'],
  ['질문 받으며 정리', 'AI 도움에서 필요한 질문을 받고, 제안한 내용은 확인 후 적용해요.'],
  ['기존 자료에서 시작', '이미 저장한 제품·사진·메모를 확인하고 문서에 활용해요.'],
]

/* 프로젝트 응답 → 입력값 */
const fromProject = (p) => ({
  name: p?.name || '',
  goal: p?.goal || '',
  desc: p?.description || '',
  due: p?.target_date || '',
  results: p?.deliverables || [],
})

function InheritedBrand({ brand }) {
  return (
    <div className="proj-brand">
      <p className="t-16sb">연결된 브랜드 · 공통 정보</p>
      <p className="t-18sb">{brand?.name || '연결한 브랜드 없음'}</p>
      {brand?.description && <p className="t-16r">{brand.description}</p>}
      <p className="t-14r c-secondary">
        {brand
          ? '저장한 브랜드 소개·말투·자산을 참고해요. 이번 프로젝트에서 다시 입력하지 않아도 돼요.'
          : '브랜드 없이도 프로젝트를 만들 수 있어요. 브랜드를 만들면 소개·말투를 문서와 AI가 함께 참고해요.'}
      </p>
    </div>
  )
}

/* 이번에 하려는 작업 + 직접 입력 */
function PurposeField({ purpose }) {
  return (
    <div className="col g8">
      <p className="t-14m">이번에 하려는 작업</p>
      <ChipGroup options={[...PURPOSES, DIRECT]} value={purpose.selected} onChange={purpose.onChips} />
      <p className="t-13r">펀딩·SNS 등 필요한 작업을 함께 선택할 수 있어요.</p>
      {purpose.direct && (
        <FormField label="직접 입력한 작업(필수)" placeholder="작업 내용을 입력하세요." value={purpose.text} onChange={purpose.setText} />
      )}
    </div>
  )
}

/* 프로젝트명 → 작업 → 목표 → 설명 → 목표일 (QA 반영 순서) */
function ProjectFields({ form, set, purpose, dueHint }) {
  return (
    <>
      <FormField label="프로젝트명(필수)" placeholder="예: 칠보 팔찌 컬렉션" value={form.name} onChange={set('name')} />
      <PurposeField purpose={purpose} />
      <FormField multiline label="목표(필수)" placeholder="예: 칠보 팔찌의 첫 펀딩 공개와 SNS 홍보 콘텐츠 준비" hint="누구에게 무엇을 보여주거나 준비하려는지 적어주세요." value={form.goal} onChange={set('goal')} />
      <FormField multiline label="프로젝트 설명" placeholder="추가 설명 입력" value={form.desc} onChange={set('desc')} />
      <FormField label="목표일" type="date" placeholder="날짜 미정" hint={dueHint} value={form.due} onChange={set('due')} style={{ width: 498, maxWidth: '100%' }} />
    </>
  )
}

function ResultField({ value, onChange }) {
  return (
    <div className="col g12">
      <p className="t-16sb c-secondary">필요한 결과물</p>
      <ChipGroup options={RESULTS} value={value} onChange={onChange} gap={12} />
      <p className="t-14r c-secondary">선택한 결과물부터 준비해요. 다른 문서는 만든 뒤 필요할 때 추가할 수 있어요.</p>
    </div>
  )
}

/* 입력값 → 저장 요청 */
const toBody = (form, purpose) => ({
  name: form.name.trim(),
  goal: form.goal.trim(),
  description: form.desc.trim() || null,
  target_date: form.due || null,
  purposes: purpose.values,
  deliverables: form.results,
})
const isReady = (form, purpose) => !!form.name.trim() && !!form.goal.trim() && !purpose.incomplete

function useProjectForm(project) {
  const [form, setForm] = useState(() => fromProject(project))
  const purpose = useDirectChoices(PURPOSES, project?.purposes || [])
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }))
  return { form, set, purpose }
}

/* ── BR-02 프로젝트 만들기 ── */
export function ProjectCreate() {
  const { brand, projects, putProject, selectProject } = useSession()
  const { form, set, purpose } = useProjectForm(null)
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const submit = async () => {
    setBusy(true)
    setError(null)
    try {
      const created = await createProject({ ...toBody(form, purpose), brand_id: brand?.id || null })
      putProject(created)
      selectProject(created.id)
      go('/home')
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }
  const first = projects.length === 0
  return (
    <AppShell scope="project" nav={first ? { title: brand?.name || '브랜드', sub: '첫 프로젝트 만들기', minimal: true } : undefined}>
      <Page
        title="이번 작업의 목표를 정하고 시작해요"
        sub="프로젝트명과 목표부터 적어주세요. 제품·날짜·필요한 결과물은 나중에 바꿀 수 있어요."
        footer={
          <>
            {error && <p className="t-14r c-brand grow">{error}</p>}
            <Button variant="secondary" onClick={() => go(brand ? '/brand/basic' : '/workspace')}>
              브랜드 공통 정보 보기
            </Button>
            <Button onClick={submit} disabled={busy || !isReady(form, purpose)}>
              {busy ? '만드는 중…' : '프로젝트 만들기'}
            </Button>
          </>
        }
      >
        <div className="col g24">
          <InheritedBrand brand={brand} />
          <ProjectFields form={form} set={set} purpose={purpose} dueHint="미정이어도 프로젝트를 만들 수 있어요." />
          <div className="col g8 c-secondary">
            <p className="t-16sb">연결 제품</p>
            <p className="t-14r">아직 연결한 제품이 없어요. 프로젝트를 만든 뒤 제품 관리에서 추가하거나 연결할 수 있어요.</p>
          </div>
          <ResultField value={form.results} onChange={set('results')} />
          <div className="col g12">
            <p className="t-16sb c-secondary">생성 후 선택할 수 있는 시작 방법</p>
            <div className="col">
              {METHODS.map(([n, d]) => (
                <div key={n} className="row-top g24" style={{ padding: '12px 0' }}>
                  <p className="t-16sb" style={{ width: 160 }}>
                    {n}
                  </p>
                  <p className="t-14r c-secondary grow">{d}</p>
                </div>
              ))}
            </div>
            <p className="t-14r c-secondary">프로젝트를 만든 뒤 홈에서 직접 작성·AI 도움·기존 자료 확인으로 이어갈 수 있어요.</p>
          </div>
        </div>
        <div className="card card--r8">
          <p className="t-16sb">만든 뒤 이어갈 작업</p>
          <p className="t-16r">{form.results.length ? form.results.join(' · ') : '선택한 결과물 없음'}</p>
          <p className="t-14r">먼저 제품의 사진과 정보를 확인해요. 준비된 정보는 문서 초안과 AI 도움에서 다시 활용해요.</p>
        </div>
      </Page>
    </AppShell>
  )
}

/* ── BR-02P 연결 제품 선택 ── */
function ProductPicker({ products, picked, onApply, onClose }) {
  const [sel, setSel] = useState(picked)
  const toggle = (id) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  return (
    <Modal onClose={onClose}>
      <ModalHead title="프로젝트에 연결할 제품을 선택하세요" onClose={onClose} />
      <div className="col g24">
        {products.length === 0 && <p className="t-14r c-secondary">아직 등록한 제품이 없어요. 제품 관리에서 먼저 등록해 주세요.</p>}
        {products.map((p) => (
          <button key={p.id} type="button" className="proj-pick" aria-pressed={sel.includes(p.id)} onClick={() => toggle(p.id)}>
            <span className="grow">{p.name || '이름 없는 제품'}</span>
            {sel.includes(p.id) && <Icon name="check" size={20} />}
          </button>
        ))}
      </div>
      <div className="row g16" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={onClose}>
          취소
        </Button>
        <Button onClick={() => onApply(sel)}>선택한 제품 적용</Button>
      </div>
    </Modal>
  )
}

/* ── BR-02X 저장하지 않고 나가기 확인 ── */
function LeaveConfirm({ onStay, onLeave }) {
  return (
    <Modal onClose={onStay} width={720}>
      <h2 className="t-30b" style={{ fontWeight: 500 }}>
        저장하지 않고 나갈까요?
      </h2>
      <p className="t-16r c-secondary pre">{'저장하지 않은 수정 내용만 취소해요.\n이전에 저장한 프로젝트 정보는 유지돼요.'}</p>
      <div className="row g16" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={onStay}>
          계속 수정
        </Button>
        <Button onClick={onLeave}>나가기</Button>
      </div>
    </Modal>
  )
}

/* 이 프로젝트의 제품 목록. 처음에는 모두 연결된 것으로 본다. */
function useProjectProducts(projectId) {
  const [products, setProducts] = useState([])
  const [linked, setLinked] = useState([])
  useEffect(() => {
    let alive = true
    listProducts(projectId).then(
      (list) => {
        if (!alive) return
        const items = Array.isArray(list) ? list : list?.items || []
        setProducts(items)
        setLinked(items.map((p) => p.id))
      },
      () => null, // 제품을 못 읽어도 나머지 수정은 할 수 있다.
    )
    return () => {
      alive = false
    }
  }, [projectId])
  return { products, linked, setLinked }
}

function LinkedProducts({ products, linked, onChange }) {
  const names = products.filter((p) => linked.includes(p.id)).map((p) => p.name || '이름 없는 제품')
  return (
    <div className="col g8">
      <p className="t-16sb c-secondary">연결 제품</p>
      <p className="t-14r c-secondary">{names.length ? names.join(' · ') : '아직 연결한 제품이 없어요.'}</p>
      <div>
        <Button variant="secondary" onClick={onChange}>
          연결 제품 변경
        </Button>
      </div>
    </div>
  )
}

const sameForm = (a, b) => JSON.stringify(a) === JSON.stringify(b)

/* ── BR-02E 프로젝트 정보 수정 (프로젝트 홈의 '프로젝트 정보 수정'에서 연다) ── */
export function ProjectEdit() {
  const { project } = useSession()
  useEffect(() => {
    if (!project) go('/projects')
  }, [project])
  return project ? <ProjectEditForm project={project} /> : null
}

function ProjectEditForm({ project }) {
  const { projectBrand, putProject } = useSession()
  const { form, set, purpose } = useProjectForm(project)
  const [initial] = useState(() => ({ form: fromProject(project), purposes: project?.purposes || [] }))
  const { products, linked, setLinked } = useProjectProducts(project.id)
  const [dialog, setDialog] = useState(null)
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const dirty = !sameForm(form, initial.form) || !sameForm(purpose.values, initial.purposes)
  const cancel = () => (dirty ? setDialog('leave') : go('/home'))
  const save = async () => {
    setBusy(true)
    setError(null)
    try {
      putProject(await updateProject(project.id, { ...toBody(form, purpose), revision: project.revision }))
      go('/home?saved=project')
    } catch (err) {
      setError(err.status === 409 ? '다른 곳에서 먼저 수정했어요. 화면을 새로 열어 다시 확인해 주세요.' : err.message)
      setBusy(false)
    }
  }
  return (
    <AppShell scope="project" active="home">
      <Page
        title="프로젝트 정보를 수정하세요"
        sub="프로젝트명·작업 목적·목표·설명·목표일·필요한 결과물을 변경할 수 있어요."
        footer={
          <>
            {error && <p className="t-14r c-brand grow">{error}</p>}
            <Button variant="secondary" onClick={cancel}>
              취소
            </Button>
            <Button onClick={save} disabled={busy || !isReady(form, purpose)}>
              {busy ? '저장하는 중…' : '변경 사항 저장'}
            </Button>
          </>
        }
      >
        <div className="col g24">
          <InheritedBrand brand={projectBrand} />
          <ProjectFields form={form} set={set} purpose={purpose} dueHint="날짜를 정하지 않았다면 비워 두세요." />
          <LinkedProducts products={products} linked={linked} onChange={() => setDialog('products')} />
          <ResultField value={form.results} onChange={set('results')} />
        </div>
      </Page>
      {dialog === 'products' && (
        <ProductPicker
          products={products}
          picked={linked}
          onClose={() => setDialog(null)}
          onApply={(ids) => {
            setLinked(ids)
            setDialog(null)
          }}
        />
      )}
      {dialog === 'leave' && <LeaveConfirm onStay={() => setDialog(null)} onLeave={() => go('/home')} />}
    </AppShell>
  )
}
