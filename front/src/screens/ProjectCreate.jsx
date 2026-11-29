// HF-BR-02 프로젝트 생성
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, ChoiceGroup, Field, FormLayout, Page } from '../components/ui.jsx'
import { brand, project } from '../data/sample.js'
import { paths } from '../router.js'

const PURPOSES = ['펀딩', 'SNS 홍보', '전시', '직접 입력']

export default function ProjectCreate() {
  const [name, setName] = useState(project.name)
  const [purposes, setPurposes] = useState(project.purposes)
  const [goal, setGoal] = useState('칠보 팔찌의 첫 펀딩 공개와 SNS 홍보 콘텐츠 준비를 마칩니다.')
  const ready = name.trim() && purposes.length && goal.trim()

  return (
    <Shell mode="brand" section="setupProject">
      <Page
        title="어떤 프로젝트를 시작할까요?"
        subtitle="목적이 여러 개여도 제품·문서·할 일을 한곳에서 관리해요."
        footer={{
          note: ready ? '필수 정보 입력 완료' : '프로젝트명·목적·목표를 입력해주세요.',
          children: (
            <div className="btn-row btn-row--tight">
              <Button href={paths.setupBrand}>브랜드 설정</Button>
              <Button tone="ink" href={ready ? `${paths.home}?state=empty` : undefined} aria-disabled={!ready || undefined}>프로젝트 만들기</Button>
            </div>
          ),
        }}
      >
        <FormLayout aside={
          <>
            <div className="card card--muted">
              <p className="t-ui">이 프로젝트의 브랜드</p>
              <a className="t-section" href={`#${paths.setupBrand}`}>{brand.name}</a>
              <p className="t-control">{brand.intro}</p>
            </div>
            <div className="card">
              <p className="t-row-title">함께 준비할 목적</p>
              <p className="t-control">{purposes.join(' · ') || '선택 전'}</p>
              <p className="t-ui">문서와 할 일을 목적에 연결하면 준비 상태를 확인할 수 있어요.</p>
            </div>
          </>
        }>
          <Field id="project-name" label="프로젝트명 · 필수" value={name} onChange={(e) => setName(e.target.value)} />
          <ChoiceGroup label="목적 · 필수" help="여러 목적을 선택할 수 있어요." options={PURPOSES} value={purposes} onChange={setPurposes} />
          <Field id="project-goal" multiline label="목표 · 필수" help="이 프로젝트에서 달성하고 싶은 결과를 적어주세요."
            value={goal} onChange={(e) => setGoal(e.target.value)} />
          <div className="field-row">
            <Field id="project-date" type="date" label="목표일 · 선택" help="나중에 정해도 돼요." />
            <Field id="project-desc" label="프로젝트 설명 · 선택" placeholder="추가 설명 입력" />
          </div>
        </FormLayout>
      </Page>
    </Shell>
  )
}
