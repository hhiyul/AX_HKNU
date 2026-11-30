# AX STUDIO 화면 (front)

React 19 + Vite 8로 만든 AX STUDIO 화면이에요. 배포할 때는 빌드 결과를 nginx가 내보내고, `/api/**` 요청을 백엔드로 넘겨요.
전체 서비스 소개와 실행·배포 방법은 [루트 README](../README.md)를 보세요.

> [!NOTE]
> 화면 기준은 Figma `AX_UX_Guidline`의 **10 HF Prototype** 페이지(데스크톱 1920px)예요. 모바일 화면 대응은 아직 없어요.

## 실행

Node.js 22 이상이 필요해요.

```bash
npm ci
npm run dev       # http://localhost:5173
npm run lint      # oxlint
npm run build     # dist/ 에 빌드
```

| 환경 변수 | 언제 쓰나요 |
|---|---|
| `AX_API_PROXY_TARGET` | `npm run dev`에서 `/api`를 넘길 백엔드 주소. 기본 `http://localhost:8000`. 연습용 백엔드는 `http://127.0.0.1:8001` |
| `VITE_API_MODE=sample` | 백엔드 없이 예시 데이터로 화면만 볼 때. 로그인 확인도 건너뛰어요 |
| `VITE_API_BASE_URL` | API 기본 주소. 기본 `/api`이고, 보통은 바꿀 필요가 없어요 |

```mermaid
flowchart LR
    B([브라우저]) --> D["npm run dev<br/>:5173"]
    D -->|"/api → /api를 떼고 전달"| K["백엔드<br/>AX_API_PROXY_TARGET"]
    B2([브라우저]) --> N["nginx (Docker)<br/>:80"]
    N -->|"/api → /api를 떼고 전달"| K2["backend:8000"]
```

개발 서버(`vite.config.js`)와 nginx(`nginx.conf`)가 같은 방식으로 `/api`를 떼고 넘기기 때문에, 화면 코드는 어느 쪽에서든 같은 주소를 불러요.

## 폴더 구조

```
front/
├─ index.html           제목(AX STUDIO)과 시작 스크립트
├─ nginx.conf           배포용: 화면 내보내기, /api 전달, AI 답변 스트림은 버퍼 없이
├─ Dockerfile           Node 22로 빌드 → nginx 이미지
└─ src/
   ├─ main.jsx          시작점
   ├─ App.jsx           주소(#/...) → 화면 연결, 로그인·브랜드·프로젝트 유무에 따른 이동
   ├─ router.js         해시 라우터와 모든 화면 주소(paths)
   ├─ session.jsx       로그인 상태 (/auth/me로 쿠키 확인)
   ├─ workspace.jsx     브랜드·프로젝트 목록과 지금 고른 것 (이 브라우저에 기억)
   ├─ theme.js          라이트·다크·기기 설정 테마 (계정에 저장, 첫 화면 깜빡임 방지로 브라우저에도 기억)
   ├─ api/              백엔드 호출. client.js가 공통(쿠키, 오류 형태, 예시 모드)
   ├─ screens/          화면
   ├─ components/       공통 컴포넌트 (Shell 레이아웃, ui, 마크다운, 첨부, 휴지통 등)
   ├─ styles/           tokens.css(Figma 값, 다크 모드), app.css
   ├─ data/             예시 데이터 (VITE_API_MODE=sample 일 때)
   └─ assets/           아이콘
```

## 화면과 주소

화면 주소는 `#/home`처럼 `#` 뒤에 붙어서, nginx 정적 호스팅에서도 어느 화면에서든 새로고침할 수 있어요. 전체 목록은 [`src/router.js`](src/router.js)의 `paths`예요.

| 메뉴 | 주소 | 화면 파일 |
|---|---|---|
| 로그인 · 회원가입 · 계정 찾기 | `#/login`, `#/auth/...` | `Auth.jsx` |
| 브랜드 선택 · 설정 | `#/brand`, `#/setup/brand`, `#/setup/brand/more` | `BrandHome.jsx`, `BrandSetup.jsx` |
| 프로젝트 만들기 | `#/setup/project` | `ProjectCreate.jsx` |
| 프로젝트 홈 | `#/home` | `ProjectHome.jsx` |
| AI 채팅 | `#/chat`, `#/chat/new`, `#/chat/c/{id}`, `#/chat/all` | `ChatStart.jsx`, `ChatNew.jsx`, `Conversation.jsx`, `AllConversations.jsx` |
| 프로젝트 일정 | `#/schedule` | `Schedule.jsx` |
| 제품 관리 | `#/products`, `#/products/new`, `#/products/{id}` | `ProductList.jsx`, `ProductNew.jsx`, `ProductDetail.jsx` |
| 문서 관리 | `#/docs`, `#/docs/new`, `#/docs/edit/{id}`, `#/docs/preview/{id}`, `#/docs/library` | `Docs.jsx`, `DocEditor.jsx`, `DocReview.jsx` |
| SNS 글 | `#/sns/new`, `#/sns/edit/{id}` | `Sns.jsx` |
| 정산 | `#/finance`, `#/finance/unpaid` | `Finance.jsx` |
| 알림함 · 계정 | `#/notifications`, `#/account` | `Workspace.jsx` |

## 작업할 때 지킬 것

- **백엔드 호출은 `src/api/`에만** 둬요. `client.js`의 `api()`가 쿠키(`credentials: 'include'`)와 오류 응답 `{ code, message }`를 처리하고, 실패하면 `ApiError`를 던져요.
- **고치는 요청에는 읽었을 때의 `revision`**을 같이 보내요. 409 `REVISION_CONFLICT`이면 최신 내용을 다시 읽어 보여 줘요.
- **색·글자 크기·간격은 `styles/tokens.css`의 값**을 써요. Figma 디자인 시스템에서 가져온 값이고, 다크 모드도 여기서 바뀌어요.
- **백엔드에 없는 기능**은 지우지 않고 화면에서만 동작하게 둬요(Figma와 최대한 같게 유지). 이메일 인증·비밀번호 재설정 화면이 그 예예요.
- 화면 문구는 해요체, 버튼은 짧게(`저장`, `취소`, `신청하기`) 써요.
