// 이 섹션의 화면 경로. { path, element, public?, project? }
//   public: 로그인 없이 열 수 있음 / project: 고른 프로젝트가 있어야 열림
import AccountingList from './AccountingList.jsx'
import AccountingDetail from './AccountingDetail.jsx'

export const routes = [
  { path: '/accounting', element: AccountingList, project: true },
  { path: '/accounting/:id', element: AccountingDetail, project: true },
]
