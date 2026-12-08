const imgAxIconCheck = "/assets/d75236c4-a1b6-4b2a-aa55-595abeb65fe3.svg";
const imgAxIconHome = "/assets/4bd89838-987c-4eb2-81af-851c61abc483.svg";
const imgAxIconFolderPlus = "/assets/0fddbd23-59dc-407f-bedb-988a9beb0726.svg";
const imgAxAvatarImageDefault = "/assets/93104273-7a94-4b01-8395-4e64e810f9b7.svg";
const imgIcon = "/assets/5b28cbfa-8b59-4005-bbe7-51784bcf0062.svg";
const imgIcon1 = "/assets/f1efc32d-1e24-404a-ae3b-23556ed3a338.svg";
const imgIcon2 = "/assets/2edcfcd4-c9d2-453d-bf54-ab2fd754dff7.svg";
const imgIcon3 = "/assets/ab81016d-6b90-4f48-b183-f3a94649998c.svg";
const imgIcon4 = "/assets/1adabcfa-f2a3-4028-a484-e40e6c51c745.svg";
const imgGroup = "/assets/42c5b9ca-8e4a-4ad0-bb24-4f88ab2bbe83.svg";
const imgGroup1 = "/assets/05550545-5748-419d-97a5-5c525994cf1a.svg";
const imgIcon5 = "/assets/53b8ff7a-f508-4109-8cb5-8ce63788e9d2.svg";
const imgIcon6 = "/assets/1da5dba9-3f04-4a9e-9625-ad5c56ebfcd9.svg";

function AxIconCheck({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="44:75" data-name="AX / Icon / check">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconCheck} />
    </div>
  );
}

type HfAccountingMetricProps = {
  className?: string;
  hint?: string;
  label?: string;
  value?: string;
};

function HfAccountingMetric({ className, hint = "실제로 입금된 금액", label = "받은 금액", value = "100,000원" }: HfAccountingMetricProps) {
  return (
    <div className={className || "[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[136px] items-start leading-[1.5] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] w-[344px]"} data-node-id="1156:74899" data-name="HF / Accounting metric">
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[296px]" data-node-id="1156:74900">
        {label}
      </p>
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-[296px]" data-node-id="1156:74901">
        {value}
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[296px]" data-node-id="1156:74902">
        {hint}
      </p>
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

export default function Ac05() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] items-start relative size-full" data-node-id="184:17530" data-name="AC-05 / 정산 / 거래 저장 완료">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="184:17531" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:17531;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I184:17531;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I184:17531;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I184:17531;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I184:17531;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I184:17531;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I184:17531;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I184:17531;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I184:17531;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17531;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I184:17531;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I184:17531;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="184:17540" data-name="Navigation / accounting">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I184:17540;182:15106" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I184:17540;182:15107">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I184:17540;182:15108">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I184:17540;182:15109">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I184:17540;182:15110" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17540;182:15111" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17540;182:15111;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17540;1372:45" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17540;1372:45;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17540;1372:45;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17540;182:15116" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17540;182:15116;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17540;182:15116;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17540;182:15121" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17540;182:15121;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17540;182:15121;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17540;182:15126" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17540;182:15126;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17540;182:15126;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17540;182:15131" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17540;182:15131;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17540;182:15131;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17540;182:15136" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I184:17540;182:15136;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I184:17540;182:15136;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I184:17540;182:15136;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17540;182:15136;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I184:17540;182:15141" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17540;182:15142" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17540;182:15142;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17540;182:15142;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17540;182:15147" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17540;182:15147;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17540;182:15147;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] h-[1080px] overflow-clip relative shrink-0 w-[1616px]" data-node-id="1156:76454" data-name="Workspace / Accounting">
        <div className="absolute content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start left-[268px] overflow-clip top-[32px] w-[1080px]" data-node-id="I1156:76454;1156:74991" data-name="Accounting content">
          <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76454;1156:74992" data-name="Page header">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip relative" data-node-id="I1156:76454;1156:74993" data-name="Page identity">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1156:76454;1156:74994">
                정산 관리
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I1156:76454;1156:74995">
                받은 금액과 지출, 아직 받지 못한 판매금액을 확인해요.
              </p>
            </div>
            <button className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:76454;1156:74996" data-name="Action / 기타 수입·지출 추가">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I1156:76454;1156:74996;213:1242">
                기타 수입·지출 추가
              </p>
            </button>
          </div>
          <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-start overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76454;1156:75003" data-name="Accounting summary">
            <HfAccountingMetric className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[136px] items-start leading-[1.5] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[344px]" hint="판매 기록과 연결한 실제 입금" />
            <HfAccountingMetric className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[136px] items-start leading-[1.5] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[344px]" hint="기타 지출로 기록한 금액" label="지출" value="55,000원" />
            <HfAccountingMetric className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[136px] items-start leading-[1.5] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[344px]" hint="판매금액 중 입금 대기 금액" label="아직 받을 금액" value="50,000원" />
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76454;1156:75016" data-name="Ledger section">
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[44px] items-center overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76454;1156:75017" data-name="Ledger filters">
              <div className="border-[var(--ax-button-bg-default,#461c18)] border-b-2 border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:76454;1156:75018" data-name="Action / 전체 3">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:76454;1156:75018;215:1397">
                  전체 3
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:76454;1156:75022" data-name="Action / 제품 판매 1">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:76454;1156:75022;215:1397">
                  제품 판매 1
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:76454;1156:75026" data-name="Action / 기타 거래 2">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:76454;1156:75026;215:1397">
                  기타 거래 2
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)] text-right" data-node-id="I1156:76454;1156:75030">
                2026년 12월
              </p>
            </div>
            <div className="[word-break:break-word] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col items-start leading-[1.5] not-italic overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76454;1156:75031" data-name="Ledger table">
              <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex font-['Pretendard:Bold'] gap-[var(--ax-space-20,20px)] h-[44px] items-center overflow-clip px-[var(--ax-space-24,24px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[1080px]" data-node-id="I1156:76454;1156:75032" data-name="Ledger column headings">
                <p className="relative shrink-0 w-[416px]" data-node-id="I1156:76454;1156:75033">
                  내역
                </p>
                <p className="relative shrink-0 w-[96px]" data-node-id="I1156:76454;1156:75034">
                  구분
                </p>
                <p className="relative shrink-0 text-right w-[160px]" data-node-id="I1156:76454;1156:75035">
                  금액
                </p>
                <p className="relative shrink-0 w-[144px]" data-node-id="I1156:76454;1156:75036">
                  날짜
                </p>
                <p className="relative shrink-0 w-[136px]" data-node-id="I1156:76454;1156:75037">
                  상태
                </p>
              </div>
              <a className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-20,20px)] h-[88px] items-center px-[var(--ax-space-24,24px)] relative shrink-0 w-[1080px]" data-node-id="I1156:76454;1156:75038" data-name="Ledger / sale">
                <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0 text-left w-[416px]" data-node-id="I1156:76454;1156:75038;1156:74904" data-name="Record identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[416px]" data-node-id="I1156:76454;1156:75038;1156:74905">
                    칠보 컬러 팔찌 판매
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px] text-[color:var(--ax-text-secondary,#484848)] w-[416px]" data-node-id="I1156:76454;1156:75038;1156:74906">
                    레드 / S · 5개 · 판매금액 150,000원
                  </p>
                </div>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] text-left w-[96px]" data-node-id="I1156:76454;1156:75038;1156:74907">
                  판매
                </p>
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-right w-[160px]" data-node-id="I1156:76454;1156:75038;1156:74908">
                  +100,000원
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] text-left w-[144px]" data-node-id="I1156:76454;1156:75038;1156:74909">
                  —
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] text-[color:var(--ax-button-bg-default,#461c18)] text-left w-[136px]" data-node-id="I1156:76454;1156:75038;1156:74910">
                  50,000원 미수
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-20,20px)] h-[88px] items-center px-[var(--ax-space-24,24px)] relative shrink-0 w-[1080px]" data-node-id="I1156:76454;1156:75047" data-name="Ledger / packaging">
                <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0 text-left w-[416px]" data-node-id="I1156:76454;1156:75047;1156:74904" data-name="Record identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[416px]" data-node-id="I1156:76454;1156:75047;1156:74905">
                    포장재 구입
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px] text-[color:var(--ax-text-secondary,#484848)] w-[416px]" data-node-id="I1156:76454;1156:75047;1156:74906">
                    칠보 팔찌 컬렉션
                  </p>
                </div>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] text-left w-[96px]" data-node-id="I1156:76454;1156:75047;1156:74907">
                  지출
                </p>
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-right w-[160px]" data-node-id="I1156:76454;1156:75047;1156:74908">
                  −35,000원
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] text-left w-[144px]" data-node-id="I1156:76454;1156:75047;1156:74909">
                  2026.12.02
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left w-[136px]" data-node-id="I1156:76454;1156:75047;1156:74910">
                  기록 완료
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-20,20px)] h-[88px] items-center px-[var(--ax-space-24,24px)] relative shrink-0 w-[1080px]" data-node-id="I1156:76454;1156:75056" data-name="Ledger / new packaging">
                <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0 text-left w-[416px]" data-node-id="I1156:76454;1156:75056;1156:74904" data-name="Record identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[416px]" data-node-id="I1156:76454;1156:75056;1156:74905">
                    포장재 추가 구입
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px] text-[color:var(--ax-text-secondary,#484848)] w-[416px]" data-node-id="I1156:76454;1156:75056;1156:74906">
                    추가 포장재 구매
                  </p>
                </div>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] text-left w-[96px]" data-node-id="I1156:76454;1156:75056;1156:74907">
                  지출
                </p>
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-right w-[160px]" data-node-id="I1156:76454;1156:75056;1156:74908">
                  −20,000원
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] text-left w-[144px]" data-node-id="I1156:76454;1156:75056;1156:74909">
                  2026.12.04
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left w-[136px]" data-node-id="I1156:76454;1156:75056;1156:74910">
                  기록 완료
                </p>
              </a>
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76454;1156:75065" data-name="Ledger actions">
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:76454;1156:75066" data-name="Action / 제품 판매 기록 보기">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:76454;1156:75066;215:1232">
                제품 판매 기록 보기
              </p>
            </a>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1156:76454;1156:75073">
              제품 판매는 판매 기록과 연결해 집계돼요.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[16px] h-[56px] items-center left-[750px] px-[24px] rounded-[8px] top-[984px] w-[420px]" data-node-id="1156:76533" data-name="저장 완료 안내">
        <AxIconCheck className="relative shrink-0 size-[20px]" />
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:76533;1156:76027">
          기타 지출 20,000원을 저장했어요.
        </p>
      </div>
    </div>
  );
}