// BR-00 새 브랜드 추가 · BR-01 기본 정보 · BR-03 선택 정보 · BR-02 프로젝트 생성 · GLOBAL 브랜드 설정
import { useRef, useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell, Page } from '../components/Shell.jsx'
import { Button, ChipGroup, FormField, Modal } from '../components/ui.jsx'
import { WorkspaceHome } from './Workspace.jsx'
import { brand } from '../data/sample.js'

/* ── BR-00 · 00A · 00B · 00C 새 브랜드 추가 ── */
function BrandCreateDialog() {
  const [name, setName] = useState('')
  const [image, setImage] = useState(null)
  const fileRef = useRef(null)
  const ready = name.trim().length > 0
  const close = () => go('/workspace')

  const pick = (e) => {
    const f = e.target.files?.[0]
    if (f) setImage({ name: f.name, url: URL.createObjectURL(f) })
    e.target.value = ''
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
      <div className="row g8" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={close}>
          취소
        </Button>
        <Button disabled={!ready} onClick={() => go('/brand/setup/1')}>
          브랜드 추가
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

function SetupLayout({ progress, heading, sub, children, prev, secondary, next }) {
  return (
    <AppShell scope="project" railBadge={brand.name.slice(0, 1)}>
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
            <Button style={{ width: 180 }} onClick={next[1]}>
              {next[0]}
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
const INTRO = '직접 만든 칠보 장신구로 일상에 작은 색을 더하는 공방입니다.'

/* BR-01 */
export function BrandBasic1() {
  const [name, setName] = useState(brand.name)
  const [artist, setArtist] = useState('')
  return (
    <SetupLayout
      progress={<Progress title="기본 정보" status="1 / 2" labels={BASIC_STEPS} current={0} />}
      heading="브랜드 이름부터 알려주세요."
      sub="브랜드명은 임시 이름으로 시작해도 괜찮아요. 작가명은 나중에 적어도 돼요."
      prev={() => go('/workspace')}
      next={['다음', () => go('/brand/setup/2')]}
    >
      <FormField label="브랜드명(필수)" hint="공방·브랜드의 이름이에요. 아직 정하지 않았다면 임시 이름으로 시작해도 돼요." value={name} onChange={setName} />
      <FormField label="작가명" placeholder="예: 작가 활동명" hint="브랜드명과 달라도 돼요. 로그인 계정의 이름과 별도로 사용해요." value={artist} onChange={setArtist} />
    </SetupLayout>
  )
}

function CategoryField({ value, onChange }) {
  return (
    <div className="col g8">
      <p className="t-14m">주요 제품·작업 분야(필수)</p>
      <ChipGroup options={CATEGORIES} value={value} onChange={onChange} />
      <p className="t-13r">여러 분야를 선택할 수 있어요.</p>
    </div>
  )
}

/* BR-01B */
export function BrandBasic2() {
  const [cats, setCats] = useState(['장신구'])
  const [intro, setIntro] = useState(INTRO)
  return (
    <SetupLayout
      progress={<Progress title="기본 정보" status="2 / 2" labels={BASIC_STEPS} current={1} />}
      heading="어떤 작업을 하는 브랜드인가요?"
      sub="주로 만드는 제품을 고르고, 소개는 아는 만큼만 적어주세요."
      prev={() => go('/brand/setup/1')}
      next={['기본 정보 확인', () => go('/brand/setup/review')]}
    >
      <CategoryField value={cats} onChange={setCats} />
      <FormField multiline label="한 줄 소개" hint="무엇을 만드는 브랜드인지 짧게 적어주세요. 지금은 건너뛰어도 괜찮아요." value={intro} onChange={setIntro} />
    </SetupLayout>
  )
}

/* BR-01C */
export function BrandBasicReview() {
  return (
    <SetupLayout
      progress={<Progress title="기본 정보 완료" status="완료" labels={BASIC_STEPS} current={1} done />}
      heading="브랜드의 기본 정보를 확인해 주세요."
      sub="이 정보만으로 시작할 수 있어요. 추가 정보는 지금 입력하거나 나중에 보완해요."
      prev={() => go('/brand/setup/2')}
      secondary={['추가 정보 입력', () => go('/brand/more/1')]}
      next={['저장하고 다음', () => go('/projects/new')]}
    >
      <div className="col">
        <SummaryRow label="브랜드명" value={brand.name} onEdit={() => go('/brand/setup/1')} />
        <SummaryRow label="작가명" value="나중에 입력" onEdit={() => go('/brand/setup/1')} />
        <SummaryRow label="작업 분야" value="장신구" onEdit={() => go('/brand/setup/2')} />
        <SummaryRow label="한 줄 소개" value={INTRO} onEdit={() => go('/brand/setup/2')} />
      </div>
    </SetupLayout>
  )
}

const SKIP = (to) => ['이 단계 건너뛰기', () => go(to)]

function StoryFields() {
  const [customer, setCustomer] = useState('일상에서 자신의 취향을 표현하는 장신구를 찾는 사람')
  const [story, setStory] = useState('직접 색을 입히고 구워낸 칠보 장식으로 오래 쓸 물건을 만듭니다.')
  return (
    <>
      <FormField label="주요 고객" value={customer} onChange={setCustomer} />
      <FormField multiline label="작업 이야기·제작 가치" hint="작업을 시작한 계기, 재료·제작 방식, 중요하게 생각하는 점을 적어주세요." value={story} onChange={setStory} />
    </>
  )
}

function ToneFields({ labelClass = 't-16-title' }) {
  const [tones, setTones] = useState(['담백한', '따뜻한'])
  const [example, setExample] = useState('오늘의 옷차림에 작은 색 하나를 더해보세요.')
  const [avoid, setAvoid] = useState('과장된 최상급 표현')
  return (
    <>
      <div className="col g12">
        {labelClass && <p className={labelClass}>브랜드 말투(선택)</p>}
        <ChipGroup options={TONES} value={tones} onChange={setTones} />
      </div>
      <FormField multiline label="표현 예시" hint="브랜드답다고 느끼는 문장을 적어주세요." value={example} onChange={setExample} />
      <FormField label="피할 표현" value={avoid} onChange={setAvoid} />
    </>
  )
}

function AssetEmpty({ caption, hint }) {
  const ref = useRef(null)
  const [file, setFile] = useState(null)
  return (
    <div className="asset-empty">
      <p className="t-16sb c-accent">{file ? file : caption}</p>
      <p className="t-13r c-secondary pre">{hint}</p>
      <Button variant="secondary" className="btn--regular" onClick={() => ref.current?.click()}>
        파일 선택
      </Button>
      <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => setFile(e.target.files?.[0]?.name || null)} />
    </div>
  )
}

function AssetFields({ note }) {
  const [color, setColor] = useState('')
  return (
    <>
      <div className="row-top g16">
        <AssetEmpty caption="로고 추가" hint={'브랜드를 대표하는 로고 파일을 선택해요.\n로고가 없어도 시작할 수 있어요.'} />
        <AssetEmpty caption="참고 이미지 추가" hint={'작업의 분위기·재료·제작 모습을 모아요.\n원본 사진은 그대로 보관해요.'} />
      </div>
      <FormField label="대표 컬러" placeholder="색상 코드 입력" hint="문서 표지 등에 활용할 컬러를 추가할 수 있어요." value={color} onChange={setColor} />
      <p className="t-14r c-secondary">{note}</p>
    </>
  )
}

function ChannelFields() {
  const [v, setV] = useState({ sns: '', web: '', contact: '' })
  const set = (k) => (val) => setV((o) => ({ ...o, [k]: val }))
  return (
    <>
      <FormField label="SNS 주소" placeholder="SNS 주소 입력" value={v.sns} onChange={set('sns')} />
      <FormField label="웹사이트" placeholder="웹사이트 주소 입력" value={v.web} onChange={set('web')} />
      <FormField label="문의 연락처" placeholder="문의용 이메일 또는 연락처 입력" value={v.contact} onChange={set('contact')} />
    </>
  )
}

/* BR-03 ~ BR-03D */
const MORE = [
  {
    heading: '작업에 담긴 이야기를 들려주세요.',
    sub: '모두 선택 항목이에요. 지금 떠오르는 내용만 적어도 괜찮아요.',
    body: () => <StoryFields />,
  },
  {
    heading: '브랜드다운 말투를 정해볼까요?',
    sub: '원하는 말투를 고르고, 쓰고 싶은 문장과 피할 표현을 알려주세요.',
    body: () => <ToneFields />,
  },
  {
    heading: '브랜드를 보여줄 자료가 있나요?',
    sub: '로고·참고 이미지·대표 컬러가 없어도 다음으로 넘어갈 수 있어요.',
    body: () => <AssetFields note="로고와 사진은 원본으로 보관해요. 자료가 없어도 건너뛸 수 있어요." />,
  },
  {
    heading: '어디에서 브랜드를 만날 수 있나요?',
    sub: '운영 중인 채널과 문의받을 연락처만 적어주세요. 모두 선택 사항이에요.',
    body: () => <ChannelFields />,
  },
]

export function BrandMore({ step }) {
  const i = Math.min(Math.max(Number(step) - 1, 0), 3)
  const s = MORE[i]
  const nextTo = i === 3 ? '/brand/more/review' : `/brand/more/${i + 2}`
  return (
    <SetupLayout
      progress={<Progress title="추가 정보 · 선택" status={`${i + 1} / 4`} labels={MORE_STEPS} current={i} />}
      heading={s.heading}
      sub={s.sub}
      prev={() => go(i === 0 ? '/brand/setup/review' : `/brand/more/${i}`)}
      secondary={SKIP(nextTo)}
      next={[i === 3 ? '입력 내용 확인' : '다음', () => go(nextTo)]}
    >
      {s.body()}
    </SetupLayout>
  )
}

/* BR-03E */
export function BrandMoreReview() {
  const rows = [
    ['브랜드와 작업 분야', '온결 공방 · 장신구', '/brand/setup/2'],
    ['브랜드 소개', INTRO, '/brand/setup/2'],
    ['이야기와 고객', '칠보로 오래 쓸 물건을 만드는 일 · 자신의 취향을 표현하는 장신구를 찾는 사람', '/brand/more/1'],
    ['말투와 표현', '담백한 · 따뜻한 / 과장된 최상급 표현은 피하기', '/brand/more/2'],
    ['로고·참고 이미지·대표 컬러', '나중에 추가', '/brand/more/3'],
    ['외부 채널과 문의', '나중에 입력', '/brand/more/4'],
  ]
  return (
    <SetupLayout
      progress={<Progress title="추가 정보 완료" status="완료" labels={MORE_STEPS} current={3} done />}
      heading="브랜드 정보를 확인해 주세요."
      sub="입력한 정보는 프로젝트에서 공통으로 참고해요. 내용을 확인하고 다음으로 이어가세요."
      prev={() => go('/brand/more/4')}
      next={['저장하고 다음', () => go('/projects/new')]}
    >
      <div className="col">
        {rows.map(([l, v, to]) => (
          <SummaryRow key={l} label={l} value={v} onEdit={() => go(to)} />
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
  const [name, setName] = useState('칠보 팔찌 컬렉션')
  const [purposes, setPurposes] = useState(['펀딩', 'SNS 홍보'])
  const [goal, setGoal] = useState('칠보 팔찌의 첫 펀딩 공개와 SNS 홍보 콘텐츠 준비를 마칩니다.')
  const [due, setDue] = useState('')
  const [desc, setDesc] = useState('')
  const [results, setResults] = useState(['상세페이지', 'SNS 글'])
  return (
    <AppShell scope="project">
      <Page
        title="이번 작업의 목표를 정하고 시작해요"
        sub="프로젝트명과 목표부터 적어주세요. 제품·날짜·필요한 결과물은 나중에 바꿀 수 있어요."
        footer={
          <>
            <Button variant="secondary" onClick={() => go('/brand/basic')}>
              브랜드 공통 정보 보기
            </Button>
            <Button onClick={() => go('/home')}>프로젝트 만들기</Button>
          </>
        }
      >
        <div className="col g24">
          <div className="card card--r8" style={{ padding: '16px 24px', gap: 8 }}>
            <p className="t-16sb">연결된 브랜드 · 공통 정보</p>
            <p className="t-18sb">{brand.name}</p>
            <p className="t-16r">{INTRO}</p>
            <p className="t-14r c-secondary">저장한 브랜드 소개·말투·자산을 참고해요. 이번 프로젝트에서 다시 입력하지 않아도 돼요.</p>
          </div>
          <FormField label="프로젝트명(필수)" value={name} onChange={setName} />
          <div className="col g8">
            <p className="t-14m">이번에 하려는 작업</p>
            <ChipGroup options={PURPOSES} value={purposes} onChange={setPurposes} />
            <p className="t-13r">펀딩·SNS 등 필요한 작업을 함께 선택할 수 있어요.</p>
          </div>
          <FormField multiline label="목표(필수)" hint="누구에게 무엇을 보여주거나 준비하려는지 적어주세요." value={goal} onChange={setGoal} />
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
  const [name, setName] = useState(brand.name)
  const [artist, setArtist] = useState('')
  const [cats, setCats] = useState(['장신구'])
  const [intro, setIntro] = useState(INTRO)
  return (
    <AppShell scope="project">
      <Page
        title="브랜드의 기본 정보부터 정리해요"
        sub="브랜드명과 작업 분야만 먼저 적고, 소개와 표현 기준은 나중에 보완할 수 있어요."
        footer={<Button onClick={() => go('/workspace')}>저장</Button>}
      >
        <div className="col g24">
          <FormField label="브랜드명(필수)" hint="공방·브랜드의 이름이에요. 아직 정하지 않았다면 임시 이름으로 시작해도 돼요." value={name} onChange={setName} />
          <FormField label="작가명" placeholder="예: 작가 활동명" hint="브랜드명과 달라도 돼요. 로그인 계정의 이름과 별도로 사용해요." value={artist} onChange={setArtist} />
          <CategoryField value={cats} onChange={setCats} />
          <FormField multiline label="한 줄 소개" hint="무엇을 만드는 브랜드인지 짧게 적어주세요. 지금은 건너뛰어도 괜찮아요." value={intro} onChange={setIntro} />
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
          <p className="t-16r">{intro}</p>
          <p className="t-14r pre">{`주요 분야 · ${cats.join(', ') || '미정'}  /  작가명 · ${artist || '나중에 입력'}`}</p>
          <p className="t-14r c-secondary">저장한 소개·말투·자산은 여러 프로젝트에서 공통으로 참고해요. 이미 검토한 문서는 적용 여부를 따로 확인해요.</p>
        </div>
      </Page>
    </AppShell>
  )
}

/* ── GLOBAL / 브랜드 설정 · 선택 정보 ── */
export function BrandSettingsExtra() {
  return (
    <AppShell scope="project">
      <Page
        title="브랜드의 이야기와 표현 기준을 더해요"
        sub="모두 선택 항목이에요. 아는 내용만 적고, 필요한 그룹부터 나중에 보완할 수 있어요."
        footer={
          <>
            <p className="t-14r grow">선택 정보는 비워도 저장할 수 있어요. 기존 문서에는 확인 후 적용해요.</p>
            <Button variant="text" onClick={() => go('/brand/basic')}>
              나중에 입력
            </Button>
            <Button onClick={() => go('/brand/basic')}>저장</Button>
          </>
        }
      >
        <div className="col g24">
          <div className="col g24">
            <p className="t-16sb">작업 이야기와 고객</p>
            <StoryFields />
          </div>
          <div className="col g24">
            <p className="t-16sb">말투와 표현 기준</p>
            <ToneFields labelClass={null} />
          </div>
          <div className="col g24">
            <p className="t-16sb">로고·이미지·브랜드 색</p>
            <AssetFields note="로고·사진은 원본을 유지해요. 브랜드 자산으로 저장해 다른 프로젝트와 문서에서 다시 사용할 수 있어요." />
          </div>
          <div className="col g24">
            <p className="t-16sb">외부 채널과 문의</p>
            <ChannelFields />
          </div>
        </div>
        <div className="card card--r8">
          <p className="t-20sb" style={{ letterSpacing: '-0.4px' }}>
            {brand.name}
          </p>
          <p className="t-14r">장신구 · 기본 정보 입력 완료</p>
          <p className="t-16r">기본 소개·작업 이야기·말투·시각 자산을 브랜드 공통 정보로 저장해요.</p>
          <div>
            <Button variant="secondary" onClick={() => go('/brand/basic')}>
              기본 정보 보기
            </Button>
          </div>
        </div>
      </Page>
    </AppShell>
  )
}
