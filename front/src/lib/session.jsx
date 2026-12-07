// 로그인 사용자와 지금 작업 중인 브랜드·프로젝트. 모든 화면이 useSession()으로 읽는다.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { fetchMe, logout as apiLogout } from '../api/auth.js'
import { listBrands, listProjects } from '../api/workspace.js'
import { applyTheme } from './theme.js'

const Ctx = createContext(null)
const PROJECT_KEY = 'ax.projectId'
const BRAND_KEY = 'ax.brandId'

const remember = (key, value) => {
  try {
    if (value) localStorage.setItem(key, value)
    else localStorage.removeItem(key)
  } catch {
    /* 저장소를 못 쓰는 브라우저 */
  }
}
const recall = (key) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function SessionProvider({ children }) {
  // status: loading · guest · ready
  const [state, setState] = useState({ status: 'loading', user: null, brands: [], projects: [], error: null })
  const [projectId, setProjectId] = useState(() => recall(PROJECT_KEY))
  const [brandId, setBrandId] = useState(() => recall(BRAND_KEY))

  const loadWorkspace = useCallback(async () => {
    const [brands, projects] = await Promise.all([listBrands(), listProjects()])
    setState((s) => ({ ...s, brands, projects }))
    return { brands, projects }
  }, [])

  const load = useCallback(async () => {
    try {
      const user = await fetchMe()
      setState((s) => ({ ...s, user, error: null }))
      await loadWorkspace()
      setState((s) => ({ ...s, status: 'ready' }))
    } catch (error) {
      if (error.status === 401) setState({ status: 'guest', user: null, brands: [], projects: [], error: null })
      else setState((s) => ({ ...s, status: s.user ? 'ready' : 'guest', error }))
    }
  }, [loadWorkspace])

  useEffect(() => {
    load()
  }, [load])

  // 계정에 저장한 화면 테마를 따른다(로그인·다른 기기에서 바꾼 값 포함).
  const userTheme = state.user?.theme
  useEffect(() => {
    if (userTheme) applyTheme(userTheme)
  }, [userTheme])

  // 다른 화면에서 401을 받으면(로그인 만료) 로그인 화면으로 돌린다.
  useEffect(() => {
    const on = () => setState({ status: 'guest', user: null, brands: [], projects: [], error: null })
    window.addEventListener('ax:unauthorized', on)
    return () => window.removeEventListener('ax:unauthorized', on)
  }, [])

  const project = state.projects.find((p) => p.id === projectId) || state.projects[0] || null
  // 브랜드 설정·새 프로젝트는 고른 브랜드 기준. 프로젝트를 고르면 그 프로젝트의 브랜드로 바뀐다.
  const brand =
    state.brands.find((b) => b.id === brandId) ||
    state.brands.find((b) => b.id === project?.brand_id) ||
    state.brands[0] ||
    null
  const projectBrand = state.brands.find((b) => b.id === project?.brand_id) || null

  const selectProject = useCallback(
    (id) => {
      setProjectId(id)
      remember(PROJECT_KEY, id)
      const picked = state.projects.find((p) => p.id === id)
      if (picked?.brand_id) {
        setBrandId(picked.brand_id)
        remember(BRAND_KEY, picked.brand_id)
      }
    },
    [state.projects],
  )
  const selectBrand = useCallback((id) => {
    setBrandId(id)
    remember(BRAND_KEY, id)
  }, [])

  // 저장한 결과(응답)를 목록에 바로 반영한다.
  const putProject = useCallback((p) => {
    setState((s) => ({
      ...s,
      projects: s.projects.some((x) => x.id === p.id) ? s.projects.map((x) => (x.id === p.id ? p : x)) : [p, ...s.projects],
    }))
  }, [])
  const putBrand = useCallback((b) => {
    setState((s) => ({
      ...s,
      brands: s.brands.some((x) => x.id === b.id) ? s.brands.map((x) => (x.id === b.id ? b : x)) : [b, ...s.brands],
    }))
  }, [])
  const setUser = useCallback((user) => setState((s) => ({ ...s, user })), [])

  const signedIn = useCallback(
    async (user) => {
      setState((s) => ({ ...s, user, status: 'loading' }))
      await load()
    },
    [load],
  )

  const logout = useCallback(async () => {
    await apiLogout().catch(() => null)
    remember(PROJECT_KEY, null)
    setProjectId(null)
    setState({ status: 'guest', user: null, brands: [], projects: [], error: null })
  }, [])

  const value = useMemo(
    () => ({
      ...state,
      project,
      brand,
      projectBrand,
      selectProject,
      selectBrand,
      putProject,
      putBrand,
      setUser,
      signedIn,
      logout,
      refresh: loadWorkspace,
    }),
    [state, project, brand, projectBrand, selectProject, selectBrand, putProject, putBrand, setUser, signedIn, logout, loadWorkspace],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useSession() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('SessionProvider 안에서만 쓸 수 있어요.')
  return ctx
}

// 프로젝트 화면에서: const project = useProject() — App이 프로젝트가 없으면 이 화면을 열지 않는다.
export function useProject() {
  return useSession().project
}

export const brandInitial = (brand) => (brand?.name || '브랜드').trim().slice(0, 1)
