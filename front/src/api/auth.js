// 백엔드 /auth · /profile (backend/app/routers/auth.py, profile.py)
// 사용자: { id, email, creator_name, theme, photo_url, created_at, updated_at }
import { BASE, del, get, patch, post, put } from './client.js'

// 프로필 사진: 올리면 바뀐 사용자를 돌려준다. photo_url이 없으면 기본 이미지.
export function uploadProfilePhoto(file) {
  const form = new FormData()
  form.append('file', file)
  return put('/profile/photo', form)
}
export const deleteProfilePhoto = () => del('/profile/photo')
export const profilePhotoSrc = (user) => (user?.photo_url ? `${BASE}${user.photo_url}` : null)

export const fetchMe = () => get('/auth/me')
export const login = (email, password) => post('/auth/login', { email, password })
// 가입 전에 이메일로 6자리 인증번호를 보낸다(60초에 한 번).
export const sendSignupCode = (email) => post('/auth/signup/code', { email })
export const signup = ({ email, password, creatorName, code }) =>
  post('/auth/signup', { email, password, creator_name: creatorName, code })
export const logout = () => post('/auth/logout')
export const updateProfile = (creatorName) => patch('/profile', { creator_name: creatorName })
export const updateTheme = (theme) => patch('/profile', { theme })
// Google 로그인: { client_id } 가 비어 있으면 서버에 GOOGLE_CLIENT_ID가 없는 것이다.
export const fetchGoogleConfig = () => get('/auth/google/config')
// Google 버튼이 준 ID 토큰을 보내면 로그인 쿠키를 받는다(처음이면 계정이 만들어진다).
export const googleLogin = (credential) => post('/auth/google', { credential })
