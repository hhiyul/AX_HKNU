# 화면 데이터 모양

화면은 `store.js`의 모음만 읽고 바꾼다. 기본(api 방식)은 `sync.js`가 바뀐 항목을 백엔드에 보내고, 모음별 백엔드 대응은 `backend.js`에 있다.
백엔드 모델에 없는 필드·항목은 백엔드 `/ui-meta`(계정별 화면 보조 저장소)에 항목 사본으로 남는다. `_`로 시작하는 필드(`_sid`, `_rev` 등)는 동기화용이다.
`VITE_DATA_MODE=demo`면 백엔드 없이 이 브라우저에 예시 데이터로 저장한다. 모든 항목은 `id`, `createdAt`, `updatedAt`, 지우면 `deletedAt`을 가진다.
날짜는 `YYYY-MM-DD` 문자열, 시각은 ISO 문자열, 금액은 원 단위 정수.

| 모음 | 한 항목 | 주요 필드 |
|---|---|---|
| `user` | 로그인한 사람 | name, email, avatar, phone |
| `session` | 로그인 상태 | signedIn, email, onboarding: { field, status, goal } |
| `brands` | 브랜드 | name, artist, fields[], intro, story, customer, voice, keywords[], logo, images[], colors[], channels[], contact |
| `projects` | 프로젝트 | brandId, name, goal, description, outputs[] ('펀딩','SNS 홍보','사업계획서'…), targetDate, productIds[] |
| `products` | 제품 | projectId, name, summary, category, status ('draft' 작성 중 / 'registered' 등록), colors[], sizes[], options[{ id, color, size, price, quantity }], price, photos[], material, memo, made, sold, stock, restockAt |
| `productRecords` | 수량 기록 | productId, optionId, type ('make' 제작 / 'sell' 판매 / 'adjust' 재고 조정), quantity, date, memo |
| `tasks` | 할 일 | projectId (null이면 브랜드 공통), title, date (null이면 날짜 미정), memo, status ('todo' 진행 전 / 'doing' 진행 중 / 'done' 완료), color, source { kind: 'manual'·'doc'·'ai', id } |
| `docs` | 문서 | projectId, kind ('funding' 펀딩 상세페이지 / 'story' 펀딩 스토리 / 'projectPlan' 프로젝트 사업계획서 / 'brandPlan' 브랜드 사업계획서 / 'sns' SNS 글), title, purpose, productIds[], steps { [단계키]: 값 }, step, status ('draft' 작성 중 / 'review' 검토 / 'done' 완료), images[] |
| `references` | 참고 자료 | projectId, kind ('file' 파일 / 'record' 기록 / 'contact' 거래처), title, body, fileName, fileType, size, contact { name, phone, email, role } |
| `ledger` | 정산 기록 | projectId, type ('sale' 판매 / 'income' 기타 수입 / 'expense' 지출), title, amount, date, memo, productId, optionLabel, deposits[{ id, amount, date, memo }] |
| `conversations` | AI 대화 | projectId, title, scope[] (참고 범위), messages[{ id, role ('user'·'assistant'), text, refs[], status ('done'·'stopped'·'error'), createdAt }] |
| `notifications` | 알림 (`data/notify.js`가 할 일·재고·검토 문서에서 만듦) | kind, title, body, link (해시 경로), read, auto |
| `memos` | 메모 보드 | projectId, text |
| `recent` | 최근 작업 | kind, refId, title, link, at |
| `settings` | 설정 | theme, language, notifyEmail, notifyTasks |
| `demo` | 시연용 | failNext (true면 다음 저장 한 번이 실패) |
