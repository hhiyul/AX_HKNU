// 프로필 이미지 예시 10종 (Figma 'Profile image dialog'의 01~10). user.avatar 에는 'preset:01' 처럼 저장한다.
const files = import.meta.glob('./avatars/*.jpg', { eager: true, import: 'default' })

export const AVATARS = Object.fromEntries(
  Object.entries(files)
    .map(([path, url]) => [path.match(/(\d+)\.jpg$/)[1], url])
    .sort(([a], [b]) => a.localeCompare(b)),
)

export function avatarSrc(avatar) {
  if (!avatar) return null
  if (avatar.startsWith('preset:')) return AVATARS[avatar.slice(7)] || null
  return avatar
}
