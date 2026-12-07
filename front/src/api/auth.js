// 백엔드 /auth · /profile (backend/app/routers/auth.py, profile.py)
// 사용자: { id, email, creator_name, created_at, updated_at }
import { get, patch, post } from './client.js'

export const fetchMe = () => get('/auth/me')
export const login = (email, password) => post('/auth/login', { email, password })
export const signup = ({ email, password, creatorName }) =>
  post('/auth/signup', { email, password, creator_name: creatorName })
export const logout = () => post('/auth/logout')
export const updateProfile = (creatorName) => patch('/profile', { creator_name: creatorName })
export const updateTheme = (theme) => patch('/profile', { theme })
// Google 로그인: { client_id } 가 비어 있으면 서버에 GOOGLE_CLIENT_ID가 없는 것이다.
export const fetchGoogleConfig = () => get('/auth/google/config')
// Google 버튼이 준 ID 토큰을 보내면 로그인 쿠키를 받는다(처음이면 계정이 만들어진다).
export const googleLogin = (credential) => post('/auth/google', { credential })
