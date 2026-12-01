// HF 15 · 알림함(HF-WS-02) · 내 계정(HF-WS-03)
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Dialog, Field, LoadState, Page, Toast } from '../components/ui.jsx'
import { go, paths } from '../router.js'
import * as authApi from '../api/auth.js'
import { SAMPLE_MODE, useLoad } from '../api/client.js'
import { listTasks, today } from '../api/tasks.js'
import { listProducts, summarize } from '../api/products.js'
import { docState, listDocs } from '../api/docs.js'
import { useSession } from '../session.jsx'
import { useWorkspace } from '../workspace.jsx'

// 알림은 따로 저장하지 않고, 지금 프로젝트의 할 일·제품·문서에서 확인할 것을 모은다.
const md = (iso) => `${Number(iso.slice(5, 7))}월 ${Number(iso.slice(8, 10))}일`

async function collectNotices(projectId, projectName) {
  const [tasks, products, docs] = await Promise.all([listTasks(projectId), listProducts(projectId), listDocs(projectId)])
  const now = today()
  const soon = new Date(Date.now() + 9 * 3600 * 1000 + 3 * 86400000).toISOString().slice(0, 10)
  const out = []
  for (const t of tasks.filter((x) => !x.done && x.date <= soon)) {
    const label = t.date < now ? '기한 지난 할 일' : t.date === now ? '오늘 할 일' : '다가오는 할 일'
    out.push({ key: `t${t.id}`, title: `${label} · ${t.title}`, meta: `${projectName} · ${md(t.date)}`, to: paths.schedule })
  }
  for (const p of products.map(summarize).filter((x) => x.status === 'low')) {
    out.push({ key: `p${p.id}`, title: `재고 보충 필요 · ${p.name}`, meta: `남은 수량 ${p.stock}개 · 보충 기준 ${p.restock}개`, to: paths.product(p.id) })
  }
  for (const d of docs) {
    const days = Math.floor((Date.now() - new Date(d.updated_at)) / 86400000)
    if (!docState(d).done && days >= 3) {
      out.push({ key: `d${d.id}`, title: `작성하던 ${d.title}을(를) 이어가세요`, meta: `마지막 저장 후 ${days}일이 지났어요.`, to: paths.docManage(d.id) })
    }
  }
  return out
}

export function Notifications() {
  const { project } = useWorkspace()
  const res = useLoad(() => collectNotices(project.id, project.name), [project.id, project.name])
  const notices = res.data || []
  return (
    <Shell section="notifications">
      <Page title="알림함">
        <LoadState res={res}>
          {notices.length === 0 ? (
            <div className="card card--muted">
              <p className="t-row-title">지금 확인할 소식이 없어요.</p>
              <p className="t-ui">다가오는 할 일, 재고 보충, 멈춘 문서가 생기면 여기에 모여요.</p>
            </div>
          ) : (
            <ul className="notice-list">
              {notices.map((n) => (
                <li key={n.key}>
                  <a className="card notice-card" href={`#${n.to}`}>
                    <span className="t-heading">{n.title}</span>
                    <span className="t-ui">{n.meta}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </LoadState>
      </Page>
    </Shell>
  )
}

// 이메일 변경: 지금 비밀번호를 확인한 뒤 바꾼다(이메일 인증은 아직 없음).
function EmailDialog({ current, onClose, onSaved }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && email.trim().toLowerCase() !== current
  const save = async () => {
    setBusy(true)
    setError('')
    try {
      onSaved(await authApi.changeEmail(email.trim(), password))
    } catch (err) {
      setBusy(false)
      setError(err.code === 'WRONG_PASSWORD' ? '비밀번호가 맞지 않아요.' : err.code === 'EMAIL_TAKEN' ? '이미 사용 중인 이메일이에요.' : err.message)
    }
  }
  return (
    <Dialog title="이메일 변경" onClose={busy ? undefined : onClose}
      actions={<><Button onClick={onClose} disabled={busy}>취소</Button><Button tone="blue" disabled={!valid || !password || busy} onClick={save}>이메일 변경</Button></>}>
      <p className="t-control">지금 이메일 {current}</p>
      <Field id="email-new" label="새 이메일" type="email" value={email} autoComplete="email" onChange={(e) => setEmail(e.target.value)} />
      <Field id="email-password" label="지금 비밀번호" type="password" value={password} autoComplete="current-password"
        onChange={(e) => setPassword(e.target.value)} help={error || '본인 확인을 위해 지금 비밀번호를 입력해주세요.'} />
    </Dialog>
  )
}

export function Account() {
  const session = useSession()
  const [name, setName] = useState(session.user?.name || '')
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const [emailOpen, setEmailOpen] = useState(false)
  const changed = name.trim() && name.trim() !== session.user?.name

  const save = async () => {
    if (SAMPLE_MODE) { setToast('변경 사항을 저장했어요.'); return }
    setBusy(true)
    try {
      session.signedIn(await authApi.updateProfile(name.trim()))
      setToast('변경 사항을 저장했어요.')
    } catch (err) {
      setToast(err.message)
    } finally {
      setBusy(false)
    }
  }

  const signOut = async () => {
    if (!SAMPLE_MODE) {
      try { await authApi.logout() } catch { /* 쿠키가 이미 없어도 로그인 화면으로 보낸다 */ }
      session.signedOut()
    }
    go(paths.login)
  }

  return (
    <Shell section="account">
      <Page title="내 계정">
        <div className="account-form stack-16">
          <Field id="account-name" label="이름" value={name} maxLength={50} onChange={(e) => setName(e.target.value)} />
          <Field id="account-email" label="이메일" type="email" value={session.user?.email || ''} readOnly
            help="로그인에 쓰는 이메일이에요." />
          <div><Button onClick={() => setEmailOpen(true)} disabled={SAMPLE_MODE}>이메일 변경</Button></div>
          <div className="btn-row btn-row--tight row--end">
            <Button href={paths.authReset}>비밀번호 재설정</Button>
            <Button tone="blue" disabled={!changed || busy} onClick={save}>변경 사항 저장</Button>
          </div>
          <div><Button onClick={signOut}>로그아웃</Button></div>
        </div>
      </Page>
      {emailOpen && (
        <EmailDialog current={session.user?.email || ''} onClose={() => setEmailOpen(false)}
          onSaved={(user) => { session.signedIn(user); setEmailOpen(false); setToast('이메일을 변경했어요.') }} />
      )}
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}
