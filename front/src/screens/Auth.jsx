// HF 01 · 로그인(HF-LG-01~08) · 회원가입 · 이메일 인증 · 비밀번호 재설정 · 도움말
// 백엔드가 없어 입력값은 화면 안에서만 쓰고, 상태는 ?state= 로도 바로 열 수 있다.
import { useEffect, useState } from 'react'
import { Toast } from '../components/ui.jsx'
import { go, paths } from '../router.js'
import { brand, user } from '../data/sample.js'
import arrowLeft from '../assets/icon-arrow-left.svg'
import eyeIcon from '../assets/icon-eye.svg'
import checkIcon from '../assets/icon-selected.svg'

const SAMPLE_EMAIL = 'creator@example.com'
const SAMPLE_PASSWORD = 'sample-pass'

// HF / Auth / Brand Panel
function BrandPanel() {
  return (
    <aside className="auth__brand">
      <div className="auth__lockup">
        <span className="auth__mark">AX</span>
        <span className="t-row-title">AX STUDIO</span>
      </div>
      <div className="auth__message">
        <p className="t-ui">YOUR CREATIVE WORKSPACE</p>
        <p className="auth__display">당신의 작업이<br />자산으로 쌓이는 곳.</p>
        <p className="auth__lead">제품 기록부터 문서와 일정까지,<br />나의 브랜드를 한곳에서 관리하세요.</p>
      </div>
      <p className="t-ui">나만의 브랜드·프로젝트 매니저</p>
    </aside>
  )
}

// HF / Auth / Layout
function AuthLayout({ children, toast, onToastDone }) {
  return (
    <div className="auth">
      <BrandPanel />
      <main className="auth__main">
        <div className="auth__form">{children}</div>
      </main>
      {toast && <Toast message={toast} onDone={onToastDone} />}
    </div>
  )
}

function AuthHeading({ title, children }) {
  return (
    <div className="auth__heading">
      <h1 className="t-page">{title}</h1>
      <p className="t-control c-body">{children}</p>
    </div>
  )
}

// HF / Auth / Field — 기본 · 입력 · 오류 · 처리 중, 비밀번호는 표시 전환
function AuthField({ id, label, error, password, disabled, ...rest }) {
  const [shown, setShown] = useState(false)
  const cls = ['auth-field', error && 'auth-field--error', disabled && 'auth-field--busy', password && 'auth-field--password']
  return (
    <div className={cls.filter(Boolean).join(' ')}>
      <label className="t-control" htmlFor={id}>{label}</label>
      <div className="auth-field__box">
        <input id={id} className="auth-field__input" type={password && !shown ? 'password' : rest.type || 'text'}
          disabled={disabled} aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-error` : undefined} {...rest} />
        {password && (
          <button type="button" className="auth-field__toggle" disabled={disabled}
            aria-label={shown ? '비밀번호 숨기기' : '비밀번호 표시'} aria-pressed={shown}
            onClick={() => setShown(!shown)}>
            <img src={eyeIcon} alt="" width="24" height="24" />
          </button>
        )}
      </div>
      {error && <p id={`${id}-error`} className="t-ui auth-field__error">{error}</p>}
    </div>
  )
}

// HF / Auth / Primary Button (56px) · 보조는 외곽선
function AuthButton({ tone = 'primary', href, children, ...rest }) {
  const cls = `auth-btn auth-btn--${tone}`
  if (href) return <a className={cls} href={`#${href}`}>{children}</a>
  return <button type="button" className={cls} {...rest}>{children}</button>
}

function AuthLink({ href, onClick, children }) {
  if (href) return <a className="auth-link t-ui" href={`#${href}`}>{children}</a>
  return <button type="button" className="auth-link t-ui" onClick={onClick}>{children}</button>
}

// HF-LG-01~07 로그인
export function Login({ state }) {
  const preset = ['filled', 'failed', 'loading'].includes(state)
  const [email, setEmail] = useState(preset ? SAMPLE_EMAIL : '')
  const [password, setPassword] = useState(preset ? SAMPLE_PASSWORD : '')
  const [missing, setMissing] = useState(state === 'missing')
  const [failed, setFailed] = useState(state === 'failed')
  const [loading, setLoading] = useState(state === 'loading')

  useEffect(() => {
    if (!loading) return undefined
    const t = setTimeout(() => go(paths.loginBrand), 1200)
    return () => clearTimeout(t)
  }, [loading])

  const submit = (e) => {
    e.preventDefault()
    if (!email.trim() || !password) { setMissing(true); setFailed(false); return }
    setMissing(false)
    if (!email.includes('@')) { setFailed(true); return }
    setFailed(false)
    setLoading(true)
  }

  return (
    <AuthLayout>
      <div className="auth__header">
        <button type="button" className="auth-back t-ui" onClick={() => window.history.back()}>
          <img src={arrowLeft} alt="" width="20" height="20" />돌아가기
        </button>
        <AuthHeading title="이메일로 로그인">브랜드와 프로젝트의 작업을 이어가세요.</AuthHeading>
      </div>
      <form className="auth__login" onSubmit={submit} noValidate>
        <div className="auth__credentials">
          <AuthField id="login-email" label="이메일" type="email" placeholder="name@example.com" autoComplete="username"
            value={email} disabled={loading}
            error={missing && !email.trim() ? '이메일을 입력해 주세요.' : ''}
            onChange={(e) => { setEmail(e.target.value); setFailed(false) }} />
          <AuthField id="login-password" label="비밀번호" password placeholder="비밀번호를 입력해주세요" autoComplete="current-password"
            value={password} disabled={loading}
            error={missing && !password ? '비밀번호를 입력해 주세요.' : ''}
            onChange={(e) => { setPassword(e.target.value); setFailed(false) }} />
        </div>
        <div className="auth__feedback" aria-live="polite">
          {failed && (
            <p className="auth-alert t-ui" role="alert">
              <span className="auth-alert__icon" aria-hidden="true">!</span>
              이메일 또는 비밀번호를 다시 확인해주세요.
            </p>
          )}
        </div>
        <button type="submit" className="auth-btn auth-btn--primary" disabled={loading} aria-busy={loading}>
          {loading ? <><span className="auth-spinner" aria-hidden="true" />로그인 중</> : '로그인'}
        </button>
        <div className="auth__links">
          <AuthLink href={paths.authReset}>비밀번호를 잊으셨나요?</AuthLink>
          <AuthLink href={paths.authSignup}>회원가입</AuthLink>
        </div>
      </form>
      <footer className="auth__footer">
        <div className="auth__links">
          <AuthLink href={paths.authHelp}>도움말</AuthLink>
          <span className="auth-link t-ui">개인정보처리방침</span>
        </div>
        <p className="t-ui c-body">© 2026 AX STUDIO</p>
      </footer>
    </AuthLayout>
  )
}

// HF-LG-08 로그인 후 · 브랜드 선택
export function LoginBrand() {
  return (
    <AuthLayout>
      <div className="auth__stack">
        <AuthHeading title={`반가워요, ${user.name}님`}>관리할 브랜드를 선택하거나 새 브랜드를 만들어보세요.</AuthHeading>
        <AuthButton href={paths.home}>{brand.name}으로 들어가기</AuthButton>
        <p className="t-ui c-body">칠보 장신구 · 프로젝트 1개</p>
        <AuthButton tone="outline" href={paths.setupBrand}>새 브랜드 만들기</AuthButton>
        <AuthButton tone="outline" href={paths.login}>로그인으로 돌아가기</AuthButton>
      </div>
    </AuthLayout>
  )
}

// HF 회원가입
export function Signup() {
  const [form, setForm] = useState({ name: user.name, email: SAMPLE_EMAIL, password: SAMPLE_PASSWORD, confirm: SAMPLE_PASSWORD })
  const [agree, setAgree] = useState(true)
  const [tried, setTried] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const mismatch = form.confirm && form.password !== form.confirm
  const submit = () => {
    setTried(true)
    if (!form.name.trim() || !form.email.trim() || !form.password || mismatch || !agree) return
    go(paths.authVerify)
  }
  return (
    <AuthLayout>
      <div className="auth__stack">
        <AuthHeading title="회원가입">창작 활동을 한곳에서 관리할 계정을 만드세요.</AuthHeading>
        <AuthField id="signup-name" label="이름" value={form.name} onChange={set('name')}
          error={tried && !form.name.trim() ? '이름을 입력해 주세요.' : ''} />
        <AuthField id="signup-email" label="이메일" type="email" placeholder="name@example.com" value={form.email} onChange={set('email')}
          error={tried && !form.email.trim() ? '이메일을 입력해 주세요.' : ''} />
        <AuthField id="signup-password" label="비밀번호" password autoComplete="new-password" value={form.password} onChange={set('password')}
          error={tried && !form.password ? '비밀번호를 입력해 주세요.' : ''} />
        <AuthField id="signup-confirm" label="비밀번호 확인" password autoComplete="new-password" value={form.confirm} onChange={set('confirm')}
          error={mismatch ? '비밀번호가 서로 달라요.' : ''} />
        <button type="button" className="auth-agree t-ui" aria-pressed={agree} onClick={() => setAgree(!agree)}>
          이용약관 및 개인정보 처리방침에 동의합니다.
          {agree && <img src={checkIcon} alt="" width="16" height="16" />}
        </button>
        {tried && !agree && <p className="t-ui auth-field__error">약관에 동의해야 가입할 수 있어요.</p>}
        <AuthButton onClick={submit}>인증 메일 보내기</AuthButton>
        <AuthButton tone="outline" href={paths.login}>로그인으로 돌아가기</AuthButton>
      </div>
    </AuthLayout>
  )
}

// HF 이메일 인증
export function Verify() {
  const [toast, setToast] = useState('')
  return (
    <AuthLayout toast={toast} onToastDone={() => setToast('')}>
      <div className="auth__stack">
        <AuthHeading title="이메일을 확인해주세요">
          {SAMPLE_EMAIL}으로 인증 메일을 보냈어요. 메일의 링크로 인증한 뒤 시작할 수 있어요.
        </AuthHeading>
        <AuthButton href={paths.setupBrand}>이메일 인증 확인</AuthButton>
        <AuthButton tone="outline" onClick={() => setToast('인증 메일을 다시 보냈어요.')}>인증 메일 다시 보내기</AuthButton>
        <AuthButton tone="outline" href={paths.login}>로그인으로 돌아가기</AuthButton>
      </div>
    </AuthLayout>
  )
}

// HF 비밀번호 재설정 요청
export function ResetRequest() {
  const [email, setEmail] = useState(SAMPLE_EMAIL)
  const [tried, setTried] = useState(false)
  return (
    <AuthLayout>
      <div className="auth__stack">
        <AuthHeading title="비밀번호 재설정">가입한 이메일로 비밀번호 재설정 링크를 보내드려요.</AuthHeading>
        <AuthField id="reset-email" label="이메일" type="email" placeholder="name@example.com" value={email}
          onChange={(e) => setEmail(e.target.value)} error={tried && !email.trim() ? '이메일을 입력해 주세요.' : ''} />
        <AuthButton onClick={() => { setTried(true); if (email.trim()) go(paths.authResetSent) }}>재설정 메일 보내기</AuthButton>
        <AuthButton tone="outline" href={paths.login}>로그인으로 돌아가기</AuthButton>
      </div>
    </AuthLayout>
  )
}

// HF 재설정 메일 발송
export function ResetSent() {
  const [toast, setToast] = useState('')
  return (
    <AuthLayout toast={toast} onToastDone={() => setToast('')}>
      <div className="auth__stack">
        <AuthHeading title="메일을 보냈어요">이메일의 재설정 링크를 열어 새 비밀번호를 정해주세요.</AuthHeading>
        <AuthButton href={paths.authNewPassword}>새 비밀번호 설정</AuthButton>
        <AuthButton tone="outline" onClick={() => setToast('재설정 메일을 다시 보냈어요.')}>재설정 메일 다시 보내기</AuthButton>
        <AuthButton tone="outline" href={paths.login}>로그인으로 돌아가기</AuthButton>
      </div>
    </AuthLayout>
  )
}

// HF 새 비밀번호 설정
export function NewPassword() {
  const [pw, setPw] = useState(SAMPLE_PASSWORD)
  const [confirm, setConfirm] = useState(SAMPLE_PASSWORD)
  const mismatch = confirm && pw !== confirm
  return (
    <AuthLayout>
      <div className="auth__stack">
        <AuthHeading title="새 비밀번호 설정">새 비밀번호를 입력해주세요.</AuthHeading>
        <AuthField id="new-password" label="새 비밀번호" password autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} />
        <AuthField id="new-password-confirm" label="새 비밀번호 확인" password autoComplete="new-password" value={confirm}
          onChange={(e) => setConfirm(e.target.value)} error={mismatch ? '비밀번호가 서로 달라요.' : ''} />
        <AuthButton disabled={!pw || !confirm || mismatch} onClick={() => go(paths.authDone)}>비밀번호 변경</AuthButton>
        <AuthButton tone="outline" href={paths.login}>로그인으로 돌아가기</AuthButton>
      </div>
    </AuthLayout>
  )
}

// HF 비밀번호 변경 완료
export function ResetDone() {
  return (
    <AuthLayout>
      <div className="auth__stack">
        <AuthHeading title="비밀번호가 변경됐어요">새 비밀번호로 로그인해 작업을 이어가세요.</AuthHeading>
        <AuthButton href={paths.login}>로그인으로 돌아가기</AuthButton>
      </div>
    </AuthLayout>
  )
}

// HF 로그인 도움말
export function Help() {
  return (
    <AuthLayout>
      <div className="auth__stack">
        <AuthHeading title="로그인 도움이 필요하신가요?">가입한 이메일을 확인하거나 비밀번호를 재설정하세요.</AuthHeading>
        <AuthButton href={paths.authReset}>비밀번호 재설정</AuthButton>
        <AuthButton tone="outline" href={paths.login}>로그인으로 돌아가기</AuthButton>
      </div>
    </AuthLayout>
  )
}
