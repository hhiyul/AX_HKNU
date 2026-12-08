const imgAxIconChevronDown = "/assets/5f45abb5-cdfd-4a5b-8cfc-2f0b8392c0b0.svg";
const imgGroup = "/assets/34379502-3455-4f23-b2e9-4e34bdee2afb.svg";
const imgAxIconHome = "/assets/823bf7f7-13e9-4d9e-8827-67b7f7d03a5f.svg";
const imgAxIconFolderPlus = "/assets/6e703d5c-1681-43ec-b4af-64407a2a66a7.svg";
const imgUploadedBrandImage = "/assets/7189f576-239e-4cfc-a174-b3b157d911be.png";
const imgAxAvatarImageDefault = "/assets/c94fabc2-eb50-4878-82d9-c2c525c2fb63.svg";
const imgIcon = "/assets/99a921f0-04cc-4505-9e88-2b7fb3763187.svg";
const imgIcon1 = "/assets/51a45823-3a5c-40c6-ab1e-e1f14c70b59f.svg";
const imgIcon2 = "/assets/6852e0dc-d327-43d0-a0d8-d7b885665b38.svg";
const imgIcon3 = "/assets/155b9e30-65f6-43a0-9e3b-ae67dbb3faf5.svg";
const imgIcon4 = "/assets/6b053c16-d2b0-47ed-9864-b14405d21ab5.svg";
const imgGroup1 = "/assets/95ece13e-9a57-4d5d-9767-0fb0eea790e2.svg";
const imgGroup2 = "/assets/57ab29a7-85d9-42eb-ae7f-74b9475cbd0f.svg";
const imgIcon5 = "/assets/afebe2b5-93a4-4a27-bef4-e91414c419de.svg";
const imgIcon6 = "/assets/24e3755a-55c0-41e9-9598-5124cc9a2a68.svg";
const imgLeadingIcon = "/assets/b125ac8a-74db-4008-925b-e3af969c17a8.svg";
const imgLeadingIcon1 = "/assets/eab5ec48-efdd-4827-9396-c3cc96a0f906.svg";
const imgLeadingIcon2 = "/assets/55c1fbd6-c362-42a4-b14e-06e2fd13f6be.svg";
const imgGroup3 = "/assets/7a584610-69f9-4b06-acc3-9701cebf7f00.svg";
const imgTodayRing = "/assets/b19c2a2b-ac2d-4ed5-b2d4-32010cf78b1c.svg";
const imgLeadingIcon3 = "/assets/fbe2e717-4188-4d2b-843c-67f78c3731a6.svg";

type AxHfButtonPrimaryProps = {
  className?: string;
  label?: string;
};

function AxHfButtonPrimary({ className, label = "작업 시작" }: AxHfButtonPrimaryProps) {
  return (
    <div className={className || "bg-[var(--ax-button-fg-accent,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)]"} data-node-id="182:14911" data-name="AX / HF / Button / PRIMARY">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="182:14912">
        {label}
      </p>
    </div>
  );
}

type AxHfButtonSecondaryProps = {
  className?: string;
  label?: string;
};

function AxHfButtonSecondary({ className, label = "작업 시작" }: AxHfButtonSecondaryProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)]"} data-node-id="182:14913" data-name="AX / HF / Button / SECONDARY">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,black)] whitespace-nowrap" data-node-id="182:14914">
        {label}
      </p>
    </div>
  );
}

type AxHfCalendarDateDetailsProps = {
  className?: string;
  date?: string;
  detail?: string;
  task?: string;
};

function AxHfCalendarDateDetails({ className, date = "2026년 12월 10일", detail = "칠보 팔찌 컬렉션 · 진행 중", task = "제품 사진 촬영" }: AxHfCalendarDateDetailsProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[24px] items-start p-[24px] relative rounded-[12px] w-[560px]"} data-node-id="374:24221" data-name="AX / HF / Calendar date details">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="374:24222">
        {date}
      </p>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="374:24223" data-name="Date tasks">
        <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="374:24224">
          {task}
        </p>
        <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="374:24225">
          {detail}
        </p>
      </div>
      <div className="content-stretch flex gap-[12px] items-start justify-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="374:24226" data-name="Actions">
        <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="닫기" />
        <AxHfButtonPrimary className="bg-[var(--ax-button-fg-accent,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="새 할 일 작성" />
      </div>
    </div>
  );
}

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

type AxHfBrandItemImageOrInitialProps = {
  className?: string;
  initial?: string;
  selected?: boolean;
  showImage?: boolean;
};

function AxHfBrandItemImageOrInitial({ className, initial = "온", selected = true, showImage = false }: AxHfBrandItemImageOrInitialProps) {
  return (
    <div className={className || "bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] size-[44px]"} data-node-id="1391:76320" data-name="AX / HF / Brand item / image or initial">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="1391:76321">
        {initial}
      </p>
      {showImage && (
        <div className="absolute left-0 rounded-[12px] size-[44px] top-0" data-node-id="1391:76322" data-name="Uploaded brand image">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgUploadedBrandImage} />
        </div>
      )}
      {selected && <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="1391:76323" data-name="Selected brand outline" />}
    </div>
  );
}

function AxHfBrandRail({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative w-[var(--ax-layout-rail-width,64px)]"} data-node-id="182:15293" data-name="AX / HF / Brand rail">
      <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="182:15294">
        AX
      </p>
      <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="1123:1449" data-name="Workspace home / 44px hit area">
        <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
      </a>
      <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="1123:1453" data-name="Profile / hover and click / 44px hit area">
        <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="300:24232" data-name="Profile / hover and click">
          <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="300:24233" data-name="Current account avatar">
            <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I300:24233;298:23388" data-name="Avatar">
              <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
              </div>
            </div>
          </div>
        </div>
      </button>
      <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="1391:76324" data-name="Brand list">
        <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
        <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="1391:76329" data-name="Add brand / 44px hit area">
          <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
      </div>
    </div>
  );
}

export default function OverlayScDate20261215Sc01() {
  return (
    <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center justify-center p-[var(--ax-space-0,0px)] relative size-full" data-node-id="374:24401" data-name="OVERLAY / 일정 상세 / SC / DATE / 2026.12.15 · SC-01 위 표시">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] h-[1080px] left-0 overflow-clip top-0 w-[1920px]" data-node-id="1130:61278" data-name="Host screen / SC-01">
        <AxHfBrandRail className="absolute bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center left-0 px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] top-0 w-[var(--ax-layout-rail-width,64px)]" />
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start left-[64px] pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] top-0 w-[var(--ax-layout-navigation-width,240px)]" data-node-id="I1130:61278;1130:52582" data-name="Navigation / schedule">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1130:61278;1130:52582;182:15059" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1130:61278;1130:52582;182:15060">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1130:61278;1130:52582;182:15061">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1130:61278;1130:52582;182:15062">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1130:61278;1130:52582;182:15063" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:61278;1130:52582;182:15064" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52582;182:15064;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:61278;1130:52582;1372:40" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52582;1372:40;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52582;1372:40;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:61278;1130:52582;182:15069" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52582;182:15069;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52582;182:15069;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:61278;1130:52582;182:15074" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52582;182:15074;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52582;182:15074;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:61278;1130:52582;182:15079" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52582;182:15079;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52582;182:15079;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:61278;1130:52582;182:15084" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52582;182:15084;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52582;182:15084;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:61278;1130:52582;182:15089" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52582;182:15089;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I1130:61278;1130:52582;182:15089;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1130:61278;1130:52582;182:15089;182:14907;44:8" style={{ maskImage: `url("${imgGroup1}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup2} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52582;182:15089;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1130:61278;1130:52582;182:15094" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:61278;1130:52582;182:15095" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52582;182:15095;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52582;182:15095;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:61278;1130:52582;182:15100" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52582;182:15100;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52582;182:15100;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center left-[304px] overflow-clip top-0 w-[1616px]" data-node-id="I1130:61278;1130:52645" data-name="Workspace">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-center min-h-px overflow-x-clip overflow-y-auto px-[var(--ax-space-48,48px)] py-[var(--ax-space-32,32px)] relative w-full" data-node-id="I1130:61278;1130:52648" data-name="Content scroll">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start relative shrink-0 w-[1440px]" data-node-id="I1130:61278;1130:52649" data-name="Calendar v2 / Reading column">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-[1440px]" data-node-id="I1130:61278;1130:52650" data-name="Calendar page heading">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:61278;1130:52651">
                  프로젝트 일정
                </p>
                <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I1130:61278;1130:52652">
                  칠보 팔찌 컬렉션의 할 일을 날짜별로 확인해요.
                </p>
              </div>
              <div className="content-stretch flex h-[44px] items-center relative shrink-0 w-[1440px]" data-node-id="I1130:61278;1130:52653" data-name="Calendar v2 toolbar">
                <div className="content-stretch cursor-pointer flex h-[44px] items-start justify-between p-[var(--ax-space-0,0px)] relative shrink-0 w-[1440px]" data-node-id="I1130:61278;1130:52654" data-name="Calendar view and scope">
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-start overflow-clip relative shrink-0 w-[280px]" data-node-id="I1130:61278;1130:52655" data-name="Schedule view tabs / fixed left">
                    <div className="bg-[var(--ax-button-fg-accent,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[88px]" data-node-id="I1130:61278;1130:52656" data-name="Current view / 월간">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I1130:61278;1130:52656;215:1168" data-name="Leading icon">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
                      </div>
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-bg-surface,white)] whitespace-nowrap" data-node-id="I1130:61278;1130:52656;215:1172">
                        월간
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[88px]" data-node-id="I1130:61278;1130:52657" data-name="View weekly / monthly">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I1130:61278;1130:52657;215:1168" data-name="Leading icon">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                      </div>
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:61278;1130:52657;215:1172">
                        주간
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[88px]" data-node-id="I1130:61278;1130:52658" data-name="ACTION / 목록 보기">
                      <div className="relative shrink-0 size-[20px]" data-node-id="I1130:61278;1130:52658;215:1228" data-name="Leading icon">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
                      </div>
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:61278;1130:52658;215:1232">
                        목록
                      </p>
                    </div>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex h-[44px] items-center overflow-clip p-[var(--ax-space-4,4px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[408px]" data-node-id="I1130:61278;1130:52659" data-name="Schedule scope filters">
                    <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[34px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[132.667px]" data-node-id="I1130:61278;1130:52660" data-name="ACTION / 날짜 미정">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:61278;1130:52660;215:1232">
                        날짜 미정
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[34px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[132.667px]" data-node-id="I1130:61278;1130:52661" data-name="ACTION / 브랜드 공통">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:61278;1130:52661;215:1232">
                        브랜드 공통
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[34px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[132.667px]" data-node-id="I1130:61278;1130:52662" data-name="ACTION / 삭제한 일정">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:61278;1130:52662;215:1232">
                        삭제한 일정
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-24,24px)] h-[804px] items-start relative shrink-0 w-[1440px]" data-node-id="I1130:61278;1130:52663" data-name="Month and selected day">
                <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I1130:61278;1130:52664" data-name="Calendar column / month">
                  <div className="content-stretch flex h-[36px] items-center justify-between overflow-clip relative shrink-0 w-[1008px]" data-node-id="I1130:61278;1130:52665" data-name="Month navigation / Main">
                    <div className="content-stretch flex items-start overflow-clip relative shrink-0 size-[36px]" data-node-id="I1130:61278;1130:52666" data-name="Previous month">
                      <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[36px]" data-node-id="I1130:61278;1130:52714" data-name="Previous / 2026-12">
                        <AxIconChevronLeft className="overflow-clip relative shrink-0 size-[20px]" />
                      </button>
                    </div>
                    <div className="content-stretch cursor-pointer flex h-[36px] items-center justify-center overflow-clip relative shrink-0 w-[936px]" data-node-id="I1130:61278;1130:52727" data-name="Centered year and month">
                      <button className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I1130:61278;1130:52728" data-name="Choose year and month">
                        <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52729">
                          2026년 12월
                        </p>
                        <AxIconChevronDown className="relative shrink-0 size-[20px]" />
                      </button>
                      <button className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-small,32px)] items-center justify-center left-[564.5px] px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-[2px]" data-node-id="I1130:61278;1130:52731" data-name="Today">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52731;215:1172">
                          오늘
                        </p>
                      </button>
                    </div>
                    <div className="content-stretch flex items-start overflow-clip relative shrink-0 size-[36px]" data-node-id="I1130:61278;1130:52732" data-name="Next month">
                      <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[36px]" data-node-id="I1130:61278;1130:52780" data-name="Next / 2026-12">
                        <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I1130:61278;1130:52780;435:24888" data-name="Direction">
                          <div className="absolute bottom-1/4 flex items-center justify-center left-[37.5%] right-[37.5%] top-1/4" data-node-id="I1130:61278;1130:52780;435:24888;44:90" style={{ containerType: "size" }}>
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
                  <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I1130:61278;1130:52793" data-name="Dynamic month / 144">
                    <div className="content-stretch flex h-[32px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I1130:61278;1130:52794" data-name="Weekdays">
                      <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" />
                      <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="화" />
                      <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="수" />
                      <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="목" />
                      <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="금" />
                      <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="토" />
                      <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="일" />
                    </div>
                    <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I1130:61278;1130:52802" data-name="Week / 0">
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52803" data-name="Square / 0" />
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52805" data-name="Square / 1">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52806" data-name="Date slot / 1">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52806;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52806;451:24388">
                              1
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52807" data-name="Square / 2">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52808" data-name="Date slot / 2">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52808;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52808;451:24388">
                              2
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52809" data-name="Square / 3">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52810" data-name="Date slot / 3">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52810;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52810;451:24388">
                              3
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52811" data-name="Square / 4">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52812" data-name="Date slot / 4">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52812;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52812;451:24388">
                              4
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52813" data-name="Square / 5">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52814" data-name="Date slot / 5">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52814;451:24386" data-name="Date number">
                            <div className="absolute left-0 size-[24px] top-0" data-node-id="I1130:61278;1130:52814;451:24387" data-name="Today ring">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTodayRing} />
                            </div>
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52814;451:24388">
                              5
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52815" data-name="Square / 6">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52816" data-name="Date slot / 6">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52816;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52816;451:24388">
                              6
                            </p>
                          </div>
                        </button>
                      </div>
                    </div>
                    <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I1130:61278;1130:52817" data-name="Week / 1">
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52818" data-name="Square / 7">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52819" data-name="Date slot / 7">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52819;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52819;451:24388">
                              7
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52820" data-name="Square / 8">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52821" data-name="Date slot / 8">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52821;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52821;451:24388">
                              8
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52822" data-name="Square / 9">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52823" data-name="Date slot / 9">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52823;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52823;451:24388">
                              9
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52824" data-name="Square / 10">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52825" data-name="Date slot / 10">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52825;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52825;451:24388">
                              10
                            </p>
                          </div>
                          <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[120px]" data-node-id="I1130:61278;1130:52825;451:24389" data-name="Event chip">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[104px]" data-node-id="I1130:61278;1130:52825;451:24390">
                              제품 사진 촬영
                            </p>
                          </div>
                          <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-[-0.5px] size-[144px] top-[-0.5px]" data-node-id="I1130:61278;1130:52825;451:24391" data-name="Selected date" />
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52826" data-name="Square / 11">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52827" data-name="Date slot / 11">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52827;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52827;451:24388">
                              11
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52828" data-name="Square / 12">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52829" data-name="Date slot / 12">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52829;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52829;451:24388">
                              12
                            </p>
                          </div>
                          <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[120px]" data-node-id="I1130:61278;1130:52829;451:24389" data-name="Event chip">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[104px]" data-node-id="I1130:61278;1130:52829;451:24390">
                              포장 상태 확인
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52830" data-name="Square / 13">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52831" data-name="Date slot / 13">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52831;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52831;451:24388">
                              13
                            </p>
                          </div>
                        </button>
                      </div>
                    </div>
                    <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I1130:61278;1130:52832" data-name="Week / 2">
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52833" data-name="Square / 14">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52834" data-name="Date slot / 14">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52834;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52834;451:24388">
                              14
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52835" data-name="Square / 15">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52836" data-name="Date slot / 15">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52836;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52836;451:24388">
                              15
                            </p>
                          </div>
                          <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[120px]" data-node-id="I1130:61278;1130:52836;451:24389" data-name="Event chip">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[104px]" data-node-id="I1130:61278;1130:52836;451:24390">
                              SNS 글 게시
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52837" data-name="Square / 16">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52838" data-name="Date slot / 16">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52838;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52838;451:24388">
                              16
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52839" data-name="Square / 17">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52840" data-name="Date slot / 17">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52840;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52840;451:24388">
                              17
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52841" data-name="Square / 18">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52842" data-name="Date slot / 18">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52842;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52842;451:24388">
                              18
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52843" data-name="Square / 19">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52844" data-name="Date slot / 19">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52844;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52844;451:24388">
                              19
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52845" data-name="Square / 20">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52846" data-name="Date slot / 20">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52846;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52846;451:24388">
                              20
                            </p>
                          </div>
                        </button>
                      </div>
                    </div>
                    <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I1130:61278;1130:52847" data-name="Week / 3">
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52848" data-name="Square / 21">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52849" data-name="Date slot / 21">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52849;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52849;451:24388">
                              21
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52850" data-name="Square / 22">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52851" data-name="Date slot / 22">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52851;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52851;451:24388">
                              22
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52852" data-name="Square / 23">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52853" data-name="Date slot / 23">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52853;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52853;451:24388">
                              23
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52854" data-name="Square / 24">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52855" data-name="Date slot / 24">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52855;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52855;451:24388">
                              24
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52856" data-name="Square / 25">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52857" data-name="Date slot / 25">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52857;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52857;451:24388">
                              25
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52858" data-name="Square / 26">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52859" data-name="Date slot / 26">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52859;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52859;451:24388">
                              26
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52860" data-name="Square / 27">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52861" data-name="Date slot / 27">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52861;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52861;451:24388">
                              27
                            </p>
                          </div>
                        </button>
                      </div>
                    </div>
                    <div className="content-stretch flex h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="I1130:61278;1130:52862" data-name="Week / 4">
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52863" data-name="Square / 28">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52864" data-name="Date slot / 28">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52864;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52864;451:24388">
                              28
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52865" data-name="Square / 29">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52866" data-name="Date slot / 29">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52866;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52866;451:24388">
                              29
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52867" data-name="Square / 30">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52868" data-name="Date slot / 30">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52868;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52868;451:24388">
                              30
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52869" data-name="Square / 31">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52870" data-name="Date slot / 31">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:61278;1130:52870;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52870;451:24388">
                              31
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52871" data-name="Square / 32" />
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52873" data-name="Square / 33" />
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1130:61278;1130:52875" data-name="Square / 34" />
                    </div>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-full items-end overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[408px]" data-node-id="I1130:61278;1130:52892" data-name="Selected day panel">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 w-[360px] whitespace-nowrap" data-node-id="I1130:61278;1130:52893" data-name="Selected day heading">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1130:61278;1130:52894">
                      2026년 12월 10일 목요일
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1130:61278;1130:52895">
                      할 일 1개
                    </p>
                  </div>
                  <div className="bg-[var(--ax-border-subtle,#e4e1de)] h-px relative shrink-0 w-[360px]" data-node-id="I1130:61278;1130:52896" data-name="Panel divider" />
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-h-px overflow-x-clip overflow-y-auto relative w-[360px]" data-node-id="I1130:61278;1130:52897" data-name="Selected day task list">
                    <div className="[word-break:break-word] bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start not-italic p-[var(--ax-space-16,16px)] relative shrink-0 w-[360px]" data-node-id="I1130:61278;1130:52899" data-name="Task / photo">
                      <p className="font-['Pretendard:Bold'] leading-[1.5] relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[328px]" data-node-id="I1130:61278;1130:52899;435:24892">
                        제품 사진 촬영
                      </p>
                      <p className="font-['Pretendard:Regular'] leading-[1.5] relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="I1130:61278;1130:52899;435:24893">
                        진행 전
                      </p>
                      <div className="font-['Pretendard:Regular'] leading-[0] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[328px]" data-node-id="I1130:61278;1130:52899;435:24894">
                        <p className="leading-[1.5] mb-0">칠보 팔찌 컬렉션</p>
                        <p className="leading-[1.5]">대표 사진과 상세 사진을 촬영해요.</p>
                      </div>
                    </div>
                  </div>
                  <button className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1130:61278;1130:52903" data-name="Add task on selected date">
                    <div className="relative shrink-0 size-[20px]" data-node-id="I1130:61278;1130:52903;213:1238" data-name="Leading icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I1130:61278;1130:52903;213:1242">
                      이 날짜에 할 일 추가
                    </p>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button className="absolute bg-[rgba(0,0,0,0.4)] block cursor-pointer h-[1080px] left-0 top-0 w-[1920px]" data-node-id="374:24402" data-name="Dismiss backdrop" />
      <AxHfCalendarDateDetails
        className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[24px] items-start p-[24px] relative rounded-[12px] shrink-0 w-[560px]"
        date="2026년 12월 15일"
        detail="SNS 문서 연결 · 예정
준비한 사진과 소개글을 확인한 뒤 게시해요."
        task="SNS 글 게시"
      />
    </div>
  );
}