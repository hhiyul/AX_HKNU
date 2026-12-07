// BR-00 새 브랜드 추가 · BR-01 기본 정보 · BR-03 선택 정보 · BR-02 프로젝트 생성 · GLOBAL 브랜드 설정
import { useRef, useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, ChipGroup, FormField, Modal, Notice, Toast } from '../components/ui.jsx'
import { WorkspaceHome } from './Workspace.jsx'
import { useSession } from '../lib/session.jsx'
import { createBrand, createProject, updateBrand } from '../api/workspace.js'
import { BASE, post } from '../api/client.js'

// 브랜드 파일(로고·참고 이미지)을 올린다.
function uploadBrandImage(file, brandId, assetType) {
  const form = new FormData()
  form.append('file', file)
  form.append('asset_type', assetType)
  form.append('brand_id', brandId)
  return post('/assets', form)
}
const assetUrl = (id) => `${BASE}/assets/${id}/file`

// 브랜드 응답 → 화면 입력값
const BRAND_FIELDS = {
  name: '', artist_name: '', categories: [], description: '', target_customer: '', value: '', tones: [],
  expression_example: '', avoid_expressions: '', colors: [], sns_url: '', website: '', contact: '',
}
const fromBrand = (b) => Object.fromEntries(Object.entries(BRAND_FIELDS).map(([k, d]) => [k, b?.[k] ?? d]))

/* 지금 브랜드의 입력값과 저장. save(keys)는 고른 필드만 보낸다. */
function useBrandForm() {
  const { brand, putBrand } = useSession()
  const [form, setForm] = useState(() => fromBrand(brand))
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }))
  const save = async (keys, extra = {}) => {
    if (!brand) {
      go('/brands/new')
      return null
    }
    if (keys.includes('name') && !form.name.trim()) {
      setError('브랜드명을 입력해 주세요.')
      return null
    }
    setSaving(true)
    setError(null)
    try {
      const body = { ...Object.fromEntries(keys.map((k) => [k, form[k]])), ...extra }
      const saved = await updateBrand(brand.id, body)
      putBrand(saved)
      return saved
    } catch (err) {
      setError(err.message)
      return null
    } finally {
      setSaving(false)
    }
  }
  return { brand, form, set, save, error, saving }
}

// 저장에 성공하면 다음 화면으로
const saveThen = (b, keys, to, extra) => async () => {
  if (await b.save(keys, extra)) go(to)
}

/* ── BR-00 · 00A · 00B · 00C 새 브랜드 추가 ── */
function BrandCreateDialog() {
  const { putBrand, selectBrand } = useSession()
  const [name, setName] = useState('')
  const [image, setImage] = useState(null)
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const fileRef = useRef(null)
  const ready = name.trim().length > 0 && !busy
  const close = () => go('/workspace')

  const pick = (e) => {
    const f = e.target.files?.[0]
    if (f) setImage({ name: f.name, url: URL.createObjectURL(f), file: f })
    e.target.value = ''
  }

  const submit = async () => {
    setBusy(true)
    setError(null)
    try {
      let saved = await createBrand({ name: name.trim() })
      if (image) {
        try {
          const logo = await uploadBrandImage(image.file, saved.id, 'logo')
          saved = await updateBrand(saved.id, { logo_asset_id: logo.id })
        } catch {
          setError('브랜드는 만들었지만 이미지를 올리지 못했어요. 브랜드 설정에서 다시 올려 주세요.')
        }
      }
      putBrand(saved)
      selectBrand(saved.id)
      go('/brand/setup/1')
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <Modal onClose={close}>
      <div className="col g8">
        <h2 className="t-24sb">새 브랜드 추가</h2>
        <p className="t-16r c-secondary">브랜드 이름과 이미지를 정해 작업 공간을 만드세요.</p>
      </div>
      <div className="col g12">
        <p className="t-14m">브랜드 이미지 (선택)</p>
        <div className="row g16">
          <div className="image-slot" style={image ? { backgroundImage: `url(${image.url})`, color: 'transparent' } : undefined}>
            {image ? '선택됨' : '이미지'}
          </div>
          <div className="col g8 grow istart">
            {image && <p className="t-14r">{image.name}</p>}
            {image ? (
              <Button variant="secondary" onClick={() => setImage(null)}>
                선택 해제
              </Button>
            ) : (
              <Button variant="secondary" onClick={() => fileRef.current?.click()}>
                이미지 업로드
              </Button>
            )}
            <input ref={fileRef} type="file" accept="image/png,image/jpeg" hidden onChange={pick} />
          </div>
        </div>
        <p className="t-13r c-secondary">PNG 또는 JPG · 최소 200 × 200px</p>
      </div>
      <FormField label="브랜드 이름" placeholder="브랜드 이름을 입력하세요." hint="이름은 나중에 변경할 수 있어요." value={name} onChange={setName} />
      <p className="t-13r c-secondary">이미지가 없으면 브랜드 이름의 첫 글자로 표시해요.</p>
      {error && <Notice tone="brand" title="브랜드를 만들지 못했어요.">{error}</Notice>}
      <div className="row g8" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={close}>
          취소
        </Button>
        <Button disabled={!ready} onClick={submit}>
          {busy ? '만드는 중…' : '브랜드 추가'}
        </Button>
      </div>
    </Modal>
  )
}

export function BrandCreate() {
  return <WorkspaceHome overlay={<BrandCreateDialog />} />
}

/* ── 브랜드 정보 단계 레이아웃 (Workspace / Brand setup) ── */
function Progress({ title, status, labels, current, done }) {
  const pct = done ? 100 : ((current + 1) / labels.length) * 100
  const w = 1080 / labels.length
  return (
    <div className="progress">
      <div className="row between" style={{ height: 24 }}>
        <p className="t-16-title c-accent">{title}</p>
        <p className="t-14r c-secondary">{status}</p>
      </div>
      <div className="progress__track">
        <div className="progress__fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="row t-14r" style={{ height: 20 }}>
        {labels.map(([label, to], i) => {
          const reached = done || i <= current
          return (
            <button
              key={label}
              type="button"
              style={{ width: w, textAlign: 'left', color: reached ? 'var(--ax-button-fg-accent)' : 'var(--ax-text-secondary)' }}
              onClick={() => go(to)}
            >
              {`${i + 1}. ${label}`}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function SetupLayout({ progress, heading, sub, children, prev, secondary, next, error, saving }) {
  return (
    <AppShell scope="project" railBadge>
      <div className="setup">
        <header className="setup__header">
          <p className="t-16-title">브랜드 정보</p>
          <p className="t-14r c-secondary">브랜드 공통</p>
        </header>
        <div className="setup__content">
          {progress}
          <div className="col g12">
            <h1 className="t-32" style={{ fontWeight: 400 }}>
              {heading}
            </h1>
            <p className="t-18-caption c-secondary">{sub}</p>
          </div>
          <div className="col g32">{children}</div>
          {error && <Notice tone="brand" title="저장하지 못했어요.">{error}</Notice>}
        </div>
        <footer className="setup__footer">
          <Button variant="text" style={{ width: 112 }} onClick={prev}>
            이전
          </Button>
          <div className="row g16" style={{ justifyContent: 'flex-end' }}>
            {secondary && (
              <Button variant="text" style={{ width: 232 }} onClick={secondary[1]}>
                {secondary[0]}
              </Button>
            )}
            <Button style={{ width: 180 }} onClick={next[1]} disabled={saving}>
              {saving ? '저장하는 중…' : next[0]}
            </Button>
          </div>
        </footer>
      </div>
    </AppShell>
  )
}

function SummaryRow({ label, value, onEdit }) {
  return (
    <div className="summary-row">
      <div className="row between" style={{ height: 44 }}>
        <p className="t-14r c-secondary grow">{label}</p>
        <Button variant="secondary" className="btn--edit" onClick={onEdit}>
          수정
        </Button>
      </div>
      <p className="t-18-caption">{value}</p>
    </div>
  )
}

const BASIC_STEPS = [
  ['이름과 작가', '/brand/setup/1'],
  ['작업과 소개', '/brand/setup/2'],
]
const MORE_STEPS = [
  ['이야기와 고객', '/brand/more/1'],
  ['말투와 표현', '/brand/more/2'],
  ['로고와 이미지', '/brand/more/3'],
  ['채널과 문의', '/brand/more/4'],
]
const CATEGORIES = ['장신구', '생활 소품', '의류', '직접 입력']
const TONES = ['담백한', '따뜻한', '전문적인', '경쾌한']
const later = (v) => (Array.isArray(v) ? v.join(' · ') : v) || '나중에 입력'

/* BR-01 */
export function BrandBasic1() {
  const b = useBrandForm()
  return (
    <SetupLayout
      error={b.error}
      saving={b.saving}
      progress={<Progress title="기본 정보" status="1 / 2" labels={BASIC_STEPS} current={0} />}
      heading="브랜드 이름부터 알려주세요."
      sub="브랜드명은 임시 이름으로 시작해도 괜찮아요. 작가명은 나중에 적어도 돼요."
      prev={() => go('/workspace')}
      next={['다음', saveThen(b, ['name', 'artist_name'], '/brand/setup/2')]}
    >
      <FormField label="브랜드명(필수)" hint="공방·브랜드의 이름이에요. 아직 정하지 않았다면 임시 이름으로 시작해도 돼요." value={b.form.name} onChange={b.set('name')} />
      <FormField label="작가명" placeholder="예: 작가 활동명" hint="브랜드명과 달라도 돼요. 로그인 계정의 이름과 별도로 사용해요." value={b.form.artist_name} onChange={b.set('artist_name')} />
    </SetupLayout>
  )
}

function CategoryField({ value, onChange }) {
  return (
    <div className="col g8">
      <p className="t-14m">주요 제품·작업 분야(필수)</p>
      <ChipGroup options={[...new Set([...CATEGORIES, ...value])]} value={value} onChange={onChange} />
      <p className="t-13r">여러 분야를 선택할 수 있어요.</p>
    </div>
  )
}

/* BR-01B */
export function BrandBasic2() {
  const b = useBrandForm()
  return (
    <SetupLayout
      error={b.error}
      saving={b.saving}
      progress={<Progress title="기본 정보" status="2 / 2" labels={BASIC_STEPS} current={1} />}
      heading="어떤 작업을 하는 브랜드인가요?"
      sub="주로 만드는 제품을 고르고, 소개는 아는 만큼만 적어주세요."
      prev={() => go('/brand/setup/1')}
      next={['기본 정보 확인', saveThen(b, ['categories', 'description'], '/brand/setup/review')]}
    >
      <CategoryField value={b.form.categories} onChange={b.set('categories')} />
      <FormField multiline label="한 줄 소개" hint="무엇을 만드는 브랜드인지 짧게 적어주세요. 지금은 건너뛰어도 괜찮아요." value={b.form.description} onChange={b.set('description')} />
    </SetupLayout>
  )
}

/* BR-01C */
export function BrandBasicReview() {
  const b = useBrandForm()
  return (
    <SetupLayout
      error={b.error}
      saving={b.saving}
      progress={<Progress title="기본 정보 완료" status="완료" labels={BASIC_STEPS} current={1} done />}
      heading="브랜드의 기본 정보를 확인해 주세요."
      sub="이 정보만으로 시작할 수 있어요. 추가 정보는 지금 입력하거나 나중에 보완해요."
      prev={() => go('/brand/setup/2')}
      secondary={['추가 정보 입력', () => go('/brand/more/1')]}
      next={['저장하고 다음', saveThen(b, ['name'], '/projects/new', { status: 'completed' })]}
    >
      <div className="col">
        <SummaryRow label="브랜드명" value={later(b.form.name)} onEdit={() => go('/brand/setup/1')} />
        <SummaryRow label="작가명" value={later(b.form.artist_name)} onEdit={() => go('/brand/setup/1')} />
        <SummaryRow label="작업 분야" value={later(b.form.categories)} onEdit={() => go('/brand/setup/2')} />
        <SummaryRow label="한 줄 소개" value={later(b.form.description)} onEdit={() => go('/brand/setup/2')} />
      </div>
    </SetupLayout>
  )
}

const SKIP = (to) => ['이 단계 건너뛰기', () => go(to)]

function StoryFields({ b }) {
  return (
    <>
      <FormField label="주요 고객" placeholder="예: 일상에서 취향을 표현하는 장신구를 찾는 사람" value={b.form.target_customer} onChange={b.set('target_customer')} />
      <FormField multiline label="작업 이야기·제작 가치" hint="작업을 시작한 계기, 재료·제작 방식, 중요하게 생각하는 점을 적어주세요." value={b.form.value} onChange={b.set('value')} />
    </>
  )
}

function ToneFields({ b, labelClass = 't-16-title' }) {
  return (
    <>
      <div className="col g12">
        {labelClass && <p className={labelClass}>브랜드 말투(선택)</p>}
        <ChipGroup options={TONES} value={b.form.tones} onChange={b.set('tones')} />
      </div>
      <FormField multiline label="표현 예시" hint="브랜드답다고 느끼는 문장을 적어주세요." value={b.form.expression_example} onChange={b.set('expression_example')} />
      <FormField label="피할 표현" placeholder="예: 과장된 최상급 표현" value={b.form.avoid_expressions} onChange={b.set('avoid_expressions')} />
    </>
  )
}

/* 고르면 바로 브랜드 파일로 올린다. 로고는 브랜드의 대표 로고로 지정한다. */
function AssetEmpty({ caption, hint, kind }) {
  const { brand, putBrand } = useSession()
  const ref = useRef(null)
  const [state, setState] = useState(null)
  const logoId = kind === 'logo' ? brand?.logo_asset_id : null
  const pick = async (e) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f || !brand) return
    setState({ name: f.name, busy: true })
    try {
      const asset = await uploadBrandImage(f, brand.id, kind === 'logo' ? 'logo' : 'banner')
      if (kind === 'logo') putBrand(await updateBrand(brand.id, { logo_asset_id: asset.id }))
      setState({ name: f.name })
    } catch (err) {
      setState({ name: f.name, error: err.message })
    }
  }
  return (
    <div className="asset-empty">
      {logoId && !state && <img src={assetUrl(logoId)} alt="브랜드 로고" style={{ width: 64, height: 64, objectFit: 'contain', borderRadius: 8 }} />}
      <p className="t-16sb c-accent">{state ? (state.busy ? `${state.name} 올리는 중…` : state.name) : logoId ? '로고 등록됨' : caption}</p>
      <p className="t-13r c-secondary pre">{state?.error || hint}</p>
      <Button variant="secondary" className="btn--regular" onClick={() => ref.current?.click()}>
        파일 선택
      </Button>
      <input ref={ref} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={pick} />
    </div>
  )
}

function AssetFields({ b, note }) {
  return (
    <>
      <div className="row-top g16">
        <AssetEmpty kind="logo" caption="로고 추가" hint={'브랜드를 대표하는 로고 파일을 선택해요.\n로고가 없어도 시작할 수 있어요.'} />
        <AssetEmpty kind="reference" caption="참고 이미지 추가" hint={'작업의 분위기·재료·제작 모습을 모아요.\n원본 사진은 그대로 보관해요.'} />
      </div>
      <FormField
        label="대표 컬러"
        placeholder="색상 코드 입력 (예: #C8553D)"
        hint="문서 표지 등에 활용할 컬러를 추가할 수 있어요. 여러 개면 쉼표로 구분해요."
        value={b.form.colors.join(', ')}
        onChange={(v) => b.set('colors')(v.split(',').map((c) => c.trim()).filter(Boolean))}
      />
      <p className="t-14r c-secondary">{note}</p>
    </>
  )
}

function ChannelFields({ b }) {
  return (
    <>
      <FormField label="SNS 주소" placeholder="SNS 주소 입력" value={b.form.sns_url} onChange={b.set('sns_url')} />
      <FormField label="웹사이트" placeholder="웹사이트 주소 입력" value={b.form.website} onChange={b.set('website')} />
      <FormField label="문의 연락처" placeholder="문의용 이메일 또는 연락처 입력" value={b.form.contact} onChange={b.set('contact')} />
    </>
  )
}

/* BR-03 ~ BR-03D */
const MORE = [
  {
    heading: '작업에 담긴 이야기를 들려주세요.',
    sub: '모두 선택 항목이에요. 지금 떠오르는 내용만 적어도 괜찮아요.',
    keys: ['target_customer', 'value'],
    body: (b) => <StoryFields b={b} />,
  },
  {
    heading: '브랜드다운 말투를 정해볼까요?',
    sub: '원하는 말투를 고르고, 쓰고 싶은 문장과 피할 표현을 알려주세요.',
    keys: ['tones', 'expression_example', 'avoid_expressions'],
    body: (b) => <ToneFields b={b} />,
  },
  {
    heading: '브랜드를 보여줄 자료가 있나요?',
    sub: '로고·참고 이미지·대표 컬러가 없어도 다음으로 넘어갈 수 있어요.',
    keys: ['colors'],
    body: (b) => <AssetFields b={b} note="로고와 사진은 원본으로 보관해요. 자료가 없어도 건너뛸 수 있어요." />,
  },
  {
    heading: '어디에서 브랜드를 만날 수 있나요?',
    sub: '운영 중인 채널과 문의받을 연락처만 적어주세요. 모두 선택 사항이에요.',
    keys: ['sns_url', 'website', 'contact'],
    body: (b) => <ChannelFields b={b} />,
  },
]

export function BrandMore({ step }) {
  const b = useBrandForm()
  const i = Math.min(Math.max(Number(step) - 1, 0), 3)
  const s = MORE[i]
  const nextTo = i === 3 ? '/brand/more/review' : `/brand/more/${i + 2}`
  return (
    <SetupLayout
      error={b.error}
      saving={b.saving}
      progress={<Progress title="추가 정보 · 선택" status={`${i + 1} / 4`} labels={MORE_STEPS} current={i} />}
      heading={s.heading}
      sub={s.sub}
      prev={() => go(i === 0 ? '/brand/setup/review' : `/brand/more/${i}`)}
      secondary={SKIP(nextTo)}
      next={[i === 3 ? '입력 내용 확인' : '다음', saveThen(b, s.keys, nextTo)]}
    >
      {s.body(b)}
    </SetupLayout>
  )
}

/* BR-03E */
export function BrandMoreReview() {
  const b = useBrandForm()
  const f = b.form
  const tone = [f.tones.join(' · '), f.avoid_expressions && `${f.avoid_expressions}은 피하기`].filter(Boolean).join(' / ')
  const assets = [b.brand?.logo_asset_id && '로고 등록', f.colors.length && `대표 컬러 ${f.colors.join(', ')}`].filter(Boolean).join(' · ')
  const rows = [
    ['브랜드와 작업 분야', [f.name, ...f.categories].filter(Boolean).join(' · '), '/brand/setup/2'],
    ['브랜드 소개', f.description, '/brand/setup/2'],
    ['이야기와 고객', [f.value, f.target_customer].filter(Boolean).join(' · '), '/brand/more/1'],
    ['말투와 표현', tone, '/brand/more/2'],
    ['로고·참고 이미지·대표 컬러', assets, '/brand/more/3'],
    ['외부 채널과 문의', [f.sns_url, f.website, f.contact].filter(Boolean).join(' · '), '/brand/more/4'],
  ]
  return (
    <SetupLayout
      error={b.error}
      saving={b.saving}
      progress={<Progress title="추가 정보 완료" status="완료" labels={MORE_STEPS} current={3} done />}
      heading="브랜드 정보를 확인해 주세요."
      sub="입력한 정보는 프로젝트에서 공통으로 참고해요. 내용을 확인하고 다음으로 이어가세요."
      prev={() => go('/brand/more/4')}
      next={['저장하고 다음', saveThen(b, ['name'], '/projects/new', { status: 'completed' })]}
    >
      <div className="col">
        {rows.map(([l, v, to]) => (
          <SummaryRow key={l} label={l} value={v || '나중에 입력'} onEdit={() => go(to)} />
        ))}
      </div>
    </SetupLayout>
  )
}

/* ── BR-02 프로젝트 생성 ── */
const PURPOSES = ['펀딩', 'SNS 홍보', '전시', '직접 입력']
const RESULTS = ['상세페이지', 'SNS 글', '사업계획서', '일정']
const METHODS = [
  ['직접 작성', '제품 정보와 문서 폼에 아는 내용부터 적고 저장해요.'],
  ['질문 받으며 정리', 'AI 도움에서 필요한 질문을 받고, 제안한 내용은 확인 후 적용해요.'],
  ['기존 자료에서 시작', '이미 저장한 제품·사진·메모를 확인하고 문서에 활용해요.'],
]

export function ProjectCreate() {
  const { brand, putProject, selectProject } = useSession()
  const [name, setName] = useState('')
  const [purposes, setPurposes] = useState([])
  const [goal, setGoal] = useState('')
  const [due, setDue] = useState('')
  const [desc, setDesc] = useState('')
  const [results, setResults] = useState([])
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const submit = async () => {
    if (!name.trim()) return setError('프로젝트명을 입력해 주세요.')
    if (!goal.trim()) return setError('목표를 입력해 주세요.')
    setBusy(true)
    setError(null)
    try {
      const created = await createProject({
        name: name.trim(),
        brand_id: brand?.id || null,
        goal: goal.trim(),
        description: desc.trim() || null,
        target_date: due || null,
        purposes,
        deliverables: results,
      })
      putProject(created)
      selectProject(created.id)
      go('/home')
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }
  return (
    <AppShell scope="project">
      <Page
        title="이번 작업의 목표를 정하고 시작해요"
        sub="프로젝트명과 목표부터 적어주세요. 제품·날짜·필요한 결과물은 나중에 바꿀 수 있어요."
        footer={
          <>
            {error && <p className="t-14r c-brand grow">{error}</p>}
            <Button variant="secondary" onClick={() => go(brand ? '/brand/basic' : '/brands/new')}>
              {brand ? '브랜드 공통 정보 보기' : '브랜드 먼저 만들기'}
            </Button>
            <Button onClick={submit} disabled={busy}>
              {busy ? '만드는 중…' : '프로젝트 만들기'}
            </Button>
          </>
        }
      >
        <div className="col g24">
          <div className="card card--r8" style={{ padding: '16px 24px', gap: 8 }}>
            <p className="t-16sb">연결된 브랜드 · 공통 정보</p>
            <p className="t-18sb">{brand?.name || '연결한 브랜드 없음'}</p>
            {brand?.description && <p className="t-16r">{brand.description}</p>}
            <p className="t-14r c-secondary">
              {brand
                ? '저장한 브랜드 소개·말투·자산을 참고해요. 이번 프로젝트에서 다시 입력하지 않아도 돼요.'
                : '브랜드 없이도 프로젝트를 만들 수 있어요. 브랜드를 만들면 소개·말투를 문서와 AI가 함께 참고해요.'}
            </p>
          </div>
          <FormField label="프로젝트명(필수)" placeholder="예: 칠보 팔찌 컬렉션" value={name} onChange={setName} />
          <div className="col g8">
            <p className="t-14m">이번에 하려는 작업</p>
            <ChipGroup options={PURPOSES} value={purposes} onChange={setPurposes} />
            <p className="t-13r">펀딩·SNS 등 필요한 작업을 함께 선택할 수 있어요.</p>
          </div>
          <FormField multiline label="목표(필수)" placeholder="예: 칠보 팔찌의 첫 펀딩 공개와 SNS 홍보 콘텐츠 준비" hint="누구에게 무엇을 보여주거나 준비하려는지 적어주세요." value={goal} onChange={setGoal} />
          <div className="row-top g16">
            <FormField label="목표일" type="date" placeholder="날짜 미정" hint="미정이어도 프로젝트를 만들 수 있어요." value={due} onChange={setDue} style={{ flex: 1 }} />
            <FormField label="프로젝트 설명" placeholder="추가 설명 입력" value={desc} onChange={setDesc} style={{ flex: 1 }} />
          </div>
          <div className="col g8 c-secondary">
            <p className="t-16sb">연결 제품</p>
            <p className="t-14r">아직 연결한 제품이 없어요. 프로젝트를 만든 뒤 제품 관리에서 추가하거나 연결할 수 있어요.</p>
          </div>
          <div className="col g12">
            <p className="t-16sb c-secondary">필요한 결과물</p>
            <ChipGroup options={RESULTS} value={results} onChange={setResults} gap={12} />
            <p className="t-14r c-secondary">선택한 결과물부터 준비해요. 다른 문서는 만든 뒤 필요할 때 추가할 수 있어요.</p>
          </div>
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
          <p className="t-16r">{results.length ? results.join(' · ') : '선택한 결과물 없음'}</p>
          <p className="t-14r">먼저 제품의 사진과 정보를 확인해요. 준비된 정보는 문서 초안과 AI 도움에서 다시 활용해요.</p>
        </div>
      </Page>
    </AppShell>
  )
}

/* ── GLOBAL / 브랜드 설정 · 기본 정보 ── */
export function BrandSettingsBasic() {
  const b = useBrandForm()
  const [toast, setToast] = useState(null)
  const { name, artist_name: artist, categories: cats, description: intro } = b.form
  const save = async () => {
    if (await b.save(['name', 'artist_name', 'categories', 'description'])) setToast('브랜드 정보를 저장했어요.')
  }
  if (!b.brand) return <NoBrand />
  return (
    <AppShell scope="project">
      <Page
        title="브랜드의 기본 정보부터 정리해요"
        sub="브랜드명과 작업 분야만 먼저 적고, 소개와 표현 기준은 나중에 보완할 수 있어요."
        footer={
          <>
            {b.error && <p className="t-14r c-brand grow">{b.error}</p>}
            <Button onClick={save} disabled={b.saving}>
              {b.saving ? '저장하는 중…' : '저장'}
            </Button>
          </>
        }
      >
        <div className="col g24">
          <FormField label="브랜드명(필수)" hint="공방·브랜드의 이름이에요. 아직 정하지 않았다면 임시 이름으로 시작해도 돼요." value={name} onChange={b.set('name')} />
          <FormField label="작가명" placeholder="예: 작가 활동명" hint="브랜드명과 달라도 돼요. 로그인 계정의 이름과 별도로 사용해요." value={artist} onChange={b.set('artist_name')} />
          <CategoryField value={cats} onChange={b.set('categories')} />
          <FormField multiline label="한 줄 소개" hint="무엇을 만드는 브랜드인지 짧게 적어주세요. 지금은 건너뛰어도 괜찮아요." value={intro} onChange={b.set('description')} />
          <span className="hr" style={{ background: 'var(--ax-bg-subtle)' }} />
          <div>
            <Button variant="secondary" onClick={() => go('/brand/extra')}>
              작업 이야기·표현 기준 더하기
            </Button>
          </div>
          <p className="t-14r">로고·대표 이미지가 없어도 시작할 수 있어요. 추가 정보는 브랜드 설정에서 언제든 보완해요.</p>
        </div>
        <div className="card card--r8">
          <p className="t-16sb">저장될 브랜드 정보</p>
          <p className="t-20sb" style={{ letterSpacing: '-0.4px' }}>
            {name || '브랜드명'}
          </p>
          <p className="t-16r">{intro || '한 줄 소개를 적으면 여기에 보여요.'}</p>
          <p className="t-14r pre">{`주요 분야 · ${cats.join(', ') || '미정'}  /  작가명 · ${artist || '나중에 입력'}`}</p>
          <p className="t-14r c-secondary">저장한 소개·말투·자산은 여러 프로젝트에서 공통으로 참고해요. 이미 검토한 문서는 적용 여부를 따로 확인해요.</p>
        </div>
      </Page>
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AppShell>
  )
}

function NoBrand() {
  return (
    <AppShell scope="workspace">
      <Page title="아직 브랜드가 없어요" sub="브랜드를 만들면 소개·말투·로고를 여러 프로젝트에서 함께 참고해요.">
        <div>
          <Button onClick={() => go('/brands/new')}>새 브랜드 추가</Button>
        </div>
      </Page>
    </AppShell>
  )
}

/* ── GLOBAL / 브랜드 설정 · 선택 정보 ── */
export function BrandSettingsExtra() {
  const b = useBrandForm()
  const [toast, setToast] = useState(null)
  const save = async () => {
    const keys = ['target_customer', 'value', 'tones', 'expression_example', 'avoid_expressions', 'colors', 'sns_url', 'website', 'contact']
    if (await b.save(keys)) setToast('브랜드 정보를 저장했어요.')
  }
  if (!b.brand) return <NoBrand />
  return (
    <AppShell scope="project">
      <Page
        title="브랜드의 이야기와 표현 기준을 더해요"
        sub="모두 선택 항목이에요. 아는 내용만 적고, 필요한 그룹부터 나중에 보완할 수 있어요."
        footer={
          <>
            <p className="t-14r grow">{b.error || '선택 정보는 비워도 저장할 수 있어요. 기존 문서에는 확인 후 적용해요.'}</p>
            <Button variant="text" onClick={() => go('/brand/basic')}>
              나중에 입력
            </Button>
            <Button onClick={save} disabled={b.saving}>
              {b.saving ? '저장하는 중…' : '저장'}
            </Button>
          </>
        }
      >
        <div className="col g24">
          <div className="col g24">
            <p className="t-16sb">작업 이야기와 고객</p>
            <StoryFields b={b} />
          </div>
          <div className="col g24">
            <p className="t-16sb">말투와 표현 기준</p>
            <ToneFields b={b} labelClass={null} />
          </div>
          <div className="col g24">
            <p className="t-16sb">로고·이미지·브랜드 색</p>
            <AssetFields b={b} note="로고·사진은 원본을 유지해요. 브랜드 자산으로 저장해 다른 프로젝트와 문서에서 다시 사용할 수 있어요." />
          </div>
          <div className="col g24">
            <p className="t-16sb">외부 채널과 문의</p>
            <ChannelFields b={b} />
          </div>
        </div>
        <div className="card card--r8">
          <p className="t-20sb" style={{ letterSpacing: '-0.4px' }}>
            {b.brand.name || '이름 없는 브랜드'}
          </p>
          <p className="t-14r">{[...(b.brand.categories || []), b.brand.status === 'completed' ? '기본 정보 입력 완료' : '기본 정보 입력 중'].join(' · ')}</p>
          <p className="t-16r">기본 소개·작업 이야기·말투·시각 자산을 브랜드 공통 정보로 저장해요.</p>
          <div>
            <Button variant="secondary" onClick={() => go('/brand/basic')}>
              기본 정보 보기
            </Button>
          </div>
        </div>
      </Page>
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AppShell>
  )
}
