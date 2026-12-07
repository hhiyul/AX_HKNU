// 이 섹션의 화면 경로. { path, element, public?, project? }
//   public: 로그인 없이 열 수 있음 / project: 고른 프로젝트가 있어야 열림
import ChatPage from './Chat.jsx'
import HistoryPage from './History.jsx'
import SnsPage from './Sns.jsx'

export const routes = [
  { path: '/chat', element: ChatPage, project: true },
  { path: '/chat/history', element: HistoryPage, project: true },
  { path: '/chat/:id', element: ChatPage, project: true },
  { path: '/sns/:id', element: SnsPage, project: true },
]
