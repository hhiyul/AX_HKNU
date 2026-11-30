// HF-BR-02 프로젝트 생성
// 백엔드 /projects: name·brand_id·description·purposes·target_date 를 저장한다. 목표는 description 앞부분에 담는다.
// '직접 입력'을 고르면 입력한 목적을 함께 저장한다.
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, ChoiceGroup, Field, FormLayout, Page, Toast } from '../components/ui.jsx'
import * as wsApi from '../api/workspace.js'
import { SAMPLE_MODE } from '../api/client.js'
import { go, paths } from '../router.js'
import { useWorkspace } from '../workspace.jsx'

const PURPOSES = ['펀딩', 'SNS 홍보', '전시', '직접 입력']

export default function ProjectCreate() {
  const ws = useWorkspace()
  const brand = ws.brand
  const [name, setName] = useState('')
  const [purposes, setPurposes] = useState([])
  const [goal, setGoal] = useState('')
  const [desc, setDesc] = useState('')
  const [custom, setCustom] = useState('')
  const [targetDate, setTargetDate] = useState('')
  const chosen = [...purposes.filter((p) => p !== '직접 입력'), ...(purposes.includes('직접 입력') && custom.trim() ? [custom.trim()] : [])]
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const ready = name.trim() && chosen.length && goal.trim()

  const create = async () => {
    if (!ready || busy) return
    if (SAMPLE_MODE) { go(paths.home); return }
    setBusy(true)
    try {
      const description = [goal.trim(), desc.trim()].filter(Boolean).join('\n\n')
      ws.putProject(await wsApi.createProject({
        name: name.trim(), brand_id: brand.id, description, purposes: chosen, target_date: targetDate || null,
      }))
      go(paths.home)
    } catch (err) {
      setBusy(false)
      setToast(err.message)
    }
  }

  return (
    <Shell mode="brand" section="setupProject">
      <Page
        title="어떤 프로젝트를 시작할까요?"
        subtitle="목적이 여러 개여도 제품·문서·할 일을 한곳에서 관리해요."
        footer={{
          note: ready ? '' : '프로젝트명·목적·목표를 입력해주세요.',
          children: (
            <div className="btn-row btn-row--tight">
              <Button href={paths.setupBrand}>브랜드 설정</Button>
              <Button tone="ink" disabled={!ready || busy} onClick={create}>프로젝트 만들기</Button>
            </div>
          ),
        }}
      >
        <FormLayout aside={
          <>
            <div className="card card--muted">
              <p className="t-ui">이 프로젝트의 브랜드</p>
              <a className="t-section" href={`#${paths.setupBrand}`}>{brand?.name}</a>
              <p className="t-control">{brand?.intro}</p>
            </div>
            <div className="card">
              <p className="t-row-title">함께 준비할 목적</p>
              <p className="t-control">{chosen.join(' · ') || '선택 전'}</p>
              <p className="t-ui">문서와 할 일을 목적에 연결하면 준비 상태를 확인할 수 있어요.</p>
            </div>
          </>
        }>
          <Field id="project-name" label="프로젝트명 · 필수" value={name} maxLength={200} placeholder="프로젝트명 입력"
            onChange={(e) => setName(e.target.value)} />
          <ChoiceGroup label="목적 · 필수" help="여러 목적을 선택할 수 있어요."
            options={PURPOSES} value={purposes} onChange={setPurposes} />
          {purposes.includes('직접 입력') && (
            <Field id="project-purpose-custom" label="직접 입력한 목적" value={custom} maxLength={50} placeholder="예: 공방 클래스"
              onChange={(e) => setCustom(e.target.value)} />
          )}
          <Field id="project-goal" multiline label="목표 · 필수" help="이 프로젝트에서 달성하고 싶은 결과를 적어주세요."
            value={goal} placeholder="예: 첫 펀딩 공개와 SNS 홍보 콘텐츠 준비를 마칩니다." onChange={(e) => setGoal(e.target.value)} />
          <div className="field-row field-row--labeled">
            <p className="t-ui field-row__label">선택 정보</p>
            <Field id="project-date" type="date" label="목표일" value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)} />
            <Field id="project-desc" label="프로젝트 설명" placeholder="추가 설명 입력" value={desc}
              onChange={(e) => setDesc(e.target.value)} />
          </div>
        </FormLayout>
      </Page>
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}
