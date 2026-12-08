const imgAxIconHome = "/assets/80d47746-8ead-4279-847d-3e9f47b0d3fb.svg";
const imgAxIconFolderPlus = "/assets/63ce81ba-b725-4305-a609-969a75e70d92.svg";
const imgAxAvatarImageDefault = "/assets/44d1c84f-4936-4f90-8ead-e28dc377426a.svg";
const imgIcon = "/assets/6785fb74-66dc-404e-82a7-df1d44b1da48.svg";
const imgIcon1 = "/assets/55ca1529-2a36-4111-91e3-60ad22570a4d.svg";
const imgIcon2 = "/assets/0332520e-8245-4ac1-9336-441419de8e88.svg";
const imgIcon3 = "/assets/c2bff1eb-7cd2-4708-884b-c14681e256b3.svg";
const imgIcon4 = "/assets/8b3c0f4a-118e-4203-95f2-f53e47bb18fd.svg";
const imgGroup = "/assets/823330af-3979-4a35-b587-ba5b9b859342.svg";
const imgGroup1 = "/assets/9f9c0d05-f279-46df-931c-d115bc5f134d.svg";
const imgIcon5 = "/assets/69b63212-de7c-4c22-9b98-33a552604ab4.svg";
const imgIcon6 = "/assets/b50af1be-c159-4d44-aac1-6f0d697c352d.svg";

type AxHfField1080MultilineProps = {
  className?: string;
  hint?: string;
  label?: string;
  showHint?: boolean;
  value?: string;
};

function AxHfField1080Multiline({ className, hint = "입력 안내", label = "항목 이름", showHint = true, value = "내용을 입력하세요." }: AxHfField1080MultilineProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[1080px]"} data-node-id="398:24560" data-name="AX / HF / Field / 1080 / Multiline">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[1080px]" data-node-id="398:24561">
        {label}
      </p>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[104px] overflow-clip p-[16px] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[1080px]" data-node-id="398:24562" data-name="Input">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[1048px]" data-node-id="398:24563">
          {value}
        </p>
      </div>
      {showHint && (
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[1080px]" data-node-id="398:24564">
          {hint}
        </p>
      )}
    </div>
  );
}

type AxBrandSetupProgressProps = {
  className?: string;
  stage?: "Basic1";
};

function AxBrandSetupProgress({ className, stage = "Basic1" }: AxBrandSetupProgressProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[16px] h-[88px] items-start pb-[8px] relative w-[1080px]"} data-node-id="1034:48419">
      <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] h-[24px] items-center justify-between leading-[1.5] not-italic overflow-clip relative shrink-0 text-[17px] w-[1080px] whitespace-nowrap" data-node-id="1034:48420" data-name="Progress status">
        <p className="relative shrink-0 text-[color:var(--ax-button-fg-accent,#461c18)]" data-node-id="1034:48421">
          기본 정보
        </p>
        <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)]" data-node-id="1034:48422">
          1 / 2
        </p>
      </div>
      <div className="bg-[var(--ax-color-gray-150,#ebebeb)] h-[4px] overflow-clip relative rounded-[2px] shrink-0 w-[1080px]" data-node-id="1034:48423" data-name="Progress track">
        <div className="absolute bg-[var(--ax-button-fg-accent,#461c18)] h-[4px] left-0 rounded-[2px] top-0 w-[540px]" data-node-id="1034:48424" data-name="Progress fill" />
      </div>
      <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] h-[20px] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[17px] w-[1080px]" data-node-id="1034:48425" data-name="Step labels">
        <p className="relative shrink-0 text-[color:var(--ax-button-fg-accent,#461c18)] w-[540px]" data-node-id="1034:48426">
          1. 이름과 작가
        </p>
        <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-[540px]" data-node-id="1034:48427">
          2. 작업과 소개
        </p>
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

export default function Br01B22() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="1036:48503" data-name="BR-01B / 기본 정보 2·2 · 작업과 소개">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1036:48504" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:48504;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1036:48504;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1036:48504;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1036:48504;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1036:48504;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1036:48504;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1036:48504;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1036:48504;1391:76324" data-name="Brand list">
          <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I1036:48504;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1036:48520" data-name="Navigation / brand">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full whitespace-nowrap" data-node-id="I1036:48520;182:15200" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1036:48520;182:15201">
            브랜드
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1036:48520;182:15202">
            브랜드 등록 전
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1036:48520;182:15203">
            등록 후 각 기능을 이용해요.
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1036:48520;182:15204" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:48520;182:15205" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:48520;182:15205;182:14910">
              홈
            </p>
          </a>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:48520;1372:55" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:48520;1372:55;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:48520;1372:55;182:14910">
              프로젝트
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:48520;182:15210" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:48520;182:15210;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:48520;182:15210;182:14910">
              제품 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:48520;182:15215" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:48520;182:15215;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:48520;182:15215;182:14910">
              문서 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:48520;182:15220" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:48520;182:15220;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:48520;182:15220;182:14910">
              일정 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:48520;182:15225" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:48520;182:15225;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:48520;182:15225;182:14910">
              정산 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:48520;182:15230" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1036:48520;182:15230;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I1036:48520;182:15230;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1036:48520;182:15230;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:48520;182:15230;182:14910">
              AI 어시
            </p>
          </div>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1036:48520;182:15235" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:48520;182:15236" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:48520;182:15236;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:48520;182:15236;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:48520;182:15241" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:48520;182:15241;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:48520;182:15241;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col h-[1080px] items-start relative shrink-0 w-[1616px]" data-node-id="1362:92868" data-name="Workspace / Brand setup">
        <div className="content-stretch flex h-[64px] items-center justify-between overflow-clip px-[48px] relative shrink-0 w-[1616px]" data-node-id="1362:92869" data-name="Application header" />
        <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] h-[920px] items-start overflow-clip px-[268px] py-[40px] relative shrink-0 w-[1616px]" data-node-id="1362:92872" data-name="Step content">
          <AxBrandSetupProgress className="content-stretch flex flex-col gap-[16px] h-[88px] items-start pb-[8px] relative shrink-0 w-[1080px]" />
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] h-[88px] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 w-[1080px]" data-node-id="1362:92874" data-name="Step heading">
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="1362:92875">
              어떤 작업을 하는 브랜드인가요?
            </p>
            <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[19px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="1362:92876">
              주로 만드는 제품을 고르고, 소개는 아는 만큼만 적어주세요.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[45px] items-start relative shrink-0 w-[1080px]" data-node-id="1362:92877" data-name="Step form">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1362:92877;1034:48348" data-name="Product field">
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1362:92877;1034:48349" data-name="Field label row">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] h-full leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[724.359px]">주요 제품·작업 분야(필수)</p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1362:92877;1034:48352" data-name="Categories">
                <button className="bg-[var(--ax-button-bg-selected,#f3f3f3)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1362:92877;1034:48353" data-name="Choice / 장신구">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1362:92877;1034:48353;215:1695">
                    장신구
                  </p>
                </button>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1362:92877;1034:48354" data-name="Choice / 생활 소품">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1362:92877;1034:48354;215:1655">
                    생활 소품
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1362:92877;1034:48355" data-name="Choice / 의류">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1362:92877;1034:48355;215:1655">
                    의류
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1362:92877;1034:48356" data-name="Choice / 직접 입력">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1362:92877;1034:48356;215:1655">
                    직접 입력
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1362:92877;1034:48357">
                여러 분야를 선택할 수 있어요.
              </p>
            </div>
            <AxHfField1080Multiline className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="무엇을 만드는 브랜드인지 짧게 적어주세요. 지금은 건너뛰어도 괜찮아요." label="한 줄 소개" value="직접 만든 칠보 장신구로 일상에 작은 색을 더하는 공방입니다." />
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex h-[96px] items-center justify-between overflow-clip pb-[28px] pt-[24px] px-[268px] relative shrink-0 w-[1616px]" data-node-id="1362:92878" data-name="Pinned footer">
          <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[112px]" data-node-id="1362:92879" data-name="Action / Previous">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1362:92879;215:1397">
              이전
            </p>
          </div>
          <div className="content-stretch flex gap-[16px] h-[44px] items-start justify-end overflow-clip relative shrink-0 w-[428px]" data-node-id="1362:92880" data-name="Forward actions">
            <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[180px]" data-node-id="1362:92882" data-name="Action / Next">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1362:92882;213:1242">
                기본 정보 확인
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}