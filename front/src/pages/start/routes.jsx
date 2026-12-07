// 이 섹션의 화면 경로. { path, element, public?, project? }
//   public: 로그인 없이 열 수 있음 / project: 고른 프로젝트가 있어야 열림
import { Login, ResetDone, ResetNew, ResetRequest, ResetSent, Signup, Verify } from './Auth.jsx'
import { Onboarding1, Onboarding2, Onboarding3 } from './Onboarding.jsx'
import { Projects, Workspace } from './Workspace.jsx'
import { BrandReview, BrandStep1, BrandStep2 } from './Brand.jsx'
import { BrandMoreReview, BrandMoreStep } from './BrandMore.jsx'
import { ProjectEdit, ProjectNew } from './Project.jsx'

export const routes = [
  { path: '/login', element: Login, public: true },
  { path: '/signup', element: Signup, public: true },
  { path: '/verify', element: Verify, public: true },
  { path: '/reset', element: ResetRequest, public: true },
  { path: '/reset/sent', element: ResetSent, public: true },
  { path: '/reset/new', element: ResetNew, public: true },
  { path: '/reset/done', element: ResetDone, public: true },
  { path: '/onboarding/1', element: Onboarding1 },
  { path: '/onboarding/2', element: Onboarding2 },
  { path: '/onboarding/3', element: Onboarding3 },
  { path: '/workspace', element: Workspace },
  { path: '/projects', element: Projects },
  { path: '/brand/new/1', element: BrandStep1 },
  { path: '/brand/new/2', element: BrandStep2 },
  { path: '/brand/new/review', element: BrandReview },
  { path: '/brand/more/review', element: BrandMoreReview },
  { path: '/brand/more/:step', element: BrandMoreStep },
  { path: '/project/new', element: ProjectNew },
  { path: '/project/edit', element: ProjectEdit, project: true },
]
