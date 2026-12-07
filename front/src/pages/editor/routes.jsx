// 이 섹션의 화면 경로. { path, element, public?, project? }
//   public: 로그인 없이 열 수 있음 / project: 고른 프로젝트가 있어야 열림
import { DocEdit, DocImageEdit } from './Editor.jsx'

export const routes = [
  { path: '/docs/:id/edit/:step', element: DocEdit, project: true },
  { path: '/docs/:id/image/:imageId', element: DocImageEdit, project: true },
]
