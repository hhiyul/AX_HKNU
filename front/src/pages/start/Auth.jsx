// 로그인 전 화면: 로그인(AU-01·02), 회원가입(AU-03), 이메일 인증(AU-04·04R), 비밀번호 재설정(AU-05~08)
import { useEffect, useRef, useState } from 'react'
import { go } from '../../lib/router.js'
import { MODE, resetDemo, resetEmpty, update } from '../../data/store.js'
import { checkResetCode, resetPassword, sendResetCode, sendSignupCode, signIn, signInGoogle, signUp } from '../../data/sync.js'
import { fetchGoogleConfig } from '../../api/auth.js'
import { toast } from '../../ui/overlay.jsx'
import { Button, Notice } from '../../ui/kit.jsx'
import { TextField, temp } from './parts.jsx'
import './start.css'

function AuthLayout({ title, children }) {
  return (
    <div className="st-auth-page">
      <div className="st-auth">
        <aside className="st-auth__brand">
          <span className="st-auth__mark en">AX STUDIO</span>
          <p className="st-auth__message">
            당신의 작업이
            <br />
            자산으로 쌓이는 곳
          </p>
          <p className="st-auth__lead">
            기획부터 판매 준비까지,
            <br />
            작가님의 작업을 함께 정리해요.
          </p>
        </aside>
        <section className="st-auth__col">
          <p className="st-wordmark en">AX STUDIO</p>
          <h1 className="st-auth__title">{title}</h1>
          {children}
        </section>
      </div>
    </div>
  )
}

function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  )
}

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

const afterSignIn = (next) => go(next && next.startsWith('/') && !next.startsWith('/login') ? next : '/workspace')

// Google 로그인. 서버에 Google 설정(GOOGLE_CLIENT_ID)이 있으면 Google 공식 버튼을 이 버튼 위에 겹쳐 둔다.
function GoogleLogin({ next }) {
  const [clientId, setClientId] = useState(null)
  const box = useRef(null)
  useEffect(() => {
    if (MODE === 'demo') return
    fetchGoogleConfig()
      .then((c) => setClientId(c?.client_id || ''))
      .catch(() => setClientId(''))
  }, [])
  useEffect(() => {
    if (!clientId || !box.current) return
    let alive = true
    loadGsi()
      .then(() => {
        if (!alive || !box.current) return
        window.google.accounts.id.initialize({
          client_id: clientId,
          ux_mode: 'popup',
          callback: async ({ credential }) => {
            try {
              await signInGoogle(credential)
              afterSignIn(next)
            } catch (err) {
              toast(err.message || 'Google 로그인에 실패했어요.', { tone: 'error' })
            }
          },
        })
        window.google.accounts.id.renderButton(box.current, { type: 'standard', size: 'large', text: 'signin_with', locale: 'ko', width: box.current.offsetWidth || 400 })
      })
      .catch(() => alive && toast('Google 로그인을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.', { tone: 'error' }))
    return () => {
      alive = false
    }
  }, [clientId, next])
  const click = () => {
    if (MODE === 'demo') return enterDemo('maker@example.com', next)
    if (clientId === '') toast('Google 로그인은 아직 설정되지 않았어요. 이메일로 로그인해 주세요.', { tone: 'error' })
  }
  return (
    <div className="st-google-wrap">
      <button type="button" className="st-google" onClick={click}>
        <GoogleMark />
        <span>Google로 로그인</span>
        <i style={{ width: 20 }} aria-hidden />
      </button>
      {clientId ? <div ref={box} className="st-google-gsi" aria-label="Google로 로그인" /> : null}
    </div>
  )
}

// 예시 계정(온결 공방)으로 들어간다 (demo 방식)
function enterDemo(email, next) {
  resetDemo()
  update((d) => {
    d.session.signedIn = true
    d.session.email = email
    d.user.email = email
  })
  go(next && next.startsWith('/') ? next : '/workspace')
}

export function Login({ query }) {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !pw) return setFailed(true)
    if (MODE === 'demo') return enterDemo(email.trim(), query?.next)
    setBusy(true)
    try {
      await signIn(email.trim(), pw)
      afterSignIn(query?.next)
    } catch (err) {
      setBusy(false)
      if (err.status === 401 || err.status === 422) setFailed(true)
      else toast(err.message, { tone: 'error' })
    }
  }

  return (
    <AuthLayout title={failed ? '로그인 정보를 확인해주세요.' : '작업을 이어가세요.'}>
      <GoogleLogin next={query?.next} />
      <p className="st-or">또는 이메일로 로그인</p>
      {failed && (
        <Notice tone="error" title="이메일 또는 비밀번호를 확인해주세요." className="st-notice-error">
          입력한 내용을 확인하고 다시 로그인해주세요.
        </Notice>
      )}
      <form className="st-form st-form--login" onSubmit={submit} noValidate>
        <TextField
          label="이메일"
          type="email"
          autoComplete="email"
          placeholder="maker@example.com"
          value={email}
          aria-invalid={failed || undefined}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="비밀번호"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={pw}
          aria-invalid={failed || undefined}
          onChange={(e) => setPw(e.target.value)}
        />
        <div className="st-actions st-actions--top">
          <Button variant="primary" type="submit" block disabled={busy}>
            {busy ? '로그인 중…' : failed ? '다시 로그인' : '로그인'}
          </Button>
          {failed ? (
            <Button variant="ghost" block onClick={() => go('/reset')}>
              비밀번호 재설정
            </Button>
          ) : (
            <div className="st-links">
              <Button variant="ghost" onClick={() => go('/signup')}>
                회원가입
              </Button>
              <Button variant="ghost" onClick={() => go('/reset')}>
                비밀번호 재설정
              </Button>
            </div>
          )}
        </div>
      </form>
    </AuthLayout>
  )
}

// 가입 정보 중 비밀번호는 저장소에 남기지 않고 메모리에만 둔다(새로고침하면 가입 화면부터 다시).
let pendingPassword = null

function codeMessage(err) {
  if (err.code === 'CODE_INVALID') return '인증번호가 맞지 않아요. 메일을 다시 확인해 주세요.'
  if (err.code === 'CODE_EXPIRED') return '인증번호가 만료되었어요. 새 번호를 받아 주세요.'
  if (err.code === 'EMAIL_TAKEN' || err.status === 409) return '이미 가입한 이메일이에요. 로그인해 주세요.'
  return err.message
}

export function Signup() {
  const [v, setV] = useState({ name: '', email: '', pw: '', pw2: '', agree: false })
  const [tried, setTried] = useState(false)
  const set = (k) => (e) => setV((o) => ({ ...o, [k]: k === 'agree' ? e.target.checked : e.target.value }))

  const err = {
    name: !v.name.trim() && '이름을 입력해 주세요.',
    email: !v.email.trim() && '이메일을 입력해 주세요.',
    // 인증번호를 보낼 때는 서버가 비밀번호를 보지 않으므로 여기서 길이를 확인한다.
    pw: !v.pw ? '비밀번호를 입력해 주세요.' : v.pw.length < 8 && '비밀번호는 8자 이상으로 입력해 주세요.',
    pw2: !v.pw2 ? '비밀번호를 한 번 더 입력해 주세요.' : v.pw2 !== v.pw && '비밀번호가 같지 않아요.',
    agree: !v.agree && '약관에 동의해야 가입할 수 있어요.',
  }
  const ok = !Object.values(err).some(Boolean)
  const [busy, setBusy] = useState(false)
  const [serverErr, setServerErr] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setTried(true)
    if (!ok) return
    temp.set('signup', { name: v.name.trim(), email: v.email.trim() })
    if (MODE === 'demo') return go('/verify')
    setBusy(true)
    setServerErr(null)
    try {
      await sendSignupCode(v.email.trim())
      pendingPassword = v.pw
      go('/verify')
    } catch (err) {
      setBusy(false)
      if (err.code === 'EMAIL_TAKEN' || err.status === 409) setServerErr({ email: '이미 가입한 이메일이에요. 로그인해 주세요.' })
      else if (err.code === 'CODE_TOO_SOON') toast(err.message, { tone: 'error' })
      else if (err.status === 422) setServerErr({ email: '이메일 형식을 확인해 주세요.' })
      else toast(err.message, { tone: 'error' })
    }
  }
  const show = (k) => (tried ? err[k] || serverErr?.[k] || undefined : undefined)

  return (
    <AuthLayout title="작가님의 작업 공간을 만들어요.">
      <form className="st-form" onSubmit={submit} noValidate>
        <TextField label="이름(필수)" required autoComplete="name" placeholder="김은서" value={v.name} onChange={set('name')} error={show('name')} />
        <TextField label="이메일(필수)" required type="email" autoComplete="email" placeholder="maker@example.com" value={v.email} onChange={set('email')} error={show('email')} />
        <TextField label="비밀번호(필수)" required type="password" autoComplete="new-password" placeholder="••••••••" value={v.pw} onChange={set('pw')} error={show('pw')} />
        <TextField label="비밀번호 확인(필수)" required type="password" autoComplete="new-password" placeholder="••••••••" value={v.pw2} onChange={set('pw2')} error={show('pw2')} />
        <div>
          <label className="st-terms">
            <input type="checkbox" checked={v.agree} onChange={set('agree')} aria-invalid={show('agree') ? true : undefined} />
            서비스 약관과 개인정보 처리 내용에 동의해요(필수)
          </label>
          {show('agree') && (
            <p className="st-err st-err--terms" role="alert">
              {err.agree}
            </p>
          )}
        </div>
        <div className="st-actions st-actions--top">
          <Button variant="primary" type="submit" block disabled={busy}>
            {busy ? '가입 중…' : '가입하고 이메일 인증'}
          </Button>
          <Button variant="ghost" block onClick={() => go('/login')}>
            로그인으로
          </Button>
        </div>
      </form>
    </AuthLayout>
  )
}

export function Verify() {
  const [resent, setResent] = useState(false)
  const [code, setCode] = useState('')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const info = temp.get('signup', { name: '', email: 'maker@example.com' })

  const finish = () => {
    pendingPassword = null
    temp.clear('signup')
    go('/onboarding/1')
  }

  const submit = async (e) => {
    e.preventDefault()
    if (MODE === 'demo') {
      resetEmpty({ name: info.name, email: info.email })
      return finish()
    }
    if (!/^\d{6}$/.test(code)) return setError('메일로 받은 6자리 숫자를 입력해 주세요.')
    if (!pendingPassword) return setError('가입 정보가 사라졌어요. 가입 화면에서 다시 입력해 주세요.')
    setBusy(true)
    setError(null)
    try {
      await signUp({ name: info.name, email: info.email, password: pendingPassword, code })
      finish()
    } catch (err) {
      setBusy(false)
      setError(codeMessage(err))
    }
  }

  const resend = async () => {
    if (MODE === 'demo') return setResent(true)
    setError(null)
    try {
      await sendSignupCode(info.email)
      setResent(true)
      setCode('')
    } catch (err) {
      setError(codeMessage(err))
    }
  }

  return (
    <AuthLayout title={resent ? '인증번호를 다시 보냈어요.' : '이메일을 확인해 주세요.'}>
      <Notice title="인증 안내">
        {info.email}으로 보낸 6자리 인증번호를 입력해 주세요. 번호는 10분 동안 쓸 수 있어요. 메일이 안 보이면 스팸함도 확인해 주세요.
      </Notice>
      <form className="st-form" onSubmit={submit} noValidate>
        <TextField
          label="인증번호(필수)"
          required
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          placeholder="6자리 숫자"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
          error={error || undefined}
          autoFocus
        />
        <div className="st-actions">
          <Button variant="primary" type="submit" block disabled={busy}>
            {busy ? '확인하는 중…' : '인증하고 시작하기'}
          </Button>
          <div className="st-links">
            <Button variant="ghost" onClick={resend} disabled={busy}>
              인증번호 다시 받기
            </Button>
            <Button variant="ghost" onClick={() => go('/signup')}>
              가입 정보 고치기
            </Button>
          </div>
        </div>
      </form>
    </AuthLayout>
  )
}

// 재설정 인증번호도 메모리에만 둔다(새로고침하면 처음부터).
let pendingResetCode = null

export function ResetRequest() {
  const [email, setEmail] = useState('')
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setTried(true)
    if (!email.trim()) return
    temp.set('reset', { email: email.trim() })
    if (MODE === 'demo') return go('/reset/sent')
    setBusy(true)
    try {
      await sendResetCode(email.trim())
      go('/reset/sent')
    } catch (err) {
      setBusy(false)
      toast(err.status === 422 ? '이메일 형식을 확인해 주세요.' : err.message, { tone: 'error' })
    }
  }
  return (
    <AuthLayout title="비밀번호를 다시 설정할게요.">
      <form className="st-form" onSubmit={submit} noValidate>
        <TextField
          label="가입한 이메일(필수)"
          required
          type="email"
          autoComplete="email"
          placeholder="maker@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={tried && !email.trim() ? '가입한 이메일을 입력해 주세요.' : undefined}
        />
        <div className="st-actions st-actions--top">
          <Button variant="primary" type="submit" block disabled={busy}>
            {busy ? '보내는 중…' : '인증번호 받기'}
          </Button>
          <Button variant="ghost" block onClick={() => go('/login')}>
            로그인으로
          </Button>
        </div>
      </form>
    </AuthLayout>
  )
}

export function ResetSent() {
  const { email } = temp.get('reset', { email: '' })
  const [code, setCode] = useState('')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const [resent, setResent] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (MODE === 'demo') return go('/reset/new')
    if (!/^\d{6}$/.test(code)) return setError('메일로 받은 6자리 숫자를 입력해 주세요.')
    setBusy(true)
    setError(null)
    try {
      await checkResetCode(email, code)
      pendingResetCode = code
      go('/reset/new')
    } catch (err) {
      setBusy(false)
      setError(codeMessage(err))
    }
  }

  const resend = async () => {
    setError(null)
    try {
      if (MODE !== 'demo') await sendResetCode(email)
      setResent(true)
      setCode('')
    } catch (err) {
      setError(codeMessage(err))
    }
  }

  return (
    <AuthLayout title={resent ? '인증번호를 다시 보냈어요.' : '메일을 확인해 주세요.'}>
      <Notice title="비밀번호 재설정">
        {email || '입력한 이메일'}이 가입된 주소라면 6자리 인증번호를 보냈어요. 번호는 10분 동안 쓸 수 있어요. 메일이 안 보이면 스팸함도 확인해 주세요.
      </Notice>
      <form className="st-form" onSubmit={submit} noValidate>
        <TextField
          label="인증번호(필수)"
          required
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          placeholder="6자리 숫자"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
          error={error || undefined}
          autoFocus
        />
        <div className="st-actions">
          <Button variant="primary" type="submit" block disabled={busy}>
            {busy ? '확인하는 중…' : '확인'}
          </Button>
          <div className="st-links">
            <Button variant="ghost" onClick={resend} disabled={busy}>
              인증번호 다시 받기
            </Button>
            <Button variant="ghost" onClick={() => go('/login')}>
              로그인으로
            </Button>
          </div>
        </div>
      </form>
    </AuthLayout>
  )
}

export function ResetNew() {
  const [v, setV] = useState({ pw: '', pw2: '' })
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  const [serverErr, setServerErr] = useState(null)
  const err = {
    pw: !v.pw ? '새 비밀번호를 입력해 주세요.' : v.pw.length < 8 && '비밀번호는 8자 이상으로 입력해 주세요.',
    pw2: !v.pw2 ? '비밀번호를 한 번 더 입력해 주세요.' : v.pw2 !== v.pw && '비밀번호가 같지 않아요.',
  }
  const submit = async (e) => {
    e.preventDefault()
    setTried(true)
    if (err.pw || err.pw2) return
    if (MODE === 'demo') return go('/reset/done')
    const { email } = temp.get('reset', { email: '' })
    if (!email || !pendingResetCode) return setServerErr('인증 정보가 사라졌어요. 처음부터 다시 진행해 주세요.')
    setBusy(true)
    setServerErr(null)
    try {
      await resetPassword({ email, code: pendingResetCode, password: v.pw })
      pendingResetCode = null
      temp.clear('reset')
      go('/reset/done')
    } catch (error) {
      setBusy(false)
      setServerErr(codeMessage(error))
    }
  }
  const show = (k) => (tried ? err[k] || undefined : undefined)
  return (
    <AuthLayout title="새 비밀번호를 입력해 주세요.">
      {serverErr && (
        <Notice tone="error" title="비밀번호를 바꾸지 못했어요.">
          {serverErr}
        </Notice>
      )}
      <form className="st-form" onSubmit={submit} noValidate>
        <TextField label="새 비밀번호(필수)" required type="password" autoComplete="new-password" placeholder="••••••••" value={v.pw} onChange={(e) => setV({ ...v, pw: e.target.value })} error={show('pw')} />
        <TextField label="비밀번호 확인(필수)" required type="password" autoComplete="new-password" placeholder="••••••••" value={v.pw2} onChange={(e) => setV({ ...v, pw2: e.target.value })} error={show('pw2')} />
        <div className="st-actions st-actions--top">
          <Button variant="primary" type="submit" block disabled={busy}>
            {busy ? '바꾸는 중…' : '비밀번호 변경'}
          </Button>
          {serverErr && (
            <Button variant="ghost" block onClick={() => go('/reset')}>
              처음부터 다시
            </Button>
          )}
        </div>
      </form>
    </AuthLayout>
  )
}

export function ResetDone() {
  return (
    <AuthLayout title="비밀번호를 변경했어요.">
      <div className="st-actions st-actions--tight">
        <Button variant="primary" block onClick={() => go('/login')}>
          로그인하기
        </Button>
      </div>
    </AuthLayout>
  )
}
