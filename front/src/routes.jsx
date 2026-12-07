// 경로 → 화면. ':name' 은 파라미터.
import { NewPassword, PasswordUpdated, ResetPassword, ResetSent, SignIn, SignUp, VerifyEmail } from './screens/Auth.jsx'
import { CreatorContext, FirstGoal, GettingStarted } from './screens/Onboarding.jsx'
import { Projects, WorkspaceHome } from './screens/Workspace.jsx'
import {
  BrandBasic1,
  BrandBasic2,
  BrandBasicReview,
  BrandCreate,
  BrandMore,
  BrandMoreReview,
  BrandSettingsBasic,
  BrandSettingsExtra,
  ProjectCreate,
} from './screens/Brand.jsx'
import ProjectHome from './screens/ProjectHome.jsx'
import { ProductList, RegisterBasic, RegisterOptions, RegisterQuantity } from './screens/Products.jsx'
import { ProductDetail, ProductEdit, ProductHistory, RecordSaved } from './screens/ProductDetail.jsx'
import { AllConversations, ChatNew, Conversation } from './screens/Chat.jsx'
import { SnsEdit, SnsSetup } from './screens/Sns.jsx'
import { DocManage, DocsHome, Library } from './screens/Docs.jsx'
import { DocEditor, DocNew } from './screens/DocEditor.jsx'
import { DocPreview, DocReview } from './screens/DocReview.jsx'
import Schedule, { ScheduleTask } from './screens/Schedule.jsx'
import { Accounting, AccountingNew, AccountingRecord, AccountingSale } from './screens/Accounting.jsx'
import { Account, WithPanel } from './screens/Account.jsx'

export const ROUTES = {
  '/': SignIn,
  '/login': SignIn,
  '/signup': SignUp,
  '/verify': ({ query }) => <VerifyEmail resent={query.resent === '1'} />,
  '/reset': ResetPassword,
  '/reset/sent': ResetSent,
  '/reset/new': NewPassword,
  '/reset/done': PasswordUpdated,
  '/onboarding/1': GettingStarted,
  '/onboarding/2': CreatorContext,
  '/onboarding/3': FirstGoal,
  // WS · BR
  '/workspace': WorkspaceHome,
  '/projects': Projects,
  '/projects/new': ProjectCreate,
  '/brands/new': BrandCreate,
  '/brand/setup/1': BrandBasic1,
  '/brand/setup/2': BrandBasic2,
  '/brand/setup/review': BrandBasicReview,
  '/brand/more/review': BrandMoreReview,
  '/brand/more/:step': BrandMore,
  '/brand/basic': BrandSettingsBasic,
  '/brand/extra': BrandSettingsExtra,
  // PRD
  '/home': ProjectHome,
  '/products': ProductList,
  '/products/new/1': RegisterBasic,
  '/products/new/2': RegisterOptions,
  '/products/new/3': RegisterQuantity,
  '/products/:id/saved': RecordSaved,
  '/products/:id/history': ProductHistory,
  '/products/:id/edit': ProductEdit,
  '/products/:id': ProductDetail,
  // AI
  '/chat': Conversation,
  '/chat/new': ChatNew,
  '/chat/start': ({ query }) => <ChatNew query={{ ...query, from: 'product' }} />,
  '/chat/all': AllConversations,
  '/chat/c/:id': Conversation,
  '/chat/sns': SnsSetup,
  '/chat/sns/edit': SnsEdit,
  // LIB
  '/docs': DocsHome,
  '/docs/library': Library,
  '/docs/library/:dialog': Library,
  '/docs/manage/:id': DocManage,
  '/docs/new/:type': DocNew,
  '/docs/edit/:id': DocEditor,
  '/docs/review/:id': DocReview,
  '/docs/preview/:id': DocPreview,
  // SC
  '/schedule': Schedule,
  '/schedule/task': ScheduleTask,
  // AC
  '/accounting': Accounting,
  '/accounting/new': AccountingNew,
  '/accounting/sale': AccountingSale,
  '/accounting/record': AccountingRecord,
  // GL
  '/account': Account,
  '/settings': () => <WithPanel panel="settings" />,
  '/notifications': () => <WithPanel panel="notifications" />,
  '/logout': () => <WithPanel panel="logout" />,
}

const compiled = Object.entries(ROUTES).map(([pattern, Screen]) => {
  const keys = []
  const re = new RegExp(
    '^' +
      pattern.replace(/:[a-zA-Z]+/g, (m) => {
        keys.push(m.slice(1))
        return '([^/]+)'
      }) +
      '/?$',
  )
  return { re, keys, Screen }
})

export function matchRoute(path) {
  for (const { re, keys, Screen } of compiled) {
    const m = path.match(re)
    if (m) return { Screen, params: Object.fromEntries(keys.map((k, i) => [k, decodeURIComponent(m[i + 1])])) }
  }
  return null
}
