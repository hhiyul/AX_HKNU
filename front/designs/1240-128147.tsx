const imgAxIconHome = "/assets/c3ece7d2-d3fd-4cd0-bfbf-6d1560e94465.svg";
const imgAxIconFolderPlus = "/assets/6133c821-7a2c-43cd-aac1-6ac4abafbe28.svg";
const imgAxAvatarImageDefault = "/assets/b1a12d90-ca2a-4174-98ac-617ea17f1604.svg";
const imgIcon = "/assets/1661d891-cd94-4343-abf3-35fa4445e1dc.svg";
const imgIcon1 = "/assets/2f6c9b7c-d712-4e63-8e8d-ed233c1cec5a.svg";
const imgIcon2 = "/assets/c0294afe-749c-4058-8266-f45fb3f4a674.svg";
const imgIcon3 = "/assets/a5ddce87-47a0-43a2-b3e3-d5d87cb97ea2.svg";
const imgIcon4 = "/assets/f9efe3d8-c920-450c-8fd3-3bcc62e284f5.svg";
const imgGroup = "/assets/1f4eec95-731d-42fc-968c-741253bf9ee5.svg";
const imgGroup1 = "/assets/d1a0ad7b-afed-47f9-8ce9-9fe5369453cf.svg";
const imgIcon5 = "/assets/486df7bc-63ad-4493-8290-586c9df480d2.svg";
const imgIcon6 = "/assets/770f85ce-fbc7-40b3-bf87-9eb4fab83c8d.svg";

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

export default function Br01CA() {
  return (
    <div
      className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full"
      data-node-id="1240:128147"
      data-annotations="AX Studio 운영 검수 · 2026.12.07
----------------------------

  

### AX-01 · P1 · 구현 수정 기준

기본 정보의 2단계 입력·확인 화면이 구현과 다름

  

기준: 이름과 작가 → 작업과 소개 → 기본 정보 확인. 확인 화면은 항목별 수정과 이전·추가 정보 입력·저장하고 다음을 제공한다.

  

수정: BR-01·BR-01B·BR-01C의 입력/확인 상태와 이동을 구현하고 값 유지 규칙을 연결한다.

  

완료 확인: 두 입력 단계와 확인 화면을 각각 열 수 있고 확인 화면에서 원하는 항목을 수정한 뒤 돌아올 수 있다.

  

\---

  

### AX-06 · P2 · 구현 수정 기준

브랜드 레일에 현재 브랜드 표시가 없음

  

기준: 전달된 수정 화면은 현재 브랜드 이니셜을 레일의 별도 40px 영역으로 표시한다.

  

수정: 현재 브랜드 이니셜 또는 이미지를 실제 브랜드 상태와 연결한다.

  

완료 확인: 브랜드가 선택되면 이름 첫 글자/이미지가 레일에 표시되고 현재 브랜드를 식별할 수 있다.

  

재현 경로
-----

  

****AX-01 재현**** · /brand/basic

워크스페이스 → 브랜드 정보 정리 → 기본 정보 화면 확인.

  

****AX-06 재현**** · 공통 왼쪽 레일

브랜드가 선택된 상태에서 왼쪽 레일과 Figma Brand rail / Current brand initials 대조."
      data-name="BR-01C-A / 직접 입력한 분야 확인"
    >
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1240:128148" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128148;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1240:128148;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1240:128148;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1240:128148;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1240:128148;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1240:128148;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1240:128148;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1240:128148;1391:76324" data-name="Brand list">
          <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I1240:128148;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1240:128149" data-name="Navigation / brand">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full whitespace-nowrap" data-node-id="I1240:128149;182:15200" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1240:128149;182:15201">
            브랜드
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1240:128149;182:15202">
            브랜드 등록 전
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1240:128149;182:15203">
            등록 후 각 기능을 이용해요.
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1240:128149;182:15204" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128149;182:15205" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128149;182:15205;182:14910">
              홈
            </p>
          </a>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128149;1372:55" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128149;1372:55;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128149;1372:55;182:14910">
              프로젝트
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128149;182:15210" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128149;182:15210;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128149;182:15210;182:14910">
              제품 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128149;182:15215" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128149;182:15215;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128149;182:15215;182:14910">
              문서 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128149;182:15220" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128149;182:15220;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128149;182:15220;182:14910">
              일정 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128149;182:15225" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128149;182:15225;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128149;182:15225;182:14910">
              정산 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128149;182:15230" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1240:128149;182:15230;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I1240:128149;182:15230;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1240:128149;182:15230;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128149;182:15230;182:14910">
              AI 어시
            </p>
          </div>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1240:128149;182:15235" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128149;182:15236" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128149;182:15236;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128149;182:15236;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128149;182:15241" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128149;182:15241;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128149;182:15241;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col h-[1080px] items-start relative shrink-0 w-[1616px]" data-node-id="1240:128150" data-name="Workspace / Brand setup">
        <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] content-stretch flex font-['Pretendard:Regular'] h-[64px] items-center justify-between leading-[1.5] not-italic overflow-clip px-[48px] relative shrink-0 text-[17px] w-[1616px] whitespace-nowrap" data-node-id="I1240:128150;1034:48502" data-name="Application header">
          <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)]" data-node-id="I1240:128150;1034:48503">
            브랜드 등록
          </p>
          <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1240:128150;1034:48504">
            브랜드 공통
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] h-[920px] items-start overflow-clip px-[268px] py-[40px] relative shrink-0 w-[1616px]" data-node-id="I1240:128150;1034:48505" data-name="Step content">
          <div className="content-stretch flex flex-col gap-[16px] h-[88px] items-start pb-[8px] relative shrink-0 w-[1080px]" data-node-id="I1240:128150;1034:48506" data-name="Progress">
            <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] h-[24px] items-center justify-between leading-[1.5] not-italic overflow-clip relative shrink-0 text-[17px] w-[1080px] whitespace-nowrap" data-node-id="I1240:128150;1034:48506;1034:48438" data-name="Progress status">
              <p className="relative shrink-0 text-[color:var(--ax-button-fg-accent,#461c18)]" data-node-id="I1240:128150;1034:48506;1034:48439">
                기본 정보 완료
              </p>
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1240:128150;1034:48506;1034:48440">
                완료
              </p>
            </div>
            <div className="bg-[var(--ax-color-gray-150,#ebebeb)] h-[4px] overflow-clip relative rounded-[2px] shrink-0 w-[1080px]" data-node-id="I1240:128150;1034:48506;1034:48441" data-name="Progress track">
              <div className="absolute bg-[var(--ax-button-fg-accent,#461c18)] h-[4px] left-0 rounded-[2px] top-0 w-[1080px]" data-node-id="I1240:128150;1034:48506;1034:48442" data-name="Progress fill" />
            </div>
            <div className="[word-break:break-word] content-stretch cursor-pointer flex font-['Pretendard:Regular'] h-[20px] items-start leading-[0] not-italic overflow-clip relative shrink-0 text-[17px] text-[color:var(--ax-button-fg-accent,#461c18)] w-[1080px]" data-node-id="I1240:128150;1034:48506;1034:48443" data-name="Step labels">
              <a className="block relative shrink-0 w-[540px]" data-node-id="I1240:128150;1034:48506;1034:48444">
                <p className="leading-[1.5]">1. 이름과 작가</p>
              </a>
              <a className="block relative shrink-0 w-[540px]" data-node-id="I1240:128150;1034:48506;1034:48445">
                <p className="leading-[1.5]">2. 작업과 소개</p>
              </a>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] h-[88px] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1240:128150;1034:48515" data-name="Step heading">
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128150;1034:48516">
              브랜드의 기본 정보를 확인해 주세요.
            </p>
            <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[19px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I1240:128150;1034:48517">
              입력한 정보를 확인하고 브랜드 등록을 마쳐주세요. 이야기·로고 등 선택 정보는 나중에 설정에서 보완할 수 있어요.
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1080px]" data-node-id="I1240:128150;1034:48518" data-name="Step form">
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[4px] items-start min-h-[88px] pb-[12px] relative shrink-0 w-[1080px]" data-node-id="I1240:128150;1034:48518;1036:48452" data-name="Summary / 0">
              <div className="content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-[1080px]" data-node-id="I1240:128150;1034:48518;1036:48452;1036:48447" data-name="Row label">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1240:128150;1034:48518;1036:48452;1036:48448">
                  브랜드명
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full" data-node-id="I1240:128150;1034:48518;1036:48452;1092:109242">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1240:128150;1034:48518;1036:48452;1036:48450">
                  온결 공방
                </p>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[4px] shrink-0 w-[80px]" data-node-id="I1240:128150;1034:48518;1036:48452;1058:49266" data-name="Edit button">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128150;1034:48518;1036:48452;1058:49266;215:1397">
                    수정
                  </p>
                </a>
              </div>
            </div>
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[4px] items-start min-h-[88px] pb-[12px] relative shrink-0 w-[1080px]" data-node-id="I1240:128150;1034:48518;1036:48457" data-name="Summary / 1">
              <div className="content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-[1080px]" data-node-id="I1240:128150;1034:48518;1036:48457;1036:48447" data-name="Row label">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1240:128150;1034:48518;1036:48457;1036:48448">
                  작가명
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full" data-node-id="I1240:128150;1034:48518;1036:48457;1092:109242">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1240:128150;1034:48518;1036:48457;1036:48450">
                  나중에 입력
                </p>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[4px] shrink-0 w-[80px]" data-node-id="I1240:128150;1034:48518;1036:48457;1058:49266" data-name="Edit button">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128150;1034:48518;1036:48457;1058:49266;215:1397">
                    수정
                  </p>
                </a>
              </div>
            </div>
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[4px] items-start min-h-[88px] pb-[12px] relative shrink-0 w-[1080px]" data-node-id="I1240:128150;1034:48518;1036:48462" data-name="Summary / 2">
              <div className="content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-[1080px]" data-node-id="I1240:128150;1034:48518;1036:48462;1036:48447" data-name="Row label">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1240:128150;1034:48518;1036:48462;1036:48448">
                  작업 분야
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full" data-node-id="I1240:128150;1034:48518;1036:48462;1092:109242">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1240:128150;1034:48518;1036:48462;1036:48450">
                  장신구 · 도자기
                </p>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[4px] shrink-0 w-[80px]" data-node-id="I1240:128150;1034:48518;1036:48462;1058:49266" data-name="Edit button">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128150;1034:48518;1036:48462;1058:49266;215:1397">
                    수정
                  </p>
                </a>
              </div>
            </div>
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[4px] items-start min-h-[88px] pb-[12px] relative shrink-0 w-[1080px]" data-node-id="I1240:128150;1034:48518;1036:48467" data-name="Summary / 3">
              <div className="content-stretch flex h-[44px] items-center justify-between relative shrink-0 w-[1080px]" data-node-id="I1240:128150;1034:48518;1036:48467;1036:48447" data-name="Row label">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1240:128150;1034:48518;1036:48467;1036:48448">
                  한 줄 소개
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full" data-node-id="I1240:128150;1034:48518;1036:48467;1092:109242">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1240:128150;1034:48518;1036:48467;1036:48450">
                  직접 만든 칠보 장신구로 일상에 작은 색을 더하는 공방입니다.
                </p>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[4px] shrink-0 w-[80px]" data-node-id="I1240:128150;1034:48518;1036:48467;1058:49266" data-name="Edit button">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128150;1034:48518;1036:48467;1058:49266;215:1397">
                    수정
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex h-[96px] items-center justify-between overflow-clip pb-[28px] pt-[24px] px-[268px] relative shrink-0 w-[1616px]" data-node-id="I1240:128150;1034:48529" data-name="Pinned footer">
          <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[112px]" data-node-id="I1240:128150;1034:48530" data-name="Action / Previous">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128150;1034:48530;215:1397">
              이전
            </p>
          </div>
          <div className="content-stretch flex gap-[16px] h-[44px] items-start justify-end overflow-clip relative shrink-0 w-[428px]" data-node-id="I1240:128150;1034:48534" data-name="Forward actions">
            <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[180px]" data-node-id="I1240:128150;1034:48539" data-name="Action / Next">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1240:128150;1034:48539;213:1242">
                브랜드 등록 완료
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}