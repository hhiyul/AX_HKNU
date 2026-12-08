<div align="center">

# AX STUDIO

**당신의 작업이 자산으로 쌓이는 곳**<br>
1인 창작자가 브랜드·프로젝트·제품·문서·일정·정산을 AI와 함께 한곳에서 관리하는 웹 서비스예요.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Python_3.11-009688?logo=fastapi&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Cloudflare-HTTPS-F38020?logo=cloudflare&logoColor=white)

<img src="docs/images/login-1208.png" alt="AX STUDIO 로그인 화면" width="860">

</div>

> [!NOTE]
> - 이 문서의 화면 사진은 모두 **가상의 예시 데이터**('온결 공방 · 칠보 팔찌 컬렉션')로 찍었어요. 실제 사용자 정보는 없어요.
> - 처음 보는 분은 [한눈에 보기](#한눈에-보기) → [화면 둘러보기](#화면-둘러보기) → [기능 자세히](#기능-자세히) 순서로 읽으면 돼요. 개발에 참여하면 [실행하기](#실행하기)부터 보세요.

## 목차

| 처음 보는 분 | 개발·운영하는 분 | 참고 |
|---|---|---|
| [한눈에 보기](#한눈에-보기) | [시스템 구성](#시스템-구성) | [API 목록](#api-목록) |
| [용어 정리](#용어-정리) | [실행하기](#실행하기) | [공통 규칙](#공통-규칙) |
| [화면 둘러보기](#화면-둘러보기) | [테스트](#테스트) | [데이터 구조](#데이터-구조) |
| [사용 흐름](#사용-흐름) | [배포](#배포) | [문서 모음](#문서-모음) |
| [기능 자세히](#기능-자세히) | [AI 기능](#ai-기능) | [아직 없는 것 · 알려진 제약](#아직-없는-것--알려진-제약) |
| [자료 정리용 요약](#자료-정리용-요약) | [코드 구조](#코드-구조) | |

---

## 한눈에 보기

공예·굿즈 작가처럼 **혼자 브랜드를 운영하는 창작자**는 제품 만들기 말고도 할 일이 많아요. 펀딩 상세페이지와 사업계획서를 쓰고, 재고와 판매를 세고, 일정과 돈을 챙기고, SNS 홍보까지 해야 하죠. 보통은 이 일들이 메모장·엑셀·메신저에 흩어져 있어요.

AX STUDIO는 이 일들을 **브랜드 → 프로젝트** 단위로 한곳에 모으고, 쌓인 자료를 **AI가 읽고 도와주게** 만든 서비스예요.

```mermaid
flowchart LR
    subgraph IN["작가가 쌓는 자료"]
        P["제품<br/>옵션·사진·재고"]
        R["참고 자료<br/>파일·기록·거래처"]
        T["일정<br/>할 일"]
        L["정산<br/>수입·지출"]
    end
    AI(("AI 어시"))
    subgraph OUT["결과물"]
        D["펀딩 상세페이지<br/>사업계획서"]
        S["SNS 글"]
        N["다음 할 일"]
    end
    P --> AI
    R --> AI
    T --> AI
    L --> AI
    AI --> D
    AI --> S
    AI --> N
    N -.->|"확인 후 등록"| T
```

> [!TIP]
> **핵심 원칙: AI는 제안만 하고, 반영은 사람이 해요.** AI가 만든 글이나 할 일은 비교 창이나 확인 단계를 거쳐야 문서·일정에 들어가요. 들어간 뒤에도 사용자가 **직접 저장**해야 남아요.

## 용어 정리

| 용어 | 뜻 | 예시 |
|---|---|---|
| **브랜드** | 작가가 운영하는 공방·브랜드. 계정 하나에 여러 개 둘 수 있어요 | 온결 공방 |
| **프로젝트** | 브랜드 안에서 목표를 가진 작업 묶음. 모든 메뉴는 고른 프로젝트 기준으로 보여요 | 칠보 팔찌 컬렉션 (목표: 첫 펀딩 공개와 SNS 홍보 준비) |
| **제품** | 프로젝트에서 만들고 파는 물건. 색·크기 **옵션**마다 가격과 수량이 있어요 | 칠보 컬러 팔찌 |
| **제품 기록** | 제작·판매·재고 조정을 남긴 기록. 재고는 기록을 더해서 계산해요. **고치거나 지울 수 없어요** | 판매 3개, 제작 10개 |
| **문서** | 단계별로 나눠 쓰는 펀딩 상세페이지·펀딩 스토리·사업계획서·SNS 글 | 칠보 팔찌 펀딩 상세페이지 (작성 완료 2/8) |
| **참고 자료** | 문서와 AI가 참고하는 파일·기록(메모)·거래처 | 포장 견적 메모, 공방 거래처 연락처 |
| **AI 어시** | 프로젝트 자료를 읽고 답하는 AI 채팅. 문서 초안·SNS 글·할 일 정리로 이어져요 | "제품 소개를 더 짧게 다듬어줘" |
| **보조 저장소(`/ui-meta`)** | 백엔드 모델에 자리가 없는 화면 값(일정 색, 날짜 미정 할 일 등)을 계정별로 두는 곳 | — |

## 화면 둘러보기

| 워크스페이스 (브랜드 홈) | 프로젝트 홈 |
|:---:|:---:|
| <img src="docs/images/workspace.png" alt="워크스페이스: 브랜드 공통 작업과 최근 작업" width="420"> | <img src="docs/images/project-home-1208.png" alt="프로젝트 홈: 판매량·재고 요약과 할 일" width="420"> |
| **제품 관리** | **문서 관리** |
| <img src="docs/images/products-1208.png" alt="제품 목록: 판매량·재고·상태" width="420"> | <img src="docs/images/doc-list-1208.png" alt="문서 관리: 문서 목록과 종류별 필터" width="420"> |
| **문서 작성 (단계별 + 오른쪽 AI 어시)** | **문서 미리보기 · 내려받기** |
| <img src="docs/images/doc-editor-1208.png" alt="문서 작성: 단계 탭, 본문, 오른쪽 AI 어시" width="420"> | <img src="docs/images/doc-preview-1208.png" alt="문서 미리보기: 문서 한 장과 파일 형식 선택" width="420"> |
| **일정 관리** | **정산 관리** |
| <img src="docs/images/schedule-1208.png" alt="프로젝트 일정: 월간 달력과 그날 할 일" width="420"> | <img src="docs/images/finance-1208.png" alt="정산: 수입·지출 요약과 거래 내역" width="420"> |
| **AI 어시** | **좁은 화면 (모바일)** |
| <img src="docs/images/ai-chat-1208.png" alt="AI 어시 시작 화면: 추천 질문과 입력창" width="420"> | <img src="docs/images/mobile-home.png" alt="모바일 폭의 프로젝트 홈" width="200"> |

화면 틀은 세 부분이에요.

```
┌──────┬────────────────┬───────────────────────────────────┐
│  AX  │ WORKSPACE      │                                   │
│  🏠  │ 온결 공방       │                                   │
│  ＋  │ 칠보 팔찌 …     │                                   │
│      │ ────────────── │            본문 영역               │
│      │ 홈             │                                   │
│      │ 제품 관리       │   아래 고정 줄이 있는 화면은         │
│      │ 문서 관리       │   왼쪽 메뉴 오른쪽 전체 폭을 써요    │
│      │ 일정 관리       │                                   │
│      │ 정산 관리       │                                   │
│      │ AI 어시        │                                   │
│  👤  │ 알림함 · 설정   │                                   │
└──────┴────────────────┴───────────────────────────────────┘
 ① 레일  ② 프로젝트 메뉴    ③ 본문
```

1. **레일**: 브랜드 홈(워크스페이스)으로 가거나 새 프로젝트를 만들어요. 맨 아래는 내 계정.
2. **프로젝트 메뉴**: 지금 브랜드·프로젝트 이름과 메뉴. 아래에 알림함(안 읽은 개수)과 설정.
3. **본문**: 고른 메뉴의 화면.

> [!NOTE]
> 900px 이하의 좁은 화면에서는 레일과 메뉴가 위쪽 메뉴 줄(☰)과 왼쪽 서랍으로 접히고, 여러 칸 배치는 한 열로 바뀌어요. 긴 표는 표 안에서만 가로로 밀어요.

## 사용 흐름

```mermaid
flowchart TD
    A(["처음 방문"]) --> B{"계정이 있나요?"}
    B -- 없음 --> C["회원가입<br/>이메일 인증번호 6자리 확인"]
    B -- 있음 --> D["로그인<br/>이메일 또는 Google"]
    C --> O["온보딩 1~3<br/>작업 분야 · 진행 상태 · 목표"]
    O --> E
    D --> E{"브랜드가 있나요?"}
    E -- 없음 --> F["브랜드 등록<br/>필수 1·2단계 → 확인"]
    F --> G
    E -- 있음 --> G["워크스페이스<br/>브랜드 공통 작업 · 최근 작업"]
    G --> H{"프로젝트가 있나요?"}
    H -- 없음 --> I["프로젝트 만들기<br/>이름 → 하려는 작업 → 목표 → 설명 → 목표일"]
    H -- 있음 --> J
    I --> J["프로젝트 홈"]
    J --> K["제품 관리"]
    J --> L["문서 관리"]
    J --> M["일정 관리"]
    J --> N["정산 관리"]
    J --> P["AI 어시"]
```

- 로그인하지 않은 채 다른 화면 주소를 열면 로그인 화면으로 가고, 로그인하면 **원래 열려던 화면으로 돌아가요**(`/login?next=원래경로`).
- 비밀번호를 잊으면 **비밀번호 재설정**에서 이메일로 받은 인증번호를 넣고 새 비밀번호를 정해요.
- 브랜드 추가 정보(이야기·고객·말투·키워드·로고 등)는 나중에 워크스페이스의 **브랜드 정보 정리**나 설정에서 채워요.

> [!TIP]
> 화면 주소는 `#/home`, `#/docs/…`처럼 `#` 뒤에 붙는 방식(해시 라우터)이라 어느 화면에서 새로고침해도 그대로 열려요. 화면 주소는 각 섹션의 `routes.jsx`에 있고 [`front/src/routes.jsx`](front/src/routes.jsx)가 모아요.

## 기능 자세히

<details open>
<summary><b>🏠 프로젝트 홈</b> — 지금 상태를 한 화면에</summary>

- 오늘 판매량 · 누적 판매량 · 현재 재고(제품별 합), **재고 보충이 필요한 제품**(보충 기준 이하).
- 오늘과 기한 지난 할 일, 목적별(펀딩·SNS 홍보·사업계획서) 준비 상태와 문서·할 일 개수.
- 제품별 판매·재고 표.
- 등록 완료 제품이 2개 이상이면 제목이 프로젝트 목표로 바뀌고, 초반 안내(다음 할 일 줄, 프로젝트 정보 상자)는 숨어요.

</details>

<details>
<summary><b>📦 제품 관리</b> — 제품 등록과 제작·판매·재고 기록</summary>

- **등록은 3단계**예요. 단계마다 초안이 저장되고, 3단계에서 등록하면 **등록 완료**가 돼요. 목록은 등록 완료 제품이 먼저, 작성 중이 그다음이에요.
- 옵션(색·크기)마다 가격과 수량. 사진은 잘리지 않게 원본 비율로 보여 줘요.
- **제작 · 판매 · 재고 조정** 기록을 남기면 수량이 자동으로 계산돼요. 기록은 고칠 수 없고, 틀렸으면 재고 조정으로 바로잡아요. 제품별 기록 내역도 볼 수 있어요.
- 지운 제품은 휴지통(`/products/trash`)에서 복원해요.

</details>

<details>
<summary><b>📄 문서 관리</b> — 펀딩·사업계획서·SNS 글을 단계별로</summary>

**문서 종류**

| 종류 | 단계 | 비고 |
|---|---|---|
| 펀딩 상세페이지 | 사진 · 제품 소개 · 특징·규격 · 리워드 구성 · 만든 배경(선택) · 예산(선택) · 제작·배송 · 안내 (8단계) | 제품을 골라 시작 |
| 펀딩 스토리 | 만들게 된 배경 · 작가와 작품 이야기 · 작업 과정 사진 · 가치와 특징 · 리워드 · 예산 · 제작·배송 · 위험 안내 (8단계) | |
| 프로젝트 사업계획서 / 브랜드 사업계획서 | 사업 요약 · 고객 · 시장·근거 · 제품·실행 · 판매·홍보 · 수익·비용 · 실행 일정(선택) · 운영·검증(선택) (8단계) | 머리에 '확인 완료' |
| SNS 글 | 본문·이미지 (게시 이미지 · 캡션 · 해시태그) | AI 어시에서 이어서 작성 |

**작성 → 검토 → 완료**

```mermaid
flowchart LR
    A["양식 고르기"] --> B["제품 선택"]
    B --> C["단계별 작성<br/>항목 저장 = 직접 확인"]
    C -->|"AI 도움"| C
    C --> D["검토하기"]
    D -->|"미정·미확정 남음<br/>필수 미작성"| C
    D -->|"모두 확인"| E["완료<br/>남은 할 일을 일정에 등록"]
    E --> F["미리보기 · 내려받기"]
```

- 머리의 **작성 완료 n/8**은 사용자가 '항목 저장'으로 직접 확인한 단계 수예요.
- 검토에서 '미정·미확정' 같은 말이 남은 항목은 **미확정 정보**로 막고, 필수 항목이 비었으면 '작성하기'로 보내요.
- 미리보기는 회색 바탕 위 문서 한 장. 내려받기는 **Word(.doc)**, **PDF**(브라우저 인쇄 창), 보조로 **텍스트(.md)**. 작성 중 문서는 초안 미리보기만 되고 내려받기는 잠겨요.
- 이미지 단계에서는 이미지 편집 창(`/docs/:id/image/:imageId`)도 열 수 있어요.
- **참고 자료**: '자료 추가' 하나로 파일 · 기록 · 거래처 중 골라 추가해요.

</details>

<details>
<summary><b>📅 일정 관리</b> — 할 일과 달력</summary>

- **월간 · 주간 · 목록** 보기. 날짜를 누르면 오른쪽에 그날 할 일이 나와요.
- 할 일 상태는 진행 전 · 진행 중 · 완료. 색을 고를 수 있어요.
- **반복**: 주간은 4번, 월간은 3번 같은 할 일을 만들어요.
- **날짜 미정** 할 일, 프로젝트와 상관없는 **브랜드 공통** 할 일을 따로 모아 봐요.
- 지운 일정은 **삭제한 일정**에서 복원해요.
- 할 일이 어디서 왔는지(직접 · 문서 · AI) 기록돼요.

</details>

<details>
<summary><b>💰 정산 관리</b> — 수입·지출과 입금</summary>

- 판매 · 기타 수입 · 지출을 기록하고 수입·지출 요약을 봐요.
- 판매 건에는 **입금**을 나눠서 추가할 수 있어서, 아직 덜 들어온 돈(미입금)을 확인해요.
- 제품 관리에서 남긴 판매 기록도 함께 쓰여요.

</details>

<details>
<summary><b>💬 AI 어시</b> — 프로젝트 자료를 읽는 AI 채팅</summary>

- 제품·문서·참고 자료를 바탕으로 답해요. **참고 범위**로 AI가 읽을 자료를 고를 수 있어요.
- **사진 첨부**: 버튼 · 붙여넣기 · 끌어놓기로 한 번에 4장까지. 대화 하나에 약 2.4MB까지 담고, 넘으면 새 대화를 안내해요.
- 답변은 글자 단위로 흘러나오고(스트리밍), **중지**하면 받은 데까지 남아요. 실패하면 이유와 '다시 시도'가 나와요.
- **할 일로 정리** → 날짜 확인 → 일정에 등록. **SNS 글**은 작성 조건(목적·말투·길이)부터 정해 초안을 만들고, 저장 뒤 게시할 날짜를 할 일로 추가해요(자동 게시는 없어요).
- 지난 대화는 왼쪽 메뉴가 아니라 화면 오른쪽 위 **지난 대화** 버튼으로 열어요. 전체 대화 검색도 돼요.
- 다른 화면의 'AI 도움'(문서 작성 오른쪽 패널 등)은 **요청 → 비교 → 반영** 순서예요. 반영 뒤에는 그 화면에서 저장해야 남아요.

</details>

<details>
<summary><b>🔔 알림함 · ⚙️ 설정</b></summary>

- **알림함**은 오늘 할 일 · 기한 지난 할 일 · 재고 보충이 필요한 제품 · 검토가 필요한 문서에서 알림을 자동으로 만들어요. 설정 > 일반의 알림 스위치를 끄면 그 종류는 만들지 않아요. 조건이 풀리면(할 일을 끝냄, 재고를 채움) 안 읽은 알림은 사라지고, 읽은 알림은 기록으로 남아요.
- **설정**: 이름 · 이메일 · 프로필 사진, 화면 테마(라이트·다크), 브랜드 정보 수정, 데이터 관리.

</details>

## 자료 정리용 요약

> [!IMPORTANT]
> 발표·보고서·포트폴리오에 옮길 때 쓰기 좋게 핵심만 모았어요. 숫자는 2026-12-08 `main` 기준이에요.

| 항목 | 내용 |
|---|---|
| 서비스 한 줄 | 1인 창작자의 브랜드·프로젝트·제품·문서·일정·정산을 한곳에서 관리하고, AI가 쌓인 자료로 문서·SNS 글·할 일을 제안하는 웹 서비스 |
| 대상 사용자 | 공예·굿즈 등 혼자 브랜드를 운영하며 펀딩·판매를 준비하는 창작자 |
| 핵심 기능 | ① 제품·재고(기록 합산) ② 단계별 문서 작성·검토·내보내기 ③ 일정(반복·날짜 미정·출처 연결) ④ 정산(입금·미입금) ⑤ AI 채팅(스트리밍·사진·할 일·SNS 글) |
| 설계 원칙 | AI는 제안만, 반영·저장은 사용자 / 기록은 고치지 않고 조정으로 / 남의 자료는 존재 여부도 숨김(404) / 동시 수정은 revision으로 막음 |
| 화면 | React 19 + Vite 8, 해시 라우터, 화면 경로 54개, 라이트·다크 모드, 900px 이하 대응 |
| 서버 | FastAPI(Python 3.11) + MongoDB Atlas, API 경로 73개, 자동 테스트 433개 |
| AI | OpenAI 호환 Responses API(OpenAI 또는 BAZE 게이트웨이), 기본 모델 `gpt-6-luna`, SSE 스트리밍 |
| 로그인 | 이메일+비밀번호(가입 때 이메일 인증번호), Google 로그인, JWT HttpOnly 쿠키 |
| 배포 | AWS EC2 + docker compose, GitHub Actions(self-hosted 러너)로 `main` 자동 배포, Cloudflare HTTPS |
| 디자인 기준 | Figma HF Prototype (데스크톱 1920px) |

**만들어 온 과정**

```mermaid
timeline
    title AX STUDIO 개발 흐름 (2026)
    11월 초 : 백엔드 뼈대 (로그인·브랜드·상품·파일)
    11월 중순 : v0.3 작업실 저장 구조 : 조원 AI 파이프라인을 백엔드로 이식 (채팅 스트리밍)
    11월 말 : v05 전용 문서·항목별 AI·일정 : 11/26 사용성 테스트(UT) : HF 화면 1차 개선
    12월 초 : Google 로그인 · HTTPS : Figma HF 기준 화면 전체 재구축 후 백엔드 연결
    12월 7~8일 : 채팅 사진 첨부 · 다크 모드 · 모바일 대응 : 이메일 인증번호 · 비밀번호 재설정
```

---

## 시스템 구성

```mermaid
flowchart LR
    U(["브라우저"]) -->|"HTTPS"| CF["Cloudflare<br/>(전체·엄격 모드)"]
    CF -->|"443 · Origin 인증서"| N

    subgraph EC2["AWS EC2 · docker compose"]
        N["react-front<br/>nginx + React 빌드"]
        B["backend<br/>FastAPI · Python 3.11<br/>127.0.0.1:8000"]
        V[("backend_uploads<br/>업로드 파일")]
        N -->|"/api/** → /api를 떼고 전달"| B
        B --- V
    end

    B --> M[("MongoDB Atlas")]
    B -.->|"AI_PROVIDER=openai 일 때"| O["OpenAI 또는<br/>BAZE 게이트웨이"]
    B -.->|"SMTP_USER가 있을 때"| G["Gmail SMTP<br/>인증번호 메일"]
    U -.->|"Google 로그인 팝업"| GG["Google"]
```

- **nginx**가 `/`에서 React 화면을, `/api/**`에서 백엔드를 이어 줘요.
  - AI 답변 스트림(`/runs/{id}/stream`)은 버퍼 없이 최대 1시간 유지해요.
  - 요청 크기는 22MB까지(파일 하나는 백엔드에서 20MB까지). 전체 백업 되살리기(`/backup/restore`)만 210MB까지.
  - Cloudflare를 거친 요청은 실제 사용자 IP를 복원하고, 보안 헤더를 붙이고, 바깥에서 `/api/docs`(Swagger)는 막아요(404).
- **백엔드** 8000번 포트는 서버 안(`127.0.0.1`)에서만 열려요. Swagger는 서버에서 `http://localhost:8000/docs`로 봐요.

### 화면이 데이터를 저장하는 방식

화면은 백엔드를 직접 부르지 않고 **store**(화면 안 데이터 모음)만 바꿔요. 바뀐 것은 `sync.js`가 찾아서 백엔드에 보내요.

```mermaid
flowchart LR
    S["화면<br/>pages/*"] -->|"add · patch · remove"| ST["store.js<br/>화면 데이터 모음"]
    ST --> SY["sync.js<br/>바뀐 항목 찾기"]
    SY -->|"모음별 어댑터<br/>backend.js"| API["백엔드 본 모델<br/>/projects · /products · /tasks …"]
    SY -->|"모델에 자리가 없는 값"| UM["보조 저장소<br/>ui-meta · 계정별"]
    API --> DB[("MongoDB")]
    UM --> DB
```

- 새로 만든 항목은 화면 id(`tmp_…`)로 시작하고, 백엔드 id는 따로 들고 있어요. 새로고침하면 주소의 `tmp_` id를 백엔드 id로 바꿔 같은 화면을 열어요.
- 불러올 때는 백엔드 값에 보조 저장소 사본을 덮어요. 더 최근 쪽을 써요.
- **불러오기가 하나라도 실패하면** 빈 화면으로 시작하지 않고 '작업 공간을 불러오지 못했어요 · 다시 불러오기' 화면에서 멈춰요. 빈 값이 저장된 내용을 덮어쓰지 않게 하려고요.
- **저장 버튼**은 실제로 백엔드에 저장될 때까지 기다렸다가 '저장했어요'를 띄워요. 서버가 거절하면(입력값 문제, 다른 곳에서 먼저 바뀜, 사진 업로드 실패 등) 화면 아래에 이유를 띄우고, 연결이 끊긴 경우는 잠시 뒤 다시 보내요.
- 다시 보낼 때는 **항목마다 정해진 `Idempotency-Key`**(`ax:<종류>:<화면 id>`)를 붙여서, 응답을 못 받고 재시도해도 한 번만 저장돼요(제품·기록·입금·정산·일정·브랜드·프로젝트·대화·문서·SNS 글·참고 자료).
- 목록(브랜드·프로젝트·참고 기록)은 100개씩 끝까지 이어 받아요. 문서는 항목 내용까지 한 번에 받아요(`/docs/with-sections`).
- 데이터 모양은 [`front/src/data/README.md`](front/src/data/README.md)에 있어요.

> [!NOTE]
> `VITE_DATA_MODE=demo`로 띄우면 백엔드 없이 **이 브라우저에만** 예시 데이터('온결 공방')를 저장해요. 시연·화면 작업용이에요. 기본값(api)은 로그인한 계정 데이터를 백엔드에 저장해요.

### 로그인 · 계정

```mermaid
sequenceDiagram
    autonumber
    actor U as 사용자
    participant F as 화면
    participant B as 백엔드
    participant M as Gmail
    U->>F: 이메일 입력, 인증번호 받기
    F->>B: POST /auth/signup/code
    B->>M: 6자리 인증번호 메일 (10분 유효)
    M-->>U: 메일 도착
    U->>F: 인증번호 + 비밀번호 + 이름
    F->>B: POST /auth/signup
    B-->>F: access_token 쿠키 (HttpOnly, 7일)
```

| 항목 | 규칙 |
|---|---|
| 인증번호 | 6자리 숫자, 10분 유효, 다시 받으려면 60초 대기, 5번 틀리면 새 번호. 번호는 해시로만 저장 |
| 비밀번호 재설정 | `POST /auth/password/code` → `/password/verify` → `/password/reset` (같은 인증번호 방식) |
| Google 로그인 | Google 공식 버튼 팝업 → `POST /auth/google`. 서버 `.env`의 `GOOGLE_CLIENT_ID`가 비어 있으면 버튼이 숨어요 |
| 비밀번호 저장 | argon2 해시 |
| 로그인 실패 제한 | 이메일 15분 10번, IP 15분 30번 |

> [!TIP]
> 로컬에서 `SMTP_USER`를 비워 두면 메일을 보내지 않고 **백엔드 로그에 인증번호를 찍어요**. `docker compose logs backend`로 확인하세요.

### 폴더

| 폴더 | 내용 |
|---|---|
| [`front/`](front/) | React 19 + Vite 8 화면과 nginx 설정. 안내는 [`front/README.md`](front/README.md) |
| [`backend/`](backend/) | FastAPI 서버, DB 규칙(`init_db.py`), 자동 테스트 |
| [`docs/`](docs/) | 설계·계획 문서와 README 이미지 |
| [`.github/workflows/`](.github/workflows/) | `main`에 푸시하면 서버에 배포 |
| [`gate/`](gate/) | Spring Cloud Gateway(Kotlin). **지금은 쓰지 않고** 코드만 남아 있어요 |

`docker-compose` 파일은 목적별로 다섯 가지예요.

| 파일 | 용도 | 데이터 저장 | 화면 / API 직접 |
|---|---|---|---|
| `docker-compose.yml` | 기본 실행 · 운영 배포 | `.env`의 Atlas (**실제 DB**) | `:80` / `127.0.0.1:8000` |
| `docker-compose.https.yml` | 운영 서버에 443(HTTPS)을 덧붙임 | — | `:443` |
| `docker-compose.test.yml` | 백엔드 자동 테스트 | 임시 Mongo | — |
| `docker-compose.aitest.yml` | 연습·AI 흐름 점검용 전체 실행 | 임시 Mongo (끄면 비워짐) | `:8081` / `127.0.0.1:8001` |
| `docker-compose.uat.yml` | 로컬 브라우저 인수 테스트 | 로컬 Mongo 볼륨 | `127.0.0.1:15173` / `127.0.0.1:18091` |

## 실행하기

> [!IMPORTANT]
> **Docker(Compose 포함)** 만 있으면 전체를 띄울 수 있어요. 화면만 따로 고칠 때는 **Node.js 22** 이상이 필요해요.

### 1. 환경 변수 채우기

```bash
cp .env.example .env
```

| 변수 | 필수 | 설명 |
|---|:---:|---|
| `MONGO_DETAILS` | ✅ | Atlas 연결 문자열. DB 이름을 빼면 `ax_platform`을 써요 |
| `JWT_SECRET` | ✅ | 로그인 토큰 서명 키. 비어 있으면 로그인 API가 503. 만드는 명령은 `.env.example`에 있어요 |
| `GOOGLE_CLIENT_ID` | | Google Cloud 콘솔의 'OAuth 클라이언트 ID(웹 애플리케이션)'. 비우면 Google 버튼이 숨어요 |
| `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` | | 인증번호 메일용 Gmail과 **앱 비밀번호**(2단계 인증 후 발급, 공백 없이 16자리). 비우면 로그에만 찍어요 |
| `COOKIE_SECURE` | | HTTPS로 배포할 때만 `true` |
| `COMPOSE_FILE`, `CERT_DIR` | | HTTPS 서버에서만. 아래 [HTTPS](#https) 참고 |
| `AI_PROVIDER` | | `demo`(기본, 실제 호출 없는 모의 답변) 또는 `openai`(실제 호출, **비용 발생**) |
| `OPENAI_API_KEY` | | `AI_PROVIDER=openai`일 때 쓰는 키. OpenAI 키 또는 BAZE 게이트웨이 키 |
| `OPENAI_BASE_URL` | | 기본 `https://api.openai.com/v1`, BAZE 게이트웨이는 `https://api.baze.co/v1/gateway` |
| `OPENAI_MODEL` | | 기본 `gpt-6-luna` |
| `OPENAI_REASONING_EFFORT` | | 추론 정도. 비우면 OpenAI는 `none`, 게이트웨이는 `low`. 게이트웨이는 `low`·`medium`·`high`만 받아요 |
| `AI_READ_ATTACHMENTS` | | 참고 파일(TXT·MD·DOCX) 내용을 AI가 읽을지. 기본 `true` |
| `AI_READ_IMAGES` | | 채팅 사진(PNG·JPEG·WebP)을 AI가 볼지. 기본 `true` (메시지당 4장, 긴 변 1568px로 줄여 보냄) |
| `FRONTEND_PORT`, `BACKEND_PORT` | | 기본 `80`, `8000` |

> [!CAUTION]
> `.env`에는 DB 주소와 키, 메일 비밀번호가 들어 있어요. **git에 올리지 마세요**(이미 `.gitignore`에 들어 있어요). 인증서 파일(`*.pem`, `*.key`)도 마찬가지예요.

### 2. 띄우기

```bash
docker compose up -d --build
```

| 주소 | 용도 |
|---|---|
| `http://localhost` | 화면 |
| `http://localhost/api/...` | 화면이 부르는 API |
| `http://localhost:8000/docs` | Swagger. 백엔드 직접 접근이라 디버깅할 때만, 그 PC 안에서만 열려요 |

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
> `init_db.py`의 **인덱스는 모두** 서버가 시작할 때도 자동으로 만들어요(중복 요청·같은 이메일·같은 할 일 후보를 막는 고유 인덱스 포함). 하나가 실패해도 나머지는 만들고 로그에 남겨요. 컬렉션 규칙(validator)은 여전히 `init_db.py`로만 바뀌어요.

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
npm run dev                          # http://localhost:5173, /api는 localhost:8000으로 넘김
VITE_DATA_MODE=demo npm run dev      # 백엔드 없이 예시 데이터로
```

다른 백엔드를 쓰려면 `AX_API_PROXY_TARGET`을 지정해요.

### 연습용으로 띄우기

실제 DB를 건드리지 않고 전체를 띄워요. 끄면 데이터도 함께 사라져요.

```bash
docker compose -f docker-compose.aitest.yml up -d --build   # 화면 :8081, API 127.0.0.1:8001
docker compose -f docker-compose.aitest.yml down            # 끄기 (DB도 비워짐)
```

> [!TIP]
> 연습용 백엔드를 띄워 둔 채 `AX_API_PROXY_TARGET=http://127.0.0.1:8001 npm run dev`로 화면을 띄우면, 실제 DB 없이도 화면을 고치면서 바로 확인할 수 있어요. AI는 기본으로 모의 답변(`demo`)이에요.

## 테스트

**백엔드** — 임시 로컬 MongoDB에서 560개 테스트를 돌려요.

```bash
docker compose -f docker-compose.test.yml run --rm test-runner \
  sh -c "pip install -q -r requirements-dev.txt && pytest -q"
docker compose -f docker-compose.test.yml down
```

> [!NOTE]
> 연결 주소가 `test-mongo`가 아니면 테스트가 시작되지 않아서, 실수로 Atlas를 건드릴 일이 없어요.
> Word/PDF 내보내기 등 일부 테스트(13개)는 Pandoc·LibreOffice가 있는 환경에서만 통과해요. 없는 환경에서는 `main`에서도 같은 13개가 실패해요.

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

### HTTPS

운영 서버는 **Cloudflare 전체(엄격) 모드**로 HTTPS를 써요. 브라우저 ↔ Cloudflare, Cloudflare ↔ 서버 구간이 모두 암호화돼요.

1. Cloudflare **SSL/TLS > 원본 서버**에서 Origin 인증서를 만들어 서버의 `./certs/origin.pem`, `./certs/origin.key`로 둬요.
2. 서버 `~/AX_HKNU/.env`에 아래를 넣어요. 그러면 배포의 `docker compose up`이 두 파일을 함께 읽어 443을 열어요.

   ```bash
   COMPOSE_FILE=docker-compose.yml:docker-compose.https.yml
   COOKIE_SECURE=true
   ```

> [!NOTE]
> 로컬에서는 HTTPS 설정이 필요 없어요. `COOKIE_SECURE=false` 그대로 두세요(켜면 HTTP에서 로그인 쿠키가 저장되지 않아요).

## AI 기능

| 화면 | AI가 하는 일 | 실제 모델 호출 |
|---|---|:---:|
| AI 어시 (채팅) | 프로젝트·제품·참고 자료를 읽고 답변(스트리밍), 긴 대화 요약, 사진 보기, 할 일 후보, 문서 초안, 웹 검색(허용한 프로젝트만) | ✅ |
| SNS 글 | 목적·말투·길이에 맞춘 초안과 다시 만들기 (자동 게시는 없어요) | ✅ |
| 문서 작성 오른쪽 'AI 어시' | 선택 항목 하나의 수정안 → 비교 → 반영. 같은 단계의 다른 칸·제품 정보·브랜드를 근거로 써요 | ✅ |
| 제품 · 일정 · 정산의 'AI 도움' | 제작 의도 다듬기, 메모를 할 일 단계로 정리, 내역 이름 정리. 입력 창 안에서 수정안 → 반영 | ✅ |

'AI 도움'과 문서 AI 어시는 짧은 한 번 호출(`POST /p/{id}/ai/suggest`)이에요. 수정안 글만 돌려주고 아무것도 저장하지 않아요. 반영한 뒤 그 화면에서 저장해야 남아요. 호출 기록(`ai_suggestions`)에는 입력 글·수정안 본문 없이 글자 수·상태만 남고, 계정마다 10분에 40번까지예요. `AI_PROVIDER=demo`면 모의 수정안이 나와요.

AI 답변은 바로 응답하지 않고, **실행(run)을 만든 뒤 진행 상황을 스트림(SSE)으로 받는** 방식이에요.

```mermaid
sequenceDiagram
    participant F as 화면
    participant B as 백엔드
    participant AI as OpenAI / BAZE
    F->>B: POST /projects/{id}/runs (질문, 사진, 참고 범위)
    B-->>F: 202 실행 시작 (프로젝트당 하나, 진행 중이면 409 RUN_ACTIVE)
    F->>B: GET /projects/{id}/runs/{run_id}/stream (SSE)
    B->>AI: Responses API 스트리밍 호출
    AI-->>B: 답변 조각
    B-->>F: 진행 사건(delta 등)과 답변 조각
    Note over F,B: 중지하면 POST .../stop, 받은 데까지는 남아요
    B-->>F: completed (메시지 저장, 사용량 기록)
```

> [!IMPORTANT]
> 사용자가 자기 키를 넣는 방식이 아니에요. **서버 `.env`의 키 하나로** OpenAI 또는 BAZE 게이트웨이를 불러요.
> `AI_PROVIDER=openai`로 바꾸면 호출마다 비용(크레딧)이 들어요.

> [!TIP]
> 키 없이 흐름만 확인할 때는 기본값 `AI_PROVIDER=demo`를 쓰세요. 실제 호출 없이 모의 답변이 와요.

- AI는 저장된 값과 대화에서 나온 말을 구분하도록 지시받아요. 기록에 없는 가격·날짜·통계를 만들지 않고 "확인 필요"로 적어요.
- 채팅 사진은 프로젝트 파일로 올려 AI가 읽어요. 화면 쪽 사진 사본은 줄여서 보조 저장소에 둬요(프로젝트 파일 20개 한도를 쓰지 않게).
- 웹 검색어에는 이름·숫자·원문을 넣지 않고 정해 둔 일반 개념만 써요([`backend/app/ai/search_policy.py`](backend/app/ai/search_policy.py)). BAZE 게이트웨이에서는 웹 검색이 꺼져요.
- 서버가 꺼질 때 진행 중인 실행은 멈추고 받은 답변까지 남겨요. 60초 넘게 멈춘 실행은 정리해서 잠금을 풀어요.
- 설계 배경은 [`2026-11-19-ai-chat-run-design.md`](docs/superpowers/specs/2026-11-19-ai-chat-run-design.md)에 있어요.

---

## 코드 구조

<details>
<summary><b>화면 (front/src)</b></summary>

```
front/src/
├─ main.jsx, App.jsx    시작점, 로그인 확인과 화면 틀
├─ routes.jsx           섹션별 routes.jsx를 모은 전체 경로
├─ api/                 백엔드 호출 (client.js 공통 fetch·오류, 도메인별 파일)
├─ data/
│  ├─ store.js          화면 데이터 모음 (모든 화면이 읽고 바꾸는 곳)
│  ├─ sync.js           바뀐 항목을 백엔드·보조 저장소에 보냄
│  ├─ backend.js        모음별 백엔드 대응(어댑터)
│  ├─ docSteps.js       문서 종류와 단계·입력 항목 정의
│  ├─ seed.js, seed/    demo 모드 예시 데이터 (온결 공방)
│  └─ README.md         데이터 모양
├─ lib/                 해시 라우터, 세션, 테마, 이미지 줄이기
├─ ui/                  공통 틀(Shell)과 부품, 다른 화면의 AI 도움 패널(ContextAi)
├─ styles/              디자인 토큰(tokens.css)과 공통 스타일(hf.css)
└─ pages/
   ├─ start/            로그인·가입·인증·재설정·온보딩·워크스페이스·브랜드·프로젝트
   ├─ products/         홈, 제품 목록·등록·상세·수정·기록·내역·휴지통
   ├─ docs/             문서 목록·새 문서·참고 자료·문서 관리·검토·완료·미리보기
   ├─ editor/           문서 단계별 작성, 이미지 편집, 오른쪽 AI 어시
   ├─ schedule/         월간·주간·목록, 할 일, 날짜 미정·브랜드 공통·휴지통
   ├─ accounting/       정산 목록·상세, 입금
   ├─ ai/               AI 채팅, 지난 대화, SNS 글
   └─ global/           알림함, 설정
```

화면 경로 전체와 폴더별 안내는 [`front/README.md`](front/README.md)에 있어요.

</details>

<details>
<summary><b>백엔드 (backend)</b></summary>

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
│  ├─ ai/             AI 엔진: 공급자(demo·openai), 실행 관리, 맥락 조립, 진행 사건, 사용량, 웹 검색 규칙, 내보내기
│  └─ services/       실제 로직
│     ├─ store.py                          공통 도우미: 내 자료 확인, revision 조건부 저장, 최근 작업, 중복 요청 방지
│     ├─ auth.py, email_codes.py, google_auth.py, rate_limit.py   로그인·인증번호·Google·실패 제한
│     ├─ brands.py, projects.py, assets.py
│     ├─ catalog.py, stock.py              제품·거래처, 제작·판매·재고 기록
│     ├─ tasks.py, task_*.py, home.py      일정, AI 할 일 후보 등록, 홈 요약
│     ├─ ledger.py                         정산
│     ├─ structured_docs.py, templates.py, doc_*.py, document_inspection.py, exports.py   문서와 내보내기
│     ├─ sns.py                            SNS 글
│     ├─ items.py, conversations.py, chat.py, overview.py
│     └─ ai_*.py, source_reader.py, reference_scope.py, file_commands.py                 AI 실행과 참고 자료
└─ tests/             API 테스트
```

**새 API를 추가하는 순서**

1. `schemas/`에 요청·응답 모델을 만들어요. 요청 모델은 `RequestModel`을 상속하면 모르는 필드를 거부해요.
2. `services/`에 로직을 써요. 자료를 꺼낼 때는 `store.py`의 `get_owned_*`를 써야 남의 자료가 막혀요.
3. `routers/`에 경로를 만들고 `Depends(current_user)`를 붙여요. 프로젝트 밑의 API는 `ws: Workspace = Depends()` 하나로 로그인과 소유권 확인이 끝나요. 고치는 API는 `save_revision`/`upsert_revision`으로 저장하고, 응답은 `to_api()`로 감싸면 `_id`가 `id`로, ObjectId가 문자열로 바뀌어요.
4. 오류는 `raise AppError(상태, "CODE", "메시지")`로 내요.
5. 새 컬렉션이나 필드는 `init_db.py`에 추가하고 [DB 규칙 적용](#3-db-규칙과-인덱스-적용) 명령으로 Atlas에 반영해요.
6. `tests/`에 테스트를 추가해요.

</details>

## API 목록

<details>
<summary><b>펼쳐 보기 (76개 경로)</b></summary>

화면에서 부를 때는 모든 경로 앞에 `/api`가 붙어요. 가입·로그인·인증번호·Google 로그인을 뺀 나머지는 로그인이 필요해요.
아래에서 `/p/{id}`는 `/projects/{project_id}`를 줄여 쓴 거예요. **요청·응답의 정확한 필드는 Swagger**에서 확인하세요.

| 묶음 | 경로 |
|---|---|
| 로그인 · 계정 | `POST /auth/signup/code` · `/auth/signup` · `/auth/login` · `/auth/logout`, `GET /auth/me` |
| 비밀번호 재설정 | `POST /auth/password/code` · `/auth/password/verify` · `/auth/password/reset` |
| Google 로그인 | `GET /auth/google/config`, `POST /auth/google` |
| 프로필 | `PATCH /profile` · `/profile/email`, `GET·PUT·DELETE /profile/photo` |
| 브랜드 | `GET·POST /brands`, `GET·PATCH·DELETE /brands/{id}` |
| 프로젝트 | `GET·POST /projects`, `GET·PATCH·DELETE /projects/{id}` |
| 홈 | `GET /home` |
| 제품 · 거래처 | `GET·POST /p/{id}/products`, `GET·PUT /p/{id}/products/{ident}`, `GET·POST /p/{id}/contacts`, `PUT /p/{id}/contacts/{ident}` |
| 제작 · 판매 · 재고 | `POST /p/{id}/products/{product_id}/records`, `GET /p/{id}/stock-records` · `/sales`, `POST /p/{id}/sales/{record_id}/payments` |
| 일정 | `GET·POST /p/{id}/tasks`, `PATCH·DELETE /p/{id}/tasks/{task_id}`, `POST .../restore`, `POST /p/{id}/tasks/registrations`, `GET .../registrations/{request_id}` |
| 정산 | `GET·POST /p/{id}/ledger`, `PATCH·DELETE /p/{id}/ledger/{entry_id}`, `POST .../restore` |
| 문서 | `GET /templates`, `GET·POST /p/{id}/docs`, `GET /p/{id}/docs/with-sections`(목록+항목 내용), `GET·PATCH·DELETE /p/{id}/docs/{doc_id}`, `PUT .../images`, `POST .../restore`, `GET .../preview` · `.../export/{fmt}` · `.../inspection` |
| SNS 글 | `GET·POST /p/{id}/sns-posts`, `GET·PUT·DELETE /p/{id}/sns-posts/{post_id}`, `POST .../regenerate` · `/restore` · `/task` |
| AI 채팅 | `GET·POST /p/{id}/conversations`, `PATCH·DELETE .../{conversation_id}`, `POST .../restore`, `GET·PUT .../scope` |
| AI 실행 | `POST /p/{id}/runs`, `GET /p/{id}/runs/{run_id}`, `GET .../stream` (SSE), `POST .../stop` |
| AI 참고 자료 | `GET /p/{id}/ai-sources` · `/ai-sources/read` |
| 글 (AI 정리 · 산출물) | `/p/{id}/items/{kind}/…` |
| 파일 | `GET·POST /assets`, `GET·DELETE /assets/{id}`, `GET /assets/{id}/links` · `/file` |
| 화면 보조 저장소 | `GET /ui-meta`, `PUT·DELETE /ui-meta/{coll}/{key}` |
| AI 수정안 | `POST /p/{id}/ai/suggest` |
| 전체 백업 | `GET /backup` (zip 내려받기), `POST /backup/restore` (없는 자료만 되살리기) |
| 기타 | `GET /jobs` · `/jobs/{id}`, `POST /openai/test` (AI 연결 확인) |

</details>

## 공통 규칙

<details>
<summary><b>펼쳐 보기</b></summary>

**로그인**
- JWT를 `access_token` 쿠키(HttpOnly, 7일)에 담아요. 화면은 요청에 `credentials: 'include'`만 붙이면 돼요.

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
| 413 | `FILE_TOO_LARGE`, `BACKUP_TOO_LARGE` | 파일 20MB(프로필 사진 2MB) 초과, 백업 200MB 초과 |
| 422 | `VALIDATION_ERROR`, `PRODUCT_INCOMPLETE`, `NOT_ENOUGH_STOCK` 등 | 입력값 문제. 메시지에 무엇이 모자란지 적혀 있어요 |
| 429 | `LOGIN_RATE_LIMITED`, `SUGGEST_RATE_LIMITED` | 로그인 실패가 많음, AI 수정안 요청이 많음 |
| 502 | `AI_DRAFT_FAILED` | AI 초안을 만들지 못함 |
| 503 | `AUTH_NOT_CONFIGURED`, `DB_NOT_CONFIGURED`, `DB_UNAVAILABLE` | `.env` 누락 또는 DB 연결 실패 |

전체 code는 `backend/app`에서 `AppError(`를 검색하면 나와요.

**버전(revision)과 동시 수정**
- 고칠 수 있는 자료는 응답에 정수 `revision`이 있어요. 수정 요청에는 **읽었을 때의 `revision`을 그대로** 보내요.
- 그사이 다른 탭이나 기기에서 바뀌었으면 409 `REVISION_CONFLICT`이고 아무것도 저장되지 않아요.

**중복 요청 방지**
- 저장 요청에 `Idempotency-Key` 헤더를 붙이면 같은 키는 한 번만 처리돼요. 다시 보내면 처음 결과를 그대로 돌려줘요. 기록은 7일 뒤 지워져요.
- 새로 만드는 요청(제품·기록·입금·정산·일정·브랜드·프로젝트·대화·문서·SNS 글·연락처·글)이 모두 이 헤더를 받아요. 화면은 항목마다 같은 키를 써서 재시도해도 두 번 저장되지 않아요.

**목록 조회** — 최신순이며 `?limit=`(기본 50, 최대 100)과 `?skip=`으로 나눠 받아요.

**파일**
- TXT, MD, DOCX, PDF, PNG, JPEG, WebP, GIF, HEIC를 20MB까지, 프로젝트당 20개까지 받아요(프로필 사진은 2MB). 형식은 확장자가 아니라 **파일 내용**으로 판별해요.
- HEIC(아이폰 사진)는 올릴 때 JPEG로 바꿔 저장해요. PDF는 AI가 글자를 읽어요(글자 없는 스캔본은 못 읽어요).
- 응답의 `file_url`은 `/assets/{id}/file`이에요. 화면에서는 앞에 `/api`를 붙여 써요.

**삭제**
- 프로젝트 `DELETE`는 **휴지통으로 옮기는 것**이라 복원할 수 있어요. `?permanent=true`는 휴지통에 있는 프로젝트를 딸린 자료까지 완전히 지워요.
- 브랜드를 지워도 연결된 프로젝트는 "브랜드 없음"으로 남아요. 진행 중인 AI 작업이 있으면 브랜드 삭제와 프로젝트 완전 삭제가 막혀요.
- 완전 삭제는 먼저 프로젝트를 '지우는 중'으로 잡아요. 그사이 들어온 복원·수정은 충돌(409)로 막히고 새 AI 실행도 시작되지 않아요. 진행 중인 작업 때문에 막히면 표시를 풀어 다시 복원할 수 있어요.
- 제품에서 뺀 사진은 다른 곳(다른 제품, 문서 사본, 대화, 참고 파일, 증빙, 게시 이미지, 보조 저장소)에서 쓰지 않을 때만 지워 프로젝트 파일 한도를 비워요.
- 일정, 정산 내역, 문서, SNS 글, 대화도 휴지통과 복원(`.../restore`)이 있어요.
- **제품 기록은 고치거나 지울 수 없어요.** 제품 삭제는 백엔드에 없어서 보조 저장소에만 휴지통 표시를 해요.

</details>

## 데이터 구조

<details>
<summary><b>펼쳐 보기</b></summary>

```
users (사용자)
 ├─ brands                브랜드 (작가명·작업 분야 포함, 초안 → 완료)
 ├─ projects              프로젝트. brand_id는 선택. 목표·하려는 작업·필요한 결과물·목표일(target_date), 보관·휴지통
 │   ├─ products          제품과 옵션(색·크기·가격·수량). 작성 중 / 등록 완료
 │   ├─ stock_records     제작·판매·조정 기록. 판매의 입금 합계(paid_total)
 │   ├─ contacts          거래처 (프로젝트 또는 브랜드 공통)
 │   ├─ tasks             일정(할 일). 반복, 원래 문서·AI 후보 연결
 │   ├─ task_registrations  AI 할 일 후보를 한꺼번에 등록한 기록
 │   ├─ ledger_entries    정산 수입·지출
 │   ├─ structured_docs   문서(펀딩·사업계획서 등)
 │   ├─ doc_sections      문서의 항목
 │   ├─ sns_posts         SNS 글 (작성 중 / 저장 완료)
 │   ├─ items             글. kind = record(AI와 함께 정리한 내용) · document(산출물)
 │   ├─ conversations     AI 채팅 대화
 │   ├─ messages          AI 메시지. 대화 또는 문서 항목에 속함
 │   ├─ ai_runs           AI 실행 기록(상태, 실패 사유, 사용량)
 │   └─ ai_suggestions    'AI 도움' 수정안 호출 기록(본문 없음, 90일 뒤 자동 삭제)
 ├─ assets                파일. brand_id, project_id 중 하나 이상
 ├─ ui_meta               화면 보조 저장소 (계정별 항목 사본)
 ├─ ai_jobs               AI 작업
 └─ requests              중복 요청 방지 기록 (7일 뒤 자동 삭제)
email_codes               가입·비밀번호 재설정 인증번호 (해시만, 이메일·용도마다 하나)
run_events                AI 실행 진행 사건 사본. 서버 여러 대일 때 스트림을 이어 보냄 (하루 뒤 자동 삭제)
```

- **모든 문서에 `user_id`가 있고**, 내 것인지는 그 값으로 판단해요(`services/store.py`).
- 필드 타입, 필수 여부, 인덱스는 [`backend/init_db.py`](backend/init_db.py)가 원본이에요. 필드를 추가하면 이 파일도 같이 고쳐요.
- 화면 쪽 데이터 모양은 [`front/src/data/README.md`](front/src/data/README.md)에 있어요.

</details>

## 문서 모음

> [!WARNING]
> `docs/superpowers/` 아래 문서는 **그 시점의 설계 기록**이에요. 화면은 이후 Figma HF 기준으로 다시 만들었기 때문에, 화면 구조·경로(`#/p/:id/...` 등)는 지금 코드와 달라요. 지금 상태는 이 README와 코드가 기준이에요.

| 문서 | 내용 | 지금과의 관계 |
|---|---|---|
| [`specs/2026-11-05-backend-skeleton-design.md`](docs/superpowers/specs/2026-11-05-backend-skeleton-design.md) | 백엔드 뼈대(로그인·브랜드·상품·파일) | 공통 규칙(오류 형식, 404 숨김, JWT 쿠키)은 그대로 |
| [`plans/2026-11-05-backend-skeleton.md`](docs/superpowers/plans/2026-11-05-backend-skeleton.md) | 위 설계의 구현 계획 | 완료 |
| [`specs/2026-11-11-backend-v03-design.md`](docs/superpowers/specs/2026-11-11-backend-v03-design.md) | v0.3 작업실 저장 구조, revision·중복 요청 규칙 | 규칙은 그대로, 일부 구조(경제성·기획 6항목)는 지금 화면에서 안 씀 |
| [`specs/2026-11-19-ai-chat-run-design.md`](docs/superpowers/specs/2026-11-19-ai-chat-run-design.md) | AI 채팅 실행(run·SSE·중지·살아 있음 표시) | **지금도 이 구조** |
| [`plans/2026-11-19-ai-chat-run.md`](docs/superpowers/plans/2026-11-19-ai-chat-run.md) | 위 설계의 구현 계획 | 완료 |
| [`specs/2026-11-24-v05-structured-docs-design.md`](docs/superpowers/specs/2026-11-24-v05-structured-docs-design.md) | 전용 문서·항목별 AI·할 일 제안·계정 홈 | 백엔드는 이어서 씀, 화면 단계는 바뀜 |
| [`specs/2026-11-24-v06-ut-front.md`](docs/superpowers/specs/2026-11-24-v06-ut-front.md), [`handoffs/2026-11-24-v06-front-handoff.md`](docs/superpowers/handoffs/2026-11-24-v06-front-handoff.md) | 11/26 UT용 임시 화면 | 지금 화면으로 대체됨 |
| [`docs/ut-2026-11-26-checklist.md`](docs/ut-2026-11-26-checklist.md), [`check.md`](check.md) | 11/26 UT 준비 체크리스트 | 기록용 |
| [`front/src/data/README.md`](front/src/data/README.md) | 화면 데이터 모양 | **현재** |
| [`AGENTS.md`](AGENTS.md) | 작업 결정 메모(브랜치별 결정 사항) | 결정 배경을 찾을 때 |

## 아직 없는 것 · 알려진 제약

> [!CAUTION]
> 기본 `docker compose up`은 **실제 운영 DB(Atlas)** 에 연결돼요. 연습·테스트는 꼭 [연습용 구성](#연습용으로-띄우기)이나 테스트 구성을 쓰세요.

**아직 없는 것**

- **SNS 자동 게시**: 없어요. 글을 저장하고 게시 날짜를 할 일로 남기는 데까지예요(SNS 계정 연동이 필요해요).

**그 밖의 제약**

- **파일**: 20MB까지, 프로젝트당 20개. 사진만 있는 PDF는 AI가 글자를 읽지 못해요.
- **제품 기록**: 고치거나 지울 수 없어요(재고 조정으로 바로잡아요).
- **전체 작업 백업**: 설정 > 데이터 관리에서 zip으로 내려받고 되살려요. 되살리기는 **지금 없는 자료만** 다시 넣고, 있는 자료는 덮어쓰지 않아요(백업 시점으로 되돌리기가 아니에요). 백업은 200MB(풀었을 때 600MB, 파일 5,000개)까지예요. **다른 계정의 자료를 가리키는 항목은 넣지 않고**(`rejected` 개수로 알려 줘요), 파일은 올릴 때와 같은 검사(형식·20MB·프로젝트당 20개)를 통과한 것만 되살려요.
- **제품 사진**: 제품 하나에 20장까지. GIF는 움직임이 사라지지 않게 줄이지 않고 그대로 올려요.
- **등록 조건**: 서버의 등록 조건(재료·제작 과정·기본 판매가)이 모자라면 서버와 화면 모두 '작성 중'으로 두고 빠진 항목을 안내해요.
- **반복 일정**: 반복으로 만든 할 일은 한 묶음이에요. 반복을 바꾸면 같은 묶음의 뒤 날짜(안 끝낸 것)는 '삭제한 일정'으로 옮기고 새로 만들어요.
- **AI 수정안 한도**: 10분에 40회. 동시에 여러 번 눌러도 한도를 넘지 않게 먼저 기록하고 세요.
- **`AI_PROVIDER=demo`**: 서버가 시작할 때 '모의 답변만 돌려준다'는 경고를 로그에 남겨요. 운영에서는 `openai`와 키를 넣어 주세요.
- **시연 도구**(예시 데이터로 되돌리기, 다음 저장 한 번 실패시키기)는 `VITE_DATA_MODE=demo`에서만 보여요. 실제 계정은 전체 백업을 써요.
- **문서 검토의 차이·불일치**: 리워드 금액과 지금 판매가, 지운 제품·옵션, 소재·제작 과정 낱말, 목표금액과 비용 합계, 할인, 일정 순서, 지난 할 일을 봐요. 경고일 뿐 완료를 막지는 않아요.
- **화면 자동 테스트**: 화면에 의존하지 않는 판단 기준만 `front/tests/`(`npm test`)에서 검사해요. 화면 자체는 lint·build와 직접 확인으로 검증해요.
- **AI 실행**: 진행 사건을 DB(`run_events`)에도 남겨서, 서버를 여러 대로 늘려도 다른 서버가 스트림을 이어 보내요. 실행 자체는 시작한 서버에서만 돌아서 그 서버가 꺼지면 실행이 멈춰요.
- **`gate/`**: Spring Cloud Gateway 코드만 남아 있고 실행 구성에는 빠져 있어요.

---

<p align="right"><sub>최종 수정: 2026-12-08</sub></p>
