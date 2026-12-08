const imgAxIconHome = "/assets/22dbb4f2-37bd-4abf-aa3f-832e6860929a.svg";
const imgAxIconFolderPlus = "/assets/e3371586-ad55-45cb-b9be-996eaffa0ec2.svg";
const imgAxAvatarImageDefault = "/assets/3604d4e4-aed0-45d2-a6c0-cd2d0823512b.svg";
const imgIcon = "/assets/c29037ad-3be5-482c-9b9a-cecadb2761ea.svg";
const imgIcon1 = "/assets/85524013-1170-4621-aced-5a5857eaed20.svg";
const imgIcon2 = "/assets/82b6e5c9-54bc-4787-b738-19b36cc81f2b.svg";
const imgIcon3 = "/assets/41b04b8e-3971-43da-a30f-ff3f10d45faa.svg";
const imgIcon4 = "/assets/fbdccebc-1264-45b8-9ccf-2cae40a5e361.svg";
const imgGroup = "/assets/daa769e9-13ef-4b60-85eb-3ea54dfb77c0.svg";
const imgGroup1 = "/assets/8c81b826-2127-4e10-9e16-e032f49b81e6.svg";
const imgIcon5 = "/assets/df107492-6efd-42db-8388-3824b6d4b8ec.svg";
const imgIcon6 = "/assets/ef1303d0-e023-414e-ae34-fdc1bbf5da79.svg";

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

export default function Prd03A() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="179:35774" data-name="PRD-03A / 프로젝트 홈 · 운영·재고 보충">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="185:21235" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:21235;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I185:21235;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I185:21235;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I185:21235;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I185:21235;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I185:21235;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I185:21235;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I185:21235;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I185:21235;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21235;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I185:21235;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I185:21235;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="185:21244" data-name="Navigation / home">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I185:21244;182:14918" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I185:21244;182:14919">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I185:21244;182:14920">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I185:21244;182:14921">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I185:21244;182:14922" data-name="Work menus">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21244;182:14923" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21244;182:14923;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21244;1372:23" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21244;1372:23;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21244;1372:23;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21244;182:14928" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21244;182:14928;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21244;182:14928;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21244;182:14933" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21244;182:14933;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21244;182:14933;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21244;182:14938" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21244;182:14938;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21244;182:14938;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21244;182:14943" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21244;182:14943;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21244;182:14943;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21244;182:14948" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I185:21244;182:14948;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I185:21244;182:14948;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I185:21244;182:14948;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21244;182:14948;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I185:21244;182:14953" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21244;182:14954" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21244;182:14954;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21244;182:14954;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21244;182:14959" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21244;182:14959;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21244;182:14959;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="179:35777" data-name="Workspace">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[1.5] not-italic overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[1080px]" data-node-id="179:35778" data-name="Local screen heading">
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="179:35779">
            첫 펀딩 공개와 SNS 홍보 준비
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="179:35780">
            목적 · 펀딩 · SNS 홍보
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="179:35781" data-name="Content viewport">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="179:35782" data-name="Scrollable content">
            <div className="[word-break:break-word] content-stretch flex gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35783" data-name="Today cumulative stock metrics">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[100px] min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)]" data-node-id="405:24215" data-name="Metric / 오늘 판매량">
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24215;405:23978">
                  오늘 판매량
                </p>
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] whitespace-nowrap" data-node-id="I405:24215;405:23979">
                  0개
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24215;405:23980">
                  등록 완료 제품 합계
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[100px] min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)]" data-node-id="405:24219" data-name="Metric / 누적 판매량">
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24219;405:23978">
                  누적 판매량
                </p>
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] whitespace-nowrap" data-node-id="I405:24219;405:23979">
                  27개
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24219;405:23980">
                  팔찌 20 + 미니 참 7
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[100px] min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)]" data-node-id="405:24223" data-name="Metric / 현재 재고">
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24223;405:23978">
                  현재 재고
                </p>
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] whitespace-nowrap" data-node-id="I405:24223;405:23979">
                  83개
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24223;405:23980">
                  팔찌 80 + 미니 참 3
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 text-[color:var(--ax-text-primary,#222)] w-full whitespace-nowrap" data-node-id="179:35790" data-name="Inventory alert">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="179:35791">
                재고 보충이 필요한 제품 1개
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px]" data-node-id="179:35792">
                칠보 미니 참 · 현재 재고 3개 / 보충 기준 5개
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--ax-space-32,32px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35793" data-name="Tasks and preparation">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-start min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="179:35794" data-name="Section / 오늘과 기한 지난 할 일">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35795">
                  오늘과 기한 지난 할 일
                </p>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[232px] items-start justify-center overflow-clip p-[var(--ax-space-24,24px)] relative shrink-0 w-full" data-node-id="179:35796" data-name="Task empty">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="179:35797">
                    아직 등록한 할 일이 없어요.
                  </p>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="179:35798">
                    등록한 제품을 참고해 필요한 일을 정리해보세요.
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35799" data-name="Action / AI에서 할 일 정리">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35799;215:1232">
                      AI에서 할 일 정리
                    </p>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-start leading-[1.5] min-w-px not-italic p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="179:35800" data-name="Section / 목적별 준비 상태">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[24px] w-full" data-node-id="179:35801">
                  목적별 준비 상태
                </p>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="179:35802" data-name="Funding">
                  <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35803" data-name="State">
                    <p className="flex-[1_0_0] font-['Pretendard:Bold'] min-w-px relative text-[19px]" data-node-id="179:35804">
                      펀딩
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[80px]" data-node-id="179:35805">
                      시작 전
                    </p>
                  </div>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="179:35806">
                    연결된 문서·할 일 없음
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="179:35807" data-name="SNS">
                  <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35808" data-name="State">
                    <p className="flex-[1_0_0] min-w-px relative text-[19px]" data-node-id="179:35809">
                      SNS 홍보
                    </p>
                    <p className="relative shrink-0 text-[15px] w-[80px]" data-node-id="179:35810">
                      시작 전
                    </p>
                  </div>
                  <p className="relative shrink-0 text-[17px] w-full" data-node-id="179:35811">
                    연결된 문서·할 일 없음
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35812" data-name="Section / 작품별 판매·재고 현황">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35813">
                제품별 판매·재고 현황
              </p>
              <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] content-stretch flex font-['Pretendard:Regular'] gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-16,16px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35822" data-name="Product metrics header">
                <p className="flex-[1_0_0] min-w-px relative text-[17px]" data-node-id="179:35823">
                  제품
                </p>
                <p className="relative shrink-0 text-[17px] w-[104px]" data-node-id="179:35824">
                  오늘 판매량
                </p>
                <p className="relative shrink-0 text-[17px] w-[120px]" data-node-id="179:35825">
                  누적 판매량
                </p>
                <p className="relative shrink-0 text-[17px] w-[104px]" data-node-id="179:35826">
                  현재 재고
                </p>
                <p className="relative shrink-0 text-[15px] w-[120px]" data-node-id="179:35827">
                  상태
                </p>
                <p className="relative shrink-0 text-[17px] w-[104px]" data-node-id="179:35828">
                  ​
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[88px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:35829" data-name="Product / 칠보 컬러 팔찌">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:35829;330:24808" data-name="Product identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:35829;330:24809">
                    칠보 컬러 팔찌
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I179:35829;330:24810">
                    컬러·크기별 옵션 · 기본 판매가 30,000원
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[104px]" data-node-id="I179:35829;330:24811">
                  0개
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[120px]" data-node-id="I179:35829;330:24812">
                  20개
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[104px]" data-node-id="I179:35829;330:24813">
                  80개
                </p>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[120px]" data-node-id="I179:35829;948:47435" data-name="Product status column">
                  <div className="bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch flex items-start justify-center overflow-clip px-[var(--ax-space-8,8px)] py-[4px] relative rounded-[var(--ax-radius-4,4px)] shrink-0" data-node-id="I179:35829;928:47485" data-name="Product status badge">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-center whitespace-nowrap" data-node-id="I179:35829;330:24814">
                      등록 완료
                    </p>
                  </div>
                </div>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[36px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[96px]" data-node-id="I179:35829;330:24815" data-name="Open product information">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35829;330:24815;215:1232">
                    제품 정보
                  </p>
                </a>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[88px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:35830" data-name="Product / 칠보 미니 참">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:35830;330:24808" data-name="Product identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:35830;330:24809">
                    칠보 미니 참
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I179:35830;330:24810">
                    단일 옵션 · 보충 기준 5개
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[104px]" data-node-id="I179:35830;330:24811">
                  0개
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[120px]" data-node-id="I179:35830;330:24812">
                  7개
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[104px]" data-node-id="I179:35830;330:24813">
                  3개
                </p>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[120px]" data-node-id="I179:35830;948:47435" data-name="Product status column">
                  <div className="bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch flex items-start justify-center overflow-clip px-[var(--ax-space-8,8px)] py-[4px] relative rounded-[var(--ax-radius-4,4px)] shrink-0" data-node-id="I179:35830;928:47485" data-name="Product status badge">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-center whitespace-nowrap" data-node-id="I179:35830;330:24814">
                      보충 필요
                    </p>
                  </div>
                </div>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[36px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[96px]" data-node-id="I179:35830;330:24815" data-name="Open product information">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35830;330:24815;215:1232">
                    제품 정보
                  </p>
                </a>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--ax-space-32,32px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35831" data-name="Recent and memo">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-start min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="179:35832" data-name="Section / 최근 작업">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35833">
                  최근 작업
                </p>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="179:35834" data-name="Recent product">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="179:35835">
                    칠보 컬러 팔찌
                  </p>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="179:35836">
                    제품 등록 완료
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35837" data-name="Action / AI 제안 이어보기">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35837;215:1232">
                      AI 제안 이어보기
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-start min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="179:35838" data-name="Section / 메모 보드">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="179:35839">
                  메모 보드
                </p>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="354:25248" data-name="Memo states">
                  <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="354:25249" data-name="Memo / memoEmpty">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[52px]" data-node-id="I354:25249;183:15297">
                      메모
                    </p>
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex h-[48px] items-center overflow-clip px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="I354:25249;183:15298" data-name="Input">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I354:25249;183:15299">
                        메모를 남겨보세요.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35841" data-name="Action / 메모 추가">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35841;215:1232">
                    메모 추가
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="179:35842" data-name="Operational draft">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="179:35843">
                작성 중인 제품을 이어서 입력하세요
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="179:35844">
                새 컬러 팔찌 · 옵션·가격 작성 중 · 등록 완료 전에는 문서에서 선택할 수 없습니다.
              </p>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35845" data-name="Action / 이어서 입력">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35845;215:1232">
                  이어서 입력
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-medium,44px)] items-center justify-center left-[1660px] px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-[24px]" data-node-id="1217:72563" data-annotations="BR-02E / 프로젝트 정보 수정(1205:71258)으로 이동합니다. 모든 기존 값을 불러와 수정하고, 취소 시 기존 값을 유지합니다." data-name="Action / 프로젝트 정보 수정">
        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1217:72563;215:1232">
          프로젝트 정보 수정
        </p>
      </div>
    </div>
  );
}