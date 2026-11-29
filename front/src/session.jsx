// 로그인 상태. 앱을 열 때 /auth/me 로 쿠키가 살아 있는지 확인한다.
// status: 'loading' | 'in' | 'out' | 'error'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { fetchMe, logout } from './api/auth.js'
import { applyTheme } from './theme.js'
import { SAMPLE_MODE } from './api/client.js'
import { user as sampleUser } from './data/sample.js'

const SessionContext = createContext(null)

// 백엔드 사용자 → 화면에서 쓰는 모양. 계정의 테마를 바로 적용한다.
const toUser = (u) => {
  if (!u) return u
  applyTheme(u.theme || 'system')
  return { id: u.id, email: u.email, name: u.creator_name, theme: u.theme || 'system' }
}

export function SessionProvider({ children }) {
  const [state, setState] = useState(() =>
    SAMPLE_MODE
      ? { status: 'in', user: { ...sampleUser, email: 'creator@example.com' }, error: null }
      : { status: 'loading', user: null, error: null })

  const refresh = useCallback(async () => {
    if (SAMPLE_MODE) return
    try {
      setState({ status: 'in', user: toUser(await fetchMe()), error: null })
    } catch (err) {
      // 401은 로그인 안 됨, 그 밖(서버·DB 문제)은 오류로 따로 보여준다.
      setState({ status: err.status === 401 ? 'out' : 'error', user: null, error: err })
    }
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const value = useMemo(() => ({
    ...state,
    refresh,
    signedIn: (u) => setState({ status: 'in', user: toUser(u), error: null }),
    signedOut: () => setState({ status: 'out', user: null, error: null }),
    // 로그아웃: 쿠키를 지우고(실패해도) 로그인 안 된 상태로 바꾼다.
    async signOut() {
      if (!SAMPLE_MODE) {
        try { await logout() } catch { /* 이미 만료돼도 로그아웃으로 본다 */ }
      }
      setState({ status: 'out', user: null, error: null })
    },
  }), [state, refresh])

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  return useContext(SessionContext)
}
