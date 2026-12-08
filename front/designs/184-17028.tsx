const imgAxIconChevronDown = "/assets/b245689c-4d82-48b3-84be-47b4dc8e83c2.svg";
const imgGroup = "/assets/bac121b2-b57e-4c1b-a31e-e245d66a1566.svg";
const imgAxIconHome = "/assets/2cc55069-69aa-4a4c-af41-4e66a56d8881.svg";
const imgAxIconFolderPlus = "/assets/20a34525-661f-4ea4-8618-8c8bb3833f4e.svg";
const imgAxAvatarImageDefault = "/assets/52717085-c620-4081-9d87-1b386bff1050.svg";
const imgIcon = "/assets/b19edf97-7bc3-4199-ba4b-45b6575085ba.svg";
const imgIcon1 = "/assets/93d8932e-117e-4898-aa7c-a7d1e88d081a.svg";
const imgIcon2 = "/assets/8eb910fc-fd87-481c-912c-6afa9043b5ea.svg";
const imgIcon3 = "/assets/cd7108fd-999d-443f-9ceb-9484b9bdc99a.svg";
const imgIcon4 = "/assets/4ab1325a-648e-4743-876a-13b20ca159af.svg";
const imgGroup1 = "/assets/86f8be76-f49e-48f3-bf79-ec5cabba443c.svg";
const imgGroup2 = "/assets/9a162fcf-08ca-4f0a-83b8-740b38466c56.svg";
const imgIcon5 = "/assets/01818e5d-56d5-4c82-b68f-4b060e6cde8b.svg";
const imgIcon6 = "/assets/e3057156-5257-4ce1-9e8e-1742dcc5fe1d.svg";
const imgLeadingIcon = "/assets/2f0c5a26-c5e0-4b5c-9eab-73dff10c4102.svg";
const imgLeadingIcon1 = "/assets/42a3f7c4-aaac-44da-a6d3-fcc0bb510da3.svg";
const imgLeadingIcon2 = "/assets/3b74f1b3-69cc-417b-8ed9-dba8a7886224.svg";
const imgGroup3 = "/assets/f7163e85-0ba5-4366-9e73-6188216ee79d.svg";
const imgTodayRing = "/assets/d82e3e91-5da6-42a5-9a3a-9c159ae991b8.svg";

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

export default function Sc14ScheduleTask() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] items-start relative size-full" data-node-id="184:17028" data-name="SC-14 / SCHEDULE / TASK">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="184:17029" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:17029;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I184:17029;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I184:17029;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I184:17029;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I184:17029;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I184:17029;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I184:17029;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I184:17029;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I184:17029;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17029;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I184:17029;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I184:17029;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="184:17038" data-name="Navigation / schedule">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I184:17038;182:15059" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I184:17038;182:15060">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I184:17038;182:15061">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I184:17038;182:15062">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I184:17038;182:15063" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17038;182:15064" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17038;182:15064;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17038;1372:40" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17038;1372:40;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17038;1372:40;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17038;182:15069" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17038;182:15069;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17038;182:15069;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17038;182:15074" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17038;182:15074;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17038;182:15074;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17038;182:15079" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17038;182:15079;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17038;182:15079;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17038;182:15084" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17038;182:15084;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17038;182:15084;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17038;182:15089" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I184:17038;182:15089;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I184:17038;182:15089;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I184:17038;182:15089;182:14907;44:8" style={{ maskImage: `url("${imgGroup1}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup2} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17038;182:15089;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I184:17038;182:15094" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17038;182:15095" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17038;182:15095;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17038;182:15095;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17038;182:15100" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17038;182:15100;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17038;182:15100;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] h-full items-center min-w-px overflow-clip px-[88px] py-[32px] relative" data-node-id="184:17101" data-name="Workspace">
        <div className="content-stretch flex flex-col gap-[24px] h-[957px] items-start overflow-clip relative shrink-0 w-[1440px]" data-node-id="518:43933" data-name="Schedule content / fixed view navigation">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-[1440px]" data-node-id="518:43934" data-name="AX / HF / Schedule page heading">
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I518:43934;518:43370">
              프로젝트 일정
            </p>
            <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I518:43934;518:43371">
              칠보 팔찌 컬렉션의 할 일을 날짜별로 확인해요.
            </p>
          </div>
          <div className="content-stretch cursor-pointer flex h-[44px] items-center justify-between overflow-clip relative shrink-0 w-[1440px]" data-node-id="518:43937" data-name="Schedule toolbar / fixed view navigation">
            <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-start overflow-clip relative shrink-0 w-[280px]" data-node-id="518:43938" data-name="Schedule view tabs / fixed left">
              <div className="bg-[var(--ax-button-fg-accent,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[88px]" data-node-id="518:43939" data-name="Schedule view / 월간">
                <div className="relative shrink-0 size-[16px]" data-node-id="I518:43939;215:1168" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-bg-surface,white)] whitespace-nowrap" data-node-id="I518:43939;215:1172">
                  월간
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[88px]" data-node-id="518:43955" data-name="Schedule view / 주간">
                <div className="relative shrink-0 size-[16px]" data-node-id="I518:43955;215:1168" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I518:43955;215:1172">
                  주간
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[88px]" data-node-id="518:43971" data-name="Schedule view / 목록">
                <div className="relative shrink-0 size-[20px]" data-node-id="I518:43971;215:1228" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I518:43971;215:1232">
                  목록
                </p>
              </div>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex h-[44px] items-center overflow-clip p-[var(--ax-space-4,4px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[408px]" data-node-id="891:47279" data-name="Schedule scope filters">
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[34px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[132.667px]" data-node-id="891:47280" data-name="ACTION / 날짜 미정">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I891:47280;215:1232">
                  날짜 미정
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[34px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[132.667px]" data-node-id="891:47281" data-name="ACTION / 브랜드 공통">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I891:47281;215:1232">
                  브랜드 공통
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[34px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[132.667px]" data-node-id="891:47282" data-name="ACTION / 삭제한 일정">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I891:47282;215:1232">
                  삭제한 일정
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--ax-space-24,24px)] h-[804px] items-start overflow-clip relative shrink-0 w-[1440px]" data-node-id="449:24423" data-name="Persistent calendar and task workspace">
            <div className="content-stretch flex flex-col h-[804px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="449:24424" data-name="Persistent calendar slot">
              <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[804px] items-start relative shrink-0 w-[1008px]" data-node-id="454:31722" data-name="Persistent calendar">
                <div className="content-stretch flex h-[36px] items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I454:31722;891:47002" data-name="Month navigation / Shared">
                  <div className="content-stretch flex items-start overflow-clip relative shrink-0 size-[36px]" data-node-id="I454:31722;891:47003" data-name="Previous month">
                    <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[36px]" data-node-id="I454:31722;891:47051" data-name="Previous / 2026-12">
                      <AxIconChevronLeft className="overflow-clip relative shrink-0 size-[20px]" />
                    </button>
                  </div>
                  <div className="content-stretch cursor-pointer flex h-[36px] items-center justify-center overflow-clip relative shrink-0 w-[936px]" data-node-id="I454:31722;891:47064" data-name="Centered year and month">
                    <button className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I454:31722;891:47065" data-name="Choose year and month">
                      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47066">
                        2026년 12월
                      </p>
                      <AxIconChevronDown className="relative shrink-0 size-[20px]" />
                    </button>
                    <button className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-small,32px)] items-center justify-center left-[564.5px] px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-[2px]" data-node-id="I454:31722;891:47068" data-name="Today">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47068;215:1172">
                        오늘
                      </p>
                    </button>
                  </div>
                  <div className="content-stretch flex items-start overflow-clip relative shrink-0 size-[36px]" data-node-id="I454:31722;891:47069" data-name="Next month">
                    <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[36px]" data-node-id="I454:31722;891:47117" data-name="Next / 2026-12">
                      <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I454:31722;891:47117;435:24888" data-name="Direction">
                        <div className="absolute bottom-1/4 flex items-center justify-center left-[37.5%] right-[37.5%] top-1/4" data-node-id="I454:31722;891:47117;435:24888;44:90" style={{ containerType: "size" }}>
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
                <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I454:31722;891:47130" data-name="Dynamic month / 144">
                  <div className="content-stretch flex h-[32px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I454:31722;891:47131" data-name="Weekdays">
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="화" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="수" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="목" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="금" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="토" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="일" />
                  </div>
                  <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I454:31722;891:47139" data-name="Week / 0">
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47140" data-name="Square / 0" />
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47142" data-name="Square / 1">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47143" data-name="Date slot / 1">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47143;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47143;451:24388">
                            1
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47144" data-name="Square / 2">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47145" data-name="Date slot / 2">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47145;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47145;451:24388">
                            2
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47146" data-name="Square / 3">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47147" data-name="Date slot / 3">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47147;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47147;451:24388">
                            3
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47148" data-name="Square / 4">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47149" data-name="Date slot / 4">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47149;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47149;451:24388">
                            4
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47150" data-name="Square / 5">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47151" data-name="Date slot / 5">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47151;451:24386" data-name="Date number">
                          <div className="absolute left-0 size-[24px] top-0" data-node-id="I454:31722;891:47151;451:24387" data-name="Today ring">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTodayRing} />
                          </div>
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47151;451:24388">
                            5
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47152" data-name="Square / 6">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47153" data-name="Date slot / 6">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47153;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47153;451:24388">
                            6
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I454:31722;891:47154" data-name="Week / 1">
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47155" data-name="Square / 7">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47156" data-name="Date slot / 7">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47156;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47156;451:24388">
                            7
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47157" data-name="Square / 8">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47158" data-name="Date slot / 8">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47158;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47158;451:24388">
                            8
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47159" data-name="Square / 9">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47160" data-name="Date slot / 9">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47160;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47160;451:24388">
                            9
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47161" data-name="Square / 10">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47162" data-name="Date slot / 10">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47162;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47162;451:24388">
                            10
                          </p>
                        </div>
                        <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[120px]" data-node-id="I454:31722;891:47162;451:24389" data-name="Event chip">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[104px]" data-node-id="I454:31722;891:47162;451:24390">
                            제품 사진 촬영
                          </p>
                        </div>
                        <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-[-0.5px] size-[144px] top-[-0.5px]" data-node-id="I454:31722;891:47162;451:24391" data-name="Selected date" />
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47163" data-name="Square / 11">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47164" data-name="Date slot / 11">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47164;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47164;451:24388">
                            11
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47165" data-name="Square / 12">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47166" data-name="Date slot / 12">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47166;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47166;451:24388">
                            12
                          </p>
                        </div>
                        <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[120px]" data-node-id="I454:31722;891:47166;451:24389" data-name="Event chip">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[104px]" data-node-id="I454:31722;891:47166;451:24390">
                            포장 상태 확인
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47167" data-name="Square / 13">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47168" data-name="Date slot / 13">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47168;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47168;451:24388">
                            13
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I454:31722;891:47169" data-name="Week / 2">
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47170" data-name="Square / 14">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47171" data-name="Date slot / 14">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47171;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47171;451:24388">
                            14
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47172" data-name="Square / 15">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47173" data-name="Date slot / 15">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47173;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47173;451:24388">
                            15
                          </p>
                        </div>
                        <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[120px]" data-node-id="I454:31722;891:47173;451:24389" data-name="Event chip">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[104px]" data-node-id="I454:31722;891:47173;451:24390">
                            SNS 글 게시
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47174" data-name="Square / 16">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47175" data-name="Date slot / 16">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47175;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47175;451:24388">
                            16
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47176" data-name="Square / 17">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47177" data-name="Date slot / 17">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47177;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47177;451:24388">
                            17
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47178" data-name="Square / 18">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47179" data-name="Date slot / 18">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47179;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47179;451:24388">
                            18
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47180" data-name="Square / 19">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47181" data-name="Date slot / 19">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47181;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47181;451:24388">
                            19
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47182" data-name="Square / 20">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47183" data-name="Date slot / 20">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47183;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47183;451:24388">
                            20
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I454:31722;891:47184" data-name="Week / 3">
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47185" data-name="Square / 21">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47186" data-name="Date slot / 21">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47186;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47186;451:24388">
                            21
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47187" data-name="Square / 22">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47188" data-name="Date slot / 22">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47188;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47188;451:24388">
                            22
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47189" data-name="Square / 23">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47190" data-name="Date slot / 23">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47190;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47190;451:24388">
                            23
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47191" data-name="Square / 24">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47192" data-name="Date slot / 24">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47192;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47192;451:24388">
                            24
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47193" data-name="Square / 25">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47194" data-name="Date slot / 25">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47194;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47194;451:24388">
                            25
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47195" data-name="Square / 26">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47196" data-name="Date slot / 26">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47196;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47196;451:24388">
                            26
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47197" data-name="Square / 27">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47198" data-name="Date slot / 27">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47198;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47198;451:24388">
                            27
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I454:31722;891:47199" data-name="Week / 4">
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47200" data-name="Square / 28">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47201" data-name="Date slot / 28">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47201;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47201;451:24388">
                            28
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47202" data-name="Square / 29">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47203" data-name="Date slot / 29">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47203;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47203;451:24388">
                            29
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47204" data-name="Square / 30">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47205" data-name="Date slot / 30">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47205;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47205;451:24388">
                            30
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47206" data-name="Square / 31">
                      <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47207" data-name="Date slot / 31">
                        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I454:31722;891:47207;451:24386" data-name="Date number">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I454:31722;891:47207;451:24388">
                            31
                          </p>
                        </div>
                      </button>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47208" data-name="Square / 32" />
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47210" data-name="Square / 33" />
                    <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I454:31722;891:47212" data-name="Square / 34" />
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col h-full items-start overflow-x-clip overflow-y-auto p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[408px]" data-node-id="184:17104" data-name="Schedule detail panel">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-start min-h-px overflow-clip relative w-full" data-node-id="184:17105" data-name="Schedule panel content">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="184:17107">
                  제품 사진 촬영
                </p>
                <div className="bg-[var(--ax-border-subtle,#e4e1de)] h-px relative shrink-0 w-full" data-node-id="891:47278" data-name="Panel divider" />
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-h-px overflow-x-clip overflow-y-auto relative w-full" data-node-id="891:47277" data-name="Schedule panel body">
                  <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="184:17108" data-name="Form">
                    <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="449:24588" data-name="FIELD / 날짜">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I449:24588;449:24386">
                        날짜
                      </p>
                      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I449:24588;449:24387" data-name="Input">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I449:24588;449:24388">
                          2026.12.12
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="449:24593" data-name="FIELD / 소속">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I449:24593;449:24386">
                        소속
                      </p>
                      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I449:24593;449:24387" data-name="Input">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I449:24593;449:24388">
                          칠보 팔찌 컬렉션
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="449:24598" data-name="FIELD / 출처">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I449:24598;449:24386">
                        출처
                      </p>
                      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I449:24598;449:24387" data-name="Input">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I449:24598;449:24388">
                          직접 등록
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="449:24603" data-name="FIELD / 상태">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I449:24603;449:24386">
                        상태
                      </p>
                      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I449:24603;449:24387" data-name="Input">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I449:24603;449:24388">
                          진행 중
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="184:17125" data-name="Actions">
                  <div className="content-stretch flex gap-[12px] h-[44px] items-start relative shrink-0 w-full" data-node-id="1156:72123" data-name="Task primary actions">
                    <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="184:17126" data-name="ACTION / 완료로 표시">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I184:17126;213:1242">
                        완료로 표시
                      </p>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="184:17128" data-name="ACTION / 할 일 수정">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:17128;215:1232">
                        할 일 수정
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[12px] h-[44px] items-start relative shrink-0 w-full" data-node-id="1156:72124" data-name="Task secondary actions / quiet">
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="184:17130" data-name="ACTION / 할 일 삭제">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:17130;215:1232">
                        할 일 삭제
                      </p>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="184:17132" data-name="ACTION / 목록으로">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:17132;215:1232">
                        목록으로
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}