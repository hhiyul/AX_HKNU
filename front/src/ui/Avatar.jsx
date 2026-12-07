// 계정 사진. 사진이 없으면 기본 아바타 (Figma 'AX / HF / Account avatar').
// 24px 이하(레일)는 어두운 바탕 + 밝은 실루엣, 그보다 크면 밝은 바탕 + 어두운 실루엣.
import { avatarSrc } from '../pages/global/avatars.js'

export default function Avatar({ user, size = 24 }) {
  const src = avatarSrc(user?.avatar)
  const small = size <= 24
  const style = {
    width: size,
    height: size,
    borderRadius: '50%',
    border: `${small ? 0.6 : size < 64 ? 1 : 0.67}px solid var(--ax-avatar-border-default, #461c18)`,
    background: small && !src ? 'var(--ax-avatar-border-default, #461c18)' : 'var(--ax-avatar-bg-default, #f3f3f3)',
    display: 'grid',
    placeItems: 'center',
    overflow: 'hidden',
    flex: 'none',
  }
  if (src) return <img src={src} alt="" style={{ ...style, objectFit: 'cover' }} />
  const fg = small ? 'var(--ax-avatar-bg-default, #f3f3f3)' : 'var(--ax-avatar-border-default, #461c18)'
  return (
    <span style={style} aria-hidden>
      <svg width={size} height={size} viewBox="0 0 64 64" fill={fg}>
        <circle cx="32" cy="26" r="12" />
        <ellipse cx="32" cy="63" rx="21" ry="21" />
      </svg>
    </span>
  )
}
