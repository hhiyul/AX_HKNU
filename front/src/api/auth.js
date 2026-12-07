// 백엔드 /auth · /profile (backend/app/routers/auth.py, profile.py)
// 사용자: { id, email, creator_name, created_at, updated_at }
import { BASE, get, patch, post } from './client.js'

export const fetchMe = () => get('/auth/me')
export const login = (email, password) => post('/auth/login', { email, password })
export const signup = ({ email, password, creatorName }) =>
  post('/auth/signup', { email, password, creator_name: creatorName })
export const logout = () => post('/auth/logout')
export const updateProfile = (creatorName) => patch('/profile', { creator_name: creatorName })
export const updateTheme = (theme) => patch('/profile', { theme })
// Google 로그인: 이 주소로 이동하면 서버가 Google 로그인 화면으로 보내고, 끝나면 /#/workspace 로 돌아온다.
export const googleLoginUrl = () => `${BASE}/auth/google/login`
