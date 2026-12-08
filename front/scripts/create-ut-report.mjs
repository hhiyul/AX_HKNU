import { execFileSync } from "node:child_process";
import fs from "node:fs";
const results = JSON.parse(fs.readFileSync("public/ut/results.json"));
const fixes = [
  [
    "모바일 목록 버튼·표 잘림",
    "390px에서 프로젝트 생성·제품 등록·문서 작성 버튼과 상세 버튼이 화면 밖으로 나갔습니다. 검색 줄을 분리하고 표를 카드 목록으로 바꿨습니다.",
    "390-프로젝트.png",
  ],
  [
    "일정 이동·보기 버튼 잘림",
    "768px와 390px에서 목록·오늘 버튼이 영역 밖으로 나갔습니다. 월 이동과 보기 전환을 줄바꿈하고 월 입력 폭을 제한했습니다.",
    "390-일정 관리.png",
  ],
  [
    "로고 설명이 세로 한 글자씩 표시",
    "좁은 화면에서 최소 너비 규칙이 풀리며 설명이 눌렸습니다. 설명의 너비를 복구하고 업로드 카드를 한 줄에 하나씩 배치했습니다.",
    "390-브랜드 컬러.png",
  ],
  [
    "AI 참고 범위 선택이 초기화",
    "체크를 해제하고 적용해도 다시 열면 전체가 선택됐습니다. 브랜드별로 선택 ID를 저장하도록 고쳤고 재열기·새로고침 유지까지 확인했습니다.",
    null,
  ],
  [
    "문서 완료 상태 필터의 명칭 불일치",
    "문서는 “작성 완료”로 저장하지만 공통 목록의 완료 필터는 “등록 완료”였습니다. 문서에서는 “작성 완료”를 표시하도록 분리했습니다.",
    null,
  ],
  [
    "직접 컬러 적용·최대 2개 제한",
    "색상 선택기와 HEX 입력, 적용 버튼을 연결했습니다. 선택 개수(0/2)를 표시하고 3번째 색은 안내 후 추가하지 않습니다. 선택 해제·새로고침 유지도 점검했습니다.",
    null,
  ],
];
const data = { results, fixes };
fs.writeFileSync(
  "public/ut/index.html",
  `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AX STUDIO UT 점검</title><style>
:root{font-family:Arial,'Apple SD Gothic Neo',sans-serif;color:#222;background:#f7f6f4}*{box-sizing:border-box}body{margin:0}main{max-width:1160px;margin:auto;padding:48px 24px}h1{font-size:36px;margin:8px 0 16px}h2{margin-top:40px}p,li{line-height:1.7}a{color:#461c18}.muted{color:#666}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.card,article{background:white;border:1px solid #e4e1de;padding:20px;border-radius:12px}.card strong{display:block;font-size:28px;color:#461c18}.badge{display:inline-block;background:#e6f2e9;color:#245b32;padding:5px 10px;border-radius:20px;font-size:13px}.pending{background:#fff0d5;color:#805008}article{margin:16px 0}summary{cursor:pointer;font-weight:bold;padding:12px 0}.comparison{display:grid;grid-template-columns:1fr 1fr;gap:16px}.comparison img{width:100%;max-height:560px;object-fit:contain;object-position:top;background:#eee;border:1px solid #ddd}select{padding:12px;max-width:100%;margin:8px}#screen{display:block;max-width:100%;max-height:800px;border:1px solid #ddd;object-fit:contain}table{width:100%;border-collapse:collapse;background:white}td,th{text-align:left;padding:14px;border-bottom:1px solid #ddd}code{background:#eee;padding:2px 5px}@media(max-width:650px){.grid{grid-template-columns:1fr 1fr}.comparison{grid-template-columns:1fr}h1{font-size:28px}main{padding:24px 16px}table{display:block;overflow:auto}}</style>
<main><p class="muted">AX STUDIO · 2026.12.08 · 로컬 웹 프로젝트</p><h1>사용 흐름·반응형 UT 점검</h1><p>에이전트가 Chrome에서 수행한 시나리오 테스트입니다. 실제 외부 사용자 참여 조사와는 구분됩니다. 기존 데이터는 유지하고 고정 ID의 더미 브랜드 4개를 추가했습니다.</p>
<div class="grid"><div class="card"><strong>4개</strong>브랜드별 데이터</div><div class="card"><strong>28회</strong>브랜드 × 공통 메뉴 이동</div><div class="card"><strong>40개</strong>화면·너비 조합</div><div class="card"><strong>${results.errors.length}건</strong>검사 중 JS 오류</div></div>
<h2>넣어둔 더미 브랜드</h2><table><tr><th>브랜드 / 작가</th><th>주요 제품</th><th>프로젝트</th></tr><tr><td>온결 도자 / 박서연</td><td>무광 머그 · 32,000원</td><td>아침의 그릇 컬렉션</td></tr><tr><td>모란 실버 / 이하린</td><td>꽃잎 은반지 · 68,000원</td><td>봄의 조각 출시</td></tr><tr><td>소담 패브릭 / 정유진</td><td>리넨 쿠션 커버 · 29,000원</td><td>겨울 리넨 기획</td></tr><tr><td>산책 가죽 / 김지호</td><td>카드 지갑 · 45,000원</td><td>일상의 가죽 펀딩</td></tr></table><p>브랜드마다 프로젝트·제품·문서·촬영 일정·판매 정산·AI 대화가 각각 있습니다. 이미지는 없는 상태로 이름 첫 글자가 표시됩니다. 별도의 등록 테스트에서는 업로드 이미지 유지도 확인했습니다.</p>
<h2>발견하고 고친 문제</h2><div id="fixes"></div>
<h2>흐름 점검 결과</h2><article><span class="badge">통과</span><ul><li>4개 브랜드 각각 홈·프로젝트·제품·문서·일정·정산·AI 메뉴 접근. 제품명이 선택 브랜드와 일치함을 확인.</li><li>프로젝트·제품·문서·일정·정산·AI의 6개 메뉴에서 메뉴 클릭 / 직접 주소 / 새로고침 결과가 일치함을 확인.</li><li>신규·추가 브랜드 등록, 프로젝트 생성, 제품 3단계 등록, 재고 10→판매 3→잔여 7, 초과 판매 방지.</li><li>판매 수입·부분 입금→추가 입금→입금 완료, 할 일 등록, AI 대화 저장.</li><li>문서 생성·내용 저장·다음/이전 이동·목록 복귀, 입력 유지.</li><li>브랜드 정보 4단계·업로드·항목별 수정·저장·설정 재방문. 기존 2단계 주소도 4단계 진입으로 전환.</li><li>1920 / 1024 / 768 / 390px에서 주요 10개 화면 검사. 수정 후 검사 대상의 가로 넘침·화면 밖 입력/버튼·누락 이미지는 0건.</li></ul></article>
<h2>남은 확인 사항과 구현 한계</h2><article><span class="badge pending">추가 점검 필요</span><p><b>290개 개발용 상태의 모든 버튼 조합을 전수 실행한 것은 아닙니다.</b> 이번 범위는 실제 작업 경로와 대표 화면입니다. 화면 목록의 디자인 미리보기는 원본 비교를 위해 1920px 구성을 유지합니다.</p><p>코드 점검상 별도 동작이 연결되지 않은 일부 세부 액션은 범용 “내용 수정” 팝업으로 이어지는 fallback이 남아 있습니다. 모든 보조 버튼의 목적별 동작은 후속 점검이 필요합니다. 이 항목은 개별 버튼별 재현 목록이 확보된 결과가 아닙니다.</p><p>설정 팝업은 Escape·닫기를 지원하지만 키보드 포커스를 팝업 안에 가두는 처리는 추가 보완 대상입니다. 모바일 실기기의 키보드·파일 선택기, Safari·Firefox, 스크린리더는 이번 Chrome 검사에 포함하지 않았습니다.</p><p>AI·인증·메일은 로컬 예시 동작입니다. 실제 서비스 응답 품질·발송 여부를 검증한 결과가 아닙니다.</p></article>
<h2>화면을 직접 비교하기</h2><p>수정 후 캡처입니다. 세로로 긴 폼은 내부 스크롤하며, 하단 이전·다음 버튼은 고정됩니다.</p><select id="width"><option>390</option><option>768</option><option>1024</option><option>1920</option></select><select id="route"></select><a id="full" target="_blank">원본 크기로 열기</a><img id="screen" alt="UT 화면 캡처"><p><a href="/">실행 화면</a> · <a href="results.json">자동 검사 원본</a> · <a href="paths.json">진입 경로 비교 결과</a></p></main>
<script>const data=${JSON.stringify(data)};document.getElementById('fixes').innerHTML=data.fixes.map(([title,description,file])=>'<article><span class="badge">수정</span><h3>'+title+'</h3><p>'+description+'</p>'+(file?'<details><summary>수정 전·후 보기</summary><div class="comparison"><div>수정 전<img loading="lazy" src="before/'+file+'"></div><div>수정 후<img loading="lazy" src="screens/'+file+'"></div></div></details>':'')+'</article>').join('');const route=document.getElementById('route'),width=document.getElementById('width');route.innerHTML=[...new Set(data.results.layout.map(x=>x.route))].map(x=>'<option>'+x+'</option>').join('');function show(){const r=data.results.layout.find(x=>x.width==width.value&&x.route==route.value);document.getElementById('screen').src='screens/'+r.file;document.getElementById('full').href='screens/'+r.file;}route.onchange=width.onchange=show;show();</script></html>`,
);
console.log("public/ut/index.html");

execFileSync("python3", ["scripts/finalize-ut-report.py"], {
  stdio: "inherit",
});
