# AX STUDIO HF

React + TypeScript + Vite. Node.js 22.12 이상에서 실행합니다.

```sh
npm install
npm run dev
```

브라우저에서 표시된 로컬 주소를 엽니다. 왼쪽 아래 **화면 목록**에서 Figma의 290개 서비스 화면·상태를 검색할 수 있습니다. 예시 상태는 실제 작업 데이터와 분리되어 있습니다. **실제 작업 열기**로 돌아가 브랜드를 등록하고 사용하세요.

```sh
npm test
npm run test:browser  # 로컬 개발 서버 실행 후 Chrome에서 데스크톱 흐름 검증
npm run build
npm run preview
```

- 공통 색상·글꼴·타입 크기: `src/tokens.css`
- 제목·라벨·버튼 위계와 화면 밀도: `src/density.css`
- 브랜드 홈 구성과 최근 작업·확인할 일 집계: `src/HomeScreens.tsx`, `src/homeData.ts`
- 브랜드별 데이터와 예시 데이터: `src/model.ts`, `src/sampleContent.ts`, `src/utData.ts`
- 한국 시간 날짜·주간 범위·판매 집계·알림: `src/workspaceData.ts`
- 알림 목록과 읽음 상태: `src/Notifications.tsx`
- 설정 팝업과 내부 스크롤: `src/SettingsOverlay.tsx`, `src/settings.css`
- 일정 색상 프리셋·상태와 선택 UI: `src/scheduleColors.ts`, `src/TaskColorPicker.tsx`
- 일정 전체 제목 툴팁: `src/CalendarEventTitle.tsx`
- 공통 버튼·입력·팝업: `src/components.tsx`
- 기능 연결·화면 이동: `src/App.tsx`
- 제품·문서·이미지 편집: `src/ProductWizard.tsx`, `src/DocumentScreens.tsx`, `src/ImageEditor.tsx`
- 화면별 디자인 소스: `designs/*.tsx` (Figma 노드 ID 파일명). 수정 후 `npm run design:compile`을 실행합니다.
- 디자인 요소와 실제 입력·클릭의 연결: `src/DesignView.tsx`
- 전체 화면 이름: `design-context/screens.json`

데이터는 현재 브라우저의 localStorage에 저장됩니다. 실제 인증·메일·AI API 대신 로컬 동작과 예시 응답을 사용합니다. 원본 Figma와 기존 `ax-studio` 프로젝트는 변경하지 않았습니다.

UT 결과는 실행 후 `/ut/index.html`에서 확인합니다. 전체 버튼 검사 기록과 수정 후 재검사 JSON이 `public/ut`에 포함되어 있습니다. 실제 버튼 이동 규칙은 `src/actionRoutes.ts`에서 수정합니다.

예시 브랜드 4개는 프로젝트 4·6·5·8개, 제품 39개, 문서 100개, 일정 224개로 구성됩니다. 기존 저장소에서는 한 번만 예시 데이터가 확장되며 직접 수정하거나 삭제한 기록은 유지합니다. 브랜드 홈의 현황 문구는 실제 일정과 문서 상태로 계산합니다.

문서 비교·제품 선택·검토 팝업은 `DocumentComparison.tsx`, `DocumentDialogs.tsx`, 문서 전용 이미지 목록은 `DocumentImages.tsx`, SNS 작성·저장·재방문은 `SnsWorkflow.tsx`에서 수정합니다. 예시 일정은 색상과 진행 전·진행 중·완료 상태를 포함하며, 기존에 수정하지 않은 예시만 한 번 갱신합니다.

프로젝트 등록은 `src/ProjectCreate.tsx`에서 이름·목표와 선택 날짜·제품 연결만 받습니다. `src/ProjectHome.tsx`는 프로젝트에 연결된 제품·문서·할 일만 표시하며, 문서/SNS/할 일 시작 시 해당 프로젝트를 자동으로 연결합니다.
