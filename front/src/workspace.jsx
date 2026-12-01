// 로그인한 사용자의 브랜드·프로젝트 목록과 지금 고른 브랜드·프로젝트.
// 고른 id는 이 브라우저에만 기억한다(다른 기기에서는 첫 브랜드·프로젝트로 시작).
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import * as wsApi from './api/workspace.js'
import { SAMPLE_MODE } from './api/client.js'
import { brand as sampleBrand, project as sampleProject } from './data/sample.js'
import { useSession } from './session.jsx'

const KEY_BRAND = 'ax.brandId'
const KEY_PROJECT = 'ax.projectId'

function remember(key, value) {
  try { value ? localStorage.setItem(key, value) : localStorage.removeItem(key) } catch { /* 저장 불가면 무시 */ }
}
function recall(key) {
  try { return localStorage.getItem(key) } catch { return null }
}

// 백엔드 → 화면에서 쓰는 모양
export const toBrand = (b) => ({
  id: b.id,
  name: b.name || '이름 없는 브랜드',
  short: (b.name || '브랜드').slice(0, 2),
  intro: b.description || '',
  fields: b.keywords || [],
  targetCustomer: b.target_customer || '',
  colors: b.colors || [],
  value: b.value || '',
  tones: b.tones || [],
  example: b.expression_example || '',
  avoid: b.avoid_expressions || '',
  sns: b.sns_url || '',
  website: b.website || '',
  contact: b.contact || '',
  status: b.status,
})
export const toProject = (p) => ({
  id: p.id,
  brandId: p.brand_id,
  name: p.name || '이름 없는 프로젝트',
  description: p.description || '',
  goal: p.goal || '',
  note: p.note || '',
  stage: p.stage,
  purposes: p.purposes || [],
  targetDate: p.target_date || '',
  updatedAt: p.updated_at,
  revision: p.revision,
  // AI 채팅 설정(프로젝트 전체): 웹 검색 사용, 참고할 내 파일, 함께 참고할 다른 프로젝트
  searchEnabled: !!p.search_enabled,
  fileRefs: p.file_refs || [],
  chipRefs: p.chip_refs || [],
})

const SAMPLE = {
  status: 'ready',
  brands: [{ id: 'sample-brand', ...sampleBrand, status: 'completed' }],
  projects: [{ id: 'sample-project', brandId: 'sample-brand', ...sampleProject }],
}

const WorkspaceContext = createContext(null)

export function WorkspaceProvider({ children }) {
  const session = useSession()
  const [data, setData] = useState(SAMPLE_MODE ? SAMPLE : { status: 'idle', brands: [], projects: [] })
  const [brandId, setBrandId] = useState(() => recall(KEY_BRAND))
  const [projectId, setProjectId] = useState(() => recall(KEY_PROJECT))

  const reload = useCallback(async () => {
    if (SAMPLE_MODE) return
    setData((d) => ({ ...d, status: d.status === 'ready' ? 'ready' : 'loading' }))
    try {
      const [brands, projects] = await Promise.all([wsApi.listBrands(), wsApi.listProjects()])
      setData({ status: 'ready', brands: brands.map(toBrand), projects: projects.map(toProject), error: null })
    } catch (err) {
      setData({ status: 'error', brands: [], projects: [], error: err })
    }
  }, [])

  useEffect(() => {
    if (SAMPLE_MODE) return
    if (session.status === 'in') reload()
    if (session.status === 'out') setData({ status: 'idle', brands: [], projects: [] })
  }, [session.status, session.user?.id, reload])

  const value = useMemo(() => {
    const brand = data.brands.find((b) => b.id === brandId) || data.brands[0] || null
    const brandProjects = brand ? data.projects.filter((p) => p.brandId === brand.id) : []
    const project = brandProjects.find((p) => p.id === projectId) || brandProjects[0] || null
    return {
      ...data,
      brand,
      project,
      brandProjects,
      reload,
      selectBrand(id) { setBrandId(id); remember(KEY_BRAND, id) },
      selectProject(id) { setProjectId(id); remember(KEY_PROJECT, id) },
      // 저장 직후 목록을 다시 받지 않고 바로 반영한다.
      putBrand(b) {
        const next = toBrand(b)
        setData((d) => ({ ...d, brands: [...d.brands.filter((x) => x.id !== next.id), next] }))
        setBrandId(next.id); remember(KEY_BRAND, next.id)
        return next
      },
      putProject(p) {
        const next = toProject(p)
        setData((d) => ({ ...d, projects: [...d.projects.filter((x) => x.id !== next.id), next] }))
        setProjectId(next.id); remember(KEY_PROJECT, next.id)
        return next
      },
    }
  }, [data, brandId, projectId, reload])

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>
}

export function useWorkspace() {
  return useContext(WorkspaceContext)
}
