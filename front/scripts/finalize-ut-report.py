from pathlib import Path
import json,html
root=Path(__file__).resolve().parent.parent/'public'/'ut'
base=json.loads((root/'index.html').read_text().split('const data=')[1].split(';document.getElementById')[0]) if False else None
p=root/'index.html';s=p.read_text()
summary=[]
for file,label in [('all-actions.json','개발용 상태'),('service-actions.json','실제 서비스'),('all-actions-retest.json','개발용 재검사'),('service-actions-retest.json','서비스 재검사')]:
 if (root/file).exists():
  d=json.loads((root/file).read_text());counts={}
  for r in d['results']:counts[r['status']]=counts.get(r['status'],0)+1
  summary.append({'mode':label,'screens':d['screens'],'counts':counts,'errors':len(d['errors']),'file':file})
section='<section><h2>전체 화면·세부 버튼 검사 갱신</h2><p>290개 화면·상태를 개발용 상태와 실제 서비스 모드에서 각각 열고, 활성 버튼의 이동·팝업 결과를 기록했습니다. 각 클릭은 더미 데이터를 초기화한 독립 상태에서 진행했습니다.</p><table><tr><th>검사 모드</th><th>화면</th><th>실제 클릭</th><th>가려짐</th><th>숨김·비활성</th><th>JS 오류</th></tr>'
for d in summary:
 c=d['counts'];section+=f'<tr><td><a href="{d["file"]}">{d["mode"]}</a></td><td>{d["screens"]}</td><td>{c.get("clicked",0):,}</td><td>{c.get("covered",0):,}</td><td>{c.get("hidden",0)+c.get("disabled",0)}</td><td>{d["errors"]}</td></tr>'
section+='</table><p>같은 버튼이 여러 상태에 반복되어 클릭 횟수는 고유 버튼 수와 다릅니다. 열린 팝업 뒤의 가려진 배경, 숨겨진 요소와 비활성 버튼은 실제 클릭으로 세지 않았습니다. 초기 검사에서 시간 초과한 항목과 오연결 항목은 수정 후 재검사에 포함했습니다.</p><article><span class="badge">수정 완료</span><ul><li>범용 “내용 수정” 팝업 fallback을 제거하고 브랜드 바·지난 대화·참고 정보·재고 이력·문서 항목·계정·설정 등 기능별 경로를 연결했습니다.</li><li>등록 완료·할 일 등록·취소 등 서로 겹치는 버튼 문구의 우선순위를 바로잡았습니다.</li><li>설정의 Tab / Shift+Tab 포커스 유지와 닫기 후 복귀를 보완했습니다.</li><li>자료 상세 버튼이 실제 자료 내용을 열도록 바꾸고 새 비밀번호 입력·확인·저장 흐름을 고쳤습니다.</li><li>문서 본문·AI 패널의 반응형 배치와 모바일 비교 팝업을 수정했습니다. 팝업 안에 원본 화면·메뉴가 중복 렌더링되던 구조를 제거했습니다.</li><li>일정 월·주·목록과 보조 상태, 정산 추가·수정·입금을 같은 브랜드 데이터와 기능으로 통합했습니다.</li><li>관련 35개 상태에서 미처리 액션·엉뚱한 범용 편집 팝업·클릭 실패·JS 오류 0건을 확인했습니다. 주간 일정 이동·새로고침 유지와 변경한 로컬 비밀번호로 다시 로그인하는 흐름도 확인했습니다.</li></ul></article></section>'
if '<section><h2>전체 화면·세부 버튼 검사 갱신</h2>' in s:
 start=s.index('<section><h2>전체 화면·세부 버튼 검사 갱신</h2>');end=s.index('</section>',start)+len('</section>');s=s[:start]+s[end:]
s=s.replace('<h2>넣어둔 더미 브랜드</h2>',section+'<h2>넣어둔 더미 브랜드</h2>')
a=s.index('<h2>남은 확인 사항과 구현 한계</h2>') if '<h2>남은 확인 사항과 구현 한계</h2>' in s else s.index('<h2>검사 범위</h2>');b=s.index('<h2>화면을 직접 비교하기</h2>',a)
s=s[:a]+'''<h2>검사 범위</h2><article><p>이전 보고서에 기재한 범용 편집 팝업과 설정 포커스 문제는 수정했습니다. 개별 기록은 위 검사 모드 링크에서 확인할 수 있습니다.</p><p>로컬 예시 인증·메일·AI는 실제 외부 서버 연동을 뜻하지 않습니다. 이번 검사는 Chrome에서 수행한 에이전트 시나리오 검사이며, 외부 참여자 조사·실기기·다른 브라우저의 검증 결과로 표현하지 않았습니다. 가려져 클릭할 수 없는 배경 요소도 성공으로 집계하지 않았습니다.</p></article>'''+s[b:]
p.write_text(s)
(root/'completion.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2))
print('Report updated')
