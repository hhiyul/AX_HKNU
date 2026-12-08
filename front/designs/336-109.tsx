const imgAxIconHome = "/assets/03478f80-1e6e-4b88-8eed-84efba4d1ed3.svg";
const imgAxIconFolderPlus = "/assets/fe95fe95-1664-45a5-b521-85f8ea732fda.svg";
const imgAxAvatarImageDefault = "/assets/e1819cdd-c12f-483b-9a24-02d5dc641223.svg";
const imgIcon = "/assets/d7271556-8f48-41bb-acd7-56a802759901.svg";
const imgIcon1 = "/assets/6263b7a1-7d32-4db6-96d3-9f6f7799d524.svg";
const imgIcon2 = "/assets/547ff019-f94f-41a8-b558-c4f968041dd0.svg";
const imgIcon3 = "/assets/d052b1f0-63d4-4bab-b2e7-084f846a8339.svg";
const imgIcon4 = "/assets/5f50ef36-d8bd-4001-b41a-4574f19cb53e.svg";
const imgGroup = "/assets/335e3f7b-bd4a-403e-9d18-d8e27be051e2.svg";
const imgGroup1 = "/assets/c2af11e5-9f92-4057-a171-dc556ef8ce57.svg";
const imgIcon5 = "/assets/029b634b-d2be-494f-9a8e-59c74ebe7c36.svg";
const imgIcon6 = "/assets/1a49f2f2-6c44-40c8-af84-9c259aab7405.svg";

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

export default function Prd13S() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="336:109" data-name="PRD-13S / 재고 조정 저장 완료">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="336:110" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I336:110;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I336:110;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I336:110;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I336:110;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I336:110;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I336:110;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I336:110;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I336:110;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I336:110;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I336:110;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I336:110;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I336:110;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="336:111" data-name="Navigation / products">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I336:111;182:14965" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I336:111;182:14966">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I336:111;182:14967">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I336:111;182:14968">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I336:111;182:14969" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I336:111;182:14970" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I336:111;182:14970;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I336:111;1372:30" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I336:111;1372:30;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I336:111;1372:30;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I336:111;182:14975" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I336:111;182:14975;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I336:111;182:14975;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I336:111;182:14980" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I336:111;182:14980;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I336:111;182:14980;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I336:111;182:14985" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I336:111;182:14985;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I336:111;182:14985;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I336:111;182:14990" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I336:111;182:14990;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I336:111;182:14990;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I336:111;182:14995" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I336:111;182:14995;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I336:111;182:14995;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I336:111;182:14995;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I336:111;182:14995;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I336:111;182:15000" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I336:111;182:15001" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I336:111;182:15001;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I336:111;182:15001;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I336:111;182:15006" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I336:111;182:15006;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I336:111;182:15006;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="336:112" data-name="Workspace">
        <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1440px]" data-node-id="336:113" data-name="Local screen heading">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="560:43809">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] h-full items-start leading-[1.5] min-w-px not-italic overflow-clip relative" data-name="Saved receipt title and product">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="336:114">
                재고 조정을 저장했어요
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="336:115">
                칠보 컬러 팔찌 · 레드 / S
              </p>
            </div>
          </div>
          <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="336:211" data-name="Pinned history controls">
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="336:213" data-name="Action / 제품 정보로 돌아가기">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I336:213;215:1232">
                제품 정보로 돌아가기
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="336:214" data-name="Action / 프로젝트 홈">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I336:214;215:1232">
                프로젝트 홈
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="336:116" data-name="Content viewport">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-32,32px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1440px]" data-node-id="336:117" data-name="Scrollable content">
            <div className="[word-break:break-word] content-stretch flex gap-[var(--ax-space-24,24px)] h-[120px] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[1440px]" data-node-id="336:177" data-name="History metrics">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[120px] items-start min-h-[100px] p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[464px]" data-node-id="405:24239" data-name="Metric / 오늘 판매량">
                <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[15px] w-[min-content]" data-node-id="I405:24239;405:23978">
                  최근 판매량
                </p>
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] whitespace-nowrap" data-node-id="I405:24239;405:23979">
                  0개
                </p>
                <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[15px] w-[min-content]" data-node-id="I405:24239;405:23980">
                  판매일 기준
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[120px] items-start min-h-[100px] p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[464px]" data-node-id="405:24243" data-name="Metric / 누적 판매량">
                <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[15px] w-[min-content]" data-node-id="I405:24243;405:23978">
                  누적 판매량
                </p>
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] whitespace-nowrap" data-node-id="I405:24243;405:23979">
                  20개
                </p>
                <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[15px] w-[min-content]" data-node-id="I405:24243;405:23980">
                  기존 판매 + 이후 기록
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[120px] items-start min-h-[100px] p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[464px]" data-node-id="405:24247" data-name="Metric / 현재 재고">
                <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[15px] w-[min-content]" data-node-id="I405:24247;405:23978">
                  현재 재고
                </p>
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] whitespace-nowrap" data-node-id="I405:24247;405:23979">
                  78개
                </p>
                <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[15px] w-[min-content]" data-node-id="I405:24247;405:23980">
                  제작 100 − 판매 20 − 조정 2
                </p>
              </div>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1440px]" data-node-id="336:187" data-name="History records">
              <div className="content-stretch flex h-[64px] items-center overflow-clip px-[var(--ax-space-24,24px)] py-[var(--ax-space-20,20px)] relative shrink-0 w-full" data-node-id="560:43810" data-name="Saved receipt section heading">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="336:198">
                  저장한 재고 조정 기록
                </p>
              </div>
              <div className="[word-break:break-word] bg-[var(--ax-bg-subtle,#fafafa)] content-stretch flex font-['Pretendard:Bold'] gap-[var(--ax-space-16,16px)] h-[48px] items-center leading-[1.5] not-italic overflow-clip px-[var(--ax-space-24,24px)] py-[var(--ax-space-0,0px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="336:188" data-name="History table header">
                <p className="relative shrink-0 w-[112px]" data-node-id="336:189">
                  날짜
                </p>
                <p className="relative shrink-0 w-[64px]" data-node-id="336:190">
                  유형
                </p>
                <p className="relative shrink-0 w-[120px]" data-node-id="336:191">
                  옵션
                </p>
                <p className="relative shrink-0 text-right w-[64px]" data-node-id="336:192">
                  증감
                </p>
                <p className="relative shrink-0 text-right w-[88px]" data-node-id="336:193">
                  반영 후 재고
                </p>
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="336:194">
                  기록 내용
                </p>
              </div>
              <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-solid border-t content-stretch flex font-['Pretendard:Regular'] gap-[var(--ax-space-16,16px)] h-[72px] items-center leading-[1.5] not-italic px-[var(--ax-space-24,24px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="336:195" data-name="History / latest record">
                <p className="relative shrink-0 text-[17px] w-[112px]" data-node-id="I336:195;331:24779">
                  2026.11.25
                </p>
                <p className="relative shrink-0 text-[17px] w-[64px]" data-node-id="I336:195;331:24780">
                  조정
                </p>
                <p className="relative shrink-0 text-[17px] w-[120px]" data-node-id="I336:195;331:24781">
                  레드 / S
                </p>
                <p className="relative shrink-0 text-[17px] text-right w-[64px]" data-node-id="I336:195;331:24782">
                  −2개
                </p>
                <p className="relative shrink-0 text-[17px] text-right w-[88px]" data-node-id="I336:195;331:24783">
                  78개
                </p>
                <p className="flex-[1_0_0] min-w-px relative text-[15px]" data-node-id="I336:195;331:24784">
                  불량 2개 감소 · 재고 80 → 78개
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-12,12px)] items-start leading-[0] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[1440px]" data-node-id="336:200" data-name="History controls">
              <div className="relative shrink-0 w-full" data-node-id="336:196">
                <p className="leading-[1.5] mb-0">기초 수량 기준: 2026.11.25 · 제작 100개 / 기존 누적 판매 20개 / 재고 80개</p>
                <p className="leading-[1.5]">기존 누적 판매는 오늘 판매량과 신규 정산에 다시 반영하지 않습니다.</p>
              </div>
              <div className="relative shrink-0 w-full" data-node-id="336:201">
                <p className="leading-[1.5] mb-0">기록을 잘못 남겼나요? 수량을 직접 덮어쓰지 않고 원기록을 남긴 채 정정해야 합니다.</p>
                <p className="leading-[1.5]">판매 취소와 환불은 재고 조정만으로 처리되지 않습니다.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}