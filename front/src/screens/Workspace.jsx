// HF 15 · 알림함(HF-WS-02) · 내 계정(HF-WS-03)
import { useState } from 'react'
import Shell from '../components/Shell.jsx'
import { Button, Field, LoadState, Page, Toast } from '../components/ui.jsx'
import { go, paths } from '../router.js'
import * as authApi from '../api/auth.js'
import { SAMPLE_MODE, useLoad } from '../api/client.js'
import { listTasks, today } from '../api/tasks.js'
import { listProducts, summarize } from '../api/products.js'
import { docState, listDocs } from '../api/docs.js'
import { useSession } from '../session.jsx'
import { useWorkspace } from '../workspace.jsx'

// 알림은 따로 저장하지 않고, 지금 프로젝트의 할 일·제품·문서에서 확인할 것을 모은다.
async function collectNotices(projectId) {
  const [tasks, products, docs] = await Promise.all([listTasks(projectId), listProducts(projectId), listDocs(projectId)])
  const now = today()
  const soon = new Date(Date.now() + 9 * 3600 * 1000 + 3 * 86400000).toISOString().slice(0, 10)
  const out = []
  for (const t of tasks.filter((x) => !x.done && x.date <= soon)) {
    const label = t.date < now ? '기한 지난 할 일' : t.date === now ? '오늘 할 일' : '다가오는 할 일'
    out.push({ key: `t${t.id}`, title: `${label} · ${t.title}`, meta: t.date.replaceAll('-', '.'), to: paths.schedule })
  }
  for (const p of products.map(summarize).filter((x) => x.status === 'low')) {
    out.push({ key: `p${p.id}`, title: `재고 보충 필요 · ${p.name}`, meta: `현재 재고 ${p.stock}개`, to: paths.product(p.id) })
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
  const res = useLoad(() => collectNotices(project.id), [project.id])
  const notices = res.data || []
  return (
    <Shell section="notifications">
      <Page title="알림함" subtitle={`${project.name}에서 확인이 필요한 소식을 모았어요.`}>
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

export function Account() {
  const session = useSession()
  const [name, setName] = useState(session.user?.name || '')
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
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
      <Page title="내 계정" subtitle="계정 정보를 확인하고 로그인 설정을 관리하세요.">
        <div className="account-form stack-16">
          <Field id="account-name" label="이름" value={name} maxLength={50} onChange={(e) => setName(e.target.value)} />
          {/* 백엔드에 이메일 변경이 아직 없어 읽기 전용 */}
          <Field id="account-email" label="이메일" type="email" value={session.user?.email || ''} readOnly
            help="이메일은 아직 바꿀 수 없어요." />
          <div className="btn-row btn-row--tight row--end">
            <Button href={paths.authReset}>비밀번호 재설정</Button>
            <Button tone="blue" disabled={!changed || busy} onClick={save}>변경 사항 저장</Button>
          </div>
          <div><Button onClick={signOut}>로그아웃</Button></div>
        </div>
      </Page>
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </Shell>
  )
}
