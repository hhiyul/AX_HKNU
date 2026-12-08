const imgAxIconHome = "/assets/5fcb2370-8182-43d2-928a-2653953bace4.svg";
const imgAxIconFolderPlus = "/assets/232a64c7-34b6-483e-836b-32593b550ec6.svg";
const imgAxAvatarImageDefault = "/assets/bc26ac14-d7cc-4fb8-b6f0-edd715ec6f92.svg";
const imgIcon = "/assets/642aa63b-384f-4d73-afd8-fc0dfc7cc8d0.svg";
const imgIcon1 = "/assets/f4b1413c-2e38-4e76-b796-ceca4a0c0f9d.svg";
const imgIcon2 = "/assets/ed4cddab-d096-429e-b74a-8b00f79dc30a.svg";
const imgIcon3 = "/assets/4cb954cb-5b11-43d6-8b32-89bf31e14a4f.svg";
const imgIcon4 = "/assets/5e13b7a1-cb2c-48b4-9ed0-a9fadd5875da.svg";
const imgGroup = "/assets/2a300c23-c4f2-41d1-abab-8b54a9e9be65.svg";
const imgGroup1 = "/assets/e10dedf3-6edf-403d-9fc6-41b215983fce.svg";
const imgIcon5 = "/assets/d08b56a6-3c95-4825-9e2d-b6a8e7ef02ef.svg";
const imgIcon6 = "/assets/3279f0b1-3a68-4806-8b5c-458b1a691e98.svg";
const imgIcon7 = "/assets/10f9fded-ba5a-4016-867c-212d4ddee577.svg";

type AxHfAccountNameInputProps = {
  className?: string;
  value?: string;
};

function AxHfAccountNameInput({ className, value = "김은서" }: AxHfAccountNameInputProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-0,0px)] h-[48px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] w-[400px]"} data-node-id="312:24807" data-name="AX / HF / Account name input">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="312:24808">
        {value}
      </p>
    </div>
  );
}

type AxHfField34933SingleLineProps = {
  className?: string;
  hint?: string;
  label?: string;
  showHint?: boolean;
  value?: string;
};

function AxHfField34933SingleLine({ className, hint = "입력 안내", label = "항목 이름", showHint = true, value = "내용을 입력하세요." }: AxHfField34933SingleLineProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[349.33px]"} data-node-id="399:24570" data-name="AX / HF / Field / 349.33 / Single line">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[349.33px]" data-node-id="399:24571">
        {label}
      </p>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start justify-center min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[349.33px]" data-node-id="399:24572" data-name="Input">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[317.33px]" data-node-id="399:24573">
          {value}
        </p>
      </div>
      {showHint && (
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[349.33px]" data-node-id="399:24574">
          {hint}
        </p>
      )}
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

export default function Prd07() {
  return (
    <div
      className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full"
      data-node-id="179:21720"
      data-annotations="AX Studio 운영 검수 · 2026.12.07
----------------------------

  

### AX-10 · P1 · 구현 수정 기준

기본 제작원가를 비워도 등록 준비가 완료됨

  

기준: Figma PRD-07은 기본 제작원가(필수)·기본 판매가(필수)·가격 정보 기준(필수)을 제공한다.

  

수정: 미입력·0원·예상 원가를 구분하고 필수 정책을 일치시킨다.

  

완료 확인: 원가 미입력이 누락인지 허용 상태인지 화면·저장 데이터·문서 활용에서 일관된다.

  

\---

  

### AX-13 · P2 · 구현 수정 기준

옵션 설명이 1 × 0 = 1로 표시됨

  

기준: 표시된 조합 계산과 생성된 조합이 일치해야 한다.

  

수정: 두 축이 모두 입력될 때 조합을 생성하거나 미정 축의 단일 기본 옵션을 정확히 설명한다.

  

완료 확인: 수학적으로 틀린 곱셈이나 크기가 누락된 유효 옵션처럼 보이는 행이 없다.

  

재현 경로
-----

  

****AX-10 재현**** · /products/new/2 → /products/new/3

기본 제작원가를 비우고 기본 판매가 1,000원과 옵션만 입력한 뒤 수량 단계로 이동.

  

****AX-13 재현**** · /products/new/2

옵션·가격 → 컬러 1개 추가 → 크기를 비워 둠."
      data-name="PRD-07 / 첫 제품 등록 · 옵션과 가격"
    >
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="185:18679" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:18679;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I185:18679;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I185:18679;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I185:18679;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I185:18679;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I185:18679;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I185:18679;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I185:18679;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I185:18679;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:18679;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I185:18679;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I185:18679;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="185:18688" data-name="Navigation / products">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I185:18688;182:14965" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I185:18688;182:14966">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I185:18688;182:14967">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I185:18688;182:14968">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I185:18688;182:14969" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18688;182:14970" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:18688;182:14970;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18688;1372:30" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18688;1372:30;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:18688;1372:30;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18688;182:14975" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18688;182:14975;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:18688;182:14975;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18688;182:14980" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18688;182:14980;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:18688;182:14980;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18688;182:14985" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18688;182:14985;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:18688;182:14985;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18688;182:14990" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18688;182:14990;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:18688;182:14990;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18688;182:14995" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I185:18688;182:14995;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I185:18688;182:14995;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I185:18688;182:14995;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:18688;182:14995;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I185:18688;182:15000" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18688;182:15001" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18688;182:15001;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:18688;182:15001;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18688;182:15006" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18688;182:15006;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:18688;182:15006;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="179:21723" data-name="Workspace">
        <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="179:21724" data-name="Local screen heading">
          <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:21725">
            컬러·크기별 옵션과 가격을 정리하세요
          </p>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:21726">
            칠보 컬러 팔찌 · 기본 금액을 적용하고 필요한 옵션만 수정할 수 있어요.
          </p>
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21727" data-name="Registration steps">
            <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] h-[64px] items-center leading-[1.5] min-w-px not-italic px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] text-[color:var(--ax-text-primary,#222)]" data-node-id="179:21728" data-name="Step / 1">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[17px] w-[28px]" data-node-id="I179:21728;103:16">
                1
              </p>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="I179:21728;103:17" data-name="Step label">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[17px] w-full" data-node-id="I179:21728;103:18">
                  기본 정보
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I179:21728;103:19">
                  입력 완료
                </p>
              </div>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-2 border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] h-[64px] items-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="179:21729" data-name="Step / 2">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[28px]" data-node-id="I179:21729;103:16">
                2
              </p>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="I179:21729;103:17" data-name="Step label">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I179:21729;103:18">
                  옵션·가격
                </p>
              </div>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] h-[64px] items-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="179:21730" data-name="Step / 3">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[28px]" data-node-id="I179:21730;103:16">
                3
              </p>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="I179:21730;103:17" data-name="Step label">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I179:21730;103:18">
                  수량·확인
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="179:21731" data-name="Content viewport">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="179:21732" data-name="Scrollable content">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21733" data-name="Section / 기본 가격">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:21734">
                기본 가격
              </p>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21735" data-name="Basic prices">
                <AxHfField34933SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="기본 제작원가(필수)" showHint={false} value="12,000원" />
                <AxHfField34933SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="기본 판매가(필수)" showHint={false} value="30,000원" />
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="179:21738" data-name="Price information basis">
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21739" data-name="Field label row">
                    <p className="[word-break:break-word] font-['Pretendard:Bold'] h-full leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[129px]">가격 정보 기준(필수)</p>
                  </div>
                  <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21742" data-name="Basis choices">
                    <button className="bg-[var(--ax-button-bg-selected,#f3f3f3)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:21743" data-name="Choice / 실제 기록">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I179:21743;215:1695">
                        실제 기록
                      </p>
                    </button>
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:21744" data-name="Choice / 예상·예정">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21744;215:1655">
                        예상값
                      </p>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:21745">
                    제작 전이라면 예상 가격으로 기록할 수 있어요.
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21746" data-name="Section / 옵션 구성">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:21747">
                옵션 구성
              </p>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21748" data-name="Option dimensions">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="179:21751" data-name="Option dimension / 컬러">
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:21752" data-name="Field label row">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[66px]" data-node-id="179:21753">
                      컬러(필수)
                    </p>
                  </div>
                  <div className="content-center flex flex-wrap gap-[var(--ax-space-16,8px_16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21755" data-name="Option values">
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[48px] items-center min-h-[48px] pl-[var(--ax-space-16,16px)] pr-[var(--ax-space-0,0px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:21756" data-name="Option / 레드">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21756;332:436">
                        레드
                      </p>
                      <div className="content-stretch flex gap-[var(--ax-space-0,0px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[48px]" data-node-id="I179:21756;332:437" data-name="Remove value">
                        <div className="relative shrink-0 size-[24px]" data-node-id="I179:21756;332:437;273:398" data-name="Icon">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
                        </div>
                      </div>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[48px] items-center min-h-[48px] pl-[var(--ax-space-16,16px)] pr-[var(--ax-space-0,0px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:21757" data-name="Option / 블루">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21757;332:436">
                        블루
                      </p>
                      <div className="content-stretch flex gap-[var(--ax-space-0,0px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[48px]" data-node-id="I179:21757;332:437" data-name="Remove value">
                        <div className="relative shrink-0 size-[24px]" data-node-id="I179:21757;332:437;273:398" data-name="Icon">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21758" data-name="Add option value">
                    <AxHfAccountNameInput className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-0,0px)] h-[48px] items-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" value="컬러 이름 입력" />
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:21760" data-name="Action / 컬러 추가">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21760;215:1232">
                        컬러 추가
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="179:21761" data-name="Option dimension / 크기·규격">
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:21762" data-name="Field label row">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[98px]" data-node-id="179:21763">
                      크기·규격(필수)
                    </p>
                  </div>
                  <div className="content-center flex flex-wrap gap-[var(--ax-space-16,8px_16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21765" data-name="Option values">
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[48px] items-center min-h-[48px] pl-[var(--ax-space-16,16px)] pr-[var(--ax-space-0,0px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0" data-node-id="179:21766" data-name="Option / S · 둘레 16cm">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21766;332:436">
                        S · 둘레 16cm
                      </p>
                      <div className="content-stretch flex gap-[var(--ax-space-0,0px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[48px]" data-node-id="I179:21766;332:437" data-name="Remove value">
                        <div className="relative shrink-0 size-[24px]" data-node-id="I179:21766;332:437;273:398" data-name="Icon">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
                        </div>
                      </div>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[48px] items-center min-h-[48px] pl-[var(--ax-space-16,16px)] pr-[var(--ax-space-0,0px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0" data-node-id="179:21767" data-name="Option / M · 둘레 18cm">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21767;332:436">
                        M · 둘레 18cm
                      </p>
                      <div className="content-stretch flex gap-[var(--ax-space-0,0px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[48px]" data-node-id="I179:21767;332:437" data-name="Remove value">
                        <div className="relative shrink-0 size-[24px]" data-node-id="I179:21767;332:437;273:398" data-name="Icon">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21768" data-name="Add option value">
                    <AxHfAccountNameInput className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-0,0px)] h-[48px] items-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" value="규격명·치수 입력" />
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:21770" data-name="Action / 크기·규격 추가">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21770;215:1232">
                        크기·규격 추가
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] h-[44px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21771" data-name="Option actions">
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="354:25170" data-name="Combination summary states">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="354:25171">
                    컬러 2개 × 크기 2개 = 옵션 4개 · 아래에서 조합과 가격을 확인하세요.
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:21774">
                값을 추가하면 조합이 생성됩니다. 제작·판매 이력이 있는 옵션은 삭제 대신 사용 중지로 관리합니다.
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21775" data-name="Section / 옵션별 가격">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:21776">
                옵션별 가격
              </p>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:21777" data-name="Price table">
                <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:21778" data-name="Price table header">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="179:21779">
                    옵션
                  </p>
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[255.333px]" data-node-id="179:21780" data-name="Field label row">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="179:21781">
                      제작원가(필수)
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[255.333px]" data-node-id="179:21783" data-name="Field label row">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="179:21784">
                      판매가(필수)
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="179:21786">
                    금액 기준
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:21787" data-name="Option price / 레드 / S">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="I179:21787;103:57">
                    레드 / S
                  </p>
                  <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:21787;103:58" data-name="Cost">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21787;103:59">
                      12,000원
                    </p>
                  </div>
                  <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:21787;103:60" data-name="Price">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21787;103:61">
                      30,000원
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="I179:21787;103:62">
                    기본 금액 적용
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:21788" data-name="Option price / 레드 / M">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="I179:21788;103:57">
                    레드 / M
                  </p>
                  <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:21788;103:58" data-name="Cost">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21788;103:59">
                      13,000원
                    </p>
                  </div>
                  <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:21788;103:60" data-name="Price">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21788;103:61">
                      35,000원
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="I179:21788;103:62">
                    개별 금액
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:21789" data-name="Option price / 블루 / S">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="I179:21789;103:57">
                    블루 / S
                  </p>
                  <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:21789;103:58" data-name="Cost">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21789;103:59">
                      12,000원
                    </p>
                  </div>
                  <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:21789;103:60" data-name="Price">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21789;103:61">
                      30,000원
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="I179:21789;103:62">
                    기본 금액 적용
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:21790" data-name="Option price / 블루 / M">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="I179:21790;103:57">
                    블루 / M
                  </p>
                  <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:21790;103:58" data-name="Cost">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21790;103:59">
                      13,000원
                    </p>
                  </div>
                  <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:21790;103:60" data-name="Price">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21790;103:61">
                      35,000원
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="I179:21790;103:62">
                    개별 금액
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:21791">
                옵션의 금액을 수정해도 다른 옵션의 금액은 유지돼요.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-solid border-t content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="179:21792" data-name="Pinned footer">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center min-h-[88px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-16,16px)] relative shrink-0 w-[1080px]" data-node-id="179:21793" data-name="Sticky action bar">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="179:21794">
              작성 중 · 내용 저장됨
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:21795" data-name="Action / 나가기">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21795;215:1232">
                나가기
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:21796" data-name="Action / 이전: 기본 정보">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:21796;215:1232">
                이전: 기본 정보
              </p>
            </div>
            <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:21797" data-name="Action / 다음: 수량·확인">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:21797;213:1242">
                다음: 수량·확인
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}