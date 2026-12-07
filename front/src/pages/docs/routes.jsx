// 이 섹션의 화면 경로. { path, element, public?, project? }
//   public: 로그인 없이 열 수 있음 / project: 고른 프로젝트가 있어야 열림
// 작성 단계 /docs/:id/edit/:step 은 문서 작성(editor) 섹션이 맡는다.
import DocList from './DocList.jsx'
import NewDoc from './NewDoc.jsx'
import References from './References.jsx'
import DocManage from './DocManage.jsx'
import DocReview from './DocReview.jsx'
import DocDone from './DocDone.jsx'
import DocPreview from './DocPreview.jsx'

const NewDocPicker = (props) => <DocList {...props} newDoc />

export const routes = [
  { path: '/docs', element: DocList, project: true },
  { path: '/docs/new', element: NewDocPicker, project: true },
  { path: '/docs/new/:kind', element: NewDoc, project: true },
  { path: '/docs/refs', element: References, project: true },
  { path: '/docs/refs/:id', element: References, project: true },
  { path: '/docs/:id', element: DocManage, project: true },
  { path: '/docs/:id/review', element: DocReview, project: true },
  { path: '/docs/:id/done', element: DocDone, project: true },
  { path: '/docs/:id/preview', element: DocPreview, project: true },
]
