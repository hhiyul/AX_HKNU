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

// 직접 올린 사진: 이미지 파일만, 10MB까지 받아 가운데를 정사각형으로 잘라 256px JPEG(data URL)로 줄인다.
// 저장은 sync가 맡는다(로그인 모드는 /profile/photo, demo 모드는 브라우저 저장).
export const PHOTO_MAX_BYTES = 10 * 1024 * 1024
export const PHOTO_SIZE = 256
const PHOTO_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif']

export async function photoToAvatar(file) {
  if (!file || !PHOTO_TYPES.includes(file.type)) throw new Error('PNG, JPEG, WebP, GIF 이미지 파일만 올릴 수 있어요.')
  if (file.size > PHOTO_MAX_BYTES) throw new Error('사진은 10MB까지 올릴 수 있어요.')
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = () => reject(new Error('사진을 읽지 못했어요. 다른 파일을 골라 주세요.'))
      el.src = url
    })
    const side = Math.min(img.naturalWidth, img.naturalHeight)
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = PHOTO_SIZE
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, PHOTO_SIZE, PHOTO_SIZE)
    ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, PHOTO_SIZE, PHOTO_SIZE)
    return canvas.toDataURL('image/jpeg', 0.88)
  } finally {
    URL.revokeObjectURL(url)
  }
}
