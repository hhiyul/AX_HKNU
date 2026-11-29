import { useRoute } from './router.js'
import ProjectHome from './screens/ProjectHome.jsx'
import ChatStart from './screens/ChatStart.jsx'
import ChatNew from './screens/ChatNew.jsx'
import Placeholder from './screens/Placeholder.jsx'

const PLACEHOLDERS = {
  products: '제품 관리',
  docs: '문서',
  schedule: '일정',
  finance: '정산',
  notifications: '알림함',
  settings: '브랜드 정보·설정',
  account: '내 계정',
}

export default function App() {
  const { parts, query } = useRoute()
  const [section, sub] = parts

  if (section === 'home') return <ProjectHome state={query.state} />
  if (section === 'chat') {
    if (sub === 'new') return <ChatNew />
    return <ChatStart />
  }
  if (PLACEHOLDERS[section]) return <Placeholder section={section} title={PLACEHOLDERS[section]} />
  return <ProjectHome state={query.state} />
}
