// 설정 · 일반 (Figma 'GL / 일반'). 화면 테마 줄은 기존 앱의 기능이라 남겨 둔다.
import { go, replace } from '../../../lib/router.js'
import { MODE, update, useCurrent, useStore } from '../../../data/store.js'
import { applyTheme } from '../../../lib/theme.js'
import { Button } from '../../../ui/kit.jsx'
import { Act, Row, Sec, SwitchRow } from '../parts.jsx'

const THEMES = [
  { value: 'light', label: '밝게' },
  { value: 'dark', label: '어둡게' },
  { value: 'system', label: '기기 설정' },
]

const setSetting = (key, value) =>
  update((d) => {
    d.settings = { ...(d.settings || {}), [key]: value }
  })

export default function General() {
  const settings = useStore((s) => s.settings || {})
  const { project } = useCurrent()
  const theme = settings.theme || 'system'
  const on = (k) => settings[k] !== false

  return (
    <div className="gl-set__scroll">
      <div className="gl-pane">
        <p className="gl-desc">작업실의 기본 환경과 필요한 알림을 관리해요.</p>
        <Sec>작업 환경</Sec>
        <Row label="화면 테마" desc="밝은 화면과 어두운 화면 중에서 골라요. 기기 설정을 고르면 기기의 다크 모드를 따라가요.">
          <div className="gl-theme" role="group" aria-label="화면 테마">
            {THEMES.map((t) => (
              <Button
                key={t.value}
                variant={theme === t.value ? 'primary' : 'secondary'}
                className="gl-btn--32"
                aria-pressed={theme === t.value}
                onClick={() => {
                  setSetting('theme', t.value)
                  applyTheme(t.value)
                }}
              >
                {t.label}
              </Button>
            ))}
          </div>
        </Row>
        <Row label="사용 언어" value="한국어" desc="작업실과 문서 작성 화면에 표시할 언어예요." />
        <Row label="시작 화면" value="작업실 홈" desc="브랜드 공통 작업과 최근 작업을 한곳에서 확인해요.">
          <Act onClick={() => go('/workspace')}>열기</Act>
        </Row>
        <Row label="기본 일정 보기" value="월간" desc="프로젝트의 할 일을 월간 캘린더에서 확인해요.">
          <Act onClick={() => go(project ? '/schedule?view=month' : '/workspace')}>일정 열기</Act>
        </Row>
        <Row
          label="작업 저장"
          value="자동 저장"
          desc={MODE === 'api' ? '입력한 내용은 로그인한 계정에 자동으로 저장돼요.' : '입력한 내용은 현재 브라우저에 자동으로 저장돼요.'}
        />
        <Sec>알림</Sec>
        <SwitchRow
          title="일정 시작·마감 알림"
          desc="날짜가 정해진 할 일을 작업실 알림함에서 알려줘요."
          on={on('notifySchedule')}
          onChange={(v) => setSetting('notifySchedule', v)}
        />
        <SwitchRow
          title="기한 지난 할 일 알림"
          desc="끝내지 못한 할 일을 다시 확인할 수 있도록 알려줘요."
          on={on('notifyOverdue')}
          onChange={(v) => setSetting('notifyOverdue', v)}
        />
        <SwitchRow
          title="문서 검토 알림"
          desc="검토가 필요한 문서를 알림함에서 모아봐요."
          on={on('notifyReview')}
          onChange={(v) => setSetting('notifyReview', v)}
        />
        <Row label="알림함" desc="완료된 작업과 확인할 소식을 한곳에서 살펴봐요.">
          <Act onClick={() => replace('/notifications')}>열기</Act>
        </Row>
      </div>
    </div>
  )
}
