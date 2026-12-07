// 홈·제품 섹션의 화면 경로. { path, element, public?, project? }
//   public: 로그인 없이 열 수 있음 / project: 고른 프로젝트가 있어야 열림
import Home from './Home.jsx'
import ProductList from './List.jsx'
import Register from './Register.jsx'
import ProductDetail from './Detail.jsx'
import ProductEdit from './Edit.jsx'
import History from './History.jsx'

const Trash = (props) => <ProductList {...props} trash />

export const routes = [
  { path: '/home', element: Home, project: true },
  { path: '/products', element: ProductList, project: true },
  { path: '/products/trash', element: Trash, project: true },
  { path: '/products/new/:step', element: Register, project: true },
  { path: '/products/:id', element: ProductDetail, project: true },
  { path: '/products/:id/edit', element: ProductEdit, project: true },
  { path: '/products/:id/record/:type', element: ProductDetail, project: true },
  { path: '/products/:id/history', element: History, project: true },
]
