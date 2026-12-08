# AX STUDIO 화면 (front)

React 19 + Vite 8로 만든 AX STUDIO의 화면이에요. 서비스 전체 소개와 실행·배포 방법은 [루트 README](../README.md)를 보세요.

> [!NOTE]
> 화면 기준은 Figma `2김도경_AX`의 **HF Prototype**(데스크톱 1920px)이에요. 900px 이하에서는 메뉴가 위쪽 줄과 서랍으로 접혀요.

## 실행

```bash
npm ci
npm run dev                          # http://localhost:5173, /api 요청은 localhost:8000으로 넘김
VITE_DATA_MODE=demo npm run dev      # 백엔드 없이 예시 데이터('온결 공방')로
npm run lint                         # oxlint
npm run build                        # dist/ 에 빌드
```

| 환경 변수 | 언제 쓰나 | 기본값 |
|---|---|---|
| `VITE_DATA_MODE` | `demo`면 백엔드 없이 이 브라우저에만 저장 | (api 방식) |
| `VITE_API_BASE_URL` | API 주소 앞부분 | `/api` |
| `AX_API_PROXY_TARGET` | 개발 서버가 `/api`를 넘길 백엔드 | `http://localhost:8000` |

> [!TIP]
> 연습용 백엔드(`docker compose -f docker-compose.aitest.yml up -d --build`)를 띄우고 `AX_API_PROXY_TARGET=http://127.0.0.1:8001 npm run dev`로 띄우면 실제 DB 없이 화면을 고칠 수 있어요.

## 데이터가 흐르는 방식

```mermaid
flowchart LR
    P["pages/*<br/>화면"] -->|"읽기 · 바꾸기"| S["data/store.js"]
    S --> Y["data/sync.js"]
    Y -->|"data/backend.js 어댑터"| B["백엔드 API"]
    Y -->|"모델에 없는 값"| M["보조 저장소<br/>ui-meta"]
```

- 화면은 `store`를 바꾸고, 바뀐 항목을 백엔드에 보내는 일은 `sync.js`가 맡아요.
- 데이터 모양은 [`src/data/README.md`](src/data/README.md)에 있어요.

## 폴더

| 폴더 | 내용 |
|---|---|
| `src/api/` | 백엔드 호출. `client.js`(fetch·오류·`/api` 주소)와 도메인별 파일(auth, chat, docs, home, ledger, library, products, sns, tasks, workspace) |
| `src/data/` | `store.js`(화면 데이터), `sync.js`(동기화), `backend.js`(어댑터), `docSteps.js`(문서 종류·단계), `notify.js`(알림 만들기), `seed*`(demo 예시 데이터) |
| `src/lib/` | `router.js`(해시 라우터), `session.jsx`, `theme.js`(라이트·다크), `image.js`(사진 줄이기) |
| `src/ui/` | `Shell.jsx`(레일·메뉴·본문 틀), `kit.jsx`(공통 부품), `overlay.jsx`(창·알림), `ContextAi.jsx`(다른 화면의 AI 도움 패널), `ProfileMenu.jsx`, `Avatar.jsx` |
| `src/styles/` | `tokens.css`(색·글꼴·간격 토큰), `hf.css`(공통 스타일) |
| `src/pages/<섹션>/` | 섹션별 화면. 각 폴더의 `routes.jsx`를 `src/routes.jsx`가 모아요 |

## 화면 경로

주소는 `#` 뒤에 붙어요(예: `http://localhost:5173/#/products`).

| 섹션 | 경로 |
|---|---|
| `start` 시작 | `/login` `/signup` `/verify` `/reset` `/reset/sent` `/reset/new` `/reset/done` `/onboarding/1~3` `/workspace` `/projects` `/brand/new/1·2·review` `/brand/more/:step·review` `/project/new` `/project/edit` |
| `products` 홈·제품 | `/home` `/products` `/products/trash` `/products/new/:step` `/products/:id` `/products/:id/edit` `/products/:id/record/:type`(make·sell·adjust) `/products/:id/history` |
| `docs` 문서 관리 | `/docs` `/docs/new` `/docs/new/:kind` `/docs/refs` `/docs/refs/:id` `/docs/:id` `/docs/:id/review` `/docs/:id/done` `/docs/:id/preview` |
| `editor` 문서 작성 | `/docs/:id/edit/:step`(1~8) `/docs/:id/image/:imageId` |
| `schedule` 일정 | `/schedule`(`?view=month·week·list&date=`) `/schedule/task/:id` `/schedule/undated` `/schedule/brand` `/schedule/trash` |
| `accounting` 정산 | `/accounting` `/accounting/:id` |
| `ai` AI 어시 | `/chat` `/chat/:id` `/chat/history` `/sns/:id` |
| `global` 공통 | `/notifications` `/settings` `/settings/:tab` `/settings/brand/edit` `/settings/brand/more` |

> [!NOTE]
> 로그인하지 않은 채 다른 경로를 열면 `/login?next=원래경로`로 가고, 로그인하면 돌아와요. 로그인된 채 `/login`을 열면 `/workspace`로 가요.

## 작업할 때 지킬 것

> [!WARNING]
> - 백엔드에 없는 기능도 **화면에서 지우지 않아요**(화면은 Figma와 최대한 같게). 대신 화면에서만 동작하게 두거나 보조 저장소에 저장해요.
> - 다크 모드에서 선택된 메뉴·항목 바탕은 `--ax-bg-current`, 강조 글자는 `--ax-text-accent`/`--ax-text-brand`를 써요. 고정 색(`#fff` 등)을 쓰면 다크 모드에서 글자가 안 보일 수 있어요.
> - 화면 자동 테스트는 아직 없어요(`npm test`가 가리키는 `tests/` 폴더가 없음). 고친 뒤에는 `npm run lint`, `npm run build`와 브라우저 확인을 해 주세요.
