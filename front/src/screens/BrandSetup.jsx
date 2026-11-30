// HF-BR-01 브랜드 설정 · 필수 정보 / HF-BR-03 브랜드 설정 · 선택 정보
// 백엔드 /brands: name·description(한 줄 소개)·keywords(분야)·target_customer·colors와
// 선택 정보(value·tones·expression_example·avoid_expressions·sns_url·website·contact)를 저장한다.
// ?new=1 이면 새 브랜드를 만들고, 아니면 지금 고른 브랜드를 고친다.
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, ChoiceGroup, Divider, Field, FormLayout, Page, Section, Toast } from '../components/ui.jsx'
import * as wsApi from '../api/workspace.js'
import { SAMPLE_MODE } from '../api/client.js'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const FIELDS = ['장신구', '생활 소품', '의류']
const CUSTOM = '직접 입력'
const TONES = ['담백한', '따뜻한', '전문적인', '경쾌한']

function RequiredStep({ target }) {
  const ws = useWorkspace()
  const [name, setName] = useState(target?.name || '')
  const [intro, setIntro] = useState(target?.intro || '')
  const known = (target?.fields || []).filter((f) => FIELDS.includes(f))
  const custom = (target?.fields || []).filter((f) => !FIELDS.includes(f)).join(', ')
  const [fields, setFields] = useState(custom ? [...known, CUSTOM] : known)
  const [customField, setCustomField] = useState(custom)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')

  const keywords = [
    ...fields.filter((f) => f !== CUSTOM),
    ...(fields.includes(CUSTOM) ? customField.split(',').map((s) => s.trim()).filter(Boolean) : []),
  ]
  const done = [name.trim(), intro.trim(), keywords.length].filter(Boolean).length

  const save = async (next) => {
    if (done < 3 || busy) return
    if (SAMPLE_MODE) { go(next); return }
    setBusy(true)
    const body = { name: name.trim(), description: intro.trim(), keywords }
    try {
      // 새로 만들 때는 생성 후 완료 상태로 바꾼다(생성 요청은 status를 받지 않음).
      const saved = target
        ? await wsApi.updateBrand(target.id, { ...body, status: 'completed' })
        : await wsApi.updateBrand((await wsApi.createBrand(body)).id, { status: 'completed' })
      ws.putBrand(saved)
      go(next)
    } catch (err) {
      setBusy(false)
      setToast(err.message)
    }
  }

  return (
    <Page
      title="브랜드의 기본 정보를 알려주세요"
      subtitle="프로젝트와 문서 작성에 함께 사용할 정보예요."
      footer={{
        note: `필수 정보 ${done}개 입력 완료`,
        children: <Button tone="blue" disabled={done < 3 || busy} onClick={() => save(paths.setupProject)}>저장하고 프로젝트 만들기</Button>,
      }}
    >
      <FormLayout aside={
        <>
          <div className="card card--muted">
            <p className="t-ui">브랜드 소개</p>
            <p className="t-section">{name || '브랜드명'}</p>
            <p className="t-control">{intro || '한 줄 소개를 입력하면 여기에 보여요.'}</p>
            <p className="t-ui">주요 분야 · {keywords.join(' · ') || '선택 전'}</p>
          </div>
          <p className="t-control">이 정보는 브랜드의 여러 프로젝트에서 AI와 문서 작성에 함께 활용해요.</p>
        </>
      }>
        <Field id="brand-name" label="브랜드명 · 필수" value={name} maxLength={200} placeholder="브랜드명 입력"
          onChange={(e) => setName(e.target.value)} />
        <Field id="brand-intro" multiline label="한 줄 소개 · 필수" help="무엇을 만드는 브랜드인지 짧게 소개해주세요."
          value={intro} maxLength={5000} placeholder="예: 직접 만든 장신구로 일상에 작은 색을 더하는 공방입니다."
          onChange={(e) => setIntro(e.target.value)} />
        <ChoiceGroup label="주요 제품·작업 분야 · 필수" help="여러 분야를 선택할 수 있어요."
          options={[...FIELDS, CUSTOM]} value={fields} onChange={setFields} />
        {fields.includes(CUSTOM) && (
          <Field id="brand-field-custom" label="직접 입력한 분야" help="여러 개면 쉼표로 나눠주세요."
            value={customField} onChange={(e) => setCustomField(e.target.value)} />
        )}
        <Divider />
        <div className="btn-row">
          <Button disabled={done < 3 || busy} onClick={() => save(paths.setupBrandMore)}>브랜드 표현·운영 정보 추가 (선택)</Button>
        </div>
        <p className="t-ui">주요 고객·말투·로고·컬러·연락처는 나중에 추가해도 돼요.</p>
      </FormLayout>
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Page>
  )
}

function OptionalStep({ target }) {
  const ws = useWorkspace()
  const [customer, setCustomer] = useState(target.targetCustomer)
  const [colors, setColors] = useState(target.colors.join(', '))
  const [tones, setTones] = useState(target.tones || [])
  const [more, setMore] = useState({
    value: target.value || '', example: target.example || '', avoid: target.avoid || '',
    sns: target.sns || '', website: target.website || '', contact: target.contact || '',
  })
  const put = (k) => (e) => setMore({ ...more, [k]: e.target.value })
  const text = (v) => v.trim() || null
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')

  const save = async () => {
    if (SAMPLE_MODE) { go(paths.setupProject); return }
    setBusy(true)
    try {
      ws.putBrand(await wsApi.updateBrand(target.id, {
        target_customer: customer.trim() || null,
        colors: colors.split(',').map((c) => c.trim()).filter(Boolean),
        value: text(more.value),
        tones,
        expression_example: text(more.example),
        avoid_expressions: text(more.avoid),
        sns_url: text(more.sns),
        website: text(more.website),
        contact: text(more.contact),
      }))
      go(paths.setupProject)
    } catch (err) {
      setBusy(false)
      setToast(err.message)
    }
  }

  return (
    <Page
      title="브랜드 표현을 더해보세요"
      subtitle="필요한 정보부터 채우고, 나중에 이어서 수정할 수 있어요."
      footer={{
        note: '선택 정보는 나중에도 수정할 수 있어요.',
        children: (
          <div className="btn-row btn-row--tight">
            <Button href={paths.setupProject}>나중에 입력</Button>
            <Button tone="blue" disabled={busy} onClick={save}>저장하고 프로젝트 만들기</Button>
          </div>
        ),
      }}
    >
      <FormLayout aside={
        <div className="card card--muted">
          <a className="t-section" href={`#${paths.setupBrand}`}>{target.name}</a>
          <p className="t-ui">{target.fields.join(' · ')} · 기본 정보 입력 완료</p>
          <p className="t-control">브랜드 표현·운영 정보는 선택 항목이에요.</p>
          <div className="btn-row"><Button href={paths.setupBrand}>기본 정보 보기</Button></div>
        </div>
      }>
        <Section title="고객과 제작 가치">
          <Field id="brand-customer" label="주요 고객 · 선택" value={customer} placeholder="주요 고객 입력"
            onChange={(e) => setCustomer(e.target.value)} />
          <Field id="brand-value" multiline label="차별점·제작 가치 · 선택" help="브랜드 소개와 사업계획서에 활용해요."
            value={more.value} maxLength={5000} onChange={put('value')} />
        </Section>
        <Section title="말투와 표현">
          <p className="t-ui c-body">AI가 SNS 글과 문서를 쓸 때 말투·표현 예시·피할 표현을 참고해요.</p>
          <ChoiceGroup label="말투" options={TONES} value={tones} onChange={setTones} />
          <Field id="brand-example" multiline label="표현 예시 · 선택" help="브랜드답다고 느끼는 문장을 적어주세요."
            value={more.example} maxLength={5000} onChange={put('example')} />
          <Field id="brand-avoid" label="피할 표현 · 선택" value={more.avoid} maxLength={5000} onChange={put('avoid')} />
        </Section>
        <Section title="시각 자료">
          <Field id="brand-color" label="대표 컬러 · 선택" placeholder="색상 코드 입력 (예: #445AD2, #F1F3FF)" value={colors}
            onChange={(e) => setColors(e.target.value)} help="여러 개면 쉼표로 나눠주세요. 문서 표지 등에 활용해요." />
        </Section>
        <Section title="운영 정보">
          <Field id="brand-sns" label="SNS 주소 · 선택" placeholder="SNS 주소 입력" value={more.sns} maxLength={200} onChange={put('sns')} />
          <Field id="brand-web" label="웹사이트 · 선택" placeholder="웹사이트 주소 입력" value={more.website} maxLength={200} onChange={put('website')} />
          <Field id="brand-contact" label="문의 연락처 · 선택" placeholder="문의용 이메일 또는 연락처 입력" value={more.contact} maxLength={200} onChange={put('contact')} />
        </Section>
      </FormLayout>
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Page>
  )
}

export default function BrandSetup({ step = 'required', isNew }) {
  const ws = useWorkspace()
  const target = isNew ? null : ws.brand
  // 선택 정보는 이미 만든 브랜드에만 더할 수 있다.
  const more = step === 'more' && target
  return (
    <Shell mode="brand" section="setupBrand">
      {more
        ? <OptionalStep key={target.id} target={target} />
        : <RequiredStep key={target?.id || 'new'} target={target} />}
    </Shell>
  )
}
