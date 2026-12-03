// 'Google로 계속하기' 버튼. 구글 공식 버튼(Google Identity Services)을 그리고,
// 받은 ID 토큰을 백엔드 /auth/google 로 보내 로그인 쿠키를 받는다.
// 백엔드에 GOOGLE_CLIENT_ID가 없거나 샘플 모드면 아무것도 그리지 않는다.
import { useEffect, useRef, useState } from 'react'
import * as authApi from '../api/auth.js'
import { SAMPLE_MODE } from '../api/client.js'

const GSI_SRC = 'https://accounts.google.com/gsi/client'
const BUTTON_WIDTH = 400 // 구글 버튼 최대 폭

let scriptPromise = null
function loadGsi() {
  if (window.google?.accounts?.id) return Promise.resolve()
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = GSI_SRC
      script.async = true
      script.onload = () => resolve()
      script.onerror = () => { scriptPromise = null; reject(new Error('GSI_LOAD_FAILED')) }
      document.head.appendChild(script)
    })
  }
  return scriptPromise
}

// text: 'continue_with'(로그인) · 'signup_with'(회원가입)
export function GoogleSignIn({ text = 'continue_with', onSignedIn, onError }) {
  const box = useRef(null)
  const [clientId, setClientId] = useState(null)
  const handlers = useRef({ onSignedIn, onError })
  handlers.current = { onSignedIn, onError }

  useEffect(() => {
    if (SAMPLE_MODE) return undefined
    let alive = true
    authApi.fetchGoogleConfig()
      .then((config) => { if (alive) setClientId(config?.client_id || null) })
      .catch(() => {}) // 설정을 못 읽으면 버튼만 숨기고 이메일 로그인은 그대로 쓴다.
    return () => { alive = false }
  }, [])

  useEffect(() => {
    if (!clientId) return undefined
    let alive = true
    loadGsi().then(() => {
      if (!alive || !box.current) return
      window.google.accounts.id.initialize({
        client_id: clientId,
        ux_mode: 'popup',
        callback: async ({ credential }) => {
          try {
            handlers.current.onSignedIn(await authApi.googleLogin(credential))
          } catch (err) {
            handlers.current.onError(err.message)
          }
        },
      })
      window.google.accounts.id.renderButton(box.current, {
        type: 'standard', size: 'large', shape: 'rectangular',
        // 어두운 화면에서는 구글이 정한 검은 버튼을 쓴다.
        theme: document.documentElement.dataset.theme === 'dark' ? 'filled_black' : 'outline',
        text, locale: 'ko', logo_alignment: 'center',
        width: Math.min(BUTTON_WIDTH, box.current.offsetWidth || BUTTON_WIDTH),
      })
    }).catch(() => {
      if (alive) handlers.current.onError('구글 로그인을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.')
    })
    return () => { alive = false }
  }, [clientId, text])

  if (!clientId) return null
  return (
    <>
      <div className="auth-divider t-ui c-body" role="separator"><span>또는</span></div>
      <div ref={box} className="auth-google" />
    </>
  )
}
