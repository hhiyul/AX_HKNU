const imgAxIconHome = "/assets/289197a1-0dd3-485f-a7cf-ce2fb13e57e1.svg";
const imgAxIconFolderPlus = "/assets/f07fee5f-c84a-4d90-8184-dfd142dfc403.svg";
const imgAxAvatarImageDefault = "/assets/4dd3a820-5bbc-4880-a29d-1364f4f126f9.svg";
const imgIcon = "/assets/98a89e98-fa97-47f1-9d59-bc059f160a16.svg";
const imgIcon1 = "/assets/8954a537-bcf9-4953-8258-e21149cc0f0c.svg";
const imgIcon2 = "/assets/b56dc4e8-1517-49a4-a9ec-b00f77a6484e.svg";
const imgIcon3 = "/assets/ed477c0f-e5ae-457e-875d-5ba71421e5e9.svg";
const imgIcon4 = "/assets/0883aed2-2eeb-426f-9988-8c48d30e737a.svg";
const imgGroup = "/assets/4b9c1add-ffe2-4513-b51c-54c8f302e7b0.svg";
const imgGroup1 = "/assets/cc502467-b2ee-45ca-a48a-35c2649f96a4.svg";
const imgIcon5 = "/assets/38467e96-63ab-4954-842e-540fd493c80a.svg";
const imgIcon6 = "/assets/c576c89d-6f25-447c-8002-f87182ac2acb.svg";
const imgIcon7 = "/assets/86f5f729-2f33-4e02-b5ad-acfebdefe356.svg";

type HfAccountingReadOnlyDatumProps = {
  className?: string;
  label?: string;
  value?: string;
};

function HfAccountingReadOnlyDatum({ className, label = "소속", value = "칠보 팔찌 컬렉션" }: HfAccountingReadOnlyDatumProps) {
  return (
    <div className={className || '[word-break:break-word] border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex font-["Pretendard:Regular"] gap-[var(--ax-space-24,24px)] h-[64px] items-center leading-[1.5] not-italic relative text-[17px] w-[1032px]'} data-node-id="1156:74911" data-name="HF / Accounting read-only datum">
      <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-[160px]" data-node-id="1156:74912">
        {label}
      </p>
      <p className="flex-[1_0_0] min-w-px relative text-[color:var(--ax-text-primary,#222)]" data-node-id="1156:74913">
        {value}
      </p>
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

export default function Ac09() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] items-start relative size-full" data-node-id="184:17935" data-name="AC-09 / 정산 / 입금액 오류 팝업">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="184:17936" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I184:17936;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I184:17936;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I184:17936;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I184:17936;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I184:17936;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I184:17936;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I184:17936;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I184:17936;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I184:17936;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17936;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I184:17936;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I184:17936;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="184:17945" data-name="Navigation / accounting">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I184:17945;182:15106" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I184:17945;182:15107">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I184:17945;182:15108">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I184:17945;182:15109">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I184:17945;182:15110" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17945;182:15111" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17945;182:15111;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17945;1372:45" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17945;1372:45;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17945;1372:45;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17945;182:15116" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17945;182:15116;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17945;182:15116;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17945;182:15121" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17945;182:15121;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17945;182:15121;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17945;182:15126" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17945;182:15126;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17945;182:15126;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17945;182:15131" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17945;182:15131;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17945;182:15131;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17945;182:15136" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I184:17945;182:15136;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I184:17945;182:15136;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I184:17945;182:15136;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17945;182:15136;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I184:17945;182:15141" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17945;182:15142" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17945;182:15142;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17945;182:15142;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I184:17945;182:15147" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I184:17945;182:15147;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I184:17945;182:15147;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] h-[1080px] overflow-clip relative shrink-0 w-[1616px]" data-node-id="1156:76785" data-name="Workspace / Accounting">
        <div className="absolute content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start left-[268px] overflow-clip top-[32px] w-[1080px]" data-node-id="I1156:76785;1156:75151" data-name="Accounting content">
          <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76785;1156:75152" data-name="Page header">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip relative" data-node-id="I1156:76785;1156:75153" data-name="Page identity">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1156:76785;1156:75154">
                판매·입금 상세
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I1156:76785;1156:75155">
                칠보 컬러 팔찌 · 레드 / S · 5개
              </p>
            </div>
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:76785;1156:75156" data-name="Action / 정산 목록">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:76785;1156:75156;215:1232">
                정산 목록
              </p>
            </a>
            <button className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:76785;1156:75163" data-name="Action / 입금 추가">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I1156:76785;1156:75163;213:1242">
                입금 추가
              </p>
            </button>
          </div>
          <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-start overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1156:76785;1156:75170" data-name="Accounting summary">
            <HfAccountingMetric className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[136px] items-start leading-[1.5] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[344px]" hint="30,000원 × 5개" label="판매금액" value="150,000원" />
            <HfAccountingMetric className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[136px] items-start leading-[1.5] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[344px]" hint="이 판매에 기록한 입금" />
            <HfAccountingMetric className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[136px] items-start leading-[1.5] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[344px]" hint="입금 확인 후 추가해 주세요." label="남은 금액" value="50,000원" />
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[1080px]" data-node-id="I1156:76785;1156:75183" data-name="Sale information">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:76785;1156:75184">
              연결된 판매 기록
            </p>
            <HfAccountingReadOnlyDatum className="[word-break:break-word] border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex font-['Pretendard:Regular'] gap-[var(--ax-space-24,24px)] h-[64px] items-center leading-[1.5] not-italic relative shrink-0 text-[17px] w-[1032px]" label="제품" value="칠보 컬러 팔찌" />
            <HfAccountingReadOnlyDatum className="[word-break:break-word] border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex font-['Pretendard:Regular'] gap-[var(--ax-space-24,24px)] h-[64px] items-center leading-[1.5] not-italic relative shrink-0 text-[17px] w-[1032px]" label="옵션·수량" value="레드 / S · 5개" />
            <HfAccountingReadOnlyDatum className="[word-break:break-word] border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex font-['Pretendard:Regular'] gap-[var(--ax-space-24,24px)] h-[64px] items-center leading-[1.5] not-italic relative shrink-0 text-[17px] w-[1032px]" label="프로젝트" />
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative shrink-0 w-[1080px]" data-node-id="I1156:76785;1156:75194" data-name="Payment history">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:76785;1156:75195">
              입금 내역
            </p>
            <HfAccountingReadOnlyDatum className="[word-break:break-word] border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex font-['Pretendard:Regular'] gap-[var(--ax-space-24,24px)] h-[64px] items-center leading-[1.5] not-italic relative shrink-0 text-[17px] w-[1032px]" label="기존 입금" value="100,000원" />
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-inverse,black)] h-[1080px] left-0 opacity-40 top-0 w-[1920px]" data-node-id="1156:76832" data-name="Modal dim" />
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[640px] p-[var(--ax-space-32,32px)] rounded-[12px] top-[227px] w-[640px]" data-node-id="1156:76833" data-name="Accounting modal / PaymentError">
        <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip relative shrink-0 w-[576px]" data-node-id="I1156:76833;1156:75641" data-name="Modal header">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1156:76833;1156:75642">
            입금 추가
          </p>
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[44px]" data-node-id="I1156:76833;1156:75643" data-name="Close modal">
            <div className="relative shrink-0 size-[20px]" data-node-id="I1156:76833;1156:75643;215:1588" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
            </div>
          </button>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[576px]" data-node-id="I1156:76833;1156:75647" data-name="Inline status">
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-bg-default,#461c18)] w-[544px]" data-node-id="I1156:76833;1156:75648">
            남은 금액 50,000원 이하로 입력해 주세요.
          </p>
        </div>
        <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-16,16px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 text-[17px] w-[576px] whitespace-nowrap" data-node-id="I1156:76833;1156:75649" data-name="Selected sale">
          <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)]" data-node-id="I1156:76833;1156:75650">
            칠보 컬러 팔찌 · 레드 / S · 5개
          </p>
          <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1156:76833;1156:75651">
            판매금액 150,000원 · 받은 금액 100,000원
          </p>
          <p className="relative shrink-0 text-[color:var(--ax-button-bg-default,#461c18)]" data-node-id="I1156:76833;1156:75652">
            남은 금액 50,000원
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip relative shrink-0 w-[576px]" data-node-id="I1156:76833;1156:75653" data-name="Accounting form">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="I1156:76833;1156:75654" data-name="Field / 이번 입금액(필수)">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1156:76833;1156:75654;400:24312">
              이번 입금액(원, 필수)
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-button-bg-default,#461c18)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I1156:76833;1156:75654;400:24313" data-name="Input">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1156:76833;1156:75654;400:24314">
                60,000
              </p>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I1156:76833;1156:75654;400:24315">
              남은 금액 50,000원 이하로 입력해 주세요.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="I1156:76833;1156:75659" data-name="Field / 입금일(필수)">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I1156:76833;1156:75659;400:24312">
              입금일(필수)
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I1156:76833;1156:75659;400:24313" data-name="Input">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1156:76833;1156:75659;400:24314">
                2026.12.04
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] items-start justify-end overflow-clip pt-[var(--ax-space-8,8px)] relative shrink-0 w-[576px]" data-node-id="I1156:76833;1156:75664" data-name="Modal actions">
          <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[88px]" data-node-id="I1156:76833;1156:75665" data-name="Action / 취소">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:76833;1156:75665;215:1232">
              취소
            </p>
          </button>
          <button className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[144px]" data-node-id="I1156:76833;1156:75672" data-name="Action / 입금 저장">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I1156:76833;1156:75672;213:1242">
              입금액 수정
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}