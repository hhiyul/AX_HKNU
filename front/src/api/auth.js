// 백엔드 /auth · /profile (backend/app/routers/auth.py, profile.py)
// 사용자: { id, email, creator_name, created_at, updated_at }
import { get, patch, post } from './client.js'

export const fetchMe = () => get('/auth/me')
export const login = (email, password) => post('/auth/login', { email, password })
export const signup = ({ email, password, creatorName }) =>
  post('/auth/signup', { email, password, creator_name: creatorName })
export const logout = () => post('/auth/logout')
// 구글 로그인: 버튼을 그릴 클라이언트 ID({ client_id })와, 구글이 준 ID 토큰으로 로그인
export const fetchGoogleConfig = () => get('/auth/google/config')
export const googleLogin = (credential) => post('/auth/google', { credential })
export const updateProfile = (creatorName) => patch('/profile', { creator_name: creatorName })
export const updateTheme = (theme) => patch('/profile', { theme })
// 지금 비밀번호를 확인한 뒤 로그인 이메일을 바꾼다.
export const changeEmail = (email, password) => patch('/profile/email', { email, password })
