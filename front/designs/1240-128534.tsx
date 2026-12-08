const imgAxIconChevronDown = "/assets/40a8e4cb-11ce-457e-acf5-ad099c62b3ed.svg";
const imgGroup = "/assets/1437c8be-0717-4732-9426-31fa897401ec.svg";
const imgAxIconHome = "/assets/e34cfa93-3f8e-4e37-a794-a29bfdd4aadb.svg";
const imgAxIconFolderPlus = "/assets/e354486f-2715-40b5-8820-73abf122d54f.svg";
const imgAxAvatarImageDefault = "/assets/f5cf36ac-e655-4953-85d9-4d43a4400259.svg";
const imgIcon = "/assets/4c60dff7-6663-41d2-b2f1-a42cd94ad542.svg";
const imgIcon1 = "/assets/54a17e42-0a5e-4648-a163-fc30995e585f.svg";
const imgIcon2 = "/assets/8def66a0-8788-4e21-a1cb-a7b1a9edf8e5.svg";
const imgIcon3 = "/assets/2725487f-b9c9-4e71-8432-c3bc81cb2c08.svg";
const imgIcon4 = "/assets/00758c54-33c0-4bb3-9bdb-5b086177e139.svg";
const imgGroup1 = "/assets/d7b660ef-a585-4461-87da-f80e3404efdf.svg";
const imgGroup2 = "/assets/d6b0732a-9d3d-42b8-af93-dd5787deda3c.svg";
const imgIcon5 = "/assets/13bbea46-3427-4a43-89c7-57cf51e4d2c7.svg";
const imgIcon6 = "/assets/24954a10-7941-4820-82c3-fba94065c9e9.svg";
const imgLeadingIcon = "/assets/a485afda-6e43-44d0-a213-4ddb29232dc1.svg";
const imgLeadingIcon1 = "/assets/8144e5f8-0510-4821-8696-dd3207c05fa1.svg";
const imgLeadingIcon2 = "/assets/b13bd75a-dc08-422f-bb62-2735e5cff806.svg";
const imgGroup3 = "/assets/2cb2b8cb-9505-4059-8183-7fce691d22f5.svg";
const imgLeadingIcon3 = "/assets/fa9e39a7-baab-4a5f-bb84-4510dcf60fe1.svg";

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

export default function Sc15F() {
  return (
    <div
      className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full"
      data-node-id="1240:128534"
      data-annotations="AX Studio 운영 검수 · 2026.12.07
----------------------------

  

### AX-37 · P2 · 구현 수정 기준

주간·목록 보기에서도 이전 달·다음 달로 읽힘

  

기준: 실제로 이동하는 기간과 버튼 이름이 일치해야 한다.

  

수정: 보기 종류별로 이전 주·다음 주·이전 달·다음 달을 분기하고 표시 기간도 명확히 보여준다.

  

완료 확인: 보조 기술이 읽는 이름과 실제 이동 기간이 일치한다.

  

재현 경로
-----

  

****AX-37 재현**** · /schedule

일정 → 주간 → 화살표 접근성 이름 확인."
      data-name="SC-15F / 이전 주 버튼 포커스"
    >
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1240:128535" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128535;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1240:128535;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1240:128535;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1240:128535;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1240:128535;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1240:128535;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1240:128535;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1240:128535;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I1240:128535;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128535;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I1240:128535;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I1240:128535;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1240:128536" data-name="Navigation / schedule">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1240:128536;182:15059" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1240:128536;182:15060">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1240:128536;182:15061">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1240:128536;182:15062">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1240:128536;182:15063" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128536;182:15064" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128536;182:15064;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128536;1372:40" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128536;1372:40;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128536;1372:40;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128536;182:15069" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128536;182:15069;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128536;182:15069;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128536;182:15074" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128536;182:15074;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128536;182:15074;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128536;182:15079" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128536;182:15079;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128536;182:15079;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128536;182:15084" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128536;182:15084;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128536;182:15084;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128536;182:15089" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1240:128536;182:15089;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I1240:128536;182:15089;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1240:128536;182:15089;182:14907;44:8" style={{ maskImage: `url("${imgGroup1}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup2} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128536;182:15089;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1240:128536;182:15094" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128536;182:15095" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128536;182:15095;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128536;182:15095;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128536;182:15100" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128536;182:15100;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128536;182:15100;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-32,32px)] relative shrink-0 w-[1616px]" data-node-id="1240:128537" data-name="Workspace">
        <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[962px] items-start overflow-clip relative shrink-0 w-[1440px]" data-node-id="1240:128538" data-name="Weekly content">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-[1440px]" data-node-id="1240:128539" data-name="Weekly page heading">
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="1240:128540">
              프로젝트 일정
            </p>
            <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="1240:128541">
              칠보 팔찌 컬렉션의 할 일을 날짜별로 확인해요.
            </p>
          </div>
          <div className="content-stretch cursor-pointer flex h-[44px] items-center justify-between overflow-clip relative shrink-0 w-[1440px]" data-node-id="1240:128542" data-name="Weekly toolbar">
            <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-start overflow-clip relative shrink-0 w-[280px]" data-node-id="1240:128543" data-name="Schedule view tabs / Weekly">
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[88px]" data-node-id="1240:128544" data-name="Weekly view / month">
                <div className="relative shrink-0 size-[20px]" data-node-id="I1240:128544;215:1228" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128544;215:1232">
                  월간
                </p>
              </div>
              <div className="bg-[var(--ax-button-fg-accent,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[88px]" data-node-id="1240:128545" data-name="Current view / 주간">
                <div className="relative shrink-0 size-[16px]" data-node-id="I1240:128545;215:1168" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-bg-surface,white)] whitespace-nowrap" data-node-id="I1240:128545;215:1172">
                  주간
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[88px]" data-node-id="1240:128546" data-name="Weekly view / list">
                <div className="relative shrink-0 size-[20px]" data-node-id="I1240:128546;215:1228" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128546;215:1232">
                  목록
                </p>
              </div>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex h-[44px] items-center overflow-clip p-[var(--ax-space-4,4px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[408px]" data-node-id="1240:128547" data-name="Schedule scope filters">
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[34px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[132.667px]" data-node-id="1240:128548" data-name="ACTION / 날짜 미정">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128548;215:1232">
                  날짜 미정
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[34px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[132.667px]" data-node-id="1240:128549" data-name="ACTION / 브랜드 공통">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128549;215:1232">
                  브랜드 공통
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[34px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[132.667px]" data-node-id="1240:128550" data-name="ACTION / 삭제한 일정">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128550;215:1232">
                  삭제한 일정
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--ax-space-24,24px)] h-[804px] items-start overflow-clip relative shrink-0 w-[1440px]" data-node-id="1240:128551" data-name="Week and selected day">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[804px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="1240:128552" data-name="Weekly calendar and agenda">
              <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[228px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="1240:128553" data-name="Weekly calendar header and days">
                <div className="content-stretch flex h-[36px] items-center justify-between overflow-clip relative shrink-0 w-[1008px]" data-node-id="1240:128554" data-name="Month navigation / Weekly">
                  <div className="content-stretch flex items-start overflow-clip relative shrink-0 size-[36px]" data-node-id="1240:128555" data-name="Previous month">
                    <button className="bg-[var(--ax-bg-surface,white)] border-2 border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[36px]" data-node-id="1240:128603" data-annotations="aria-label=이전 주. 7일 이전으로 이동." data-name="Button / 이전 주">
                      <AxIconChevronLeft className="overflow-clip relative shrink-0 size-[20px]" />
                    </button>
                  </div>
                  <div className="content-stretch cursor-pointer flex h-[36px] items-center justify-center overflow-clip relative shrink-0 w-[936px]" data-node-id="1240:128616" data-name="Centered year and month">
                    <button className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip relative shrink-0" data-node-id="1240:128617" data-name="WEEK DATE PICKER OPEN">
                      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="1240:128618">
                        2026년 12월
                      </p>
                      <AxIconChevronDown className="relative shrink-0 size-[20px]" />
                    </button>
                    <button className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-small,32px)] items-center justify-center left-[564.5px] px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-[2px]" data-node-id="1240:128620" data-name="Today">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128620;215:1172">
                        오늘
                      </p>
                    </button>
                  </div>
                  <div className="content-stretch flex items-start overflow-clip relative shrink-0 size-[36px]" data-node-id="1240:128621" data-name="Next month">
                    <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[36px]" data-node-id="1240:128669" data-annotations="aria-label=다음 주. 7일 이후로 이동." data-name="Button / 다음 주">
                      <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I1240:128669;435:24888" data-name="Direction">
                        <div className="absolute bottom-1/4 flex items-center justify-center left-[37.5%] right-[37.5%] top-1/4" data-node-id="I1240:128669;435:24888;44:90" style={{ containerType: "size" }}>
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
                <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col h-[176px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="1240:128682" data-name="Selected week / seven square days">
                  <div className="content-stretch flex h-[32px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="1240:128683" data-name="Weekly weekdays">
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="화" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="수" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="목" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="금" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="토" />
                    <AxHfCalendarWeekday className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[144px]" weekday="일" />
                  </div>
                  <div className="content-stretch flex flex-col h-[144px] items-start overflow-clip relative shrink-0 w-[1008px]" data-node-id="1240:128691" data-name="Active selected week row">
                    <div className="content-stretch flex h-[144px] items-start relative shrink-0 w-[1008px]" data-node-id="1240:128702" data-name="Selected week calendar / slot 10">
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43368" data-name="Square / 7">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43369" data-name="Date slot / 7">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1240:128702;543:43369;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128702;543:43369;451:24388">
                              7
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43370" data-name="Square / 8">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43371" data-name="Date slot / 8">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1240:128702;543:43371;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128702;543:43371;451:24388">
                              8
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43372" data-name="Square / 9">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43373" data-name="Date slot / 9">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1240:128702;543:43373;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128702;543:43373;451:24388">
                              9
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43374" data-name="Square / 10">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43375" data-name="Date slot / 10">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1240:128702;543:43375;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128702;543:43375;451:24388">
                              10
                            </p>
                          </div>
                          <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[120px]" data-node-id="I1240:128702;543:43375;451:24389" data-name="Event chip">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[104px]" data-node-id="I1240:128702;543:43375;451:24390">
                              제품 사진 촬영
                            </p>
                          </div>
                          <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-[-0.5px] size-[144px] top-[-0.5px]" data-node-id="I1240:128702;543:43375;451:24391" data-name="Selected date" />
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43376" data-name="Square / 11">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43377" data-name="Date slot / 11">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1240:128702;543:43377;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128702;543:43377;451:24388">
                              11
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43378" data-name="Square / 12">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43379" data-name="Date slot / 12">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1240:128702;543:43379;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128702;543:43379;451:24388">
                              12
                            </p>
                          </div>
                          <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[120px]" data-node-id="I1240:128702;543:43379;451:24389" data-name="Event chip">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[104px]" data-node-id="I1240:128702;543:43379;451:24390">
                              포장 상태 확인
                            </p>
                          </div>
                        </button>
                      </div>
                      <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43380" data-name="Square / 13">
                        <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[144px]" data-node-id="I1240:128702;543:43381" data-name="Date slot / 13">
                          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I1240:128702;543:43381;451:24386" data-name="Date number">
                            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128702;543:43381;451:24388">
                              13
                            </p>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col h-[552px] items-start overflow-x-clip overflow-y-auto relative shrink-0 w-[1008px]" data-node-id="1240:128734" data-name="Weekly agenda viewport">
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative shrink-0 w-[1008px]" data-node-id="1240:128745" data-name="Selected week / slot 10">
                  <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-[960px]" data-node-id="I1240:128745;468:33446" data-name="Week heading">
                    <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128745;468:33447">
                      2주차 일정
                    </p>
                    <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[24px] items-start overflow-clip relative shrink-0 w-[960px]" data-node-id="I1240:128745;468:33448" data-name="Week range">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1240:128745;468:33449">
                        2026년 12월 7일 월요일
                      </p>
                      <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-node-id="I1240:128745;468:45504" data-name="Range join">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1240:128745;468:33450">
                          –
                        </p>
                      </div>
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1240:128745;468:33451">
                        2026년 12월 13일 일요일
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[960px]" data-node-id="I1240:128745;468:33452" data-name="Seven days">
                    <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[96px] overflow-clip py-[var(--ax-space-12,12px)] relative shrink-0 w-[960px]" data-node-id="I1240:128745;468:33453" data-name="Day slot 7">
                      <div className="content-stretch flex h-[24px] items-start overflow-clip relative shrink-0 w-[752px]" data-node-id="I1240:128745;468:33453;468:33366" data-name="Date heading">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1240:128745;468:33453;468:33367">
                          월요일 · 앞뒤 달
                        </p>
                        <div className="absolute bg-[var(--ax-bg-surface,white)] content-stretch flex h-[24px] items-start left-0 overflow-clip top-0 w-[752px]" data-node-id="I1240:128745;468:33453;468:33368" data-name="Date surface">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128745;468:33453;468:33369">
                            2026년 12월 7일 월요일
                          </p>
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[123px]" data-node-id="I1240:128745;468:33453;468:33373">
                        등록된 할 일이 없어요.
                      </p>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[96px] overflow-clip py-[var(--ax-space-12,12px)] relative shrink-0 w-[960px]" data-node-id="I1240:128745;468:33462" data-name="Day slot 8">
                      <div className="content-stretch flex h-[24px] items-start overflow-clip relative shrink-0 w-[752px]" data-node-id="I1240:128745;468:33462;468:33366" data-name="Date heading">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1240:128745;468:33462;468:33367">
                          화요일 · 앞뒤 달
                        </p>
                        <div className="absolute bg-[var(--ax-bg-surface,white)] content-stretch flex h-[24px] items-start left-0 overflow-clip top-0 w-[752px]" data-node-id="I1240:128745;468:33462;468:33368" data-name="Date surface">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128745;468:33462;468:33369">
                            2026년 12월 8일 화요일
                          </p>
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[123px]" data-node-id="I1240:128745;468:33462;468:33373">
                        등록된 할 일이 없어요.
                      </p>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[96px] overflow-clip py-[var(--ax-space-12,12px)] relative shrink-0 w-[960px]" data-node-id="I1240:128745;468:33471" data-name="Day slot 9">
                      <div className="content-stretch flex h-[24px] items-start overflow-clip relative shrink-0 w-[752px]" data-node-id="I1240:128745;468:33471;468:33366" data-name="Date heading">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1240:128745;468:33471;468:33367">
                          수요일 · 앞뒤 달
                        </p>
                        <div className="absolute bg-[var(--ax-bg-surface,white)] content-stretch flex h-[24px] items-start left-0 overflow-clip top-0 w-[752px]" data-node-id="I1240:128745;468:33471;468:33368" data-name="Date surface">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128745;468:33471;468:33369">
                            2026년 12월 9일 수요일
                          </p>
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[123px]" data-node-id="I1240:128745;468:33471;468:33373">
                        등록된 할 일이 없어요.
                      </p>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[96px] overflow-clip py-[var(--ax-space-12,12px)] relative shrink-0 w-[960px]" data-node-id="I1240:128745;468:33480" data-name="Day slot 10">
                      <div className="content-stretch flex h-[24px] items-start overflow-clip relative shrink-0 w-[752px]" data-node-id="I1240:128745;468:33480;468:33366" data-name="Date heading">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1240:128745;468:33480;468:33367">
                          목요일 · 앞뒤 달
                        </p>
                        <div className="absolute bg-[var(--ax-bg-surface,white)] content-stretch flex h-[24px] items-start left-0 overflow-clip top-0 w-[752px]" data-node-id="I1240:128745;468:33480;468:33368" data-name="Date surface">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128745;468:33480;468:33369">
                            2026년 12월 10일 목요일
                          </p>
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-2,2px)] items-start not-italic overflow-clip relative shrink-0 text-[17px] w-[752px] whitespace-nowrap" data-node-id="I1240:128745;468:33480;468:33370" data-name="Task">
                        <p className="leading-[1.5] relative shrink-0 text-[color:var(--ax-text-primary,#222)]" data-node-id="I1240:128745;468:33480;468:33371">
                          제품 사진 촬영
                        </p>
                        <div className="leading-[0] relative shrink-0 text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1240:128745;468:33480;468:33372">
                          <p className="leading-[1.5] mb-0">칠보 팔찌 컬렉션</p>
                          <p className="leading-[1.5]">대표 사진과 상세 사진을 촬영해요.</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[96px] overflow-clip py-[var(--ax-space-12,12px)] relative shrink-0 w-[960px]" data-node-id="I1240:128745;468:33489" data-name="Day slot 11">
                      <div className="content-stretch flex h-[24px] items-start overflow-clip relative shrink-0 w-[752px]" data-node-id="I1240:128745;468:33489;468:33366" data-name="Date heading">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1240:128745;468:33489;468:33367">
                          금요일 · 앞뒤 달
                        </p>
                        <div className="absolute bg-[var(--ax-bg-surface,white)] content-stretch flex h-[24px] items-start left-0 overflow-clip top-0 w-[752px]" data-node-id="I1240:128745;468:33489;468:33368" data-name="Date surface">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128745;468:33489;468:33369">
                            2026년 12월 11일 금요일
                          </p>
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[123px]" data-node-id="I1240:128745;468:33489;468:33373">
                        등록된 할 일이 없어요.
                      </p>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[96px] overflow-clip py-[var(--ax-space-12,12px)] relative shrink-0 w-[960px]" data-node-id="I1240:128745;468:33498" data-name="Day slot 12">
                      <div className="content-stretch flex h-[24px] items-start overflow-clip relative shrink-0 w-[752px]" data-node-id="I1240:128745;468:33498;468:33366" data-name="Date heading">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1240:128745;468:33498;468:33367">
                          토요일 · 앞뒤 달
                        </p>
                        <div className="absolute bg-[var(--ax-bg-surface,white)] content-stretch flex h-[24px] items-start left-0 overflow-clip top-0 w-[752px]" data-node-id="I1240:128745;468:33498;468:33368" data-name="Date surface">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128745;468:33498;468:33369">
                            2026년 12월 12일 토요일
                          </p>
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-2,2px)] items-start not-italic overflow-clip relative shrink-0 text-[17px] w-[752px] whitespace-nowrap" data-node-id="I1240:128745;468:33498;468:33370" data-name="Task">
                        <p className="leading-[1.5] relative shrink-0 text-[color:var(--ax-text-primary,#222)]" data-node-id="I1240:128745;468:33498;468:33371">
                          포장 상태 확인
                        </p>
                        <div className="leading-[0] relative shrink-0 text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1240:128745;468:33498;468:33372">
                          <p className="leading-[1.5] mb-0">칠보 팔찌 컬렉션</p>
                          <p className="leading-[1.5]">포장 상태와 구성품을 확인해요.</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[96px] overflow-clip py-[var(--ax-space-12,12px)] relative shrink-0 w-[960px]" data-node-id="I1240:128745;468:33507" data-name="Day slot 13">
                      <div className="content-stretch flex h-[24px] items-start overflow-clip relative shrink-0 w-[752px]" data-node-id="I1240:128745;468:33507;468:33366" data-name="Date heading">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1240:128745;468:33507;468:33367">
                          일요일 · 앞뒤 달
                        </p>
                        <div className="absolute bg-[var(--ax-bg-surface,white)] content-stretch flex h-[24px] items-start left-0 overflow-clip top-0 w-[752px]" data-node-id="I1240:128745;468:33507;468:33368" data-name="Date surface">
                          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128745;468:33507;468:33369">
                            2026년 12월 13일 일요일
                          </p>
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[123px]" data-node-id="I1240:128745;468:33507;468:33373">
                        등록된 할 일이 없어요.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-full items-end overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[408px]" data-node-id="1240:128777" data-name="Selected day panel / Weekly">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 w-[360px] whitespace-nowrap" data-node-id="1240:128778" data-name="Selected day heading">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1240:128779">
                  2026년 12월 10일 목요일
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="1240:128780">
                  할 일 1개
                </p>
              </div>
              <div className="bg-[var(--ax-border-subtle,#e4e1de)] h-px relative shrink-0 w-[360px]" data-node-id="1240:128781" data-name="Panel divider" />
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-h-px overflow-x-clip overflow-y-auto relative w-[360px]" data-node-id="1240:128782" data-name="Selected day task list">
                <div className="[word-break:break-word] bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start not-italic p-[var(--ax-space-16,16px)] relative shrink-0 w-[360px]" data-node-id="1240:128784" data-name="Task / photo">
                  <p className="font-['Pretendard:Bold'] leading-[1.5] relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[328px]" data-node-id="I1240:128784;435:24892">
                    제품 사진 촬영
                  </p>
                  <p className="font-['Pretendard:Regular'] leading-[1.5] relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="I1240:128784;435:24893">
                    진행 전
                  </p>
                  <div className="font-['Pretendard:Regular'] leading-[0] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[328px]" data-node-id="I1240:128784;435:24894">
                    <p className="leading-[1.5] mb-0">칠보 팔찌 컬렉션</p>
                    <p className="leading-[1.5]">대표 사진과 상세 사진을 촬영해요.</p>
                  </div>
                </div>
              </div>
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1240:128788" data-name="Add task on selected date / Weekly">
                <div className="relative shrink-0 size-[20px]" data-node-id="I1240:128788;213:1238" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1240:128788;213:1242">
                  이 날짜에 할 일 추가
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--text\/primary,#141414)] content-stretch flex items-start left-[392px] overflow-clip px-[12px] py-[8px] rounded-[4px] top-[229px]" data-node-id="1248:138708" data-name="Tooltip / 이전 주">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--surface\/paper,white)] whitespace-nowrap" data-node-id="1248:138709">
          이전 주
        </p>
      </div>
    </div>
  );
}