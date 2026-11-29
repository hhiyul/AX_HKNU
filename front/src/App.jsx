import { useRoute } from './router.js'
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
import { Help, Login, LoginBrand, NewPassword, ResetDone, ResetRequest, ResetSent, Signup, Verify } from './screens/Auth.jsx'

const AUTH = {
  signup: Signup,
  verify: Verify,
  reset: ResetRequest,
  'reset-sent': ResetSent,
  'new-password': NewPassword,
  done: ResetDone,
  help: Help,
}

const PLACEHOLDERS = {
  settings: '브랜드 정보·설정',
}

export default function App() {
  const { parts, query } = useRoute()
  const [section, sub] = parts

  if (section === 'home') return <ProjectHome state={query.state} />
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
  if (section === 'account') return <Account />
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
    if (!sub) return <DocsHome key={`${query.state}-${query.scope}-${query.dialog}`} state={query.state} scope={query.scope} dialog={query.dialog} />
    if (sub === 'library') return <Library key={parts[2]} dialog={parts[2]} />
    if (sub === 'manage') return <DocManage key={parts[2]} id={parts[2]} />
    if (sub === 'new') {
      if (!parts[2]) return <DocsHome key="new" dialog="new" />
      return <ProductPick key={`${parts[2]}-${query.dialog}`} type={parts[2]} dialog={query.dialog} />
    }
    if (sub === 'review') return <Review key={`${parts[2]}-${query.state}-${query.dialog}`} type={parts[2]} state={query.state} dialog={query.dialog} />
    if (sub === 'done') return <Done key={parts[2]} type={parts[2]} />
    if (sub === 'preview') return <Preview key={`${parts[2]}-${query.dialog}`} type={parts[2]} dialog={query.dialog} />
    if (['fund', 'business', 'brand'].includes(sub)) {
      return <DocEditor key={`${sub}-${parts[2]}-${query.dialog}`} type={sub} section={parts[2]} dialog={query.dialog} />
    }
  }
  if (section === 'products') {
    if (sub === 'new') return <ProductNew key={query.step} step={query.step} state={query.state} />
    if (!sub) return <ProductList state={query.state} />
    return <ProductDetail key={`${sub}-${parts[2]}-${query.dialog}`} id={sub} view={parts[2]} dialog={query.dialog} />
  }
  if (section === 'setup') {
    if (sub === 'project') return <ProjectCreate />
    return <BrandSetup step={parts[2]} />
  }
  if (section === 'chat') {
    if (sub === 'new') return <ChatNew />
    if (sub === 'all') return <AllConversations key={query.open} open={query.open} />
    if (sub === 'c') return <Conversation key={`${parts[2]}-${query.s}-${query.dialog}`} id={parts[2]} s={query.s} dialog={query.dialog} />
    if (sub === 'from') return <ContextChat key={parts[2]} from={parts[2]} />
    return <ChatStart key={query.dialog} dialog={query.dialog} />
  }
  if (PLACEHOLDERS[section]) return <Placeholder section={section} title={PLACEHOLDERS[section]} />
  return <ProjectHome state={query.state} />
}
