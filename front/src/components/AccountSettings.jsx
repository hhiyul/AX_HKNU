// HF / 14 · 설정 › 계정 (GL / 계정 기본 · 저장 완료 · 개인정보 수정) · OVERLAY / GL / PROFILE IMAGE
import { useRef, useState } from 'react'
import { Avatar, Button, Icon, Modal, TextInput } from './ui.jsx'
import { useSession } from '../lib/session.jsx'
import { deleteProfilePhoto, profilePhotoSrc, updateProfile, uploadProfilePhoto } from '../api/auth.js'

const AVATAR_FILES = import.meta.glob('../assets/ax/avatar-[0-9]*.png', { eager: true, query: '?url', import: 'default' })
// AX / AVATAR / IMAGE / 01–10 (기본 실루엣은 'default')
const PRESETS = Object.keys(AVATAR_FILES)
  .sort()
  .map((path) => ({ id: path.match(/avatar-(\d+)\.png$/)[1], url: AVATAR_FILES[path] }))

const CHOICE_KEY = 'ax.avatarChoice'
const MAX_PHOTO = 2 * 1024 * 1024
const readChoice = () => {
  try {
    return localStorage.getItem(CHOICE_KEY)
  } catch {
    return null
  }
}
const saveChoice = (id) => {
  try {
    localStorage.setItem(CHOICE_KEY, id)
  } catch {
    /* 저장소를 못 쓰는 브라우저 */
  }
}

/* 고른 기본 이미지를 파일로 바꿔 기존 프로필 사진 업로드 API로 저장한다 */
async function presetFile(preset) {
  const res = await fetch(preset.url)
  if (!res.ok) throw new Error('이미지를 불러오지 못했어요.')
  const blob = await res.blob()
  return new File([blob], `avatar-${preset.id}.png`, { type: 'image/png' })
}

function ProfileImageDialog({ onClose, onSaved }) {
  const { user, setUser } = useSession()
  const [busy, setBusy] = useState(false)
  const fileRef = useRef(null)
  const current = user?.photo_url ? readChoice() : 'default'

  const apply = async (id, task) => {
    setBusy(true)
    try {
      setUser(await task())
      saveChoice(id)
      onSaved('프로필 이미지를 바꿨어요.')
      onClose()
    } catch (err) {
      onSaved(err.message, true)
    } finally {
      setBusy(false)
    }
  }
  const pickDefault = () => (user?.photo_url ? apply('default', deleteProfilePhoto) : onClose())
  const pickPreset = (p) => apply(p.id, async () => uploadProfilePhoto(await presetFile(p)))
  const pickFile = (e) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    if (f.size > MAX_PHOTO) return onSaved('사진은 2MB까지 올릴 수 있어요.', true)
    apply('custom', () => uploadProfilePhoto(f))
  }

  return (
    <Modal width={640} radius={12} onClose={onClose}>
      <div className="col g8">
        <div className="row">
          <h2 className="t-24sb grow">프로필 이미지</h2>
          <button type="button" className="icon-btn" aria-label="닫기" onClick={onClose}>
            <Icon name="x" size={16} />
          </button>
        </div>
        <p className="t-14r c-tertiary">사용할 이미지를 선택하면 프로필에 바로 적용돼요.</p>
      </div>
      <div className="avatar-choices" role="group" aria-label="프로필 이미지 선택">
        <button type="button" className="avatar-choice" aria-label="기본 이미지" aria-pressed={current === 'default'} disabled={busy} onClick={pickDefault}>
          <Avatar size={64} border={1} />
        </button>
        {PRESETS.map((p) => (
          <button key={p.id} type="button" className="avatar-choice" aria-label={`이미지 ${p.id}`} aria-pressed={current === p.id} disabled={busy} onClick={() => pickPreset(p)}>
            <Avatar size={64} border={1} src={p.url} />
          </button>
        ))}
      </div>
      {/* 기존 기능 유지: 내 사진 직접 올리기 */}
      <div className="row g8">
        <Button variant="text" size="xs" disabled={busy} onClick={() => fileRef.current?.click()}>
          내 사진 올리기
        </Button>
        <span className="t-13r c-tertiary">PNG·JPG·WebP · 2MB까지</span>
        <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={pickFile} />
      </div>
    </Modal>
  )
}

function InfoField({ label, value }) {
  return (
    <div className="acct-field">
      <p className="acct-field__label">{label}</p>
      <p>{value}</p>
    </div>
  )
}

function PersonalInfo({ onSaved }) {
  const { user, setUser } = useSession()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)
  const start = () => {
    setName(user?.creator_name || '')
    setEditing(true)
  }
  const save = async () => {
    if (!name.trim()) return onSaved('이름을 입력해 주세요.', true)
    setSaving(true)
    try {
      setUser(await updateProfile(name.trim()))
      setEditing(false)
      onSaved('프로필을 저장했어요.')
    } catch (err) {
      onSaved(err.message, true)
    } finally {
      setSaving(false)
    }
  }

  if (!editing) {
    return (
      <section className="acct-card">
        <div className="row g16">
          <p className="t-16sb grow">개인정보</p>
          <Button variant="secondary" size="xs" onClick={start}>
            수정
          </Button>
        </div>
        <div className="acct-grid">
          <InfoField label="이름" value={user?.creator_name} />
          <InfoField label="이메일" value={user?.email} />
        </div>
        <p className="t-14r c-secondary">이메일은 로그인에 사용하는 정보예요.</p>
      </section>
    )
  }
  return (
    <section className="acct-card">
      <p className="t-16sb">개인정보 수정</p>
      <div className="col g24">
        <label className="acct-field">
          <span className="acct-field__label">이름</span>
          <TextInput radius={6} className="input--h44" value={name} autoFocus onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && save()} />
        </label>
        <InfoField label="이메일" value={user?.email} />
      </div>
      <div className="row g8" style={{ justifyContent: 'flex-end' }}>
        <Button variant="secondary" size="xs" disabled={saving} onClick={() => setEditing(false)}>
          취소
        </Button>
        <Button disabled={saving} onClick={save}>
          {saving ? '저장하는 중…' : '프로필 저장'}
        </Button>
      </div>
    </section>
  )
}

/* onSaved(message, isError) — 결과 문구는 설정창 아래 줄에 보여준다 */
export function AccountSettings({ onSaved }) {
  const { user } = useSession()
  const [picking, setPicking] = useState(false)
  return (
    <div className="col g16">
      <section className="acct-card acct-card--summary">
        <Avatar size={64} border={0.667} src={profilePhotoSrc(user)} />
        <div className="col g8 grow">
          <p className="t-20sb">{user?.creator_name}</p>
          <p className="t-14r c-tertiary">작업실과 계정에서 함께 사용해요.</p>
        </div>
        <Button variant="secondary" onClick={() => setPicking(true)}>
          이미지 변경
        </Button>
      </section>
      <PersonalInfo onSaved={onSaved} />
      {picking && <ProfileImageDialog onClose={() => setPicking(false)} onSaved={onSaved} />}
    </div>
  )
}
