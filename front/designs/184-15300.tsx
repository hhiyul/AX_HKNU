const imgAxIconHome = "/assets/562c63b6-27e8-471f-b74c-d8c084b4c542.svg";
const imgAxIconFolderPlus = "/assets/026ac462-b5ae-4218-a60c-798636e0bc14.svg";
const imgWorkspaceHome = "/assets/50e0e01b-39bd-4386-a575-c3a27780ddf7.svg";
const imgAxAvatarImageDefault = "/assets/27624a35-5edf-46f3-b877-6874398f97dc.svg";
const imgIcon = "/assets/1c155d56-67a3-448d-a06d-040753ac7ac9.svg";
const imgIcon1 = "/assets/9951976e-8315-42f9-b904-7d8ee793bc14.svg";
const imgIcon2 = "/assets/fdf781ef-6615-447c-b473-46a933d54306.svg";
const imgIcon3 = "/assets/a4e30e9d-c484-4331-8169-bc9935e874de.svg";
const imgIcon4 = "/assets/41a8a987-c280-4bd4-ab3b-2fcd45a501c9.svg";
const imgGroup = "/assets/c9c6ce84-d5a8-4efa-871f-6a30380ffa8c.svg";
const imgGroup1 = "/assets/a7971979-eb2f-4c82-a034-eafcc6855def.svg";
const imgIcon5 = "/assets/371b7976-e2e0-4afa-b4ca-bde4cfff1f4b.svg";
const imgIcon6 = "/assets/f1047fe9-0c90-46d9-b619-c4c7e28d5827.svg";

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

export default function Ws01() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] items-start relative size-full" data-node-id="184:15300" data-annotations="홈 / 브랜드 0개 상태. 왼쪽 기능 메뉴의 위치와 순서는 유지하며 홈 외 기능만 비활성화합니다. 브랜드 등록을 시작합니다. 등록 후 프로젝트 생성은 선택입니다." data-name="WS-01 / 워크스페이스 홈 · 브랜드·프로젝트 등록 전">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="184:15301" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15301;182:15294">
          AX
        </p>
        <div className="absolute left-[10px] size-[44px] top-[59px]" data-node-id="I184:15301;1123:1449" data-name="Workspace home / 44px hit area">
          <div className="absolute left-[10px] size-[24px] top-[10px]" data-node-id="I184:15301;182:15295" data-name="Workspace home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWorkspaceHome} />
          </div>
        </div>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I184:15301;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I184:15301;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I184:15301;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I184:15301;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I184:15301;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I184:15301;1391:76324" data-name="Brand list">
          <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I184:15301;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="184:15310" data-name="Navigation / workspace">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full whitespace-nowrap" data-node-id="I184:15310;182:15247" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I184:15310;182:15248">
            브랜드
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I184:15310;182:15249">
            브랜드 등록 전
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I184:15310;182:15250">
            등록 후 각 기능을 이용해요.
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I184:15310;182:15251" data-name="Work menus">
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15310;182:15252" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15310;182:15252;182:14910">
              홈
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15310;1372:60" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15310;1372:60;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15310;1372:60;182:14910">
              프로젝트
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15310;182:15257" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15310;182:15257;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15310;182:15257;182:14910">
              제품 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15310;182:15262" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15310;182:15262;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15310;182:15262;182:14910">
              문서 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15310;182:15267" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15310;182:15267;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15310;182:15267;182:14910">
              일정 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15310;182:15272" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15310;182:15272;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15310;182:15272;182:14910">
              정산 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15310;182:15277" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I184:15310;182:15277;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I184:15310;182:15277;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I184:15310;182:15277;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:15310;182:15277;182:14910">
              AI 어시
            </p>
          </div>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I184:15310;182:15282" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15310;182:15283" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15310;182:15283;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:15310;182:15283;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:15310;182:15288" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:15310;182:15288;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:15310;182:15288;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] h-full items-center min-w-px overflow-clip relative" data-node-id="184:15373" data-annotations="신규 홈: 브랜드 0개·프로젝트 0개. 최근 작업·문서·제품·재고를 표시하지 않습니다. 브랜드 등록 → 첫 프로젝트 생성 → 프로젝트 홈으로 진행합니다. 기존 작업이 있는 사용자는 WS-01R을 표시합니다." data-name="Workspace">
        <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px overflow-x-clip overflow-y-auto pb-[64px] pt-[88px] relative w-full" data-node-id="184:15376" data-name="Content scroll">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip relative shrink-0 w-[1160px]" data-node-id="1269:76192" data-name="Workspace start / content">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start not-italic overflow-clip relative shrink-0 w-full" data-node-id="1269:76193" data-name="Introduction">
              <div className="font-['Pretendard:Bold'] leading-[0] relative shrink-0 text-[40px] text-[color:var(--text\/primary,#141414)] w-full" data-node-id="1269:76195">
                <p className="mb-0">
                  <span className="leading-[1.5]">{`작가님의 첫 `}</span>
                  <span className="leading-[1.5] text-[color:var(--ax-text-brand,#900)]">작업 공간</span>
                  <span className="leading-[1.5]">을</span>
                </p>
                <p className="leading-[1.5]">만들어보세요.</p>
              </div>
              <p className="font-['Pretendard:Regular'] leading-[1.5] relative shrink-0 text-[19px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="1269:76196">
                브랜드 등록부터 첫 프로젝트까지, 차근차근 시작해요.
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="1269:76197" data-name="Registration steps">
              <a className="bg-[var(--ax-button-bg-default,#461c18)] border border-[var(--ax-button-bg-default,#461c18)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[380px] items-start min-w-px p-[var(--ax-space-32,32px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="1269:76198" data-name="Setup / 01 브랜드 등록">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--surface\/paper,white)] text-left w-full" data-node-id="I1269:76198;1269:76049">
                  01 · 지금 시작
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--surface\/paper,white)] text-left w-full" data-node-id="I1269:76198;1269:76050">
                  브랜드를 먼저 등록해요.
                </p>
                <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--surface\/paper,white)] text-left w-full" data-node-id="I1269:76198;1269:76051">
                  <p className="leading-[1.5] mb-0">공방 이름이나 작가명으로 시작해도 괜찮아요.</p>
                  <p className="leading-[1.5]">브랜드의 기본 정보를 한곳에 모아둘 수 있어요.</p>
                </div>
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="I1269:76198;1269:76052" data-name="Flexible space" />
                <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1269:76198;1269:76053" data-name="Action area">
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[52px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[200px]" data-node-id="I1269:76198;1269:76054" data-name="Action / 시작하기">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1269:76198;1269:76054;215:1232">
                      브랜드 등록하기
                    </p>
                  </div>
                </div>
              </a>
              <div className="bg-[var(--surface\/paper,white)] border border-[var(--line\/divider,#ddd)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[380px] items-start min-w-px p-[var(--ax-space-32,32px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="1269:76215" data-name="Setup / 02 첫 프로젝트">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="I1269:76215;1269:76049">
                  02 · 다음 단계
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--text\/primary,#141414)] w-full" data-node-id="I1269:76215;1269:76050">
                  첫 프로젝트 만들기
                </p>
                <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--text\/primary,#141414)] w-full" data-node-id="I1269:76215;1269:76051">
                  <p className="leading-[1.5] mb-0">브랜드 등록을 마치면, 펀딩·SNS·전시 등</p>
                  <p className="leading-[1.5]">이번 작업의 목표를 정해요.</p>
                </div>
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="I1269:76215;1269:76052" data-name="Flexible space" />
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="I1269:76215;1269:76064">
                  브랜드 등록 후 시작할 수 있어요.
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] border-[var(--line\/divider,#ddd)] border-solid border-t content-stretch flex flex-col gap-[33px] items-start leading-[1.5] not-italic overflow-clip pt-[var(--ax-space-32,32px)] relative shrink-0 w-full" data-node-id="1269:76232" data-name="After setup">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[24px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="1269:76233">
                등록을 마치면, 이런 작업을 이어갈 수 있어요.
              </p>
              <div className="content-stretch flex gap-[var(--ax-space-32,32px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="1269:76234" data-name="Capabilities">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip relative" data-node-id="1269:76235" data-name="Products">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--text\/primary,#141414)] w-full" data-node-id="1269:76236">
                    제품을 정리하고
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="1269:76237">
                    제품 정보·옵션·재고를 모아 관리해요.
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip relative" data-node-id="1269:76238" data-name="Documents">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--text\/primary,#141414)] w-full" data-node-id="1269:76239">
                    문서를 만들고
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="1269:76240">
                    펀딩 상세페이지와 SNS 글을 준비해요.
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip relative" data-node-id="1269:76241" data-name="Schedule">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--text\/primary,#141414)] w-full" data-node-id="1269:76242">
                    다음 할 일을 이어가요.
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="1269:76243">
                    제작·판매 일정을 한곳에서 확인해요.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}