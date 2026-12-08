const imgAxIconChevronDown = "/assets/aaf7b73d-39d8-4626-b62b-9933ce219623.svg";
const imgGroup = "/assets/7881100c-6140-4acf-9fd3-42f329f06365.svg";
const imgAxIconHome = "/assets/3d0715a1-cb13-4212-a77d-5448bbb3c8f1.svg";
const imgAxIconFolderPlus = "/assets/c7ceb20a-6531-4713-a65a-42bd426bab84.svg";
const imgAxAvatarImageDefault = "/assets/71faaedf-cb63-45cb-99d7-ecab8bd58b1e.svg";
const imgIcon = "/assets/eb28d77d-55c6-461d-82a5-1258f943de70.svg";
const imgIcon1 = "/assets/36ade5b1-ed69-4dfe-8a1a-c58d382fed66.svg";
const imgIcon2 = "/assets/e31cade5-8082-423d-9b3b-04b538323adb.svg";
const imgIcon3 = "/assets/20c60cc3-21f1-4944-8050-aeecd87eb7ae.svg";
const imgIcon4 = "/assets/323124ca-19da-4964-a479-be3f9ceae761.svg";
const imgGroup1 = "/assets/e4ce08f3-f74e-455e-b9c4-b5ffd1716350.svg";
const imgGroup2 = "/assets/7efd4a04-8f57-43b7-a246-e124c9c255ce.svg";
const imgIcon5 = "/assets/ded05f62-cc61-4a32-991f-260d0c23a472.svg";
const imgIcon6 = "/assets/ae732b8f-4535-40e5-b7a1-89f84113fb1f.svg";
const imgLeadingIcon = "/assets/a2fe60e2-e519-4c14-ad80-09da97513911.svg";
const imgLeadingIcon1 = "/assets/922b30c0-abf8-4072-ae47-7bac771ba796.svg";
const imgLeadingIcon2 = "/assets/b47a4d04-716c-4e2b-8c1b-9b58f716e1f3.svg";
const imgGroup3 = "/assets/fed0987e-a7b4-4c6b-b56c-bbeb74864f45.svg";
const imgTodayRing = "/assets/14c9c563-5cc3-4cff-b3be-cba1a31833f4.svg";
const imgLeadingIcon3 = "/assets/f465df7b-1e5b-4dd7-9eab-e4a498abe461.svg";

type AxHfCalendarWeekdayProps = {
  className?: string;
  weekday?: string;
};

function AxHfCalendarWeekday({ className, weekday = "월" }: AxHfCalendarWeekdayProps) {
  return (
    <div className={className || "content-stretch flex h-[32px] items-center justify-center relative w-[144px]"} data-node-id="435:24885" data-name="AX / HF / Calendar weekday">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="435:24886">
        {weekday}
      </p>
    </div>
  );
}

function AxIconChevronDown({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="44:81" data-name="AX / Icon / chevron-down">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconChevronDown} />
    </div>
  );
}

function AxIconChevronLeft({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[24px]"} data-node-id="44:96" data-name="AX / Icon / chevron-left">
      <div className="absolute bottom-1/4 flex items-center justify-center left-[37.5%] right-[37.5%] top-1/4" data-node-id="44:94" style={{ containerType: "size" }}>
        <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
          <div className="relative size-full" data-name="Group">
            <div className="absolute inset-[-16.67%_-8.33%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AxIconHome({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="44:6" data-name="AX / Icon / home">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconHome} />
    </div>
  );
}

function AxIconFolderPlus({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="44:55" data-name="AX / Icon / folder-plus">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconFolderPlus} />
    </div>
  );
}

export default function Sc01Schedule() {
  return (
    <div
      className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] items-start relative size-full"
      data-node-id="184:15681"
      data-annotations="AX Studio 운영 검수 · AX-36 판정 정정
-----------------------------

  

2026.12.07 대조 결과 현재 운영 사이트와 Figma 모두 월요일 → 일요일 순서로 표시합니다. 기존의 시작 요일 불일치 지적을 취소합니다. 일요일 시작으로 변경할 개발 지시가 아닙니다."
      data-name="SC-01 / SCHEDULE"
    >
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="184:15682" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15682;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I184:15682;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I184:15682;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I184:15682;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I184:15682;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I184:15682;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I184:15682;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I184:15682;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I184:15682;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:15682;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I184:15682;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I184:15682;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="184:15691" data-name="Navigation / schedule">
        <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I184:15691;182:15059" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I184:15691;182:15060">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I184:15691;182:15061">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I184:15691;182:15062">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I184:15691;182:15063" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15691;182:15064" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:15691;182:15064;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15691;1372:40" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15691;1372:40;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:15691;1372:40;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15691;182:15069" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15691;182:15069;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:15691;182:15069;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15691;182:15074" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15691;182:15074;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:15691;182:15074;182:14910">
              문서 관리
            </p>
          </a>
          <div className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15691;182:15079" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15691;182:15079;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15691;182:15079;182:14910">
              일정 관리
            </p>
          </div>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15691;182:15084" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15691;182:15084;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:15691;182:15084;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15691;182:15089" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I184:15691;182:15089;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I184:15691;182:15089;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I184:15691;182:15089;182:14907;44:8" style={{ maskImage: `url("${imgGroup1}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup2} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:15691;182:15089;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I184:15691;182:15094" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15691;182:15095" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15691;182:15095;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:15691;182:15095;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15691;182:15100" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15691;182:15100;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:15691;182:15100;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] h-full items-center min-w-px overflow-clip relative" data-node-id="184:15754" data-name="Workspace">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-center min-h-px overflow-x-clip overflow-y-auto px-[var(--ax-space-48,48px)] py-[var(--ax-space-32,32px)] relative w-full" data-node-id="184:15757" data-name="Content scroll">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start relative shrink-0 w-[1440px]" data-node-id="437:24185" data-name="Calendar v2 / Reading column">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-[1440px]" data-node-id="437:24186" data-name="Calendar page heading">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="437:24187">
                프로젝트 일정
              </p>
              <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="437:24188">
                칠보 팔찌 컬렉션의 할 일을 날짜별로 확인해요.
              </p>
            </div>
            <div className="content-stretch flex h-[44px] items-center relative shrink-0 w-[1440px]" data-node-id="437:24189" data-name="Calendar v2 toolbar">
              <div className="content-stretch cursor-pointer flex h-[44px] items-start justify-between p-[var(--ax-space-0,0px)] relative shrink-0 w-[1440px]" data-node-id="372:24926" data-name="Calendar view and scope">
                <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-start overflow-clip relative shrink-0 w-[280px]" data-node-id="518:43375" data-name="Schedule view tabs / fixed left">
                  <div className="bg-[var(--ax-button-fg-accent,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[88px]" data-node-id="380:24546" data-name="Current view / 월간">
                    <div className="relative shrink-0 size-[16px]" data-node-id="I380:24546;215:1168" data-name="Leading icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-bg-surface,white)] whitespace-nowrap" data-node-id="I380:24546;215:1172">
                      월간
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[88px]" data-node-id="468:37296" data-name="View weekly / monthly">
                    <div className="relative shrink-0 size-[16px]" data-node-id="I468:37296;215:1168" data-name="Leading icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I468:37296;215:1172">
                      주간
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[88px]" data-node-id="184:15854" data-name="ACTION / 목록 보기">
                    <div className="relative shrink-0 size-[20px]" data-node-id="I184:15854;215:1228" data-name="Leading icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15854;215:1232">
                      목록
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex h-[44px] items-center overflow-clip p-[var(--ax-space-4,4px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[408px]" data-node-id="518:43376" data-name="Schedule scope filters">
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[34px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[132.667px]" data-node-id="184:15856" data-name="ACTION / 날짜 미정">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15856;215:1232">
                      날짜 미정
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[34px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[132.667px]" data-node-id="184:15858" data-name="ACTION / 브랜드 공통">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15858;215:1232">
                      브랜드 공통
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[34px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[132.667px]" data-node-id="184:15860" data-name="ACTION / 삭제한 일정">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15860;215:1232">
                      삭제한 일정
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--ax-space-24,24px)] h-[804px] items-start relative shrink-0 w-[1440px]" data-node-id="437:24224" data-name="Month and selected day">
              <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="518:43373" data-name="Calendar column / month">
                <div className="content-stretch flex h-[36px] items-center justify-between overflow-clip relative shrink-0 w-[1008px]" data-node-id="454:24809" data-name="Month navigation / Main">
                  <div className="content-stretch flex items-start overflow-clip relative shrink-0 size-[36px]" data-node-id="454:24814" data-name="Previous month">
                    <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[36px]" data-node-id="454:25003" data-name="Previous / 2026-12">
                      <AxIconChevronLeft className="overflow-clip relative shrink-0 size-[20px]" />
                    </button>
                  </div>
                  <div className="content-stretch cursor-pointer flex h-[36px] items-center justify-center overflow-clip relative shrink-0 w-[936px]" data-node-id="518:43374" data-name="Centered year and month">
                    <button className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip relative shrink-0" data-node-id="454:24810" data-name="Choose year and month">
                      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="454:24811">
                        2026년 12월
                      </p>
                      <AxIconChevronDown className="relative shrink-0 size-[20px]" />
                    </button>
                    <button className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-small,32px)] items-center justify-center left-[564.5px] px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-[2px]" data-node-id="454:25296" data-name="Today">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:25296;215:1172">
                        오늘
                      </p>
                    </button>
                  </div>
                  <div className="content-stretch flex items-start overflow-clip relative shrink-0 size-[36px]" data-node-id="454:25055" data-name="Next month">
                    <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[36px]" data-node-id="454:25244" data-name="Next / 2026-12">
                      <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I454:25244;435:24888" data-name="Direction">
                        <div className="absolute bottom-1/4 flex items-center justify-center left-[37.5%] right-[37.5%] top-1/4" data-node-id="I454:25244;435:24888;44:90" style={{ containerType: "size" }}>
                          <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
                            <div className="relative size-full" data-name="Group">
                              <div className="absolute inset-[-20%_-10%]">
                                <img alt="" className="block max-w-none size-full" src={imgGroup3} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="454:24385" data-name="Dynamic month / 144">
                  <div className="content-stretch flex h-[32px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="454:24386" data-name="Weekdays">
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="화" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="수" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="목" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="금" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="토" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="일" />
                  </div>
                  <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="454:24401" data-name="Week / 0">
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24402" data-name="Square / 0" />
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24410" data-name="Square / 1">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24411" data-name="Date slot / 1">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24411;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24411;451:24388">
                            1
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24418" data-name="Square / 2">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24419" data-name="Date slot / 2">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24419;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24419;451:24388">
                            2
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24426" data-name="Square / 3">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24427" data-name="Date slot / 3">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24427;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24427;451:24388">
                            3
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24434" data-name="Square / 4">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24435" data-name="Date slot / 4">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24435;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24435;451:24388">
                            4
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24442" data-name="Square / 5">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24443" data-name="Date slot / 5">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24443;451:24386" data-name="Date number">
                          <div className="absolute left-0 size-[24px] top-0" data-node-id="I454:24443;451:24387" data-name="Today ring">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTodayRing} />
                          </div>
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24443;451:24388">
                            5
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24450" data-name="Square / 6">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24451" data-name="Date slot / 6">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24451;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24451;451:24388">
                            6
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="454:24458" data-name="Week / 1">
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24459" data-name="Square / 7">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24460" data-name="Date slot / 7">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24460;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24460;451:24388">
                            7
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24467" data-name="Square / 8">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24468" data-name="Date slot / 8">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24468;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24468;451:24388">
                            8
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24475" data-name="Square / 9">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24476" data-name="Date slot / 9">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24476;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24476;451:24388">
                            9
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24483" data-name="Square / 10">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24484" data-name="Date slot / 10">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24484;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24484;451:24388">
                            10
                          </p>
                        </div>
                        <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[120px]" data-node-id="I454:24484;451:24389" data-name="Event chip">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[104px]" data-node-id="I454:24484;451:24390">
                            제품 사진 촬영
                          </p>
                        </div>
                        <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-[-0.5px] size-[144px] top-[-0.5px]" data-node-id="I454:24484;451:24391" data-name="Selected date" />
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24491" data-name="Square / 11">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24492" data-name="Date slot / 11">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24492;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24492;451:24388">
                            11
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24499" data-name="Square / 12">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24500" data-name="Date slot / 12">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24500;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24500;451:24388">
                            12
                          </p>
                        </div>
                        <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[120px]" data-node-id="I454:24500;451:24389" data-name="Event chip">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[104px]" data-node-id="I454:24500;451:24390">
                            포장 상태 확인
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24507" data-name="Square / 13">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24508" data-name="Date slot / 13">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24508;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24508;451:24388">
                            13
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="454:24515" data-name="Week / 2">
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24516" data-name="Square / 14">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24517" data-name="Date slot / 14">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24517;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24517;451:24388">
                            14
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24524" data-name="Square / 15">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24525" data-name="Date slot / 15">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24525;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24525;451:24388">
                            15
                          </p>
                        </div>
                        <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[120px]" data-node-id="I454:24525;451:24389" data-name="Event chip">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[104px]" data-node-id="I454:24525;451:24390">
                            SNS 글 게시
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24532" data-name="Square / 16">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24533" data-name="Date slot / 16">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24533;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24533;451:24388">
                            16
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24540" data-name="Square / 17">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24541" data-name="Date slot / 17">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24541;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24541;451:24388">
                            17
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24548" data-name="Square / 18">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24549" data-name="Date slot / 18">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24549;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24549;451:24388">
                            18
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24556" data-name="Square / 19">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24557" data-name="Date slot / 19">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24557;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24557;451:24388">
                            19
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24564" data-name="Square / 20">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24565" data-name="Date slot / 20">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24565;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24565;451:24388">
                            20
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="454:24572" data-name="Week / 3">
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24573" data-name="Square / 21">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24574" data-name="Date slot / 21">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24574;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24574;451:24388">
                            21
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24581" data-name="Square / 22">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24582" data-name="Date slot / 22">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24582;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24582;451:24388">
                            22
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24589" data-name="Square / 23">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24590" data-name="Date slot / 23">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24590;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24590;451:24388">
                            23
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24597" data-name="Square / 24">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24598" data-name="Date slot / 24">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24598;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24598;451:24388">
                            24
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24605" data-name="Square / 25">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24606" data-name="Date slot / 25">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24606;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24606;451:24388">
                            25
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24613" data-name="Square / 26">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24614" data-name="Date slot / 26">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24614;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24614;451:24388">
                            26
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24621" data-name="Square / 27">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24622" data-name="Date slot / 27">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24622;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24622;451:24388">
                            27
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="454:24629" data-name="Week / 4">
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24630" data-name="Square / 28">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24631" data-name="Date slot / 28">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24631;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24631;451:24388">
                            28
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24638" data-name="Square / 29">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24639" data-name="Date slot / 29">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24639;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24639;451:24388">
                            29
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24646" data-name="Square / 30">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24647" data-name="Date slot / 30">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24647;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24647;451:24388">
                            30
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24654" data-name="Square / 31">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="454:24655" data-name="Date slot / 31">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:24655;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:24655;451:24388">
                            31
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24662" data-name="Square / 32" />
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24670" data-name="Square / 33" />
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="454:24678" data-name="Square / 34" />
                  </div>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-full items-end overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[408px]" data-node-id="437:25044" data-name="Selected day panel">
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 w-[360px] whitespace-nowrap" data-node-id="437:25045" data-name="Selected day heading">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="437:25046">
                    2026년 12월 10일 목요일
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="437:25047">
                    할 일 1개
                  </p>
                </div>
                <div className="bg-[var(--ax-border-subtle,#e4e1de)] h-px relative shrink-0 w-[360px]" data-node-id="437:25048" data-name="Panel divider" />
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-h-px overflow-x-clip overflow-y-auto relative w-[360px]" data-node-id="437:25049" data-name="Selected day task list">
                  <div className="[word-break:break-word] bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start not-italic p-[var(--ax-space-16,16px)] relative shrink-0 w-[360px]" data-node-id="437:25050" data-name="Task / photo">
                    <p className="font-['Pretendard:Bold'] leading-[1.5] relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[328px]" data-node-id="I437:25050;435:24892">
                      제품 사진 촬영
                    </p>
                    <p className="font-['Pretendard:Regular'] leading-[1.5] relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="I437:25050;435:24893">
                      진행 전
                    </p>
                    <div className="font-['Pretendard:Regular'] leading-[0] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[328px]" data-node-id="I437:25050;435:24894">
                      <p className="leading-[1.5] mb-0">칠보 팔찌 컬렉션</p>
                      <p className="leading-[1.5]">대표 사진과 상세 사진을 촬영해요.</p>
                    </div>
                  </div>
                </div>
                <button className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="184:15852" data-name="Add task on selected date">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I184:15852;213:1238" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I184:15852;213:1242">
                    이 날짜에 할 일 추가
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}