import { useEffect } from 'react'
import { go, paths, useRoute } from './router.js'
import { useSession } from './session.jsx'
import { useWorkspace } from './workspace.jsx'

const PROJECT_SECTIONS = ['home', 'products', 'chat', 'docs', 'schedule', 'finance', 'sns', 'notifications']
import ProjectHome from './screens/ProjectHome.jsx'
import ChatStart from './screens/ChatStart.jsx'
import ChatNew from './screens/ChatNew.jsx'
import Placeholder from './screens/Placeholder.jsx'
import BrandHome from './screens/BrandHome.jsx'
import BrandSetup from './screens/BrandSetup.jsx'
import ProjectCreate from './screens/ProjectCreate.jsx'
import ProductList from './screens/ProductList.jsx'
import ProductNew from './screens/ProductNew.jsx'
import ProductDetail from './screens/ProductDetail.jsx'
import Conversation, { ContextChat } from './screens/Conversation.jsx'
import AllConversations from './screens/AllConversations.jsx'
import { DocManage, DocsHome, Library, ProductPick } from './screens/Docs.jsx'
import DocEditor from './screens/DocEditor.jsx'
import { Done, Preview, Review } from './screens/DocReview.jsx'
import { SnsEdit, SnsSetup } from './screens/Sns.jsx'
import Schedule from './screens/Schedule.jsx'
import Finance, { Unpaid } from './screens/Finance.jsx'
import { Account, Notifications } from './screens/Workspace.jsx'
import { Help, Login, LoginBrand, NewPassword, ResetDone, ResetRequest, ResetSent, SessionError, Signup, Verify } from './screens/Auth.jsx'

const AUTH = {
  signup: Signup,
  verify: Verify,
  reset: ResetRequest,
  'reset-sent': ResetSent,
  'new-password': NewPassword,
  done: ResetDone,
  help: Help,
}

const PLACEHOLDERS = {}

export default function App() {
  const { parts, query } = useRoute()
  const [section, sub] = parts
  const session = useSession()
  const ws = useWorkspace()
  const needsLogin = !(section === 'login' || section === 'auth') || (section === 'login' && sub === 'brand')
  // 프로젝트 안 화면은 프로젝트가, 브랜드 홈·프로젝트 만들기는 브랜드가 있어야 열 수 있다.
  const needsProject = PROJECT_SECTIONS.includes(section)
  const needsBrand = needsProject || section === 'brand' || (section === 'setup' && sub === 'project')

  useEffect(() => {
    // 로그인 안 된 상태로 다른 화면을 열면 로그인 화면으로 보낸다.
    if (session.status === 'out' && needsLogin) { go(paths.login); return }
    if (session.status !== 'in' || ws.status !== 'ready') return
    if (needsBrand && !ws.brand) go(paths.setupBrand)
    else if (needsProject && !ws.project) go(paths.setupProject)
  }, [session.status, needsLogin, ws.status, ws.brand, ws.project, needsBrand, needsProject])

  if (needsLogin) {
    if (session.status === 'loading' || session.status === 'out') return null
    if (session.status === 'error') return <SessionError error={session.error} onRetry={session.refresh} />
    if (ws.status === 'error') return <SessionError error={ws.error} onRetry={ws.reload} />
    if (ws.status !== 'ready') return null
    if ((needsBrand && !ws.brand) || (needsProject && !ws.project)) return null
  }

  if (section === 'home') return <ProjectHome />
  if (section === 'login') {
    if (sub === 'brand') return <LoginBrand />
    return <Login key={query.state} state={query.state} />
  }
  if (section === 'auth') {
    const AuthScreen = AUTH[sub]
    if (AuthScreen) return <AuthScreen key={sub} />
  }
  if (section === 'brand') return <BrandHome />
  if (section === 'notifications') return <Notifications />
  if (section === 'account' || section === 'settings') return <Account />
  if (section === 'finance') {
    if (sub === 'unpaid') return <Unpaid key={query.state} state={query.state} />
    return <Finance key={`${query.dialog}-${query.filter}`} dialog={query.dialog} filter={query.filter} />
  }
  if (section === 'schedule') return <Schedule key={`${query.view}-${query.month}-${query.dialog}-${query.state}`} view={query.view} month={query.month} dialog={query.dialog} state={query.state} />
  if (section === 'sns') {
    if (sub === 'new') return <SnsSetup />
    return <SnsEdit key={`${sub}-${query.state}-${query.dialog}`} state={query.state} dialog={sub === 'saved' ? 'saved' : query.dialog} />
  }
  if (section === 'docs') {
    if (!sub) return <DocsHome key={`${query.dialog}-${query.scope}`} dialog={query.dialog} scope={query.scope} />
    if (sub === 'library') return <Library key={parts[2]} dialog={parts[2]} />
    if (sub === 'manage') return <DocManage key={parts[2]} id={parts[2]} />
    if (sub === 'new') {
      if (!parts[2]) return <DocsHome key="new" dialog="new" />
      return <ProductPick key={parts[2]} type={parts[2]} />
    }
    if (sub === 'edit') return <DocEditor key={`${parts[2]}-${query.dialog}`} id={parts[2]} section={parts[3]} dialog={query.dialog} />
    if (sub === 'review') return <Review key={`${parts[2]}-${query.dialog}`} id={parts[2]} dialog={query.dialog} />
    if (sub === 'done') return <Done key={parts[2]} id={parts[2]} />
    if (sub === 'preview') return <Preview key={`${parts[2]}-${query.dialog}`} id={parts[2]} dialog={query.dialog} />
  }
  if (section === 'products') {
    if (sub === 'new') return <ProductNew key={`${query.id}-${query.step}`} step={query.step} id={query.id} />
    if (!sub) return <ProductList state={query.state} />
    return <ProductDetail key={`${sub}-${parts[2]}-${query.dialog}`} id={sub} view={parts[2]} dialog={query.dialog} />
  }
  if (section === 'setup') {
    if (sub === 'project') return <ProjectCreate />
    return <BrandSetup key={`${parts[2]}-${query.new}`} step={parts[2]} isNew={query.new === '1'} />
  }
  if (section === 'chat') {
    if (sub === 'new') return <ChatNew />
    if (sub === 'all') return <AllConversations key={query.open} open={query.open} />
    if (sub === 'c') return <Conversation key={parts[2]} id={parts[2]} run={query.run} />
    if (sub === 'from') return <ContextChat key={parts[2]} from={parts[2]} />
    return <ChatStart key={query.dialog} dialog={query.dialog} />
  }
  if (PLACEHOLDERS[section]) return <Placeholder section={section} title={PLACEHOLDERS[section]} />
  return <Placeholder section="" title="페이지를 찾을 수 없어요" />
}
