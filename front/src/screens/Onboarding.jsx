// ON-01 ~ ON-03 처음 시작 안내
// 고른 분야·단계·첫 작업은 이 탭 안에서만 기억한다(프로필에 저장할 칸이 없다). 첫 작업을 고르면 그 화면으로 보낸다.
import { useState } from 'react'
import { go } from '../lib/router.js'
import { useSession } from '../lib/session.jsx'
import { Button, Choice, Notice } from '../components/ui.jsx'

const KEY = 'ax.onboarding'
const recall = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '{}')
  } catch {
    return {}
  }
}
const remember = (patch) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...recall(), ...patch }))
  } catch {
    /* 저장소를 못 쓰는 브라우저 */
  }
}

function OnboardingLayout({ children }) {
  return (
    <div className="onboarding scroll-y">
      <div className="col g24" style={{ width: 900 }}>
        {children}
      </div>
    </div>
  )
}

/* ON-01 */
export function GettingStarted() {
  return (
    <OnboardingLayout>
      <p className="en t-24sb c-accent center wfull">AX STUDIO</p>
      <h1 className="t-30b center">작가님의 작업, 혼자서도 차근차근 준비해요.</h1>
      <p className="t-14r c-secondary center">서비스 소개 · 창작자 현황 · 이용 목적을 간단히 살펴볼게요.</p>
      <Notice title="흩어진 정보를 모아요.">사진·메모·제품 정보를 모아 다시 찾기 쉽게 정리해요.</Notice>
      <Notice title="필요할 때 AI와 함께해요.">AI가 제안하면 작가님이 확인하고 반영할 내용을 골라요.</Notice>
      <Notice title="다음 할 일을 이어가요.">제품·문서·일정·정산을 같은 프로젝트에서 관리해요.</Notice>
      <div className="row g12 wrap">
        <Button onClick={() => go('/onboarding/2')}>내 작업 이야기 시작하기</Button>
        <Button variant="secondary" onClick={() => go('/workspace')}>
          나중에 할게요
        </Button>
      </div>
    </OnboardingLayout>
  )
}

const FIELDS = ['공예·핸드메이드', '일러스트·디자인', '문구·굿즈', '기타']
const STAGES = ['준비 중', '작품 제작 중', '판매 경험 있음']

/* ON-02 */
export function CreatorContext() {
  const [field, setFieldState] = useState(() => (FIELDS.includes(recall().field) ? recall().field : FIELDS[0]))
  const [stage, setStageState] = useState(() => (STAGES.includes(recall().stage) ? recall().stage : STAGES[1]))
  const setField = (v) => {
    setFieldState(v)
    remember({ field: v })
  }
  const setStage = (v) => {
    setStageState(v)
    remember({ stage: v })
  }
  return (
    <OnboardingLayout>
      <p className="en t-24sb c-accent">AX STUDIO</p>
      <h1 className="t-30b">어떤 창작 활동을 하고 계신가요?</h1>
      <p className="t-14r c-secondary">추천에 필요한 정보만 먼저 알려주세요. 자세한 내용은 나중에 추가할 수 있어요.</p>
      <p className="t-14r">창작 분야</p>
      <div className="row g12">
        {FIELDS.map((f) => (
          <Choice key={f} selected={field === f} onClick={() => setField(f)}>
            {f}
          </Choice>
        ))}
      </div>
      <p className="t-14r">활동 단계</p>
      <div className="row g12">
        {STAGES.map((s) => (
          <Choice key={s} selected={stage === s} onClick={() => setStage(s)}>
            {s}
          </Choice>
        ))}
      </div>
      <div className="row g12 wrap">
        <Button
          onClick={() => {
            remember({ field, stage })
            go('/onboarding/3')
          }}
        >
          이용 목적 선택
        </Button>
        <Button variant="secondary" onClick={() => go('/onboarding/1')}>
          이전
        </Button>
      </div>
    </OnboardingLayout>
  )
}

const GOALS = [
  ['브랜드 정리', '소개·브랜드 방향'],
  ['제품 정보 정리', '사진·소재·가격'],
  ['펀딩 준비', '제품·리워드·문서'],
  ['무엇부터 할지 살펴보기', '전체 작업 보기'],
]

/* ON-03 */
// 첫 작업 → 갈 화면. 프로젝트·브랜드가 아직 없으면 먼저 만들게 한다.
function startPath(goal, { brands, projects }) {
  if (goal === '브랜드 정리') return brands.length ? '/brand/basic' : '/brands/new'
  if (goal === '제품 정보 정리') return projects.length ? '/products' : '/projects/new'
  if (goal === '펀딩 준비') return projects.length ? '/docs/new/funding' : '/projects/new'
  return '/workspace'
}

export function FirstGoal() {
  const session = useSession()
  const [goal, setGoalState] = useState(() => (GOALS.some(([t]) => t === recall().goal) ? recall().goal : null))
  const setGoal = (v) => {
    setGoalState(v)
    remember({ goal: v })
  }
  return (
    <OnboardingLayout>
      <p className="en t-24sb c-accent">AX STUDIO</p>
      <h1 className="t-30b">지금 가장 먼저 하고 싶은 일을 골라 주세요.</h1>
      <p className="t-14r c-secondary">시작할 작업을 골라주세요. 다른 작업은 홈에서 언제든 시작할 수 있어요.</p>
      {GOALS.map(([title, desc]) => (
        <button
          key={title}
          type="button"
          className="record-row"
          aria-pressed={goal === title}
          onClick={() => setGoal(title)}
          style={{ height: 80 }}
        >
          <span className="grow t-14m">{title}</span>
          <span className="t-14r" style={{ width: 200 }}>
            {desc}
          </span>
          <span className="t-14m c-brand right" style={{ width: 80 }}>
            {goal === title ? '선택됨' : '선택'}
          </span>
        </button>
      ))}
      <div className="row g12 wrap">
        <Button onClick={() => go(goal ? startPath(goal, session) : '/workspace')}>{goal ? '선택한 작업 시작하기' : '워크스페이스로'}</Button>
        <Button variant="secondary" onClick={() => go('/onboarding/2')}>
          이전
        </Button>
      </div>
    </OnboardingLayout>
  )
}
