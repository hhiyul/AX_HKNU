// 시작하기: 서비스 소개(ON-01), 창작 분야·활동 단계(ON-02), 처음 할 일(ON-03). 고른 값은 session.onboarding에 둔다.
import { go } from '../../lib/router.js'
import { update, useStore } from '../../data/store.js'
import { Button, Notice } from '../../ui/kit.jsx'
import './start.css'

const FIELDS = ['공예·핸드메이드', '일러스트·디자인', '문구·굿즈', '기타']
const STATUS = ['준비 중', '작품 제작 중', '판매 경험 있음']
const GOALS = [
  ['브랜드 정리', '소개·브랜드 방향'],
  ['제품 정보 정리', '사진·소재·가격'],
  ['펀딩 준비', '제품·리워드·문서'],
  ['무엇부터 할지 살펴보기', '전체 작업 보기'],
]

const setOnb = (k, v) =>
  update((d) => {
    d.session.onboarding = { ...(d.session.onboarding || {}), [k]: v }
  })

function Layout({ center, title, sub, children, actions }) {
  return (
    <div className="st-onb">
      <div className={`st-onb__col ${center ? 'st-onb__col--center' : ''}`}>
        <p className="st-wordmark en">AX STUDIO</p>
        <h1 className="st-onb__title">{title}</h1>
        <p className="st-onb__sub">{sub}</p>
        {children}
        <div className="st-row-actions">{actions}</div>
      </div>
    </div>
  )
}

function PickGroup({ label, options, value, onPick }) {
  return (
    <>
      <p className="st-onb__label" id={`onb-${label}`}>
        {label}
      </p>
      <div className="st-onb__choices" role="radiogroup" aria-labelledby={`onb-${label}`}>
        {options.map((o) => (
          <button key={o} type="button" role="radio" className="st-pick" aria-checked={value === o} onClick={() => onPick(o)}>
            <i className="st-pick__dot" aria-hidden />
            {o}
          </button>
        ))}
      </div>
    </>
  )
}

export function Onboarding1() {
  return (
    <Layout
      center
      title="작가님의 작업, 혼자서도 차근차근 준비해요."
      sub="서비스 소개 · 창작자 현황 · 이용 목적을 간단히 살펴볼게요."
      actions={
        <>
          <Button variant="primary" onClick={() => go('/onboarding/2')}>
            내 작업 이야기 시작하기
          </Button>
          <Button
            onClick={() => {
              update((d) => void (d.session.signedIn = false))
              go('/login')
            }}
          >
            로그인으로
          </Button>
        </>
      }
    >
      <Notice title="흩어진 정보를 모아요.">사진·메모·제품 정보를 모아 다시 찾기 쉽게 정리해요.</Notice>
      <Notice title="필요할 때 AI와 함께해요.">AI가 제안하면 작가님이 확인하고 반영할 내용을 골라요.</Notice>
      <Notice title="다음 할 일을 이어가요.">제품·문서·일정·정산을 같은 프로젝트에서 관리해요.</Notice>
    </Layout>
  )
}

export function Onboarding2() {
  const onb = useStore((s) => s.session?.onboarding) || {}
  return (
    <Layout
      title="어떤 창작 활동을 하고 계신가요?"
      sub="추천에 필요한 정보만 먼저 알려주세요. 자세한 내용은 나중에 추가할 수 있어요."
      actions={
        <>
          <Button variant="primary" onClick={() => go('/onboarding/3')}>
            이용 목적 선택
          </Button>
          <Button onClick={() => go('/onboarding/1')}>이전</Button>
        </>
      }
    >
      <PickGroup label="창작 분야" options={FIELDS} value={onb.field} onPick={(v) => setOnb('field', v)} />
      <PickGroup label="활동 단계" options={STATUS} value={onb.status} onPick={(v) => setOnb('status', v)} />
    </Layout>
  )
}

export function Onboarding3() {
  const onb = useStore((s) => s.session?.onboarding) || {}
  return (
    <Layout
      title="지금 가장 먼저 하고 싶은 일을 골라 주세요."
      sub="시작할 작업을 골라주세요. 다른 작업은 홈에서 언제든 시작할 수 있어요."
      actions={
        <>
          <Button variant="primary" onClick={() => go('/workspace')}>
            워크스페이스로
          </Button>
          <Button onClick={() => go('/onboarding/2')}>이전</Button>
        </>
      }
    >
      {GOALS.map(([title, col]) => (
        <button key={title} type="button" className="st-goal" aria-pressed={onb.goal === title} onClick={() => setOnb('goal', title)}>
          <span className="st-goal__title">{title}</span>
          <span className="st-goal__col">{col}</span>
          <span className="st-goal__end">{onb.goal === title ? '선택됨' : '선택'}</span>
        </button>
      ))}
    </Layout>
  )
}
