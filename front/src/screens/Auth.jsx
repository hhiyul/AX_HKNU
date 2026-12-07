// AU-01 ~ AU-08 · AU-04R 로그인 · 회원가입 · 비밀번호 재설정
import { useEffect, useRef, useState } from 'react'
import { go } from '../lib/router.js'
import { Button, Field, Notice, TextInput } from '../components/ui.jsx'
import { fetchGoogleConfig, googleLogin, login, sendSignupCode, signup } from '../api/auth.js'
import { useSession } from '../lib/session.jsx'

const GSI_SRC = 'https://accounts.google.com/gsi/client'
let gsiScript = null
function loadGsi() {
  if (window.google?.accounts?.id) return Promise.resolve()
  if (!gsiScript) {
    gsiScript = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = GSI_SRC
      script.async = true
      script.onload = () => resolve()
      script.onerror = () => {
        gsiScript = null
        reject(new Error('GSI_LOAD_FAILED'))
      }
      document.head.appendChild(script)
    })
  }
  return gsiScript
}

// 서버에 GOOGLE_CLIENT_ID가 있으면 그 값을, 없으면 null(버튼을 숨긴다).
function useGoogleClientId() {
  const [clientId, setClientId] = useState(null)
  useEffect(() => {
    let alive = true
    fetchGoogleConfig()
      .then((config) => alive && setClientId(config?.client_id || null))
      .catch(() => {}) // 설정을 못 읽으면 버튼만 숨기고 이메일 로그인은 그대로 쓴다.
    return () => {
      alive = false
    }
  }, [])
  return clientId
}

function AuthLayout({ height = 594, centered, children }) {
  return (
    <div className="auth">
      <div className="auth__card" style={{ minHeight: height }}>
        <aside className="auth__brand">
          <p className="en t-16sb c-accent" style={{ letterSpacing: '0.32px' }}>AX STUDIO</p>
          <p className="t-35" style={{ lineHeight: 'normal' }}>
            당신의 작업이
            <br />
            자산으로 쌓이는 곳
          </p>
          <p className="t-18r c-secondary" style={{ lineHeight: '24px' }}>
            기획부터 판매 준비까지,
            <br />
            작가님의 작업을 함께 정리해요.
          </p>
        </aside>
        <section className={`auth__column ${centered ? 'auth__column--center' : ''}`}>
          <p className="en t-24sb c-accent center wfull">AX STUDIO</p>
          {children}
        </section>
      </div>
    </div>
  )
}

function Title({ children }) {
  return <h1 className="t-24sb center wfull">{children}</h1>
}

function AuthActions({ primary, onPrimary, links = [], type = 'button', disabled }) {
  return (
    <div className="col g16 wfull">
      <Button block type={type} onClick={onPrimary} disabled={disabled}>
        {primary}
      </Button>
      {links.length > 0 && (
        <div className="row jcenter g8 wfull">
          {links.map(([label, to]) => (
            <Button key={label} variant="text" style={{ width: links.length > 1 ? 204 : 416 }} onClick={() => (typeof to === 'function' ? to() : go(to))}>
              {label}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}

// Google 공식 버튼(Google Identity Services). 받은 ID 토큰을 서버 /auth/google 로 보내 로그인한다.
function GoogleButton({ clientId, onSignedIn, onError }) {
  const box = useRef(null)
  const handlers = useRef({ onSignedIn, onError })
  useEffect(() => {
    handlers.current = { onSignedIn, onError }
  })
  useEffect(() => {
    let alive = true
    loadGsi()
      .then(() => {
        if (!alive || !box.current) return
        window.google.accounts.id.initialize({
          client_id: clientId,
          ux_mode: 'popup',
          callback: async ({ credential }) => {
            try {
              await handlers.current.onSignedIn(await googleLogin(credential))
            } catch (err) {
              handlers.current.onError(err.message)
            }
          },
        })
        window.google.accounts.id.renderButton(box.current, {
          type: 'standard',
          size: 'large',
          shape: 'rectangular',
          theme: 'outline',
          text: 'signin_with',
          locale: 'ko',
          logo_alignment: 'center',
          width: Math.min(400, box.current.offsetWidth || 400),
        })
      })
      .catch(() => alive && handlers.current.onError('Google 로그인을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.'))
    return () => {
      alive = false
    }
  }, [clientId])
  return <div ref={box} className="auth__google-gsi" />
}

function MethodDivider() {
  return (
    <div className="row g12 wfull" style={{ height: 17 }}>
      <span className="divider" />
      <span className="t-13r c-secondary nowrap">또는 이메일로 로그인</span>
      <span className="divider" />
    </div>
  )
}

/* AU-01 · AU-02 */
export function SignIn() {
  const { signedIn } = useSession()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [failed, setFailed] = useState(null)
  const [busy, setBusy] = useState(false)
  const clientId = useGoogleClientId()
  const [googleError, setGoogleError] = useState(null)
  const googleSignedIn = async (user) => {
    await signedIn(user)
    go('/workspace')
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password) {
      setFailed('입력한 내용을 확인하고 다시 로그인해주세요.')
      return
    }
    setBusy(true)
    try {
      const user = await login(email.trim(), password)
      await signedIn(user)
      go('/workspace')
    } catch (err) {
      setFailed(err.status === 401 ? '입력한 내용을 확인하고 다시 로그인해주세요.' : err.message)
      setBusy(false)
    }
  }

  return (
    <AuthLayout height={failed || googleError ? 689 : 594}>
      <Title>{failed ? '로그인 정보를 확인해주세요.' : '작업을 이어가세요.'}</Title>
      {clientId && <GoogleButton clientId={clientId} onSignedIn={googleSignedIn} onError={setGoogleError} />}
      {googleError && !failed && (
        <Notice tone="brand" title="Google 로그인" className="wfull">
          {googleError}
        </Notice>
      )}
      {clientId && <MethodDivider />}
      {failed && (
        <Notice tone="brand" title="이메일 또는 비밀번호를 확인해주세요." className="wfull">
          {failed}
        </Notice>
      )}
      <form className="col g24 wfull" onSubmit={submit}>
        <div className="col g16 wfull">
          <Field label="이메일">
            <TextInput radius={8} type="email" autoComplete="email" value={email} placeholder="maker@example.com" invalid={!!failed} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          <Field label="비밀번호">
            <TextInput radius={8} type="password" autoComplete="current-password" value={password} placeholder="••••••••" invalid={!!failed} onChange={(e) => setPassword(e.target.value)} />
          </Field>
        </div>
        <AuthActions
          type="submit"
          disabled={busy}
          primary={busy ? '로그인하는 중…' : failed ? '다시 로그인' : '로그인'}
          links={failed ? [['비밀번호 재설정', '/reset']] : [['회원가입', '/signup'], ['비밀번호 재설정', '/reset']]}
        />
      </form>
    </AuthLayout>
  )
}

/* AU-03 */
function signupProblem(form, agreed) {
  if (!form.name.trim()) return '이름을 입력해 주세요.'
  if (!form.email.trim()) return '이메일을 입력해 주세요.'
  if (form.password.length < 8) return '비밀번호는 8자 이상으로 입력해 주세요.'
  if (form.password !== form.confirm) return '비밀번호 확인이 일치하지 않아요.'
  if (!agreed) return '서비스 약관과 개인정보 처리 내용에 동의해 주세요.'
  return null
}

function codeError(err) {
  if (err.code === 'EMAIL_TAKEN') return '이미 가입된 이메일이에요. 로그인해 주세요.'
  if (err.code === 'CODE_INVALID') return '인증번호가 맞지 않아요. 메일을 다시 확인해 주세요.'
  if (err.code === 'CODE_EXPIRED') return '인증번호가 만료되었어요. 새 번호를 받아 주세요.'
  if (err.status === 422) return '입력한 형식을 확인해 주세요.'
  return err.message
}

export function SignUp() {
  const { signedIn } = useSession()
  const [agreed, setAgreed] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [step, setStep] = useState('form') // form → code
  const [code, setCode] = useState('')
  const [error, setError] = useState(null)
  const [info, setInfo] = useState(null)
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const email = form.email.trim()

  const sendCode = async () => {
    setBusy(true)
    setError(null)
    try {
      await sendSignupCode(email)
      setStep('code')
      setCode('')
      setInfo(`${email}으로 6자리 인증번호를 보냈어요. 10분 안에 입력해 주세요.`)
    } catch (err) {
      setError(codeError(err))
    } finally {
      setBusy(false)
    }
  }

  const submitForm = (e) => {
    e.preventDefault()
    const problem = signupProblem(form, agreed)
    if (problem) {
      setError(problem)
      return
    }
    sendCode()
  }

  const submitCode = async (e) => {
    e.preventDefault()
    if (!/^\d{6}$/.test(code)) {
      setError('메일로 받은 6자리 숫자를 입력해 주세요.')
      return
    }
    setBusy(true)
    setError(null)
    try {
      const user = await signup({ email, password: form.password, creatorName: form.name.trim(), code })
      await signedIn(user)
      go('/onboarding/1')
    } catch (err) {
      setError(codeError(err))
      setBusy(false)
    }
  }

  if (step === 'code') {
    return (
      <AuthLayout centered>
        <Title>이메일을 확인해 주세요.</Title>
        {error ? (
          <Notice tone="brand" title="인증번호를 확인해 주세요." className="wfull">
            {error}
          </Notice>
        ) : (
          <Notice title="인증 안내" className="wfull">
            {info}
          </Notice>
        )}
        <form className="col g24 wfull" onSubmit={submitCode}>
          <Field label="인증번호(필수)">
            <TextInput
              value={code}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="6자리 숫자"
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              autoFocus
            />
          </Field>
          <AuthActions
            type="submit"
            disabled={busy}
            primary={busy ? '확인하는 중…' : '인증하고 시작하기'}
            links={[
              ['인증번호 다시 받기', () => !busy && sendCode()],
              ['가입 정보 고치기', () => { setStep('form'); setError(null) }],
            ]}
          />
        </form>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout height={error ? 790 : 716}>
      <Title>작가님의 작업 공간을 만들어요.</Title>
      {error && (
        <Notice tone="brand" title="가입 정보를 확인해 주세요." className="wfull">
          {error}
        </Notice>
      )}
      <form className="col g24 wfull" onSubmit={submitForm}>
        <div className="col g16 wfull">
          <Field label="이름(필수)">
            <TextInput value={form.name} autoComplete="name" placeholder="예: 김은서" onChange={set('name')} />
          </Field>
          <Field label="이메일(필수)">
            <TextInput type="email" autoComplete="email" value={form.email} placeholder="maker@example.com" onChange={set('email')} />
          </Field>
          <Field label="비밀번호(필수)" help="8자 이상">
            <TextInput type="password" autoComplete="new-password" value={form.password} placeholder="••••••••" onChange={set('password')} />
          </Field>
          <Field label="비밀번호 확인(필수)">
            <TextInput type="password" autoComplete="new-password" value={form.confirm} placeholder="••••••••" onChange={set('confirm')} />
          </Field>
          <label className="row g12 wfull" style={{ cursor: 'pointer' }}>
            <input type="checkbox" className="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
            <span className="t-14r" style={{ lineHeight: '22px' }}>
              서비스 약관과 개인정보 처리 내용에 동의해요(필수)
            </span>
          </label>
        </div>
        <AuthActions type="submit" disabled={busy} primary={busy ? '인증번호 보내는 중…' : '인증번호 받기'} links={[['로그인으로', '/login']]} />
      </form>
    </AuthLayout>
  )
}

/* AU-04 · AU-04R — 가입 인증은 가입 화면 안에서 6자리 인증번호로 한다. 이 화면은 안내만 한다. */
export function VerifyEmail({ resent }) {
  return (
    <AuthLayout centered>
      <Title>{resent ? '인증번호를 다시 보냈어요.' : '이메일을 확인해 주세요.'}</Title>
      <Notice title="인증 안내" className="wfull">
        메일로 받은 6자리 인증번호를 가입 화면에 입력해 주세요. 번호는 10분 동안 쓸 수 있어요. 메일이 안 보이면 스팸함도 확인해 주세요.
      </Notice>
      <AuthActions primary="가입 화면으로" onPrimary={() => go('/signup')} links={[['로그인으로', '/login']]} />
    </AuthLayout>
  )
}

/* AU-05 */
export function ResetPassword() {
  const [email, setEmail] = useState('')
  return (
    <AuthLayout centered>
      <Title>비밀번호를 다시 설정할게요.</Title>
      <Field label="가입한 이메일(필수)">
        <TextInput type="email" value={email} placeholder="maker@example.com" onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <AuthActions primary="안내 메일 받기" onPrimary={() => go('/reset/sent')} links={[['로그인으로', '/login']]} />
    </AuthLayout>
  )
}

/* AU-06 */
export function ResetSent() {
  return (
    <AuthLayout centered>
      <Title>안내 메일을 확인해 주세요.</Title>
      <Notice title="비밀번호 재설정" className="wfull">
        받은 메일의 링크에서 새 비밀번호를 설정해 주세요.
      </Notice>
      <AuthActions primary="메일 링크 · 새 비밀번호" onPrimary={() => go('/reset/new')} links={[['로그인으로', '/login']]} />
    </AuthLayout>
  )
}

/* AU-07 */
export function NewPassword() {
  return (
    <AuthLayout centered>
      <Title>새 비밀번호를 입력해 주세요.</Title>
      <div className="col g16 wfull">
        <Field label="새 비밀번호(필수)">
          <TextInput type="password" placeholder="••••••••" />
        </Field>
        <Field label="비밀번호 확인(필수)">
          <TextInput type="password" placeholder="••••••••" />
        </Field>
      </div>
      <AuthActions primary="비밀번호 변경" onPrimary={() => go('/reset/done')} />
    </AuthLayout>
  )
}

/* AU-08 */
export function PasswordUpdated() {
  return (
    <AuthLayout centered>
      <Title>비밀번호를 변경했어요.</Title>
      <AuthActions primary="로그인하기" onPrimary={() => go('/login')} />
    </AuthLayout>
  )
}
