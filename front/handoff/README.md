# AX Studio 개발 전달본

기준: 2026-12-09 / 데스크톱 viewport 1920×1080, 브라우저 100%.

Figma: https://www.figma.com/design/hjWFPTCuF99yWluFo8d9gF?node-id=1482-93630

- 현재 구현 184개 화면 상태, 13개 기능 섹션. 모든 UI 프레임 1920×1080.
- 오른쪽 개발 주석과 프레임 native annotation에 인터랙션·필수 구현 규칙 명시.
- 기존 290개 원본 화면은 source-coverage.csv 및 Figma 대응표 참조. 통합/현재/서버 연동 필요 구분.
- -S2는 같은 페이지의 스크롤 하단이며 별도 라우트가 아님.
- snapshots의 사진은 시각 대조용. Figma 전달본은 편집 가능한 텍스트·벡터·컴포넌트.
- 현재 인증·메일·AI 응답은 프로토타입이며 실제 서버 연결 필요. 외부 SNS 게시 기능 없음.
- 모바일은 이번 전달 범위 제외.

## 실행·검수

앱 소스에서 npm ci, npm run dev. npm test 및 npm run build.
시각 대조는 handoff/screenshots와 같은 샘플 데이터·날짜·선택 상태에서 진행.
Figma에서 브라우저 네이티브 날짜·월·슬라이더와 텍스트 말줄임은 별도 편집 레이어로 보정.
수정 후 저장·취소·복귀 위치와 브랜드별 데이터 격리를 반드시 확인.
