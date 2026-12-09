## 이 앱

AX STUDIO: 1인 창작자가 브랜드·프로젝트·제품·문서·일정·정산을 한곳에서 관리하는 앱. 프론트는 `front/`, 백엔드는 별도 서버.

- 화면 기준은 Figma `AX_UX_Guidline`의 `10 HF Prototype` 페이지(데스크톱 1920 기준). 작업 브랜치 `feature/hf-prototype-front`.
- 로그인·브랜드 선택 → 브랜드 설정(필수/선택) → 프로젝트 만들기 → 프로젝트 홈.
- 프로젝트 메뉴: 프로젝트 홈, AI 채팅, 프로젝트 일정, 제품 관리, 문서 관리, 정산. 아래에 알림함·설정.
- AI 채팅은 왼쪽 메뉴에 최근 대화를 펼치지 않고, 화면 오른쪽 위 '지난 대화'·'＋ 새 대화' 버튼으로 이동(Figma 기준). 명칭은 '새 대화'.
- 필수 입력은 라벨 끝 " · 필수"를 옅은 파랑 '필수' 표시로 바꿔 보여줌.
- 알림함은 front/src/data/notify.js가 할 일(오늘·기한 지남)·재고 보충·검토 문서에서 자동으로 만들고(auto), 설정 알림 스위치로 거름.
- 문서 미리보기는 회색 바탕 위 문서 한 장(제목·문단·표로 표시), 오른쪽 '파일 형식 선택'에 Word·PDF, 보조로 Markdown·텍스트.
- 참고 자료는 '자료 추가' 하나로 파일·기록·거래처 중 골라 추가.
- 백엔드에 없는 기능은 화면에서만 동작하게 두고, 기존 백엔드 연동은 유지하기로 함.
- 휴지통·첨부 등 Figma에 없지만 기존에 있던 기능은 남겨둠.
- 아직 모바일 화면 대응은 없음(원래도 데스크톱 전용).
- HF 개선 1차를 작업 브랜치에 커밋하고 GitHub에 올림. `.opencode/`, `.claude/` 폴더는 커밋에서 뺌.
- 백엔드에 없는 기능도 화면에서 지우지 않고 그대로 둠(사용자 결정: 화면은 Figma와 최대한 같게). 본문·아래 줄 버튼은 Figma처럼 40px·16px. 프로젝트 목표는 따로 저장.
- 대화는 중간 진행 메모까지 모두 한국어로 함(사용자 요청).
- 루트 README는 화면 사진·다이어그램·안내 상자를 쓴 소개 문서로 다시 씀. 사진은 가상 예시 '달빛공방' 데이터로 찍어 `docs/images/`에 둠(실제 사용자 정보 없음). `front/README.md`는 화면 폴더 안내서. 운영 서버 IP는 바뀔 수 있어 README에서 뺌.

### 실제 API 연결 (feature/fe-be-connect)
- 구성: front(React, 해시 라우터)와 backend(FastAPI + MongoDB), 배포는 EC2 docker compose(nginx가 /api를 백엔드로 넘김).
- 모든 화면이 실제 API를 쓴다(예시 데이터 없음). 세션은 front/src/lib/session.jsx, 프로젝트 화면은 useProject().
- Google 로그인: main의 방식(Google 공식 버튼 팝업 → /auth/google). 서버 .env의 GOOGLE_CLIENT_ID만 쓰고, 비어 있으면 버튼이 숨는다.
- main 병합(2026-12-07): 화면은 이 브랜치 기준, 백엔드는 main 기준. 화면에 필요한 브랜드 작가명·작업 분야, 프로젝트 필요한 결과물만 백엔드에 더함. 목표일 필드명은 target_date.
- 제품 제작·판매·재고 조정 기록, 오늘 판매량, 판매 입금(정산의 입금 추가), SNS 게시물 저장이 main의 기록 API로 동작한다. 기록은 고치거나 지울 수 없다.
- 사용자 요청으로 main 대상 PR을 만듦.
- AI 채팅 입력창은 높이를 고정하지 않음(사진을 붙이면 입력창이 위로 커지고 대화 영역이 줄어듦). 브랜치 fix/chat-composer-layout.
- 로컬 테스트: 백엔드 테스트는 test-mongo 호스트만 허용. Word/PDF 내보내기 테스트 등 13개는 main에서도 실패(일부는 pandoc 필요).

### HF 재구축 (브랜치 feature/figma-hf-front, 2026-12-07)
- Figma `2김도경_AX`의 HF Prototype 기준으로 프론트를 처음부터 다시 만듦. Figma는 읽기만 함. 사용자 요청: PR 없이 브랜치만 GitHub에 올림.
- (2026-12-07 이후) 이 브랜치도 기존 백엔드에 연결함. 화면은 store만 바꾸고 front/src/data/sync.js가 바뀐 것을 백엔드에 보냄, 모음별 대응은 data/backend.js. 백엔드에 자리가 없는 값(일정 색, 날짜 미정 할 일, 문서 단계 입력값, 대화 내용, 메모 등)은 새 백엔드 '/ui-meta' 보조 저장소에 계정별로 둠.
- 브라우저 저장·예시 데이터는 VITE_DATA_MODE=demo 일 때만. 기본은 로그인(이메일·Google) 후 계정 데이터.
- AI 채팅은 실제 서버 AI(/runs + 스트림)로 답한다(2026-12-07 복구, pages/ai/remote.js). demo 모드에서만 Figma 예시 답변. 제품 삭제는 백엔드에 없어 보조 저장소에만 휴지통 표시.
- 새로 만든 항목은 화면 id(tmp_…)로 시작하고, 새로고침하면 주소의 tmp_ id를 백엔드 id로 바꿔 같은 화면을 연다.
- 구조: 공통 틀·부품은 front/src/ui, 화면은 front/src/pages/<섹션>(start·products·ai·docs·editor·schedule·accounting·global), 경로는 각 섹션 routes.jsx를 front/src/routes.jsx가 모음. 데이터 모양은 front/src/data/README.md.
- 설정 > 데이터 관리의 '예시 데이터로 되돌리기', '다음 저장 한 번 실패시키기'는 demo 모드에서만 보임.
- 전체 정렬은 바꾸지 않음(가운데 정렬할 곳은 사용자가 따로 지정 예정).

### HF 재구축 · 일정(schedule)
- 경로: /schedule(?view=month|week|list&date=), /schedule/task/:id, /schedule/undated, /schedule/brand, /schedule/trash. 화면 전용 저장소(tasks)를 씀.
- 반복은 주간 4회·월간 3회로 같은 할 일을 만든다. 삭제는 휴지통으로 가고 '삭제한 일정'에서 복원.

### HF 재구축 · 문서 작성(editor)
- 경로: /docs/:id/edit/:step(1~8), /docs/:id/image/:imageId(이미지 편집 창). SNS 글은 /sns/:id로 넘긴다.
- 머리의 '작성 완료 n/8'(사업계획서는 '확인 완료')은 작성하고 '항목 저장'으로 직접 확인한 단계 수. 예시 doc-1은 2/8, doc-2는 7/8(Figma와 같음).
- AI 어시는 선택 항목 하나의 수정안을 서버 AI(/ai/suggest)에서 받는다(demo 모드만 Figma 예시). 비교 창에서 확인 후 반영, 반영 뒤엔 직접 저장해야 저장된다.

### HF 재구축 · 홈·제품(products)
- 경로: /home, /products, /products/trash, /products/new/1~3(?draft=), /products/:id, /products/:id/edit, /products/:id/record/make|sell|adjust, /products/:id/history.
- 수량(제작·판매·재고)은 제품 기록(productRecords)을 합산해 계산한다. 기록은 고치지 않고 재고 조정으로 바로잡는다.
- 등록은 단계마다 초안을 저장하고, 3단계에서 등록하면 '등록 완료'가 된다. 목록은 등록 완료 제품을 먼저, 그다음 작성 중.
- 홈: 등록 제품이 2개 이상이면 제목이 프로젝트 목표가 되고 다음 할 일 줄·프로젝트 정보 상자는 숨김(Figma PRD-03A).
- 아래 고정 줄은 왼쪽 메뉴 오른쪽 전체 폭.

### HF 재구축 · 문서 관리(docs)
- 경로: /docs(?kind=), /docs/new(양식 고르기), /docs/new/:kind(제품 선택), /docs/refs(?tab=), /docs/refs/:id, /docs/:id(문서 관리), /docs/:id/review, /docs/:id/done, /docs/:id/preview.
- 검토: 단계마다 '직접 확인'을 doc.review에 저장. '미정·미확정' 같은 말이 남은 항목은 미확정 정보로 막고, 필수 미작성은 '작성하기'. 다 되면 남은 할 일(제안 2개)을 일정에 등록하고 완료(status 'done').
- 내려받기: Word는 .doc, PDF는 인쇄 창, 텍스트는 .md. 작성 중 문서는 초안 미리보기만(내려받기 잠금).
- 원본 정보 차이·일정·금액 불일치는 pages/docs/consistency.js 기준으로 센다(경고만, 완료는 막지 않음). front/tests에서 검사.

### HF 재구축 · 시작(start)
- 경로: /login /signup /verify /reset(/sent·/new·/done) /onboarding/1~3 /workspace /projects /brand/new/1·2·review /brand/more/1~4·review /project/new /project/edit.
- 로그인 안 된 채 다른 화면을 열면 /login?next=원래경로 로 가고, 로그인하면 그 경로로 돌아간다. 로그인된 채 /login을 열면 /workspace.
- 브랜드 확인(BR-01C)은 항목별 '수정'으로 그 자리에서 고치고 '브랜드 등록 완료'만 둔다(Figma). 추가 정보는 워크스페이스 '브랜드 정보 정리'나 설정에서.
- 프로젝트 폼 순서: 이름 → 하려는 작업(outputs) → 목표 → 설명 → 목표일. '필요한 결과물'은 results 필드에 따로 둔다. 온보딩 선택값은 session.onboarding.

### HF 재구축 · AI 어시(ai)
- 경로: /chat(새 대화), /chat/:id, /chat/history(?q= 전체 대화 검색), /sns/:id(new면 작성 조건부터, ?from=대화). 대화는 conversations에 저장.
- 채팅은 서버 AI 실행에 연결: 사진은 프로젝트 파일로 올려 AI가 읽고, 중지는 서버 실행도 멈추고, 실패하면 이유 문구와 다시 시도. 대화를 열면 서버 메시지(예전 main 대화 포함)를 화면 메시지와 합친다. 할 일 후보·AI가 만든 파일도 표시. 로컬 백엔드는 AI_PROVIDER=demo라 합성 답변만 나옴(실제 답은 서버 .env의 AI_PROVIDER=openai·키 필요).
- '할 일로 정리' → 날짜 확인 → 할 일 등록(tasks, source.kind 'ai'). SNS 글은 docs(kind 'sns', convId로 원본 대화 연결), 저장 뒤 게시할 날짜를 할 일로 추가(source.kind 'doc'). SNS에 자동 게시는 없음.
- 다른 화면의 'AI 도움' 옆 패널(ui/ContextAi.jsx)은 요청 → 비교 → (실패·다시 시도) → 반영. 반영 뒤에는 그 화면에서 저장해야 남는다.
- 채팅 사진 첨부: '사진 첨부' 버튼·붙여넣기·끌어놓기로 한 번에 4장. 사진은 줄여서 대화 내용과 함께 보조 저장소에 둠(프로젝트 파일 20개 한도를 쓰지 않게). 대화 하나에 약 2.4MB까지, 넘으면 새 대화 안내.
- 제품 사진은 잘리지 않게 원본 비율로 보여주고 남는 칸은 흰 바탕(다크 모드에서도 흰색).
- 다크 모드: 선택된 메뉴·항목 바탕은 --ax-bg-current, 강조 글자는 --ax-text-accent/--ax-text-brand를 씀(고정 색 #f3f3f3·#fff 버튼이 흰 글자와 겹치던 문제).


### README 제약 해소 (브랜치 feature/readme-gaps, 2026-12-08)
- 'AI 도움'(제품·SNS 초안·일정 메모·정산 내역 이름·문서 AI 어시)이 서버 AI 수정안(/projects/:id/ai/suggest)을 쓴다. 저장은 안 하고, 기록(ai_suggestions)엔 본문 없이 글자 수만. 10분 40회 제한.
- 옵션별 원가(options.cost, 기본 원가와 같으면 비움), 온보딩 선택값(users.onboarding) 서버 저장.
- 파일 20MB(프로필 사진은 2MB 유지), PDF(글자 읽기)·GIF·HEIC(올릴 때 JPEG로 바꿈) 받음.
- 설정 > 데이터 관리 '백업'에서 zip 전체 백업·되살리기. 되살리기는 없는 자료만 넣고 덮어쓰지 않음(사용자 결정). 200MB까지.
- AI 실행 사건을 run_events에도 남겨 다른 서버가 스트림을 이어 보냄(하루 뒤 삭제).
- SNS 자동 게시, 제품 기록 수정, gate/는 그대로 둠.

### 저장·연결 점검 (feature/readme-gaps, 2026-12-08)
- 저장 버튼은 sync의 settle()로 실제 저장을 기다린 뒤 완료 안내. 서버 거절은 화면 아래 오류 안내, 끊김은 재시도.
- 새로 만드는 요청은 항목별 고정 Idempotency-Key(ax:종류:화면 id)라 재시도해도 한 번만 저장. 백엔드 일정·정산·브랜드·대화 생성도 키를 받음.
- 불러오기가 하나라도 실패하면 '작업 공간을 불러오지 못했어요 · 다시 불러오기'에서 멈춤(빈 값 덮어쓰기 방지).
- 백업 되살리기: 다른 계정 자료를 가리키면 거절, 풀었을 때 600MB·5,000개 한도, 파일은 업로드와 같은 검사.
- 서버 시작 때 init_db의 인덱스를 모두 만듦. 백엔드 테스트 13개 실패는 변경 전과 같음(Pandoc 등 필요).
- 제품에서 뺀 사진은 어디에도 쓰지 않을 때만 지워 파일 한도를 비움. 프로젝트 완전 삭제는 먼저 '지우는 중(purging)'으로 잡아 복원·새 실행과 겹치지 않게 함.

### HF 실행본 재구성 (브랜치 feature/hf-web-front, 2026-12-09)
- Figma `2김도경_AX` node 1482-93630(개발 전달본)의 원본 코드 zip(hf-web, React+TS+Vite)을 front/에 그대로 넣음. 화면은 Figma 화면 트리(public/screens/*.json, designs/*.tsx)를 DesignView로 그리고, 주소는 Figma 노드 id 해시(#184:15300 등).
- 데이터는 Store 하나(brands + entries[kind별], fields는 화면 라벨 키 문자열). 백엔드 /hf API(routers/hf.py, services/hf_store.py·hf_mapping.py)가 기존 모음에 그대로 저장·불러옴(사용자 요청: 기존 자료 모두 연결). 브랜드→brands, 프로젝트→projects, 제품→products(+수량 변화는 stock_records), 문서→structured_docs·sns_posts(양식 'SNS 글'), 일정→tasks, 정산→ledger_entries, 대화→conversations, 참고 자료→items·contacts(유형 '거래처').
- 화면 id는 문서의 ui_cid(없으면 _id 문자열), 화면 필드 전체는 ui, 상태 글자는 ui_status에 두고 기존 칸도 함께 채움. 예전 자료(ui 없음)는 기존 칸에서 화면 필드를 만들어 보여줌. 프로젝트 없는 항목은 브랜드 공통 작업 공간. 브랜드 없는 예전 프로젝트는 불러올 때 '내 작업' 브랜드에 넣음. 화면 상태(선택·초안)만 hf_state.
- AI 대화는 저장된 conversations로 /runs 를 부름(/hf/entries/:id/chat 이 대상 프로젝트·대화 id를 돌려줌, 폴링). 할 일을 물으면 '- 할 일 | 날짜 | 설명' 줄을 할 일 후보로 바꿈.
- 로그인·회원가입(6자리 인증번호)·비밀번호 재설정은 기존 /auth. 설정의 비밀번호 변경은 새 PATCH /profile/password. 이름 변경은 /profile.
- VITE_DATA_MODE=demo 일 때만 zip 원래대로 localStorage·예시 브랜드(utData) 사용.
- 예전 기능 연결(사용자 요청 '다 연결'): 화면 id → 실제 id는 POST /hf/project-target·/hf/entries/:id/target, 그 뒤엔 기존 API를 그대로 부름.
  - AI 수정안: 'AI 도움' 패널(PAI·SAI·AAI, 요청 문장은 입력칸으로 바꿈)과 문서 AI 어시 '보내기'가 /projects/:id/ai/suggest.
  - 문서: 작성 단계 입력칸을 서버 항목(F01~F08·B01~B08, hf_mapping의 표)에 '[라벨]' 머리로 저장, Word/PDF/MD는 서버 내보내기.
  - 사진: 화면의 data URL 사진은 저장할 때 브랜드 파일(assets)로 올려 'asset:<id>'로 보냄(제품 photo_ids). AI 채팅 '사진 첨부'(4장, 1280px로 줄임)는 runs의 asset_ids.
  - 판매 입금: 금액 있는 예전 판매 기록은 정산 수입(입금액=받은 돈)으로 보이고, '입금 추가'는 기존 판매 입금 API. 판매 기록은 지우지 못함(409). 새 화면의 판매 수량 기록은 금액 0(돈은 정산 내역에).
  - 일정 반복(새 할 일만, 매주 4번·매월 3번)은 같은 series_id. Google 로그인(GOOGLE_CLIENT_ID 있을 때 공식 버튼 겹침), 설정 > 데이터 관리 '백업'(hf_state 포함), 예전 프로필 사진, 서버 AI의 할 일 후보.
  - 화면 모드(설정 > 일반 '화면 모드': 밝게·어둡게·기기 설정)는 users.theme에 저장, <html data-theme>로 적용. 로그인 전 화면·불러오는 화면은 이 브라우저에 마지막으로 쓴 모드(localStorage ax-theme, 처음은 밝게)를 쓰고, 로그인 화면 오른쪽 위 버튼으로 바꿈. 거기서 고르면 로그인할 때 계정 설정으로 옮김(front/src/theme.ts). 색 토큰은 src/theme-tokens-dark.css, 고정 색 규칙은 scripts/build-dark-theme.mjs가 src/theme-dark.css로 자동 생성(design:compile 때 같이 돔, 직접 고치지 않음).
  - 문서 단계의 '항목 저장'(section:n = saved)은 서버 항목 검토(doc_sections.reviewed_revision)와 같음. 단계 n은 양식 목차 n번째 항목. 예전 화면에서 확인 뒤 글을 고치면 새 화면에서도 확인이 풀림.
  - 정산 거래의 '거래처'(참고 자료 거래처 화면 id) → ledger contact_id, '증빙 파일'(필드 증빙 = [{id,name}] JSON, 브랜드 파일로 올림) → evidence_ids. 내 파일·거래처만 연결, 예전 화면에서 바꾼 것이 기준.
  - 문서 작성 오른쪽 'AI 어시' 패널은 Figma 예시 대화 대신 실제 대화를 보여줌(초안 `<문서 키>:ai`의 대화, 최근 40개). 보내기는 /ai/suggest 수정안, '수정안 비교'로 반영, '할 일로 정리'는 오늘 일정에 '수정안 확인' 할 일 추가, 실패하면 '다시 시도'.

### 문서 작성 고정값 제거 (브랜치 fix/doc-fixed-values, 2026-12-08)
- 문서 작성 단계의 Figma 예시 표(리워드 구성·예산·제작·배송 일정·예상 매출·예상 비용)를 사용자가 입력하는 표로 바꿈(front/src/DocumentTable.tsx, documentTables.ts). 값은 문서 필드에 JSON 배열(리워드구성품·추가리워드·예산항목·제작·배송일정·예상매출·예상비용).
- 합계(기본가 합계·할인·최종 펀딩 가격, 예상 매출·비용)는 입력값으로 계산. '리워드 추가'는 그 자리에서 추가 리워드 카드로 입력.
- '제품 소개'의 제품 정보 줄은 문서에 연결한 제품의 소재·컬러·크기·옵션에서 만듦. 칠보 예시 입력 안내 문구는 일반 안내로 바꿈, '참고 · 공방 견적서' 같은 예시 참고 줄은 숨김.
- 백엔드 hf_mapping: 표는 항목 글에 '칸 | 칸' 줄로 저장하고 불러올 때 표로 되돌림(F05·F06·B05). 미리보기에도 표를 보여줌. 사용자 요청: PR 없이 브랜치만 올림.

### 점검 뒤 고친 것 (브랜치 fix/review-gaps, 2026-12-09)
- '저장·확인·적용' 글자가 든 버튼은 정해 둔 동작(이동·상태)을 먼저 하고, 없을 때만 일반 저장 안내를 띄움(전엔 안내가 먼저 걸려 '연결된 할 일 확인' 등이 안 움직였음).
- 문서 완료 화면의 '미리보기·다운로드'는 바로 PDF를 받지 않고 미리보기 화면(179:35007)을 엶. 'DOC-14 문서 정보 저장 안내'의 확인은 문서로 돌아감.
- 프로젝트 홈 아래 '메모 보드'(Figma 프로젝트 홈): 메모 추가·삭제, 프로젝트 필드 '메모보드'(JSON 배열 id·text·created)에 저장되어 서버 ui에 함께 남음. DB 변경 없음.
- Figma 참고 상태 화면(DOC-22 검토 '확인 해제' 등 실제 흐름에서 열리지 않는 화면)은 그대로 둠.

### 시연 흐름 다듬기 (브랜치 fix/demo-flow-polish, 2026-12-09)
- 시연 슬라이드 세 흐름(자료·AI, 단계별 문서·SNS, 일정·재고·정산)을 화면 구조는 그대로 두고 연결만 다듬음. 사용자 요청: PR 없이 브랜치만 올림.
- 참고 자료: 추가할 때 유형·프로젝트 선택, 자료 상세에서 바로 AI에 질문, AI 답변에 참고한 자료 출처 표시·답변을 자료로 저장.
- SNS 글: 말투 선택 → AI 초안, 저장 뒤 게시 예정일을 할 일로 등록, 원본 대화로 돌아가기.
- 판매 기록: 수량과 판매 금액을 함께 받아 재고와 정산(수입)에 같이 남기고, 완료 뒤 정산 화면으로 이동.
- 문서 완료 → 연결된 할 일 확인, 미리보기 → 문서 목록 복귀, 홈 → 일정 목록 바로 가기.
- AI 답변(채팅·문서 AI 어시)의 마크다운 기호는 front/src/chatText.tsx가 굵은 글씨·목록 점으로 바꿔 보여주고, 복사·자료 저장·SNS에는 기호를 뺀 글자를 씀. 참고한 자료 이름은 중복 제거.
- 브라우저 테스트 스크립트는 chrome 채널을 쓰므로 여기서는 /opt/pw-browsers 의 chromium 경로로 바꿔 돌려야 함.
