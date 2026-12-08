const imgAxIconHome = "/assets/b9e6a2d6-8ab4-47c6-8a81-8715568af4bb.svg";
const imgAxIconFolderPlus = "/assets/5ce66b84-6ec2-409f-9105-4c762082ad5c.svg";
const imgAxAvatarImageDefault = "/assets/84c0c4f3-4fec-40bd-b714-44fef72cf800.svg";
const imgIcon = "/assets/e2188140-b93f-4167-b23d-0027c03456a4.svg";
const imgIcon1 = "/assets/8f59145b-1043-49a5-a660-3f392fd33adc.svg";
const imgIcon2 = "/assets/10b36464-b5e4-4c9a-b288-1112350ef045.svg";
const imgIcon3 = "/assets/a433ded1-c996-4973-ad05-fcac3a4c6b93.svg";
const imgIcon4 = "/assets/e423a567-9515-4e89-b9f2-2a34b7909d6c.svg";
const imgGroup = "/assets/9d0789ae-3add-4079-92b7-b373e0c69c91.svg";
const imgGroup1 = "/assets/d923d4f3-4385-4c91-9d30-f68bd01640ba.svg";
const imgIcon5 = "/assets/b20d973a-beba-4d7d-ad92-1f064466cff1.svg";
const imgIcon6 = "/assets/06a18d12-1402-4aab-9197-e81e7ed5cfb9.svg";
const imgIcon7 = "/assets/64baa5ec-aee0-4427-a18a-a4b4f8611314.svg";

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

export default function Ac03() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] items-start relative size-full" data-node-id="184:17341" data-name="AC-03 / 정산 / 거래 금액 오류 팝업">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="184:17342" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:17342;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I184:17342;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I184:17342;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I184:17342;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I184:17342;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I184:17342;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I184:17342;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I184:17342;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I184:17342;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17342;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I184:17342;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I184:17342;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="184:17351" data-name="Navigation / accounting">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I184:17351;182:15106" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I184:17351;182:15107">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I184:17351;182:15108">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I184:17351;182:15109">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I184:17351;182:15110" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17351;182:15111" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17351;182:15111;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17351;1372:45" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17351;1372:45;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17351;1372:45;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17351;182:15116" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17351;182:15116;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17351;182:15116;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17351;182:15121" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17351;182:15121;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17351;182:15121;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17351;182:15126" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17351;182:15126;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17351;182:15126;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17351;182:15131" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17351;182:15131;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17351;182:15131;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17351;182:15136" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I184:17351;182:15136;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I184:17351;182:15136;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I184:17351;182:15136;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17351;182:15136;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I184:17351;182:15141" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17351;182:15142" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17351;182:15142;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17351;182:15142;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17351;182:15147" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17351;182:15147;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17351;182:15147;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] h-[1080px] overflow-clip relative shrink-0 w-[1616px]" data-node-id="1156:76216" data-name="Workspace / Accounting">
        <div className="absolute content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start left-[268px] overflow-clip top-[32px] w-[1080px]" data-node-id="I1156:76216;1156:74916" data-name="Accounting content">
          <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76216;1156:74917" data-name="Page header">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip relative" data-node-id="I1156:76216;1156:74918" data-name="Page identity">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1156:76216;1156:74919">
                정산 관리
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I1156:76216;1156:74920">
                받은 금액과 지출, 아직 받지 못한 판매금액을 확인해요.
              </p>
            </div>
            <button className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:76216;1156:74921" data-name="Action / 기타 수입·지출 추가">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I1156:76216;1156:74921;213:1242">
                기타 수입·지출 추가
              </p>
            </button>
          </div>
          <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-start overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76216;1156:74928" data-name="Accounting summary">
            <HfAccountingMetric className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[136px] items-start leading-[1.5] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[344px]" hint="판매 기록과 연결한 실제 입금" />
            <HfAccountingMetric className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[136px] items-start leading-[1.5] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[344px]" hint="기타 지출로 기록한 금액" label="지출" value="35,000원" />
            <HfAccountingMetric className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[136px] items-start leading-[1.5] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[344px]" hint="판매금액 중 입금 대기 금액" label="아직 받을 금액" value="50,000원" />
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76216;1156:74941" data-name="Ledger section">
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[44px] items-center overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76216;1156:74942" data-name="Ledger filters">
              <div className="border-[var(--ax-button-bg-default,#461c18)] border-b-2 border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:76216;1156:74943" data-name="Action / 전체 2">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:76216;1156:74943;215:1397">
                  전체 2
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:76216;1156:74947" data-name="Action / 제품 판매 1">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:76216;1156:74947;215:1397">
                  제품 판매 1
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:76216;1156:74951" data-name="Action / 기타 거래 1">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:76216;1156:74951;215:1397">
                  기타 거래 1
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)] text-right" data-node-id="I1156:76216;1156:74955">
                2026년 12월
              </p>
            </div>
            <div className="[word-break:break-word] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col items-start leading-[1.5] not-italic overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76216;1156:74956" data-name="Ledger table">
              <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex font-['Pretendard:Bold'] gap-[var(--ax-space-20,20px)] h-[44px] items-center overflow-clip px-[var(--ax-space-24,24px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[1080px]" data-node-id="I1156:76216;1156:74957" data-name="Ledger column headings">
                <p className="relative shrink-0 w-[416px]" data-node-id="I1156:76216;1156:74958">
                  내역
                </p>
                <p className="relative shrink-0 w-[96px]" data-node-id="I1156:76216;1156:74959">
                  구분
                </p>
                <p className="relative shrink-0 text-right w-[160px]" data-node-id="I1156:76216;1156:74960">
                  금액
                </p>
                <p className="relative shrink-0 w-[144px]" data-node-id="I1156:76216;1156:74961">
                  날짜
                </p>
                <p className="relative shrink-0 w-[136px]" data-node-id="I1156:76216;1156:74962">
                  상태
                </p>
              </div>
              <a className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-20,20px)] h-[88px] items-center px-[var(--ax-space-24,24px)] relative shrink-0 w-[1080px]" data-node-id="I1156:76216;1156:74963" data-name="Ledger / sale">
                <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0 text-left w-[416px]" data-node-id="I1156:76216;1156:74963;1156:74904" data-name="Record identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[416px]" data-node-id="I1156:76216;1156:74963;1156:74905">
                    칠보 컬러 팔찌 판매
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px] text-[color:var(--ax-text-secondary,#484848)] w-[416px]" data-node-id="I1156:76216;1156:74963;1156:74906">
                    레드 / S · 5개 · 판매금액 150,000원
                  </p>
                </div>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] text-left w-[96px]" data-node-id="I1156:76216;1156:74963;1156:74907">
                  판매
                </p>
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-right w-[160px]" data-node-id="I1156:76216;1156:74963;1156:74908">
                  +100,000원
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] text-left w-[144px]" data-node-id="I1156:76216;1156:74963;1156:74909">
                  —
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] text-[color:var(--ax-button-bg-default,#461c18)] text-left w-[136px]" data-node-id="I1156:76216;1156:74963;1156:74910">
                  50,000원 미수
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-20,20px)] h-[88px] items-center px-[var(--ax-space-24,24px)] relative shrink-0 w-[1080px]" data-node-id="I1156:76216;1156:74972" data-name="Ledger / packaging">
                <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0 text-left w-[416px]" data-node-id="I1156:76216;1156:74972;1156:74904" data-name="Record identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[416px]" data-node-id="I1156:76216;1156:74972;1156:74905">
                    포장재 구입
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px] text-[color:var(--ax-text-secondary,#484848)] w-[416px]" data-node-id="I1156:76216;1156:74972;1156:74906">
                    칠보 팔찌 컬렉션
                  </p>
                </div>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] text-left w-[96px]" data-node-id="I1156:76216;1156:74972;1156:74907">
                  지출
                </p>
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-right w-[160px]" data-node-id="I1156:76216;1156:74972;1156:74908">
                  −35,000원
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] text-left w-[144px]" data-node-id="I1156:76216;1156:74972;1156:74909">
                  2026.12.02
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left w-[136px]" data-node-id="I1156:76216;1156:74972;1156:74910">
                  기록 완료
                </p>
              </a>
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76216;1156:74981" data-name="Ledger actions">
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:76216;1156:74982" data-name="Action / 제품 판매 기록 보기">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:76216;1156:74982;215:1232">
                제품 판매 기록 보기
              </p>
            </a>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1156:76216;1156:74989">
              제품 판매는 판매 기록과 연결해 집계돼요.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-inverse,black)] h-[1080px] left-0 opacity-40 top-0 w-[1920px]" data-node-id="1156:76287" data-name="Modal dim" />
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[640px] p-[var(--ax-space-32,32px)] rounded-[12px] top-[153px] w-[640px]" data-node-id="1156:76288" data-name="Accounting modal / RecordError">
        <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip relative shrink-0 w-[576px]" data-node-id="I1156:76288;1156:75364" data-name="Modal header">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1156:76288;1156:75365">
            기타 수입·지출 추가
          </p>
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[44px]" data-node-id="I1156:76288;1156:75366" data-name="Close modal">
            <div className="relative shrink-0 size-[20px]" data-node-id="I1156:76288;1156:75366;215:1588" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
            </div>
          </button>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[576px]" data-node-id="I1156:76288;1156:75370" data-name="Inline status">
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-bg-default,#461c18)] w-[544px]" data-node-id="I1156:76288;1156:75371">
            금액은 숫자로 입력해 주세요.
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip relative shrink-0 w-[576px]" data-node-id="I1156:76288;1156:75372" data-name="Accounting form">
          <div className="content-stretch flex flex-col gap-[12px] h-[81px] items-start relative shrink-0 w-[576px]" data-node-id="I1156:76288;1156:79411" data-name="Transaction type">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:76288;1156:79411;1156:79366">
              구분
            </p>
            <div className="content-stretch cursor-pointer flex gap-[8px] h-[44px] items-start overflow-clip relative shrink-0 w-[576px]" data-node-id="I1156:76288;1156:79411;1156:79367" data-name="Transaction type choices">
              <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[112px]" data-node-id="I1156:76288;1156:79411;1156:79368" data-name="Choice / 수입">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:76288;1156:79411;1156:79368;215:1232">
                  수입
                </p>
              </button>
              <div className="bg-[var(--ax-bg-surface,white)] border-2 border-[var(--ax-button-bg-default,#461c18)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[112px]" data-node-id="I1156:76288;1156:79411;1156:79374" data-name="Choice / 지출">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:76288;1156:79411;1156:79374;215:1232">
                  지출
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="I1156:76288;1156:75378" data-name="Field / 내역(필수)">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I1156:76288;1156:75378;400:24312">
              내역(필수)
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I1156:76288;1156:75378;400:24313" data-name="Input">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1156:76288;1156:75378;400:24314">
                포장재 추가 구입
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="I1156:76288;1156:75383" data-name="Field / 금액(필수)">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1156:76288;1156:75383;400:24312">
              금액(원, 필수)
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-button-bg-default,#461c18)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I1156:76288;1156:75383;400:24313" data-name="Input">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1156:76288;1156:75383;400:24314">
                2만원
              </p>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I1156:76288;1156:75383;400:24315">
              숫자로 입력해 주세요. 예: 20,000
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="I1156:76288;1156:75388" data-name="Field / 날짜(필수)">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I1156:76288;1156:75388;400:24312">
              날짜(필수)
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I1156:76288;1156:75388;400:24313" data-name="Input">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1156:76288;1156:75388;400:24314">
                2026.12.04
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="I1156:76288;1156:75393" data-name="Field / 메모(선택)">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I1156:76288;1156:75393;400:24312">
              메모(선택)
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I1156:76288;1156:75393;400:24313" data-name="Input">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1156:76288;1156:75393;400:24314">
                추가 포장재 구매
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] items-start justify-end overflow-clip pt-[var(--ax-space-8,8px)] relative shrink-0 w-[576px]" data-node-id="I1156:76288;1156:75398" data-name="Modal actions">
          <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[88px]" data-node-id="I1156:76288;1156:75399" data-name="Action / 취소">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:76288;1156:75399;215:1232">
              취소
            </p>
          </button>
          <button className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[144px]" data-node-id="I1156:76288;1156:75406" data-name="Action / 기록 저장">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I1156:76288;1156:75406;213:1242">
              금액 수정
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}