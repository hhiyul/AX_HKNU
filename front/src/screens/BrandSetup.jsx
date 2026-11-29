// HF-BR-01 브랜드 설정 · 필수 정보 / HF-BR-03 브랜드 설정 · 선택 정보
import { useState } from 'react'
import productPhoto from '../assets/product-bracelet.png'
import Shell from '../components/Shell.jsx'
import { Button, ChoiceGroup, Divider, Field, FormLayout, Page, Photo, Section } from '../components/ui.jsx'
import { brand } from '../data/sample.js'
import { paths } from '../router.js'

const FIELDS = ['장신구', '생활 소품', '의류', '직접 입력']
const TONES = ['담백한', '따뜻한', '전문적인', '경쾌한']

function RequiredStep() {
  const [name, setName] = useState(brand.name)
  const [intro, setIntro] = useState(brand.intro)
  const [fields, setFields] = useState(brand.fields)
  const done = [name.trim(), intro.trim(), fields.length].filter(Boolean).length

  return (
    <Page
      title="브랜드의 기본 정보를 알려주세요"
      subtitle="프로젝트와 문서 작성에 함께 사용할 정보예요."
      footer={{
        note: `필수 정보 ${done}개 입력 완료`,
        children: <Button tone="blue" href={paths.setupProject} aria-disabled={done < 3 || undefined}>저장하고 프로젝트 만들기</Button>,
      }}
    >
      <FormLayout aside={
        <>
          <div className="card card--muted">
            <p className="t-ui">브랜드 소개</p>
            <p className="t-section">{name || '브랜드명'}</p>
            <p className="t-control">{intro}</p>
            <p className="t-ui">주요 분야 · {fields.join(' · ') || '선택 전'}</p>
          </div>
          <p className="t-control">이 정보는 브랜드의 여러 프로젝트에서 AI와 문서 작성에 함께 활용해요.</p>
        </>
      }>
        <Field id="brand-name" label="브랜드명 · 필수" value={name} onChange={(e) => setName(e.target.value)} />
        <Field id="brand-intro" multiline label="한 줄 소개 · 필수" help="무엇을 만드는 브랜드인지 짧게 소개해주세요."
          value={intro} onChange={(e) => setIntro(e.target.value)} />
        <ChoiceGroup label="주요 제품·작업 분야 · 필수" help="여러 분야를 선택할 수 있어요."
          options={FIELDS} value={fields} onChange={setFields} />
        <Divider />
        <div className="btn-row"><Button href={paths.setupBrandMore}>브랜드 표현·운영 정보 추가 (선택)</Button></div>
        <p className="t-ui">주요 고객·말투·로고·컬러·연락처는 나중에 추가해도 돼요.</p>
      </FormLayout>
    </Page>
  )
}

function OptionalStep() {
  const [tones, setTones] = useState(['담백한', '따뜻한'])
  return (
    <Page
      title="브랜드 표현을 더해보세요"
      subtitle="필요한 정보부터 채우고, 나중에 이어서 수정할 수 있어요."
      footer={{
        note: '선택 정보는 나중에도 수정할 수 있어요.',
        children: (
          <div className="btn-row btn-row--tight">
            <Button href={paths.setupProject}>나중에 입력</Button>
            <Button tone="blue" href={paths.setupProject}>저장하고 프로젝트 만들기</Button>
          </div>
        ),
      }}
    >
      <FormLayout aside={
        <div className="card card--muted">
          <a className="t-section" href={`#${paths.setupBrand}`}>{brand.name}</a>
          <p className="t-ui">{brand.fields.join(' · ')} · 기본 정보 입력 완료</p>
          <p className="t-control">브랜드 표현·운영 정보는 선택 항목이에요.</p>
          <div className="btn-row"><Button href={paths.setupBrand}>기본 정보 보기</Button></div>
        </div>
      }>
        <Section title="고객과 제작 가치">
          <Field id="brand-customer" label="주요 고객 · 선택" defaultValue="일상에서 자신의 취향을 표현하는 장신구를 찾는 사람" />
          <Field id="brand-value" multiline label="차별점·제작 가치 · 선택" help="브랜드 소개와 사업계획서에 활용해요."
            defaultValue="직접 색을 입히고 구워낸 칠보 장식으로 오래 쓸 물건을 만듭니다." />
        </Section>
        <Section title="말투와 표현">
          <ChoiceGroup label="말투" options={TONES} value={tones} onChange={setTones} />
          <Field id="brand-example" multiline label="표현 예시 · 선택" help="브랜드답다고 느끼는 문장을 적어주세요."
            defaultValue="오늘의 옷차림에 작은 색 하나를 더해보세요." />
          <Field id="brand-avoid" label="피할 표현 · 선택" defaultValue="과장된 최상급 표현" />
        </Section>
        <Section title="시각 자료">
          <div className="row">
            <Photo src={productPhoto} meta="선택 정보" width={192} />
            <Photo src={productPhoto} meta="선택 정보" width={192} />
          </div>
          <Field id="brand-color" label="대표 컬러 · 선택" placeholder="색상 코드 입력" help="문서 표지 등에 활용할 컬러를 추가할 수 있어요." />
        </Section>
        <Section title="운영 정보">
          <Field id="brand-sns" label="SNS 주소 · 선택" placeholder="SNS 주소 입력" />
          <Field id="brand-web" label="웹사이트 · 선택" placeholder="웹사이트 주소 입력" />
          <Field id="brand-contact" label="문의 연락처 · 선택" placeholder="문의용 이메일 또는 연락처 입력" />
        </Section>
      </FormLayout>
    </Page>
  )
}

export default function BrandSetup({ step = 'required' }) {
  return (
    <Shell mode="brand" section="setupBrand">
      {step === 'more' ? <OptionalStep /> : <RequiredStep />}
    </Shell>
  )
}
