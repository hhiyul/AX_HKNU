import { useEffect, useState } from 'react'

// 백엔드(FastAPI) 호출 공통 코드.
// 화면과 같은 주소의 /api 로 부르고(개발: vite proxy, 배포: nginx), 로그인은 httpOnly 쿠키로 유지된다.
export const BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

// 백엔드 오류 응답 { code, message } 를 그대로 담는다.
export class ApiError extends Error {
  constructor(status, code, message) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

export async function api(path, { method = 'GET', body, signal, headers } = {}) {
  const init = { method, credentials: 'include', signal, headers: { ...headers } }
  if (body instanceof FormData) {
    init.body = body // 파일 업로드: Content-Type은 브라우저가 정한다
  } else if (body !== undefined) {
    init.headers['Content-Type'] = 'application/json'
    init.body = JSON.stringify(body)
  }
  let res
  try {
    res = await fetch(`${BASE}${path}`, init)
  } catch (err) {
    if (err.name === 'AbortError') throw err
    throw new ApiError(0, 'NETWORK_ERROR', '서버에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.')
  }
  if (res.status === 204) return null
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    // 로그인이 만료되면 화면 전체가 로그인으로 돌아간다(로그인·내 정보 확인 요청은 제외).
    if (res.status === 401 && !path.startsWith('/auth/')) window.dispatchEvent(new Event('ax:unauthorized'))
    throw new ApiError(res.status, data?.code || `HTTP_${res.status}`, data?.message || '요청을 처리하지 못했어요.')
  }
  return data
}

// 화면에서 목록·상세를 불러올 때: const { data, error, loading, reload, setData } = useLoad(() => listX(id), [id])
export function useLoad(load, deps) {
  const [state, setState] = useState({ data: null, error: null, loading: true })
  const [tick, setTick] = useState(0)
  useEffect(() => {
    let alive = true
    setState((s) => ({ ...s, loading: true }))
    load().then(
      (data) => alive && setState({ data, error: null, loading: false }),
      (error) => alive && setState({ data: null, error, loading: false }),
    )
    return () => { alive = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick])
  return {
    ...state,
    reload: () => setTick((t) => t + 1),
    setData: (data) => setState((s) => ({ ...s, data: typeof data === 'function' ? data(s.data) : data })),
  }
}

export const get = (path, opts) => api(path, { ...opts, method: 'GET' })
export const post = (path, body, opts) => api(path, { ...opts, method: 'POST', body })
export const put = (path, body, opts) => api(path, { ...opts, method: 'PUT', body })
export const patch = (path, body, opts) => api(path, { ...opts, method: 'PATCH', body })
export const del = (path, opts) => api(path, { ...opts, method: 'DELETE' })
