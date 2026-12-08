const imgAxIconHome = "/assets/e6255f26-52e4-4778-ac6f-c1342aba71e6.svg";
const imgAxIconFolderPlus = "/assets/6f0ae23e-0968-4c67-970e-5648bfa1a8b0.svg";
const imgWorkspaceHome = "/assets/5dad1ac3-304f-4d17-bfb5-9b58772ebfa2.svg";
const imgAxAvatarImageDefault = "/assets/fe8b5c6d-d17a-48fa-adb1-22bca02f0177.svg";
const imgIcon = "/assets/34f926ef-095d-4c7e-a23c-4a60b32c387e.svg";
const imgIcon1 = "/assets/46e8bca2-a06a-4be3-8e91-466fbb58afe2.svg";
const imgIcon2 = "/assets/ef0179bf-2d65-4d36-bbd8-c6f5e6776ba3.svg";
const imgIcon3 = "/assets/279128cf-046d-4c7c-82a8-d9ad5be3a2f1.svg";
const imgIcon4 = "/assets/78b328d1-4537-47cc-8f94-5d5a383ce19d.svg";
const imgGroup = "/assets/6e396ce4-d3a1-4f58-a961-f1b84e551e00.svg";
const imgGroup1 = "/assets/20c879e9-b8ee-4cc2-bcb9-06555a6df2ad.svg";
const imgIcon5 = "/assets/378f11eb-e7ba-4e74-839a-67658ef66d5e.svg";
const imgIcon6 = "/assets/facab9e5-c26d-46c0-891f-fae758584168.svg";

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

export default function Ws01B() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] items-start relative size-full" data-node-id="1272:76071" data-annotations="홈 / 선택한 브랜드 등록 완료·프로젝트 0개. 왼쪽 기능 메뉴는 활성화합니다. 모든 목록은 이 브랜드의 빈 상태로 조회하며 프로젝트 생성은 선택입니다. 다른 브랜드나 샘플 프로젝트의 데이터를 표시하지 않습니다." data-name="WS-01B / 워크스페이스 홈 · 브랜드 등록 완료·프로젝트 없음">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1272:76072" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1272:76072;182:15294">
          AX
        </p>
        <div className="absolute left-[10px] size-[44px] top-[59px]" data-node-id="I1272:76072;1123:1449" data-name="Workspace home / 44px hit area">
          <div className="absolute left-[10px] size-[24px] top-[10px]" data-node-id="I1272:76072;182:15295" data-name="Workspace home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWorkspaceHome} />
          </div>
        </div>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1272:76072;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1272:76072;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1272:76072;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1272:76072;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1272:76072;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1272:76072;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I1272:76072;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1272:76072;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I1272:76072;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I1272:76072;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1272:76073" data-name="Navigation / workspace">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1272:76073;182:15247" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1272:76073;182:15248">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1272:76073;182:15249">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1272:76073;182:15250">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1272:76073;182:15251" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1272:76073;182:15252" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1272:76073;182:15252;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1272:76073;1372:60" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1272:76073;1372:60;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1272:76073;1372:60;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1272:76073;182:15257" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1272:76073;182:15257;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1272:76073;182:15257;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1272:76073;182:15262" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1272:76073;182:15262;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1272:76073;182:15262;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1272:76073;182:15267" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1272:76073;182:15267;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1272:76073;182:15267;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1272:76073;182:15272" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1272:76073;182:15272;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1272:76073;182:15272;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1272:76073;182:15277" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1272:76073;182:15277;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I1272:76073;182:15277;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1272:76073;182:15277;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1272:76073;182:15277;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1272:76073;182:15282" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1272:76073;182:15283" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1272:76073;182:15283;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1272:76073;182:15283;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1272:76073;182:15288" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1272:76073;182:15288;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1272:76073;182:15288;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] h-full items-center min-w-px overflow-clip relative" data-node-id="1272:76074" data-annotations="신규 홈: 브랜드 0개·프로젝트 0개. 최근 작업·문서·제품·재고를 표시하지 않습니다. 브랜드 등록 → 첫 프로젝트 생성 → 프로젝트 홈으로 진행합니다. 기존 작업이 있는 사용자는 WS-01R을 표시합니다." data-name="Workspace">
        <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px overflow-x-clip overflow-y-auto pb-[64px] pt-[88px] relative w-full" data-node-id="1272:76077" data-name="Content scroll">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip relative shrink-0 w-[1160px]" data-node-id="1272:76078" data-name="Workspace start / content">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start not-italic overflow-clip relative shrink-0 w-full" data-node-id="1272:76079" data-name="Introduction">
              <div className="font-['Pretendard:Bold'] leading-[0] relative shrink-0 text-[40px] text-[color:var(--text\/primary,#141414)] w-full" data-node-id="1272:76081">
                <p className="mb-0">
                  <span className="leading-[1.5]">{`온결 공방의 `}</span>
                  <span className="leading-[1.5] text-[color:var(--ax-text-brand,#900)]">첫 프로젝트</span>
                  <span className="leading-[1.5]">를</span>
                </p>
                <p className="leading-[1.5]">시작해볼까요?</p>
              </div>
              <p className="font-['Pretendard:Regular'] leading-[1.5] relative shrink-0 text-[19px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="1272:76082">
                이번에 하려는 작업과 목표만 정하면 준비가 끝나요.
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="1272:76083" data-name="Registration steps">
              <div className="bg-[var(--surface\/paper,white)] border border-[var(--line\/divider,#ddd)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[380px] items-start min-w-px p-[var(--ax-space-32,32px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="1272:76084" data-name="Setup / 01 브랜드 등록">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="I1272:76084;1269:76049">
                  01 · 등록 완료
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--text\/primary,#141414)] w-full" data-node-id="I1272:76084;1269:76050">
                  온결 공방
                </p>
                <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="I1272:76084;1269:76051">
                  <p className="leading-[1.5] mb-0">브랜드의 기본 정보를 등록했어요.</p>
                  <p className="leading-[1.5]">프로젝트마다 다시 입력하지 않아도 돼요.</p>
                </div>
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="I1272:76084;1269:76052" data-name="Flexible space" />
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="I1272:76084;1269:76064">
                  브랜드 등록 완료
                </p>
              </div>
              <a className="bg-[var(--ax-button-bg-default,#461c18)] border border-[var(--ax-button-bg-default,#461c18)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[380px] items-start min-w-px p-[var(--ax-space-32,32px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="1272:76085" data-name="Setup / 02 첫 프로젝트">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--surface\/paper,white)] text-left w-full" data-node-id="I1272:76085;1269:76049">
                  02 · 지금 시작
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--surface\/paper,white)] text-left w-full" data-node-id="I1272:76085;1269:76050">
                  첫 프로젝트를 만들어요.
                </p>
                <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--surface\/paper,white)] text-left w-full" data-node-id="I1272:76085;1269:76051">
                  <p className="leading-[1.5] mb-0">펀딩·SNS·전시 등 이번 작업의 목표를 정하면</p>
                  <p className="leading-[1.5]">필요한 제품·문서·일정을 함께 정리할 수 있어요.</p>
                </div>
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="I1272:76085;1269:76052" data-name="Flexible space" />
                <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1272:76085;1269:76053" data-name="Action area">
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[52px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[200px]" data-node-id="I1272:76085;1269:76054" data-name="Action / 시작하기">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1272:76085;1269:76054;215:1232">
                      프로젝트 만들기
                    </p>
                  </div>
                </div>
              </a>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="1272:76086" data-name="After setup">
              <div className="[word-break:break-word] border-[var(--line\/divider,#ddd)] border-solid border-t content-stretch flex flex-col gap-[33px] items-start leading-[1.5] not-italic overflow-clip pt-[var(--ax-space-32,32px)] relative shrink-0 w-full" data-node-id="1326:76698" data-name="After setup">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[24px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="1326:76699">
                  등록을 마치면, 이런 작업을 이어갈 수 있어요.
                </p>
                <div className="content-stretch flex gap-[var(--ax-space-32,32px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="1326:76700" data-name="Capabilities">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip relative" data-node-id="1326:76701" data-name="Products">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--text\/primary,#141414)] w-full" data-node-id="1326:76702">
                      제품을 정리하고
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="1326:76703">
                      제품 정보·옵션·재고를 모아 관리해요.
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip relative" data-node-id="1326:76704" data-name="Documents">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--text\/primary,#141414)] w-full" data-node-id="1326:76705">
                      문서를 만들고
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="1326:76706">
                      펀딩 상세페이지와 SNS 글을 준비해요.
                    </p>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip relative" data-node-id="1326:76707" data-name="Schedule">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--text\/primary,#141414)] w-full" data-node-id="1326:76708">
                      다음 할 일을 이어가요.
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="1326:76709">
                      제작·판매 일정을 한곳에서 확인해요.
                    </p>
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