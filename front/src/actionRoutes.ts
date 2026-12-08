/** Explicit navigation for the isolated Figma state explorer. Service data actions remain in App. */
export interface ScreenRoute {
  id: string;
  name: string;
  group: string;
}
export type PreviewAction =
  | { type: "go"; target: string }
  | { type: "state"; key: string; value: string }
  | { type: "message"; message: string }
  | { type: "download"; format: string }
  | { type: "close" };
export function previewAction(
  screen: string,
  name: string,
  text: string,
  catalog: ScreenRoute[],
): PreviewAction | null {
  const t = text.replace(/\s+/g, " ").trim(),
    b = name + " " + t,
    current = catalog.find((s) => s.id === screen),
    title = current?.name || "",
    group = current?.group || "";
  const go = (target: string): PreviewAction => ({ type: "go", target });
  const find = (prefix: string) =>
    catalog.find((s) => s.name.startsWith(prefix))?.id;
  const named = (prefix: string) => {
    const id = find(prefix);
    return id ? go(id) : null;
  };
  const state = (key: string, value = t): PreviewAction => ({
    type: "state",
    key,
    value,
  });
  if (/^NAV \//.test(name)) {
    const r: Record<string, string> = {
      home: "1269:76016",
      projects: "184:15416",
      products: "179:21632",
      docs: "179:27446",
      schedule: "184:15681",
      accounting: "184:17134",
      chat: "179:22044",
      settings: "299:23402",
      notifications: "179:40006",
    };
    return go(r[name.split("/")[1].trim()] || "1269:76016");
  }
  if (/Workspace home|워크스페이스 홈/.test(b)) return go("1269:76016");
  if (/Add brand|새 브랜드 등록|브랜드 등록하기/.test(b))
    return go("179:21352");
  if (/^Context$|Brand record|브랜드 선택·변경/.test(name + " " + t))
    return go("1372:65");
  if (/^Brand \/|Brand item|^Brand list$/.test(name)) return go("1269:76016");
  if (/Profile.*hover and click|Open profile|^Account avatar$/.test(name))
    return go("299:24061");
  if (/^설정$/.test(t)) return go("299:23402");
  if (/^알림함$/.test(t)) return go("179:40006");
  if (/Tab \//.test(name)) {
    const r: Record<string, string> = {
      general: "299:23560",
      brand: "299:23645",
      data: "299:23718",
      security: "299:23791",
      profile: "299:23402",
    };
    return go(r[name.split("/")[1].trim()] || "299:23402");
  }
  if (/Profile \/ full-page bottom/.test(name)) return go("299:24061");
  if (/프로필 이미지 변경|이미지 변경/.test(b)) return go("299:23864");
  if (/Select avatar|Choice \/ (Default|0[1-9]|10)$/.test(name))
    return state("avatar", name.split("/").pop()?.trim() || "Default");
  if (/Unread notifications/.test(name)) return go("299:24009");
  if (/All notifications/.test(name)) return go("299:23956");
  if (/Edit personal|개인정보.*수정/.test(name + " " + t))
    return go("427:23965");
  if (/프로필 저장/.test(b)) return go("299:23479");
  if (/로그아웃/.test(b)) return go("184:15512");
  if (/^AU-|온보딩/.test(title)) {
    if (/회원가입/.test(t)) return go("184:15564");
    if (/비밀번호.*재설정/.test(t)) return go("184:15616");
    if (/안내 메일|이메일 확인/.test(t)) return go("184:15634");
    if (/인증 메일.*다시/.test(t)) return go("189:17665");
    if (/인증 완료|내 작업 이야기/.test(t)) return go("1269:76016");
    if (/비밀번호 변경/.test(t)) return go("184:15670");
    if (/로그인으로|다시 로그인|로그인하기/.test(t)) return go("184:15512");
    if (/^로그인$/.test(t)) return go("1269:76016");
  }

  if (/SC-|SC \/|일정 날짜 선택/.test(title)) {
    const day = Number(
      name.match(/Date slot \/ (\d+)/)?.[1] || t.match(/^(\d{1,2})$/)?.[1],
    );
    if (day) {
      const target = catalog.find(
        (s) =>
          s.group.includes("날짜별 상세") &&
          s.name.includes(`2026.12.${String(day).padStart(2, "0")}`),
      );
      return target ? go(target.id) : state("selectedDay", String(day));
    }
    if (/Choose year|Centered year|WEEK DATE PICKER OPEN/.test(name))
      return go("454:26177");
    if (/Calendar year option|Calendar month option/.test(name))
      return state(name.includes("year") ? "year" : "month");
    if (/Previous \/|이전 주/.test(name))
      return state("calendarMove", "previous");
    if (/Next \/|다음 주/.test(name)) return state("calendarMove", "next");
    if (/Today|오늘/.test(name + " " + t)) return go("184:15681");
    if (/주간/.test(t)) return go("468:33800");
    if (/월간/.test(t)) return go("184:15681");
    if (/^목록$|목록 보기|목록으로/.test(t + " " + name))
      return go("184:15862");
    if (/날짜 미정/.test(t)) return go("184:16753");
    if (/^브랜드 공통$/.test(t)) return go("184:16846");
    if (/삭제한 일정/.test(t)) return go("184:16572");
    if (/새 할 일 작성|이 날짜에 할 일 추가|^할 일 추가$/.test(t))
      return go("184:15965");
    if (/할 일 저장|HOTSPOT \/ Save/.test(name + " " + t))
      return go(/Empty|Error/.test(title) ? "184:16179" : "184:16276");
    if (/할 일 삭제/.test(t)) return go("184:16484");
    if (/할 일 수정/.test(t)) return go("184:16382");
    if (/변경 내용 저장/.test(t)) return go("184:16662");
    if (/일정 복원/.test(t)) return go("184:16937");
    if (/일정으로 돌아가기/.test(t)) return go("184:15681");
    if (/완료로 표시/.test(t)) return go("184:17028");
    if (/연결된 문서|원본 문서 보기/.test(t)) return go("179:28124");
    if (/ROW \//.test(name)) return go("184:16276");
    if (/일정 삭제/.test(t)) return go("184:16572");
  }
  if (/AC-|AAI-/.test(title)) {
    if (/입금 추가/.test(t)) return go("184:17828");
    if (/입금 저장|입금액 수정/.test(t)) return go("184:18032");
    if (/기타 수입·지출 추가/.test(t)) return go("184:17233");
    if (/금액 오류 확인/.test(t)) return go("184:17341");
    if (/기록 수정/.test(t))
      return go(/추가/.test(title) ? "1156:75847" : "1156:75830");
    if (/기록 저장|다시 저장|금액 수정/.test(t)) return go("184:17530");
    if (/Ledger \/ sale|판매 기록 보기/.test(name + " " + t))
      return go("184:17724");
    if (/Ledger \/ new/.test(name)) return go("184:18233");
    if (/Ledger \//.test(name)) return go("184:18133");
    if (/정산 목록/.test(t)) return go("184:17134");
    if (/Action \/ (전체|제품 판매|기타 거래)/.test(name))
      return state("ledgerFilter");
  }
  if (/BR-0[13]/.test(title)) {
    const stages = title.startsWith("BR-03")
      ? ["179:21430", "1036:48952", "1036:49144", "1036:49308", "1036:49470"]
      : ["179:21352", "1036:48503", "1036:48712"];
    const step = stages.indexOf(screen);
    if (/^\d\. /.test(t))
      return go(stages[Math.min(stages.length - 1, Number(t[0]) - 1)]);
    if (/등록 완료|저장하고 설정으로/.test(t))
      return go(title.startsWith("BR-03") ? "299:23645" : "1272:76071");
    if (/Next|Secondary/.test(name))
      return go(stages[Math.min(stages.length - 1, step + 1)]);
    if (/Previous/.test(name))
      return go(step > 0 ? stages[step - 1] : "1269:76016");
    if (/Edit button/.test(name)) return go(stages[0]);
    if (/등록 완료|저장하고 설정으로/.test(t))
      return go(title.startsWith("BR-03") ? "299:23645" : "1272:76071");
  }
  if (
    /보완하기|브랜드 표현·운영|브랜드 공통 정보 보기|브랜드 정보 정리/.test(t)
  )
    return go("179:21430");
  if (/브랜드 기본 정보|기본 정보 보기/.test(t)) return go("179:21352");
  if (screen === "299:23645" && t === "수정") return go("179:21352");
  if (/프로젝트 홈/.test(t)) return go("179:21576");
  if (/브랜드 설정/.test(name)) return go("299:23645");
  if (/일정 열기/.test(t)) return go("184:15681");
  if (/문서 선택/.test(t)) return go("179:27446");
  if (/계정 보기/.test(t)) return go("299:23402");

  if (/참고 제품/.test(t)) return go("179:21890");
  if (/참고 자료.*보기/.test(t)) return go("179:22910");
  if (/연결된 문서 보기/.test(t)) return go("179:28124");
  if (/칠보 팔찌.*사업계획서/.test(t)) return go("179:28343");
  if (/칠보 팔찌.*상세페이지/.test(t)) return go("179:28124");
  if (/나가기/.test(t))
    return go(/BR-02/.test(title) ? "1240:128081" : "179:21632");
  if (/이미지 추가|사진 추가/.test(t)) return go("375:24503");

  if (/Terms agreement/.test(name)) return state("terms", "true");
  if (/가입하고 이메일 인증/.test(t)) return go("184:15598");
  if (/전체 상태/.test(t)) return state("statusFilter", "전체");
  if (/AX \/ BUTTON \/ FILTER|Payment status choices/.test(name))
    return state(name);
  if (/상세 사진/.test(name)) return go("334:24889");
  if (t === "프로젝트 일정") return go("184:15681");

  if (/setting:시작 화면/.test(name)) return go("1269:76016");
  if (/setting:알림함/.test(name)) return go("179:40006");
  if (/setting:제품과 사진/.test(name)) return go("179:21632");
  if (/setting:문서와 참고 자료/.test(name)) return go("179:27478");
  if (/setting:프로젝트별 정보/.test(name)) return go("184:15416");
  if (/setting:삭제한 일정/.test(name)) return go("184:16572");
  if (t === "재설정" || t === "로그인으로")
    return go(
      "184:15616" === screen
        ? "184:15512"
        : t === "로그인으로"
          ? "184:15512"
          : "184:15616",
    );
  if (t === "모두 읽음") return state("notificationsRead", "true");
  if (/HF \/ Compact project context/.test(name)) return go("179:21576");
  if (t === "할 일 보기") return go("184:15862");
  if (/AI에서 할 일 정리|AI 제안 이어보기/.test(t)) return go("179:22069");
  if (/확인하고 돌아가기/.test(t)) return { type: "close" };
  if (
    /원본 보기|보정|필터|자르기|세부 보정 보기|초기화/.test(t) &&
    screen === "1151:79"
  )
    return go("179:28746");
  if (name === "ROW / 칠보 팔찌 컬렉션") return go("179:21576");
  if (name === "ROW / 기존 작업 이어가기") return go("179:21680");
  if (/메모 저장/.test(t))
    return { type: "message", message: "메모를 저장했어요." };
  if (/정보 수정|변경 사항 저장/.test(t) && /PRD-10E/.test(title))
    return go("179:21890");
  if (/기본 정보 확인/.test(t)) return go("1036:48712");
  if (/선택한 제품 적용|선택한 라인업 적용/.test(t)) return go("179:28124");
  if (/편집본 적용/.test(t)) return go("179:28291");
  if (
    /보정|필터|자르기|세부 보정 보기|초기화|원본 보기/.test(t) &&
    screen === "179:28746"
  )
    return state("imageEditorMode");
  if (/제외/.test(t)) return state("excluded:" + name, "true");
  if (/확인하고 반영/.test(t)) return go("179:28530");
  if (/나중에 입력/.test(t)) return go("299:23645");
  if (/프로젝트 정보 수정/.test(t)) return go("1205:71258");
  if (/계속 수정|계속 작성/.test(t)) return go("1205:71258");
  if (/연결 제품 변경/.test(t)) return go("1240:127963");
  if (/선택한 제품 적용/.test(t) && /BR-02/.test(title))
    return go("1244:75649");
  if (
    /HIT \/ Open reference scope|GLOBAL \/ Open reference scope|Scope opener|Reference scope|Reset reference scope|참고 범위|선택 범위 변경/.test(
      b,
    )
  )
    return go("606:59");
  if (/참고 정보|기본 참고|Scope source summary/.test(b)) return go("606:43");
  if (/선택한 범위 적용/.test(t)) return go("179:22069");
  if (/Scope toggle|Reference checkbox|AI task checkbox/.test(name))
    return state(name);
  if (
    /AI history source \/ c|Conversation row|Open conversation|이 대화 이어서/.test(
      name + " " + t,
    )
  )
    return go("179:22099");
  if (/지난 대화|전체 대화 보기|대화 기록 검색/.test(t)) return go("179:22994");
  if (/대화 검색 실행|주제 선택/.test(name)) return state("conversationFilter");
  if (/더보기/.test(t)) return go("179:22952");
  if (
    /참고 자료 요약|이 답변.*참고|Source products|참고 자료 보기/.test(b) &&
    /AI|07/.test(title + " " + group)
  )
    return go("179:22910");
  if (/생성 중지/.test(t)) return go("179:22222");
  if (/다시 생성|다시 시도/.test(t) && /^AI-/.test(title))
    return go("179:22201");
  if (/요청 수정|먼저 더 이야기/.test(t)) return go("179:22044");
  if (/팔찌 소개를|이 제품의 특징|포장 메모에서/.test(t))
    return go("179:22069");
  if (/원본 보기|거래처 기록 열기/.test(t) && /^AI-/.test(title))
    return go("379:24545");
  if (/거래처 자료 추가/.test(t)) return go("179:27862");
  if (/대화로 돌아가기|대화.*복귀/.test(t)) return go("179:22069");
  if (/등록된 할 일 보기/.test(t)) return go("179:22503");
  if (/펀딩 문서 이어가기|최근 문서 이어가기/.test(t)) return go("179:28124");
  if (/선택한 할 일 등록$/.test(t)) return go("179:22477");
  if (
    /할 일 제안|할 일로 정리|할 일 등록|내용·날짜 확인/.test(t) &&
    /^AI-/.test(title)
  )
    return go("179:22417");
  if (/선택한 할 일 등록$/.test(t)) return go("179:22477");
  if (/일정에서 확인/.test(t)) return go("663:43843");
  if (/SNS 초안 준비|SNS 글 작성/.test(t)) return go("179:22547");
  if (/제품 선택으로|^제품 선택$/.test(t)) return go("179:27961");
  if (/저장된 글 보기/.test(t)) return go("179:27669");
  if (/게시할 날짜/.test(t)) return go("179:22692");
  if (/일정에 추가/.test(t) && /^AI-/.test(title)) return go("179:22750");
  if (/사진 추가·선택|선택 이미지|이미지 선택/.test(b) && /^AI-/.test(title))
    return go("179:22847");
  if (/선택한 이미지 적용/.test(t)) return go("179:22592");
  if (/이 항목 AI 도움|AI 도움/.test(t))
    return go(
      /PRD|PAI/.test(title)
        ? "192:17616"
        : /SC-|SAI/.test(title)
          ? "192:18307"
          : /AC-|AAI/.test(title)
            ? "192:18782"
            : "179:28588",
    );
  if (/제안 받기|다시 시도/.test(t) && /PAI-|SAI-|AAI-/.test(title))
    return named(title.slice(0, 3) + "-1");
  if (/선택 항목에 반영/.test(t) && /PAI-|SAI-|AAI-/.test(title))
    return named(title.slice(0, 3) + "-3");

  if (/PRD-0[6789]|PRD-10E/.test(title)) {
    if (/다음: 옵션|다음.*옵션/.test(t)) return go("179:21720");
    if (/다음: 수량|등록 전 확인/.test(t)) return go("179:21798");
    if (/등록하고 AI|등록 완료/.test(t)) return go("179:21965");
    if (/이전: 기본/.test(t)) return go("179:21680");
    if (/이전: 옵션/.test(t)) return go("179:21720");
    if (/변경 사항 저장/.test(t)) return go("179:21890");
    if (/나가기/.test(t)) return go("179:21632");
  }
  if (/AI에서 활용하기/.test(t)) return go("179:21965");
  if (/변동 이력/.test(t)) return go("179:35520");
  if (/HISTORY FILTER|HISTORY OPTION/.test(name)) return state(name);
  if (/제작 수량 기록/.test(t)) return go("179:35211");
  if (/^판매 기록$/.test(t)) return go("179:35312");
  if (/^재고 조정$/.test(t)) return go("179:35419");
  if (/제작 기록 저장/.test(t)) return go("336:2");
  if (/조정 기록 저장/.test(t)) return go("336:109");
  if (/판매 기록 저장/.test(t)) return go("179:21890");
  if (
    /제품 정보로 돌아가기|Open product information|작품 정보 보기|작품 보기|제품 정보 보기/.test(
      name + " " + t,
    )
  )
    return go("179:21890");
  if (/^제품 목록$|제품 목록으로/.test(t)) return go("179:21632");
  if (/복원/.test(t) && /PRD-/.test(title)) return go("1240:128188");
  if (/초안 휴지통으로/.test(t)) return go("1205:71351");
  if (/^휴지통으로$/.test(t)) return go("1240:128153");
  if (/등록 전 확인|이어서 입력/.test(t)) return go("179:21798");
  if (/컬러 추가/.test(t)) return go("334:24803");
  if (/크기.*추가/.test(t)) return go("334:24829");
  if (/사진 추가·순서|새 사진 추가/.test(t)) return go("375:24503");
  if (/First photo selection|^Image area$/.test(name)) return go("375:24516");
  if (/선택한 사진 적용/.test(t)) return go("179:35627");
  if (/복사/.test(t)) return { type: "message", message: "복사했어요." };
  if (/Word|PDF|텍스트\(\.md\)/.test(t) && /내려받기/.test(t))
    return {
      type: "download",
      format: /Word/.test(t) ? "word" : /PDF/.test(t) ? "pdf" : "md",
    };
  if (/미리보기·다운로드|초안 미리보기/.test(t)) return go("179:35089");
  if (/Review confirmation/.test(name))
    return state("confirmed:" + screen, t === "확인 해제" ? "false" : "true");
  if (/STORY TOC|Outline \/|Choice \/ [BF]0/.test(name)) {
    const kind =
      /DOC \/ (project|brand)/.exec(title)?.[1] ||
      (/story|STORY/.test(title + " " + name) ? "story" : "funding");
    const step = Number(t.match(/^([1-8])/)?.[1]);
    if (step) return named(`DOC / ${kind} / ${step}·8`);
  }
  if (/Review item action/.test(name))
    return go(/사업계획|project|brand/.test(title) ? "179:28343" : "179:28124");
  if (/작성 화면으로/.test(t))
    return go(/사업계획/.test(title) ? "179:28343" : "179:28124");
  if (/검토 결과|문서 검토|검토하기/.test(t))
    return go(/사업계획|project|brand/.test(title) ? "179:34595" : "179:34540");
  if (/검토 완료 후 할 일 정리|문서 작성 완료/.test(t)) return go("179:34898");
  if (
    /선택한 할 일 등록·완료|추가 없이 완료|완료로 표시/.test(t) &&
    /DOC-/.test(title)
  )
    return go("179:34960");
  if (/연결된 할 일 확인/.test(t)) return go("179:34691");
  if (/문서로 돌아가기|현재 문서 유지|변경 확인 후 문서로/.test(t))
    return go("179:28124");
  if (/문서 관리|문서 목록/.test(t)) return go("179:27446");
  if (/문서 정보 저장/.test(t)) return go("179:34472");
  if (/내용 편집|글 편집/.test(t)) return go("179:22592");
  if (/양식 다시 선택/.test(t)) return go("179:27912");
  if (/펀딩 양식 선택/.test(t)) return go("179:27961");
  if (/프로젝트 양식 선택/.test(t)) return go("179:27988");
  if (/브랜드 양식 선택/.test(t)) return go("179:28015");
  if (/STORY START/.test(name)) return go("471:46603");
  if (/Start this approach|선택한 제품으로 시작/.test(name + " " + t))
    return go("179:28124");
  if (/라인업 선택/.test(t)) return go("179:28043");
  if (/CONFIG \/|구성·제품 변경|구성 제품 추가/.test(name + " " + t))
    return go("337:25115");
  if (/리워드 추가/.test(t)) return go("334:24855");
  if (/참고 자료 목록|참고 자료 보기$/.test(t)) return go("179:27478");
  if (/자료 추가/.test(t)) return go("179:27862");
  if (
    /자료 보기|기록 보기|정보 보기/.test(t) &&
    /Reference list item/.test(name)
  )
    return go(
      /거래처/.test(t)
        ? "379:24545"
        : /기록/.test(t)
          ? "179:27817"
          : "179:27771",
    );
  if (/관리하기/.test(t) && name === "Manage document") return go("179:28124");
  if (/ROW \/ 펀딩 페이지/.test(name)) return go("179:28124");
  if (/ROW \/ 프로젝트 사업/.test(name)) return go("179:28343");
  if (/ROW \/ 브랜드 사업/.test(name)) return go("179:28463");
  if (/브랜드 전체 보기|프로젝트 관리/.test(t)) return go("184:15416");
  if (/정산 목록/.test(t)) return go("184:17134");
  if (/메모 추가/.test(t)) return go("334:24777");
  if (/HIT.*|정보 버튼|도움말/.test(name))
    return {
      type: "message",
      message: "원본 정보를 유지하며 변경 내용을 검토하고 적용할 수 있어요.",
    };
  if (
    /Close|Dismiss|CLOSE|close|닫기|취소하고 돌아가기/.test(name + " " + t) ||
    t === "취소"
  )
    return { type: "close" };
  if (
    /Choice|Filter|Toggle|Checkbox|Radio|Choose |Selectable product|Source product|Wire \/ Start|주제 선택/.test(
      name,
    )
  )
    return state(name);
  return null;
}
