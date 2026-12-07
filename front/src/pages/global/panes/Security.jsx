// 설정 · 보안 (Figma 수정본 'GL / 보안')
import { go, replace } from '../../../lib/router.js'
import { useStore } from '../../../data/store.js'
import { Act, Row, Sec, logout } from '../parts.jsx'

export default function Security() {
  const email = useStore((s) => s.user?.email || s.session?.email || '')
  return (
    <div className="gl-set__scroll">
      <div className="gl-pane">
        <p className="gl-desc">로그인 정보와 작업실에서 사용하는 계정을 확인해요.</p>
        <Sec>로그인 정보</Sec>
        <Row label="로그인 방식" value="이메일" desc="이메일과 비밀번호로 작업실에 로그인해요." />
        <Row label="로그인한 계정" value={email} desc="현재 계정의 프로필과 이름은 계정 메뉴에서 관리해요.">
          <Act onClick={() => replace('/settings/account')}>계정 보기</Act>
        </Row>
        <Row label="비밀번호" desc="비밀번호를 잊었거나 변경이 필요할 때 다시 설정해요.">
          <Act onClick={() => go('/reset')}>재설정</Act>
        </Row>
        <Sec>작업 데이터와 로그아웃</Sec>
        <Row label="작업 데이터 안내" desc="저장 위치와 자료 관리 방법을 데이터 관리에서 확인해요.">
          <Act onClick={() => replace('/settings/data')}>확인</Act>
        </Row>
        <Row label="로그아웃" desc="현재 계정에서 나가요. 다시 사용하려면 로그인이 필요해요.">
          <Act onClick={logout}>로그아웃</Act>
        </Row>
      </div>
    </div>
  )
}
