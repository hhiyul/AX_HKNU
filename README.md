<div align="center">

# AX STUDIO

**당신의 작업이 자산으로 쌓이는 곳**<br>
1인 창작자가 브랜드·프로젝트·제품·문서·일정·정산을 AI와 함께 한곳에서 관리하는 서비스예요.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Python_3.11-009688?logo=fastapi&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)

<img src="docs/images/login.png" alt="AX STUDIO 로그인 화면" width="860">

</div>

> [!NOTE]
> 화면은 Figma `AX_UX_Guidline`의 **10 HF Prototype** 페이지(데스크톱 1920px 기준)에 맞춰 만들고 있어요. 디자인이 바뀌면 화면도 함께 바뀔 수 있어요.
> 이 문서의 화면 사진은 모두 **예시 데이터**(가상의 '달빛공방')로 찍었어요.

## 목차

- [어떤 서비스인가요](#어떤-서비스인가요)
- [화면 둘러보기](#화면-둘러보기)
- [사용 흐름](#사용-흐름)
- [시스템 구성](#시스템-구성)
- [실행하기](#실행하기)
- [테스트](#테스트)
- [배포](#배포)
- [AI 기능](#ai-기능)
- [개발 참고](#개발-참고)
- [아직 없는 것](#아직-없는-것)

## 어떤 서비스인가요

로그인한 뒤 **브랜드**를 고르고, 브랜드 아래 **프로젝트**(예: 펀딩 준비, 시즌 신제품)를 만들어 작업해요. 프로젝트마다 아래 메뉴가 있어요.

| 메뉴 | 하는 일 |
|---|---|
| **프로젝트 홈** | 오늘·누적 판매량과 재고, 이어서 할 작업, 오늘과 기한 지난 할 일, 목적별 준비 상태 |
| **AI 채팅** | 프로젝트·제품·참고 자료를 읽는 AI와 대화해요. 펀딩 문서, SNS 글, 할 일 정리로 바로 이어져요 |
| **프로젝트 일정** | 월간·목록 보기, 반복 일정, AI가 제안한 할 일을 확인하고 등록 |
| **제품 관리** | 제품과 옵션(크기·색상) 등록, 생산·판매·재고 기록, 재고 보충 기준 |
| **문서 관리** | 펀딩 상세페이지·사업계획서를 항목별로 쓰고 검토, Word·PDF로 내려받기, SNS 글, 참고 자료(파일·기록·거래처) |
| **정산** | 수입·지출 기록, 증빙 연결, 판매 미입금 확인 |
| **알림함 · 설정** | 할 일·재고 보충·멈춘 문서를 모아 보여 주는 알림, 이름·이메일·화면 테마 설정 |

## 화면 둘러보기

| 프로젝트 홈 | AI 채팅 |
|:---:|:---:|
| <img src="docs/images/project-home.png" alt="프로젝트 홈: 판매량·재고 요약과 할 일" width="420"> | <img src="docs/images/ai-chat.png" alt="AI 채팅 시작 화면: 다음 작업 추천과 질문 입력" width="420"> |
| **프로젝트 일정** | **제품 관리** |
| <img src="docs/images/schedule.png" alt="프로젝트 일정: 월간 달력" width="420"> | <img src="docs/images/products.png" alt="제품 목록: 판매량·재고·상태" width="420"> |
| **문서 관리** | **문서 작성 (항목별 AI 도움)** |
| <img src="docs/images/doc-list.png" alt="문서 관리: 문서 목록과 필터" width="420"> | <img src="docs/images/doc-editor.png" alt="문서 작성: 항목별 본문과 오른쪽 AI 도움" width="420"> |
| **문서 미리보기 · 내려받기** | **정산** |
| <img src="docs/images/doc-preview.png" alt="문서 미리보기: 문서 한 장과 파일 형식 선택" width="420"> | <img src="docs/images/finance.png" alt="정산: 수입·지출 요약과 거래 내역" width="420"> |

## 사용 흐름

```mermaid
flowchart LR
    A["로그인 · 회원가입"] --> B{"브랜드가 있나요?"}
    B -- 없음 --> C["브랜드 설정<br/>필수 → 선택"]
    C --> D
    B -- 있음 --> D{"프로젝트가 있나요?"}
    D -- 없음 --> E["프로젝트 만들기<br/>이름 · 목표 · 목적 · 목표일"]
    E --> F
    D -- 있음 --> F["프로젝트 홈"]
    F --> G["AI 채팅"]
    F --> H["프로젝트 일정"]
    F --> I["제품 관리"]
    F --> J["문서 관리"]
    F --> K["정산"]
```

- 왼쪽 끝 세로줄에서 브랜드를 바꾸거나(`＋`로 추가) 할 수 있고, 고른 브랜드·프로젝트는 그 브라우저에 기억돼요.
- AI 채팅의 지난 대화는 왼쪽 메뉴가 아니라 화면 오른쪽 위 **지난 대화 · ＋ 새 대화** 버튼으로 열어요.

> [!TIP]
> 화면 주소는 `#/home`, `#/chat`처럼 `#` 뒤에 붙는 방식이라 어느 화면에서 새로고침해도 그대로 열려요. 전체 화면 주소는 [`front/src/router.js`](front/src/router.js)의 `paths`에 모여 있어요.

## 시스템 구성

```mermaid
flowchart LR
    U(["브라우저"]) -->|"80번 포트"| N

    subgraph EC2["EC2 서버 · docker compose"]
        N["react-front<br/>nginx + React 빌드"]
        B["backend<br/>FastAPI · Python 3.11"]
        V[("backend_uploads<br/>업로드 파일")]
        N -->|"/api/** → /api를 떼고 전달"| B
        B --- V
    end

    B --> M[("MongoDB Atlas")]
    B -.->|"AI_PROVIDER=openai 일 때만"| O["OpenAI 또는<br/>BAZE 게이트웨이"]
```

- **nginx**가 `/`에서 React 화면을, `/api/**`에서 백엔드를 이어 줘요. AI 답변 스트림(`/runs/{id}/stream`)은 버퍼 없이 최대 1시간 유지해요.
- **백엔드**의 8000번 포트는 서버 안(`127.0.0.1`)에서만 열려요. Swagger는 서버에서 `http://localhost:8000/docs`로 봐요.
- 업로드 요청은 nginx에서 3MB, 파일 하나는 백엔드에서 2MB까지 받아요.

| 폴더 | 내용 |
|---|---|
| [`front/`](front/) | React 19 + Vite 8 화면과 nginx 설정. 구조는 [`front/README.md`](front/README.md) |
| [`backend/`](backend/) | FastAPI 서버, DB 규칙(`init_db.py`), 자동 테스트 |
| [`gate/`](gate/) | Spring Cloud Gateway(Kotlin). **지금은 쓰지 않고** 코드만 남아 있어요 |
| [`docs/`](docs/) | 설계·계획 문서와 README 이미지 |
| [`.github/workflows/`](.github/workflows/) | `main`에 푸시하면 서버에 배포 |

`docker-compose` 파일은 목적별로 네 가지예요.

| 파일 | 용도 | 데이터 저장 | 화면 / API 직접 |
|---|---|---|---|
| `docker-compose.yml` | 기본 실행 · 운영 배포 | `.env`의 Atlas (**실제 DB**) | `:80` / `127.0.0.1:8000` |
| `docker-compose.test.yml` | 백엔드 자동 테스트 | 임시 Mongo (메모리) | — |
| `docker-compose.aitest.yml` | 연습·AI 흐름 점검용 전체 실행 | 임시 Mongo (끄면 비워짐) | `:8081` / `127.0.0.1:8001` |
| `docker-compose.uat.yml` | 로컬 브라우저 인수 테스트 | 로컬 Mongo 볼륨 | `127.0.0.1:15173` / `127.0.0.1:18091` |

## 실행하기

> [!IMPORTANT]
> **Docker(Compose 포함)** 만 있으면 전체를 띄울 수 있어요. 화면만 따로 고칠 때는 **Node.js 22** 이상이 필요해요.

### 1. 환경 변수 채우기

```bash
cp .env.example .env
```

| 변수 | 설명 |
|---|---|
| `MONGO_DETAILS` | Atlas 연결 문자열. DB 이름을 빼면 `ax_platform`을 써요 |
| `JWT_SECRET` | 로그인 토큰 서명 키. 비어 있으면 로그인 API가 503을 돌려줘요. 만드는 명령은 `.env.example`에 있어요 |
| `COOKIE_SECURE` | HTTPS로 배포할 때만 `true` |
| `AI_PROVIDER` | `demo`(기본, 실제 호출 없는 모의 답변) 또는 `openai`(실제 호출, 비용 발생) |
| `OPENAI_API_KEY` | `AI_PROVIDER=openai`일 때 쓰는 키. OpenAI 키 또는 BAZE 게이트웨이 키 |
| `OPENAI_BASE_URL` | OpenAI 호환 주소. 기본 `https://api.openai.com/v1`, BAZE 게이트웨이는 `https://api.baze.co/v1/gateway` |
| `OPENAI_MODEL` | 기본 `gpt-6-luna` |
| `OPENAI_REASONING_EFFORT` | 추론 정도. 비우면 OpenAI는 `none`, 게이트웨이는 `low`. 게이트웨이는 `low`·`medium`·`high`만 받아요 |
| `AI_READ_ATTACHMENTS` | 참고 파일(TXT·MD·DOCX) 내용을 AI가 읽을지. 기본 `true` |
| `AI_READ_IMAGES` | 채팅에 붙인 사진(PNG·JPEG·WebP)을 AI가 볼지. 기본 `true` (메시지당 4장, 긴 변 1568px로 줄여 보냄) |
| `FRONTEND_PORT`, `BACKEND_PORT` | 선택. 기본 `80`, `8000` |

> [!CAUTION]
> `.env`에는 DB 주소와 키가 들어 있어요. **git에 올리지 마세요**(이미 `.gitignore`에 들어 있어요).

### 2. 띄우기

```bash
docker compose up -d --build
```

| 주소 | 용도 |
|---|---|
| `http://localhost` | 화면 |
| `http://localhost/api/...` | 화면이 부르는 API |
| `http://localhost:8000/docs` | Swagger. 백엔드 직접 접근이라 디버깅할 때만, 서버 PC 안에서만 열려요 |

> [!WARNING]
> 기본 구성은 `.env`의 **실제 Atlas DB**에 저장해요. 화면에서 누른 것도 그대로 쌓여요.
> 연습할 때는 아래 [연습용으로 띄우기](#연습용으로-띄우기)를 쓰세요.

### 3. DB 규칙과 인덱스 적용

DB를 새로 만들었거나 `backend/init_db.py`를 고쳤을 때만 한 번 돌려요.

```bash
docker compose run --rm --build backend python init_db.py
```

> [!WARNING]
> 더 이상 쓰지 않게 된 인덱스는 자동으로 지워지지 않아요. **DB에 직접 접속해서 지워야** 해요.
> 중복을 막는 일부 인덱스(할 일, 문서 항목, 제품 등)는 서버가 시작할 때도 자동으로 만들어요.

### 코드를 고친 뒤

고친 쪽만 다시 빌드하면 반영돼요.

```bash
docker compose up -d --build backend      # 백엔드
docker compose up -d --build react-front  # 화면
```

### 화면만 빠르게 고칠 때

```bash
cd front
npm ci
npm run dev        # http://localhost:5173
```

`/api` 요청은 nginx와 같은 방식으로 `http://localhost:8000`에 넘어가요. 다른 백엔드를 쓰려면 `AX_API_PROXY_TARGET`을 지정해요.

### 연습용으로 띄우기

실제 DB를 건드리지 않고 전체를 띄워요. 끄면 데이터도 함께 사라져요.

```bash
docker compose -f docker-compose.aitest.yml up -d --build   # 화면 :8081, API 127.0.0.1:8001
docker compose -f docker-compose.aitest.yml down            # 끄기 (DB도 비워짐)
```

> [!TIP]
> 연습용 백엔드를 띄워 둔 채 `AX_API_PROXY_TARGET=http://127.0.0.1:8001 npm run dev`로 화면을 띄우면, 실제 DB 없이도 화면을 고치면서 바로 확인할 수 있어요. AI는 기본으로 모의 답변(`demo`)이에요.

## 테스트

**백엔드** — 임시 로컬 MongoDB에서 400개가 넘는 테스트를 돌려요.

```bash
docker compose -f docker-compose.test.yml run --rm test-runner \
  sh -c "pip install -q -r requirements-dev.txt && pytest -q"
```

> [!NOTE]
> 연결 주소가 `test-mongo`가 아니면 테스트가 시작되지 않아서, 실수로 Atlas를 건드릴 일이 없어요.

**화면** — 문법 검사와 빌드로 확인해요.

```bash
cd front
npm run lint    # oxlint
npm run build
```

**로컬 인수 테스트(UAT)** — 빌드한 화면을 nginx로 띄우고 실제 AI를 불러요. 팀 DB에는 연결하지 않아요.

```bash
npm --prefix front run build
docker compose -p ax-agent-uat -f docker-compose.uat.yml up -d --build   # 화면 127.0.0.1:15173
```

> [!WARNING]
> UAT 구성은 `AI_PROVIDER=openai`로 고정돼 있어서, 셸에 `OPENAI_API_KEY`가 있으면 **실제 호출 비용**이 들어요.

## 배포

`main`에 푸시되면 EC2 안의 self-hosted 러너가 서버를 최신으로 맞추고 컨테이너를 다시 띄워요.

```mermaid
sequenceDiagram
    autonumber
    actor Dev as 개발자
    participant GH as GitHub Actions
    participant R as EC2 러너 (self-hosted)
    participant S as docker compose
    Dev->>GH: main에 push 또는 PR 머지
    GH->>R: Deploy 워크플로 시작
    R->>R: ~/AX_HKNU 를 origin/main 으로 fast-forward
    R->>S: docker compose up -d --build
    R->>S: docker image prune -f
    loop 5초마다, 최대 150초
        R->>S: GET /api/auth/me
        S-->>R: 401 이면 화면과 API 모두 정상
    end
```

> [!CAUTION]
> **`main`에 들어가는 순간 운영 서버에 바로 반영돼요.** 작업은 기능 브랜치에서 하고 PR로 합쳐 주세요.

> [!NOTE]
> - 서버의 `.env`는 git에 없어서 배포해도 그대로 남아요.
> - 새 컬렉션이 생기는 변경이면 서버에서 `init_db.py`를 **사람이 직접** 한 번 돌려요. 배포가 Atlas를 자동으로 바꾸지 않아요.
> - 서버에서 따로 고친 커밋이 있으면 덮어쓰지 않고 배포가 멈춰요.
> - 배포는 겹치지 않게 하나씩 차례로 돌아요. Actions 화면의 **Run workflow**로 다시 배포할 수도 있어요.

> [!WARNING]
> self-hosted 러너를 쓰기 때문에 **저장소는 비공개로 유지**해야 해요. 공개로 바뀌면 누구나 서버에서 코드를 돌릴 수 있게 돼요.

## AI 기능

| 화면 | AI가 하는 일 |
|---|---|
| AI 채팅 | 프로젝트·제품·참고 자료를 읽고 답변(실시간 스트리밍), 긴 대화 요약, 문서 초안, 사진 보기, 웹 검색(허용한 프로젝트만) |
| 문서 작성 | 항목마다 초안 만들기 · 다듬기 · 빠진 내용 확인 · 할 일 후보 |
| SNS 글 | 목적·말투·길이에 맞춘 초안과 다시 만들기 (자동으로 게시하지는 않아요) |
| 일정 · 정산 | 'AI로 일정 정리', 'AI로 정산 살펴보기'를 누르면 그 맥락을 담은 새 대화로 이어져요 |

AI 답변은 바로 응답하지 않고, **실행(run)을 만든 뒤 진행 상황을 스트림으로 받는** 방식이에요.

```mermaid
sequenceDiagram
    participant F as 화면
    participant B as 백엔드
    participant AI as OpenAI / BAZE
    F->>B: POST /projects/{id}/runs
    B-->>F: 202 실행 시작 (프로젝트당 하나, 진행 중이면 409 RUN_ACTIVE)
    F->>B: GET /projects/{id}/runs/{run_id}/stream (SSE)
    B->>AI: Responses API 스트리밍 호출
    AI-->>B: 답변 조각
    B-->>F: 진행 사건과 답변 조각
    Note over F,B: 중지하면 POST .../stop, 받은 데까지는 남아요
    B-->>F: 완료 (메시지 저장, 사용량 기록)
```

> [!IMPORTANT]
> 사용자가 자기 키를 넣는 방식이 아니에요. **서버 `.env`의 키 하나로** OpenAI 또는 BAZE 게이트웨이를 불러요.
> `AI_PROVIDER=openai`로 바꾸면 호출마다 비용(크레딧)이 들어요.

> [!TIP]
> 키 없이 흐름만 확인할 때는 기본값 `AI_PROVIDER=demo`를 쓰세요. 실제 호출 없이 모의 답변이 와요.

- 웹 검색어에는 이름·숫자·원문을 넣지 않고 정해 둔 일반 개념만 써요([`backend/app/ai/search_policy.py`](backend/app/ai/search_policy.py)).
- 서버가 꺼질 때 진행 중인 실행은 멈추고 받은 답변까지 남겨요. 다시 켜면 60초 넘게 멈춘 실행을 정리해요.
- 설계 배경은 [`docs/superpowers/specs/2026-11-19-ai-chat-run-design.md`](docs/superpowers/specs/2026-11-19-ai-chat-run-design.md)에 있어요.

## 개발 참고

<details>
<summary><b>백엔드 코드 구조</b></summary>

```
backend/
├─ main.py            앱 생성, 라우터 등록, 시작·종료 처리(멈춘 실행 정리, 인덱스)
├─ init_db.py         컬렉션 검증 규칙과 인덱스 (DB 설계의 원본)
├─ app/
│  ├─ config.py       환경 변수
│  ├─ db.py           Mongo 연결
│  ├─ deps.py         current_user(로그인 확인), Page(목록 범위), Workspace(내 프로젝트), Once(중복 요청 방지)
│  ├─ errors.py       AppError와 오류 응답 형태
│  ├─ storage.py      업로드 파일 저장. 저장소를 바꿀 때는 이 파일만 고쳐요
│  ├─ routers/        경로 정의. 로직 없이 services를 불러요
│  ├─ schemas/        요청·응답 모델 (Pydantic)
│  ├─ ai/             AI 엔진: 공급자(demo·openai), 실행 관리, 맥락 조립, 진행 사건, 사용량, 웹 검색 규칙
│  └─ services/       실제 로직
│     ├─ store.py                          공통 도우미: 내 자료 확인, revision 조건부 저장, 최근 작업, 중복 요청 방지
│     ├─ auth.py, rate_limit.py, brands.py, projects.py, assets.py
│     ├─ catalog.py, stock.py              제품·거래처, 생산·판매·재고 기록
│     ├─ tasks.py, task_*.py, home.py      일정, AI 할 일 후보 등록, 홈 요약
│     ├─ ledger.py                         정산
│     ├─ structured_docs.py, templates.py, doc_*.py, document_inspection.py, exports.py   문서와 내보내기
│     ├─ sns.py                            SNS 글
│     ├─ items.py, conversations.py, chat.py, overview.py
│     └─ ai_*.py, source_reader.py, reference_scope.py, file_commands.py                 AI 실행과 참고 자료
└─ tests/             API 단위 테스트
```

</details>

<details>
<summary><b>새 API를 추가하는 순서</b></summary>

1. `schemas/`에 요청·응답 모델을 만들어요. 요청 모델은 `RequestModel`을 상속하면 모르는 필드를 거부해요.
2. `services/`에 로직을 써요. 자료를 꺼낼 때는 `store.py`의 `get_owned_*`를 써야 남의 자료가 막혀요.
3. `routers/`에 경로를 만들고 `Depends(current_user)`를 붙여요. 프로젝트 밑의 API는 `ws: Workspace = Depends()` 하나로 로그인과 소유권 확인이 끝나요. 고치는 API는 `save_revision`/`upsert_revision`으로 저장하고, 응답은 `to_api()`로 감싸면 `_id`가 `id`로, ObjectId가 문자열로 바뀌어요.
4. 오류는 `raise AppError(상태, "CODE", "메시지")`로 내요.
5. 새 컬렉션이나 필드는 `init_db.py`에 추가하고 [DB 규칙 적용](#3-db-규칙과-인덱스-적용) 명령으로 Atlas에 반영해요.
6. `tests/`에 테스트를 추가해요.

</details>

<details>
<summary><b>API 목록</b></summary>

화면에서 부를 때는 모든 경로 앞에 `/api`가 붙어요. 회원가입·로그인·로그아웃을 뺀 나머지는 로그인이 필요해요.
아래에서 `/p/{id}`는 `/projects/{project_id}`를 줄여 쓴 거예요. **요청·응답의 정확한 필드는 Swagger**에서 확인하세요.

| 묶음 | 경로 |
|---|---|
| 로그인 · 계정 | `POST /auth/signup` · `/auth/login` · `/auth/logout`, `GET /auth/me`, `PATCH /profile` · `/profile/email` |
| 브랜드 | `GET·POST /brands`, `GET·PATCH·DELETE /brands/{id}` |
| 프로젝트 | `GET·POST /projects`, `GET·PATCH·DELETE /projects/{id}`, `GET /p/{id}/overview` · `/projection` · `/plan-export/{fmt}` |
| 홈 | `GET /home`, `GET /tasks` (모든 프로젝트의 할 일) |
| 제품 · 거래처 | `GET·POST /p/{id}/products`, `PUT /p/{id}/products/{ident}`, `GET·POST /p/{id}/contacts`, `PUT /p/{id}/contacts/{ident}`, `GET /products` |
| 생산 · 판매 · 재고 | `POST /p/{id}/products/{product_id}/records`, `GET /p/{id}/stock-records` · `/sales`, `POST /p/{id}/sales/{record_id}/payments` |
| 일정 | `GET·POST /p/{id}/tasks`, `PATCH·DELETE /p/{id}/tasks/{task_id}`, `POST .../restore`, `POST /p/{id}/tasks/registrations` (AI 후보 한꺼번에 등록) |
| 정산 | `GET·POST /p/{id}/ledger`, `PATCH·DELETE /p/{id}/ledger/{entry_id}`, `POST .../restore` |
| 문서 | `GET /templates`, `GET·POST /p/{id}/docs`, `GET·PATCH·DELETE /p/{id}/docs/{doc_id}`, 항목 저장·임시 저장·검토 `.../sections/{section_id}`, `GET .../preview` · `.../export/{fmt}` · `.../inspection` |
| 문서 항목별 AI | `POST .../sections/{section_id}/assist` · `/apply` · `/task-proposals`, `GET .../messages`, `GET·PUT .../assist-context` |
| SNS 글 | `GET·POST /p/{id}/sns-posts`, `GET·PUT·DELETE /p/{id}/sns-posts/{post_id}`, `POST .../regenerate` · `/restore` · `/task` |
| AI 채팅 | `GET·POST /p/{id}/conversations`, `PATCH·DELETE .../{conversation_id}`, `GET·PUT .../scope`, `GET·POST /p/{id}/messages` |
| AI 실행 | `POST /p/{id}/runs`, `GET /p/{id}/runs/{run_id}`, `GET .../stream` (SSE), `POST .../stop` |
| AI 참고 자료 | `GET /p/{id}/ai-sources` · `/ai-sources/read` |
| 글 (AI 정리 · 산출물) | `GET·POST /p/{id}/items/{kind}`, `GET·PUT·DELETE /p/{id}/items/{kind}/{key}`, 산출물 내보내기·변경 확인 |
| 파일 | `GET·POST /assets`, `GET·DELETE /assets/{id}`, `GET /assets/{id}/links` · `/file` |
| 기타 | `GET /jobs` · `/jobs/{id}`, `GET /requests/{key}` (중복 요청 결과), `POST /openai/test` (AI 연결 확인) |

</details>

<details>
<summary><b>공통 규칙</b></summary>

**로그인**
- JWT를 `access_token` 쿠키(HttpOnly, 7일)에 담아요. 화면은 요청에 `credentials: 'include'`만 붙이면 돼요.
- 비밀번호는 argon2로 해시해서 저장해요. 로그인 실패가 많으면 막아요(이메일 15분 10번, IP 15분 30번).

**오류 응답**은 항상 같은 모양이에요.

```json
{ "code": "NOT_FOUND", "message": "자료를 찾을 수 없습니다." }
```

| 상태 | 대표 code | 의미 |
|---|---|---|
| 401 | `UNAUTHORIZED`, `INVALID_CREDENTIALS` | 로그인 필요, 이메일·비밀번호 불일치 |
| 403 | `WRONG_PASSWORD` | 이메일 변경 때 비밀번호가 틀림 |
| 404 | `NOT_FOUND`, `FILE_MISSING` | 없는 자료. **남의 자료와 잘못된 ID 형식도 404**예요 |
| 409 | `REVISION_CONFLICT`, `REQUEST_IN_PROGRESS` | 다른 곳에서 먼저 수정됨, 같은 요청 처리 중 |
| 409 | `PROJECT_NOT_ACTIVE`, `DOC_IN_TRASH`, `CONVERSATION_TRASHED` | 보관함·휴지통에 있는 자료에 작업하려고 함 |
| 409 | `RUN_ACTIVE`, `ASSET_LIMIT`, `STOCK_CHANGED` | AI 답변이 이미 진행 중, 프로젝트 파일 20개 초과, 재고가 그사이 바뀜 |
| 413 | `FILE_TOO_LARGE` | 2MB 초과 |
| 422 | `VALIDATION_ERROR`, `PRODUCT_INCOMPLETE`, `NOT_ENOUGH_STOCK` 등 | 입력값 문제. 메시지에 무엇이 모자란지 적혀 있어요 |
| 429 | `LOGIN_RATE_LIMITED` | 로그인 실패가 많음 |
| 502 | `AI_DRAFT_FAILED` | AI 초안을 만들지 못함 |
| 503 | `AUTH_NOT_CONFIGURED`, `DB_NOT_CONFIGURED`, `DB_UNAVAILABLE` | `.env` 누락 또는 DB 연결 실패 |

전체 code는 `backend/app`에서 `AppError(`를 검색하면 나와요.

**버전(revision)과 동시 수정**
- 고칠 수 있는 자료는 응답에 정수 `revision`이 있어요. 수정 요청에는 **읽었을 때의 `revision`을 그대로** 보내요.
- 그사이 다른 탭이나 기기에서 바뀌었으면 409 `REVISION_CONFLICT`이고 아무것도 저장되지 않아요. 화면은 최신 내용을 다시 읽어 보여 주면 돼요.

**중복 요청 방지**
- 저장 요청에 `Idempotency-Key` 헤더(요청마다 새로 만든 값)를 붙이면 같은 키는 한 번만 처리돼요. 다시 보내면 처음 결과를 그대로 돌려줘요.
- 응답을 못 받았으면 다시 보내기 전에 `GET /requests/{key}`로 확인해요. `APPLIED`(반영됨), `NOT_APPLIED`(거부됨), `PROCESSING`(아직 모름). 기록은 7일 뒤 지워져요.

**목록 조회** — 최신순이며 `?limit=`(기본 50, 최대 100)과 `?skip=`으로 나눠 받아요.

**파일**
- TXT, MD, DOCX, PNG, JPEG, WebP만, 2MB까지, 프로젝트당 20개까지 받아요. 형식은 확장자가 아니라 **파일 내용**으로 판별해요.
- 브랜드나 프로젝트 중 하나에는 속해야 해요. `logo`, `banner`, `product_image`는 이미지만 올릴 수 있어요.
- 응답의 `file_url`은 `/assets/{id}/file`이에요. 화면에서는 앞에 `/api`를 붙여 써요.

**삭제**
- 프로젝트 `DELETE`는 **휴지통으로 옮기는 것**이라 복원할 수 있어요. `?permanent=true`는 휴지통에 있는 프로젝트를 딸린 자료까지 완전히 지워요.
- 브랜드를 지워도 연결된 프로젝트는 "브랜드 없음"으로 남아요. 진행 중인 AI 작업이 있으면 브랜드 삭제와 프로젝트 완전 삭제가 막혀요.
- 일정, 정산 내역, 문서, SNS 글, 대화도 휴지통과 복원(`.../restore`)이 있어요.

</details>

<details>
<summary><b>데이터 구조</b></summary>

```
users (사용자)
 ├─ brands                브랜드 (초안 → 완료)
 ├─ projects              프로젝트. brand_id는 선택. 진행 단계, 목표·목적·목표일, 보관·휴지통, 최근 작업
 │   ├─ products          제품과 옵션(크기·색상·수량). 작성 중 / 등록 완료
 │   ├─ stock_records     생산·판매·조정 기록. 판매의 입금 합계(paid_total)
 │   ├─ contacts          거래처 (프로젝트 또는 브랜드 공통)
 │   ├─ tasks             일정(할 일). 반복, 원래 문서 항목·AI 후보 연결
 │   ├─ task_registrations  AI 할 일 후보를 한꺼번에 등록한 기록
 │   ├─ ledger_entries    정산 수입·지출
 │   ├─ structured_docs   전용 문서(펀딩 상세페이지·사업계획서)
 │   ├─ doc_sections      전용 문서의 항목(F01~F08, B01~B08)
 │   ├─ sns_posts         SNS 글 (작성 중 / 저장 완료)
 │   ├─ items             글. kind = record(AI와 함께 정리한 내용) · document(산출물)
 │   ├─ conversations     AI 채팅 대화
 │   ├─ messages          AI 메시지. 대화 또는 문서 항목에 속함
 │   └─ ai_runs           AI 실행 기록(상태, 실패 사유, 사용량)
 ├─ assets                파일. brand_id, project_id 중 하나 이상
 ├─ ai_jobs               AI 작업
 └─ requests              중복 요청 방지 기록 (7일 뒤 자동 삭제)
```

- **모든 문서에 `user_id`가 있고**, 내 것인지는 그 값으로 판단해요(`services/store.py`).
- 필드 타입, 필수 여부, 인덱스는 [`backend/init_db.py`](backend/init_db.py)가 원본이에요. 필드를 추가하면 이 파일도 같이 고쳐요.

</details>

<details>
<summary><b>설계 문서</b></summary>

| 문서 | 내용 |
|---|---|
| [`2026-11-05-backend-skeleton-design.md`](docs/superpowers/specs/2026-11-05-backend-skeleton-design.md) | 백엔드 뼈대 |
| [`2026-11-11-backend-v03-design.md`](docs/superpowers/specs/2026-11-11-backend-v03-design.md) | v0.3 설계 기록 (지금 코드와 다른 부분이 있어요) |
| [`2026-11-19-ai-chat-run-design.md`](docs/superpowers/specs/2026-11-19-ai-chat-run-design.md) | AI 채팅 실행 |
| [`2026-11-24-v05-structured-docs-design.md`](docs/superpowers/specs/2026-11-24-v05-structured-docs-design.md) | 전용 문서와 항목별 AI |
| [`2026-11-24-v06-ut-front.md`](docs/superpowers/specs/2026-11-24-v06-ut-front.md) | UT용 화면 |

</details>

## 아직 없는 것

> [!CAUTION]
> 운영 서버는 아직 **HTTPS가 아닌 HTTP**로 연결돼요. 추후 바꿀 예정이에요.

- **모바일 화면**: 데스크톱 전용이에요. 좁은 화면 대응은 아직 없어요.
- **이메일 인증 · 비밀번호 재설정**: 화면은 있지만 실제 메일은 보내지 않아요.
- **참고 자료의 큰 파일과 다른 형식**: Figma에는 20MB, PDF·GIF·HEIC 등이 있지만 지금은 2MB까지, TXT·MD·DOCX·PNG·JPEG·WebP만 받아요.
- **전체 작업 백업**: 아직 없어요.
- **백엔드에 없는 기능**: 화면을 Figma와 최대한 같게 두기 위해 일부 버튼과 입력은 화면에서만 동작하고 저장되지 않아요.
- **다음에 해야 할 일(`next_action`)**: 프로젝트에 자리만 있고 아직 채우지 않아요.
- **`gate/`**: Spring Cloud Gateway 코드만 남아 있고 실행 구성에는 빠져 있어요.

---

<p align="right"><sub>최종 수정: 2026-11-30</sub></p>
