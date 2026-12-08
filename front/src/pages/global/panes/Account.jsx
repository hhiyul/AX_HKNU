// 설정 · 계정 (Figma 수정본 'GL / 계정 / 기본 · 저장 완료 · 개인정보 수정', 'PROFILE IMAGE')
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CircleCheck, X } from 'lucide-react'
import { simulate, update, useStore } from '../../../data/store.js'
import { toast } from '../../../ui/overlay.jsx'
import { Button, Input } from '../../../ui/kit.jsx'
import Avatar from '../../../ui/Avatar.jsx'
import { AVATARS } from '../avatars.js'
import { settle } from '../../../data/sync.js'

// 프로필 이미지 고르기 (640 창). 고르면 바로 적용하고 닫는다.
function AvatarPicker({ current, onPick, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    ref.current?.querySelector('[aria-pressed="true"]')?.focus()
    const h = (e) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      onClose()
    }
    window.addEventListener('keydown', h, true)
    return () => {
      window.removeEventListener('keydown', h, true)
      prev?.focus?.()
    }
  }, [onClose])

  const choices = [['', '기본 이미지'], ...Object.keys(AVATARS).map((k) => [`preset:${k}`, `이미지 ${k}`])]
  return createPortal(
    <div className="gl-dim gl-pick-dim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} className="gl-pick" role="dialog" aria-modal="true" aria-labelledby="gl-pick-title">
        <div className="gl-pick__intro">
          <div className="gl-pick__head">
            <h3 id="gl-pick-title" className="t-24s" style={{ flex: 1 }}>
              프로필 이미지
            </h3>
            <button type="button" className="hf-icon-btn gl-pick__close" aria-label="닫기" onClick={onClose}>
              <X size={16} aria-hidden />
            </button>
          </div>
          <p className="gl-sub">사용할 이미지를 선택하면 프로필에 바로 적용돼요.</p>
        </div>
        <div className="gl-pick__grid" role="group" aria-label="프로필 이미지 선택">
          {choices.map(([value, label]) => (
            <button
              key={value || 'default'}
              type="button"
              className="gl-pick__choice"
              aria-label={label}
              aria-pressed={(current || '') === value}
              onClick={() => onPick(value)}
            >
              <Avatar user={{ avatar: value }} size={64} />
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function Account() {
  const user = useStore((s) => s.user) || {}
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState(null) // { tone, text }
  const [picker, setPicker] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  const startEdit = () => {
    setName(user.name || '')
    setError('')
    setStatus(null)
    setEditing(true)
  }

  const save = async () => {
    const v = name.trim()
    if (!v) {
      setError('이름을 입력해 주세요.')
      inputRef.current?.focus()
      return
    }
    setSaving(true)
    setStatus(null)
    try {
      await simulate(500)
      update((d) => {
        d.user = { ...d.user, name: v }
      })
      setEditing(false)
      setStatus((await settle()) ? { text: '프로필을 저장했어요.' } : { tone: 'error', text: '프로필을 저장하지 못했어요. 잠시 후 다시 저장해 주세요.' })
    } catch (e) {
      setStatus({ tone: 'error', text: e.message })
    } finally {
      setSaving(false)
    }
  }

  const pick = (value) => {
    update((d) => {
      d.user = { ...d.user, avatar: value || null }
    })
    setPicker(false)
    toast('프로필 이미지를 바꿨어요.')
  }

  return (
    <>
      <div className="gl-set__scroll">
        <div className="gl-pane gl-stack">
          <div className="gl-card gl-profile">
            <Avatar user={user} size={64} />
            <div className="gl-profile__id">
              <p className="gl-profile__name">{user.name || '작가님'}</p>
              <p className="gl-sub">작업실과 계정에서 함께 사용해요.</p>
            </div>
            <Button onClick={() => setPicker(true)}>이미지 변경</Button>
          </div>

          {editing ? (
            <form
              className="gl-card gl-info"
              onSubmit={(e) => {
                e.preventDefault()
                save()
              }}
            >
              <p className="gl-info__title">개인정보 수정</p>
              <div className="gl-info__grid gl-info__grid--col">
                <label className="gl-kv">
                  <span className="gl-kv__k">이름</span>
                  <Input
                    ref={inputRef}
                    className="gl-name-input"
                    value={name}
                    invalid={!!error}
                    aria-describedby={error ? 'gl-name-error' : undefined}
                    maxLength={30}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (error) setError('')
                    }}
                  />
                  {error && (
                    <span id="gl-name-error" className="gl-field-error">
                      {error}
                    </span>
                  )}
                </label>
                <div className="gl-kv">
                  <span className="gl-kv__k">이메일</span>
                  <span className="gl-kv__v">{user.email}</span>
                </div>
              </div>
              <div className="gl-edit-actions">
                <Button className="gl-btn--32" disabled={saving} onClick={() => setEditing(false)}>
                  취소
                </Button>
                <Button type="submit" variant="primary" loading={saving}>
                  {saving ? '저장 중…' : '프로필 저장'}
                </Button>
              </div>
            </form>
          ) : (
            <div className="gl-card gl-info">
              <div className="gl-info__head">
                <p className="gl-info__title">개인정보</p>
                <Button className="gl-btn--32" onClick={startEdit}>
                  수정
                </Button>
              </div>
              <div className="gl-info__grid">
                <div className="gl-kv">
                  <span className="gl-kv__k">이름</span>
                  <span className="gl-kv__v">{user.name || '—'}</span>
                </div>
                <div className="gl-kv">
                  <span className="gl-kv__k">이메일</span>
                  <span className="gl-kv__v">{user.email || '—'}</span>
                </div>
              </div>
              <p className="gl-note">이메일은 로그인에 사용하는 정보예요.</p>
            </div>
          )}
        </div>
      </div>
      {status && (
        <div className="gl-set__foot">
          <p className={`gl-status ${status.tone === 'error' ? 'gl-status--error' : ''}`} role="status">
            {status.tone !== 'error' && <CircleCheck size={20} aria-hidden />}
            {status.text}
          </p>
        </div>
      )}
      {picker && <AvatarPicker current={user.avatar} onPick={pick} onClose={() => setPicker(false)} />}
    </>
  )
}
