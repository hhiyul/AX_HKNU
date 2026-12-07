// 로그인 전 화면: 로그인(AU-01·02), 회원가입(AU-03), 이메일 인증(AU-04·04R), 비밀번호 재설정(AU-05~08)
import { useState } from 'react'
import { go } from '../../lib/router.js'
import { resetDemo, resetEmpty, update } from '../../data/store.js'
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

// 예시 계정(온결 공방)으로 들어간다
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

  const submit = (e) => {
    e.preventDefault()
    if (!email.trim() || !pw) return setFailed(true)
    enterDemo(email.trim(), query?.next)
  }

  return (
    <AuthLayout title={failed ? '로그인 정보를 확인해주세요.' : '작업을 이어가세요.'}>
      <button type="button" className="st-google" onClick={() => enterDemo('maker@example.com', query?.next)}>
        <GoogleMark />
        <span>Google로 로그인</span>
        <i style={{ width: 20 }} aria-hidden />
      </button>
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
          <Button variant="primary" type="submit" block>
            {failed ? '다시 로그인' : '로그인'}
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

export function Signup() {
  const [v, setV] = useState({ name: '', email: '', pw: '', pw2: '', agree: false })
  const [tried, setTried] = useState(false)
  const set = (k) => (e) => setV((o) => ({ ...o, [k]: k === 'agree' ? e.target.checked : e.target.value }))

  const err = {
    name: !v.name.trim() && '이름을 입력해 주세요.',
    email: !v.email.trim() && '이메일을 입력해 주세요.',
    pw: !v.pw && '비밀번호를 입력해 주세요.',
    pw2: !v.pw2 ? '비밀번호를 한 번 더 입력해 주세요.' : v.pw2 !== v.pw && '비밀번호가 같지 않아요.',
    agree: !v.agree && '약관에 동의해야 가입할 수 있어요.',
  }
  const ok = !Object.values(err).some(Boolean)

  const submit = (e) => {
    e.preventDefault()
    setTried(true)
    if (!ok) return
    temp.set('signup', { name: v.name.trim(), email: v.email.trim() })
    go('/verify')
  }
  const show = (k) => (tried ? err[k] || undefined : undefined)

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
          <Button variant="primary" type="submit" block>
            가입하고 이메일 인증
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
  const info = temp.get('signup', { name: '', email: 'maker@example.com' })
  const start = () => {
    resetEmpty({ name: info.name, email: info.email })
    temp.clear('signup')
    go('/onboarding/1')
  }
  return (
    <AuthLayout title={resent ? '인증 메일을 다시 보냈어요.' : '이메일을 확인해 주세요.'}>
      <Notice title="인증 안내">{info.email}으로 보낸 메일에서 인증 링크를 확인해 주세요.</Notice>
      <div className="st-actions">
        <Button variant="primary" block onClick={start}>
          인증 완료 후 시작
        </Button>
        {resent ? (
          <Button variant="ghost" block onClick={() => go('/login')}>
            로그인으로
          </Button>
        ) : (
          <div className="st-links">
            <Button variant="ghost" onClick={() => setResent(true)}>
              인증 메일 다시 받기
            </Button>
            <Button variant="ghost" onClick={() => go('/login')}>
              로그인으로
            </Button>
          </div>
        )}
      </div>
    </AuthLayout>
  )
}

export function ResetRequest() {
  const [email, setEmail] = useState('')
  const [tried, setTried] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    setTried(true)
    if (!email.trim()) return
    go('/reset/sent')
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
          <Button variant="primary" type="submit" block>
            안내 메일 받기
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
  return (
    <AuthLayout title="안내 메일을 확인해 주세요.">
      <Notice title="비밀번호 재설정">받은 메일의 링크에서 새 비밀번호를 설정해 주세요.</Notice>
      <div className="st-actions">
        <Button variant="primary" block onClick={() => go('/reset/new')}>
          이메일 확인하기
        </Button>
        <Button variant="ghost" block onClick={() => go('/login')}>
          로그인으로
        </Button>
      </div>
    </AuthLayout>
  )
}

export function ResetNew() {
  const [v, setV] = useState({ pw: '', pw2: '' })
  const [tried, setTried] = useState(false)
  const err = {
    pw: !v.pw && '새 비밀번호를 입력해 주세요.',
    pw2: !v.pw2 ? '비밀번호를 한 번 더 입력해 주세요.' : v.pw2 !== v.pw && '비밀번호가 같지 않아요.',
  }
  const submit = (e) => {
    e.preventDefault()
    setTried(true)
    if (err.pw || err.pw2) return
    go('/reset/done')
  }
  const show = (k) => (tried ? err[k] || undefined : undefined)
  return (
    <AuthLayout title="새 비밀번호를 입력해 주세요.">
      <form className="st-form" onSubmit={submit} noValidate>
        <TextField label="새 비밀번호(필수)" required type="password" autoComplete="new-password" placeholder="••••••••" value={v.pw} onChange={(e) => setV({ ...v, pw: e.target.value })} error={show('pw')} />
        <TextField label="비밀번호 확인(필수)" required type="password" autoComplete="new-password" placeholder="••••••••" value={v.pw2} onChange={(e) => setV({ ...v, pw2: e.target.value })} error={show('pw2')} />
        <div className="st-actions st-actions--top">
          <Button variant="primary" type="submit" block>
            비밀번호 변경
          </Button>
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
