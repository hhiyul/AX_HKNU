const imgAxIconHome = "/assets/ea6c127e-d729-432f-9de4-668bb3177422.svg";
const imgAxIconFolderPlus = "/assets/5b1f5567-a13e-4b72-a093-8585afaf33fc.svg";
const imgAxAvatarImageDefault = "/assets/9f35ee2e-04ab-4e88-9bec-57bcf945558b.svg";
const imgIcon = "/assets/7df23335-7b7c-4ab5-bf70-bf31fb08bf61.svg";
const imgIcon1 = "/assets/61527d86-1d2e-4be5-aee1-b88cde537885.svg";
const imgIcon2 = "/assets/e4595928-772d-4f7a-9eb4-75be6211d57b.svg";
const imgIcon3 = "/assets/329b34da-3e87-401e-bbd9-f4fb59dca5ec.svg";
const imgIcon4 = "/assets/ce305688-28c8-4a92-9af2-aade45e5dcde.svg";
const imgGroup = "/assets/a3e06755-e93c-470d-a52e-a00b58031b17.svg";
const imgGroup1 = "/assets/b247d42b-8e36-4929-81b4-02b3c3e5860f.svg";
const imgIcon5 = "/assets/f191e172-d743-4b8b-acdf-9c0409066cda.svg";
const imgIcon6 = "/assets/9b6eae9e-3503-4ece-94c8-52840c7d4283.svg";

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

export default function Br03E() {
  return (
    <div
      className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full"
      data-node-id="1036:49470"
      data-annotations="AX Studio 운영 검수 · 2026.12.07
----------------------------

  

### AX-02 · P1 · 구현 수정 기준

추가 정보 4단계가 하나의 긴 폼으로 합쳐짐

  

기준: 이야기와 고객 / 말투와 표현 / 로고와 이미지 / 채널과 문의를 나누고 마지막에 브랜드 정보를 확인한다.

  

수정: BR-03~BR-03E의 단계 구조와 하단 행동을 연결한다.

  

완료 확인: 4개 단계와 최종 확인에서 이전 입력을 유지하고 필요한 항목만 수정할 수 있다.

  

재현 경로
-----

  

****AX-02 재현**** · /brand/extra

브랜드 기본 정보 → 작업 이야기·표현 기준 더하기."
      data-name="BR-03E / 브랜드 정보 확인"
    >
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1036:49471" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:49471;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1036:49471;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1036:49471;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1036:49471;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1036:49471;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1036:49471;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1036:49471;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1036:49471;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I1036:49471;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49471;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I1036:49471;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I1036:49471;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1036:49487" data-name="Navigation / brand">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1036:49487;182:15200" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1036:49487;182:15201">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1036:49487;182:15202">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1036:49487;182:15203">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1036:49487;182:15204" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49487;182:15205" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49487;182:15205;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49487;1372:55" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49487;1372:55;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49487;1372:55;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49487;182:15210" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49487;182:15210;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49487;182:15210;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49487;182:15215" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49487;182:15215;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49487;182:15215;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49487;182:15220" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49487;182:15220;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49487;182:15220;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49487;182:15225" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49487;182:15225;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49487;182:15225;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49487;182:15230" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1036:49487;182:15230;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I1036:49487;182:15230;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1036:49487;182:15230;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49487;182:15230;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1036:49487;182:15235" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49487;182:15236" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49487;182:15236;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49487;182:15236;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49487;182:15241" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49487;182:15241;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49487;182:15241;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col h-[1080px] items-start relative shrink-0 w-[1616px]" data-node-id="1036:49550" data-name="Workspace / Brand setup">
        <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] content-stretch flex font-['Pretendard:Regular'] h-[64px] items-center justify-between leading-[1.5] not-italic overflow-clip px-[48px] relative shrink-0 text-[17px] w-[1616px] whitespace-nowrap" data-node-id="I1036:49550;1034:48502" data-name="Application header">
          <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)]" data-node-id="I1036:49550;1034:48503">
            브랜드 정보
          </p>
          <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1036:49550;1034:48504">
            브랜드 공통
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] h-[920px] items-start overflow-clip px-[268px] py-[40px] relative shrink-0 w-[1616px]" data-node-id="I1036:49550;1034:48505" data-name="Step content">
          <div className="content-stretch flex flex-col gap-[16px] h-[88px] items-start pb-[8px] relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48506" data-name="Progress">
            <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] h-[24px] items-center justify-between leading-[1.5] not-italic overflow-clip relative shrink-0 text-[17px] w-[1080px] whitespace-nowrap" data-node-id="I1036:49550;1034:48506;1034:48491" data-name="Progress status">
              <p className="relative shrink-0 text-[color:var(--ax-button-fg-accent,#461c18)]" data-node-id="I1036:49550;1034:48506;1034:48492">
                추가 정보 완료
              </p>
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1036:49550;1034:48506;1034:48493">
                완료
              </p>
            </div>
            <div className="bg-[var(--ax-color-gray-150,#ebebeb)] h-[4px] overflow-clip relative rounded-[2px] shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48506;1034:48494" data-name="Progress track">
              <div className="absolute bg-[var(--ax-button-fg-accent,#461c18)] h-[4px] left-0 rounded-[2px] top-0 w-[1080px]" data-node-id="I1036:49550;1034:48506;1034:48495" data-name="Progress fill" />
            </div>
            <div className="[word-break:break-word] content-stretch cursor-pointer flex font-['Pretendard:Regular'] h-[20px] items-start leading-[0] not-italic overflow-clip relative shrink-0 text-[17px] text-[color:var(--ax-button-fg-accent,#461c18)] w-[1080px]" data-node-id="I1036:49550;1034:48506;1034:48496" data-name="Step labels">
              <a className="block relative shrink-0 w-[270px]" data-node-id="I1036:49550;1034:48506;1034:48497">
                <p className="leading-[1.5]">1. 이야기와 고객</p>
              </a>
              <a className="block relative shrink-0 w-[270px]" data-node-id="I1036:49550;1034:48506;1034:48498">
                <p className="leading-[1.5]">2. 말투와 표현</p>
              </a>
              <a className="block relative shrink-0 w-[270px]" data-node-id="I1036:49550;1034:48506;1034:48499">
                <p className="leading-[1.5]">3. 로고와 이미지</p>
              </a>
              <a className="block relative shrink-0 w-[270px]" data-node-id="I1036:49550;1034:48506;1034:48500">
                <p className="leading-[1.5]">4. 채널과 문의</p>
              </a>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] h-[88px] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48515" data-name="Step heading">
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:49550;1034:48516">
              브랜드 정보를 확인해 주세요.
            </p>
            <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[19px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I1036:49550;1034:48517">
              입력한 정보는 프로젝트에서 공통으로 참고해요. 내용을 확인하고 다음으로 이어가세요.
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48518" data-name="Step form">
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[4px] items-start min-h-[88px] pb-[12px] relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48518;1036:48473" data-name="Summary / 0">
              <div className="content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48518;1036:48473;1036:48447" data-name="Row label">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1036:49550;1034:48518;1036:48473;1036:48448">
                  브랜드와 작업 분야
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full" data-node-id="I1036:49550;1034:48518;1036:48473;1092:109242">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1036:49550;1034:48518;1036:48473;1036:48450">
                  온결 공방 · 장신구
                </p>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[4px] shrink-0 w-[80px]" data-node-id="I1036:49550;1034:48518;1036:48473;1058:49266" data-name="Edit button">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49550;1034:48518;1036:48473;1058:49266;215:1397">
                    수정
                  </p>
                </a>
              </div>
            </div>
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[4px] items-start min-h-[88px] pb-[12px] relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48518;1036:48478" data-name="Summary / 1">
              <div className="content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48518;1036:48478;1036:48447" data-name="Row label">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1036:49550;1034:48518;1036:48478;1036:48448">
                  브랜드 소개
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full" data-node-id="I1036:49550;1034:48518;1036:48478;1092:109242">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1036:49550;1034:48518;1036:48478;1036:48450">
                  직접 만든 칠보 장신구로 일상에 작은 색을 더하는 공방입니다.
                </p>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[4px] shrink-0 w-[80px]" data-node-id="I1036:49550;1034:48518;1036:48478;1058:49266" data-name="Edit button">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49550;1034:48518;1036:48478;1058:49266;215:1397">
                    수정
                  </p>
                </a>
              </div>
            </div>
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[4px] items-start min-h-[88px] pb-[12px] relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48518;1036:48483" data-name="Summary / 2">
              <div className="content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48518;1036:48483;1036:48447" data-name="Row label">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1036:49550;1034:48518;1036:48483;1036:48448">
                  이야기와 고객
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full" data-node-id="I1036:49550;1034:48518;1036:48483;1092:109242">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1036:49550;1034:48518;1036:48483;1036:48450">
                  칠보로 오래 쓸 물건을 만드는 일 · 자신의 취향을 표현하는 장신구를 찾는 사람
                </p>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[4px] shrink-0 w-[80px]" data-node-id="I1036:49550;1034:48518;1036:48483;1058:49266" data-name="Edit button">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49550;1034:48518;1036:48483;1058:49266;215:1397">
                    수정
                  </p>
                </a>
              </div>
            </div>
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[4px] items-start min-h-[88px] pb-[12px] relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48518;1036:48488" data-name="Summary / 3">
              <div className="content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48518;1036:48488;1036:48447" data-name="Row label">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1036:49550;1034:48518;1036:48488;1036:48448">
                  말투와 표현
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full" data-node-id="I1036:49550;1034:48518;1036:48488;1092:109242">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1036:49550;1034:48518;1036:48488;1036:48450">
                  담백한 · 따뜻한 / 과장된 최상급 표현은 피하기
                </p>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[4px] shrink-0 w-[80px]" data-node-id="I1036:49550;1034:48518;1036:48488;1058:49266" data-name="Edit button">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49550;1034:48518;1036:48488;1058:49266;215:1397">
                    수정
                  </p>
                </a>
              </div>
            </div>
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[4px] items-start min-h-[88px] pb-[12px] relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48518;1036:48493" data-name="Summary / 4">
              <div className="content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48518;1036:48493;1036:48447" data-name="Row label">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1036:49550;1034:48518;1036:48493;1036:48448">
                  로고·참고 이미지·대표 컬러
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full" data-node-id="I1036:49550;1034:48518;1036:48493;1092:109242">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1036:49550;1034:48518;1036:48493;1036:48450">
                  나중에 추가
                </p>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[4px] shrink-0 w-[80px]" data-node-id="I1036:49550;1034:48518;1036:48493;1058:49266" data-name="Edit button">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49550;1034:48518;1036:48493;1058:49266;215:1397">
                    수정
                  </p>
                </a>
              </div>
            </div>
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[4px] items-start min-h-[88px] pb-[12px] relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48518;1036:48498" data-name="Summary / 5">
              <div className="content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-[1080px]" data-node-id="I1036:49550;1034:48518;1036:48498;1036:48447" data-name="Row label">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1036:49550;1034:48518;1036:48498;1036:48448">
                  외부 채널과 문의
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full" data-node-id="I1036:49550;1034:48518;1036:48498;1092:109242">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1036:49550;1034:48518;1036:48498;1036:48450">
                  나중에 입력
                </p>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[4px] shrink-0 w-[80px]" data-node-id="I1036:49550;1034:48518;1036:48498;1058:49266" data-name="Edit button">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49550;1034:48518;1036:48498;1058:49266;215:1397">
                    수정
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex h-[96px] items-center justify-between overflow-clip pb-[28px] pt-[24px] px-[268px] relative shrink-0 w-[1616px]" data-node-id="I1036:49550;1034:48529" data-name="Pinned footer">
          <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[112px]" data-node-id="I1036:49550;1034:48530" data-name="Action / Previous">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:49550;1034:48530;215:1397">
              이전
            </p>
          </div>
          <div className="content-stretch flex gap-[16px] h-[44px] items-start justify-end overflow-clip relative shrink-0 w-[428px]" data-node-id="I1036:49550;1034:48534" data-name="Forward actions">
            <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[180px]" data-node-id="I1036:49550;1034:48539" data-name="Action / Next">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1036:49550;1034:48539;213:1242">
                저장하고 설정으로
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}