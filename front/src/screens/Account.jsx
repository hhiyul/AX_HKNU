// GL-ACCOUNT 계정 · GL-ACCOUNT-SAVED · GL / 계정 · 개인정보 수정 · GL / PROFILE IMAGE · /settings · /notifications · /logout 진입
import { useEffect, useRef, useState } from 'react'
import { go } from '../lib/router.js'
import { AppShell, Page, openPanel } from '../components/Shell.jsx'
import { Avatar, Button, FormField, Toast } from '../components/ui.jsx'
import { useSession } from '../lib/session.jsx'
import { updateProfile } from '../api/auth.js'
import { WorkspaceHome } from './Workspace.jsx'

export function Account() {
  const { user, setUser } = useSession()
  const [name, setName] = useState(user?.creator_name || '')
  const [saving, setSaving] = useState(false)
  const [photo, setPhoto] = useState(null)
  const [toast, setToast] = useState(null)
  const ref = useRef(null)
  return (
    <AppShell scope="project">
      <Page
        title="계정"
        sub="로그인 정보와 프로필을 관리해요. 브랜드 정보는 브랜드 설정에서 관리해요."
        footerSurface
        footer={
          <>
            <Button variant="secondary" onClick={() => openPanel('logout')}>
              로그아웃
            </Button>
            <Button
              disabled={saving}
              onClick={async () => {
                if (!name.trim()) return setToast('이름을 입력해 주세요.')
                setSaving(true)
                try {
                  setUser(await updateProfile(name.trim()))
                  setToast('계정 정보를 저장했어요.')
                } catch (err) {
                  setToast(err.message)
                } finally {
                  setSaving(false)
                }
              }}
            >
              {saving ? '저장하는 중…' : '저장'}
            </Button>
          </>
        }
      >
        <section className="card">
          <p className="t-16sb">프로필 이미지</p>
          <div className="row g24">
            <Avatar size={96} border={1} src={photo} />
            <div className="col g8">
              <div className="row g8">
                <Button variant="secondary" size="sm" onClick={() => ref.current?.click()}>
                  이미지 변경
                </Button>
                {photo && (
                  <Button variant="text" size="sm" onClick={() => setPhoto(null)}>
                    기본 이미지로
                  </Button>
                )}
              </div>
              <p className="t-13r c-secondary">PNG 또는 JPG · 지금은 이 브라우저에서 미리보기로만 보여요.</p>
              <input
                ref={ref}
                type="file"
                accept="image/png,image/jpeg"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0]
                  if (f) setPhoto(URL.createObjectURL(f))
                }}
              />
            </div>
          </div>
        </section>
        <section className="card">
          <p className="t-16sb">개인정보</p>
          <FormField label="이름" value={name} onChange={setName} />
          <FormField label="이메일" value={user?.email || ''} hint="이메일은 로그인에 사용해요. 변경하려면 인증이 필요해요." />
          <div className="row g12">
            <Button variant="secondary" size="sm" onClick={() => go('/reset')}>
              비밀번호 변경
            </Button>
          </div>
        </section>
        <section className="card">
          <p className="t-16sb">화면 설정</p>
          <div className="row between">
            <p className="t-14r">설정에서 언어·시작 화면·알림을 바꿀 수 있어요.</p>
            <Button variant="secondary" size="sm" onClick={() => openPanel('settings')}>
              설정 열기
            </Button>
          </div>
        </section>
      </Page>
      {toast && <Toast onDone={() => setToast(null)}>{toast}</Toast>}
    </AppShell>
  )
}

/* 현재 화면(프로젝트 홈) 위에 설정·알림함·로그아웃을 띄운다 */
export function WithPanel({ panel }) {
  useEffect(() => {
    const t = setTimeout(() => openPanel(panel), 0)
    return () => clearTimeout(t)
  }, [panel])
  return <WorkspaceHome />
}
