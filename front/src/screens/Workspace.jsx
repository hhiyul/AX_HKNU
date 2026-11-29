// HF 15 · 알림함(HF-WS-02) · 내 계정(HF-WS-03)
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Field, Page, Toast } from '../components/ui.jsx'
import { paths } from '../router.js'
import { user } from '../data/sample.js'

const NOTICES = [
  { title: '오늘 할 일 · 공방에 제작 기간 확인', meta: '칠보 팔찌 컬렉션 · 11월 26일', to: paths.schedule },
  { title: '다가오는 할 일 · 제품 사진 촬영', meta: '11월 27일 · 펀딩 / SNS 홍보', to: `${paths.schedule}?view=list` },
  { title: '재고 보충 필요 · 칠보 미니 참', meta: '남은 수량 3개 · 보충 기준 5개', to: paths.product('p2') },
  { title: '문서에 가져온 제품 정보가 변경됐어요', meta: '기본 판매가 30,000원 → 35,000원 · 반영 여부를 확인해주세요.', to: `${paths.doc('fund', 'f03')}?dialog=source` },
  { title: '작성하던 사업계획서를 이어가세요', meta: '마지막 저장 후 3일이 지났어요.', to: paths.doc('business', 'b01') },
]

export function Notifications() {
  return (
    <Shell section="notifications">
      <Page title="알림함" subtitle="브랜드와 프로젝트에서 확인이 필요한 소식을 모았어요.">
        <ul className="notice-list">
          {NOTICES.map((n) => (
            <li key={n.title}>
              <a className="card notice-card" href={`#${n.to}`}>
                <span className="t-heading">{n.title}</span>
                <span className="t-ui">{n.meta}</span>
              </a>
            </li>
          ))}
        </ul>
      </Page>
    </Shell>
  )
}

export function Account() {
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState('creator@example.com')
  const [toast, setToast] = useState('')
  return (
    <Shell section="account">
      <Page title="내 계정" subtitle="계정 정보를 확인하고 로그인 설정을 관리하세요.">
        <div className="account-form stack-16">
          <Field id="account-name" label="이름" value={name} onChange={(e) => setName(e.target.value)} />
          <Field id="account-email" label="이메일" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <div className="btn-row btn-row--tight row--end">
            <Button href={paths.authReset}>비밀번호 재설정</Button>
            <Button tone="blue" disabled={!name.trim() || !email.trim()} onClick={() => setToast('변경 사항을 저장했어요.')}>변경 사항 저장</Button>
          </div>
          <div><Button href={paths.login}>로그아웃</Button></div>
        </div>
      </Page>
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}
