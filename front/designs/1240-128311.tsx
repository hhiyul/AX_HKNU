const imgAxIconHome = "/assets/2c230dde-dbb5-45a4-bbd6-1ab06c6c7bc8.svg";
const imgAxIconFolderPlus = "/assets/d2f766da-540e-4d4f-9c2a-e4f01323fc65.svg";
const imgAxAvatarImageDefault = "/assets/f3da1319-20da-47c4-8358-c70ec9315624.svg";
const imgIcon = "/assets/c40e410a-b9e2-4de2-84fc-361b052163bc.svg";
const imgIcon1 = "/assets/c94dc5ea-930a-45d6-af96-f9b30aa33be2.svg";
const imgIcon2 = "/assets/995cb009-a46c-4c0c-9246-777b44240474.svg";
const imgIcon3 = "/assets/37e0d6dd-3841-4c52-810b-4b9da7852eb2.svg";
const imgIcon4 = "/assets/c4473759-9da6-46a3-b4bf-441e45df49d6.svg";
const imgGroup = "/assets/b5dab659-2d7f-418f-a0a7-659f14d08dae.svg";
const imgGroup1 = "/assets/9bb13ba8-f5f6-4f65-9d74-a9565c10699a.svg";
const imgIcon5 = "/assets/d4c60fa1-b841-4f76-ab6c-fb584b024c7f.svg";
const imgIcon6 = "/assets/b83baaaa-d286-4e04-aada-1352ae7c1e57.svg";
const imgIcon7 = "/assets/a41943d9-e7c3-411b-83a3-0df000899603.svg";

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

export default function Prd07B() {
  return (
    <div
      className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full"
      data-node-id="1240:128311"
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
      data-name="PRD-07B / 컬러 미입력 · 조합 생성 전"
    >
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1240:128312" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128312;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1240:128312;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1240:128312;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1240:128312;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1240:128312;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1240:128312;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1240:128312;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1240:128312;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I1240:128312;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128312;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I1240:128312;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I1240:128312;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1240:128313" data-name="Navigation / products">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1240:128313;182:14965" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1240:128313;182:14966">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1240:128313;182:14967">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1240:128313;182:14968">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1240:128313;182:14969" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128313;182:14970" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128313;182:14970;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128313;1372:30" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128313;1372:30;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128313;1372:30;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128313;182:14975" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128313;182:14975;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128313;182:14975;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128313;182:14980" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128313;182:14980;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128313;182:14980;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128313;182:14985" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128313;182:14985;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128313;182:14985;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128313;182:14990" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128313;182:14990;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128313;182:14990;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128313;182:14995" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1240:128313;182:14995;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I1240:128313;182:14995;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1240:128313;182:14995;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128313;182:14995;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1240:128313;182:15000" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128313;182:15001" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128313;182:15001;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128313;182:15001;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128313;182:15006" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128313;182:15006;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128313;182:15006;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="1240:128314" data-name="Workspace">
        <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="1240:128315" data-name="Local screen heading">
          <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1240:128316">
            컬러·크기별 옵션과 가격을 정리하세요
          </p>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1240:128317">
            칠보 컬러 팔찌 · 기본 금액을 적용하고 필요한 옵션만 수정할 수 있어요.
          </p>
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128318" data-name="Registration steps">
            <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] h-[64px] items-center leading-[1.5] min-w-px not-italic px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] text-[color:var(--ax-text-primary,#222)]" data-node-id="1240:128319" data-name="Step / 1">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[17px] w-[28px]" data-node-id="I1240:128319;103:16">
                1
              </p>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="I1240:128319;103:17" data-name="Step label">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[17px] w-full" data-node-id="I1240:128319;103:18">
                  기본 정보
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1240:128319;103:19">
                  입력 완료
                </p>
              </div>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-2 border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] h-[64px] items-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="1240:128320" data-name="Step / 2">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[28px]" data-node-id="I1240:128320;103:16">
                2
              </p>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="I1240:128320;103:17" data-name="Step label">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1240:128320;103:18">
                  옵션·가격
                </p>
              </div>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] h-[64px] items-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="1240:128321" data-name="Step / 3">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[28px]" data-node-id="I1240:128321;103:16">
                3
              </p>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="I1240:128321;103:17" data-name="Step label">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1240:128321;103:18">
                  수량·확인
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="1240:128322" data-name="Content viewport">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="1240:128323" data-name="Scrollable content">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128324" data-name="Section / 기본 가격">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1240:128325">
                기본 가격
              </p>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128326" data-name="Basic prices">
                <AxHfField34933SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="기본 제작원가(필수)" showHint={false} value="12,000원" />
                <AxHfField34933SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="기본 판매가(필수)" showHint={false} value="30,000원" />
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="1240:128329" data-name="Price information basis">
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128330" data-name="Field label row">
                    <p className="[word-break:break-word] font-['Pretendard:Bold'] h-full leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[129px]">가격 정보 기준(필수)</p>
                  </div>
                  <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128333" data-name="Basis choices">
                    <button className="bg-[var(--ax-button-bg-selected,#f3f3f3)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1240:128334" data-name="Choice / 실제 기록">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1240:128334;215:1695">
                        실제 기록
                      </p>
                    </button>
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1240:128335" data-name="Choice / 예상·예정">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128335;215:1655">
                        예상값
                      </p>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1240:128336">
                    제작 전이라면 예상 가격으로 기록할 수 있어요.
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128337" data-name="Section / 옵션 구성">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1240:128338">
                옵션 구성
              </p>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128339" data-name="Option dimensions">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="1240:128342" data-name="Option dimension / 컬러">
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1240:128343" data-name="Field label row">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[66px]" data-node-id="1240:128344">
                      컬러(필수)
                    </p>
                  </div>
                  <div className="content-center flex flex-wrap gap-[var(--ax-space-16,16px)] gap-y-[8px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128346" data-name="Option values">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--text\/secondary,#666)] w-[154px]" data-node-id="1246:76846">
                      컬러를 1개 이상 추가하세요.
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128350" data-name="Add option value">
                    <AxHfAccountNameInput className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-0,0px)] h-[48px] items-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" value="컬러 이름 입력" />
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1240:128352" data-name="Action / 컬러 추가">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128352;215:1232">
                        컬러 추가
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="1240:128353" data-name="Option dimension / 크기·규격">
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1240:128354" data-name="Field label row">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[98px]" data-node-id="1240:128355">
                      크기·규격(필수)
                    </p>
                  </div>
                  <div className="content-center flex flex-wrap gap-[var(--ax-space-16,8px_16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128357" data-name="Option values">
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[48px] items-center min-h-[48px] pl-[var(--ax-space-16,16px)] pr-[var(--ax-space-0,0px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0" data-node-id="1240:128358" data-name="Option / S · 둘레 16cm">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128358;332:436">
                        S · 둘레 16cm
                      </p>
                      <div className="content-stretch flex gap-[var(--ax-space-0,0px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[48px]" data-node-id="I1240:128358;332:437" data-name="Remove value">
                        <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128358;332:437;273:398" data-name="Icon">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
                        </div>
                      </div>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[48px] items-center min-h-[48px] pl-[var(--ax-space-16,16px)] pr-[var(--ax-space-0,0px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0" data-node-id="1240:128359" data-name="Option / M · 둘레 18cm">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128359;332:436">
                        M · 둘레 18cm
                      </p>
                      <div className="content-stretch flex gap-[var(--ax-space-0,0px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[48px]" data-node-id="I1240:128359;332:437" data-name="Remove value">
                        <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128359;332:437;273:398" data-name="Icon">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128361" data-name="Add option value">
                    <AxHfAccountNameInput className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-0,0px)] h-[48px] items-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" value="규격명·치수 입력" />
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1240:128363" data-name="Action / 크기·규격 추가">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128363;215:1232">
                        크기·규격 추가
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] h-[44px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128364" data-name="Option actions">
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="1240:128365" data-name="Combination summary states">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1240:128366">
                    컬러 0개 · 크기 2개 · 옵션 0개 — 컬러를 추가하면 조합이 만들어져요.
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1240:128370">
                값을 추가하면 조합이 생성됩니다. 제작·판매 이력이 있는 옵션은 삭제 대신 사용 중지로 관리합니다.
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128371" data-name="Section / 옵션별 가격">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1240:128372">
                옵션별 가격
              </p>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128373" data-name="Price table">
                <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1240:128374" data-name="Price table header">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="1240:128375">
                    옵션
                  </p>
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[255.333px]" data-node-id="1240:128376" data-name="Field label row">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1240:128377">
                      제작원가(필수)
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[255.333px]" data-node-id="1240:128379" data-name="Field label row">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1240:128380">
                      판매가(필수)
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="1240:128382">
                    금액 기준
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="1246:76847">
                  아직 생성된 옵션이 없어요. 컬러와 크기·규격을 모두 입력해 주세요.
                </p>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1240:128392">
                옵션의 금액을 수정해도 다른 옵션의 금액은 유지돼요.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-solid border-t content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128393" data-name="Pinned footer">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center min-h-[88px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-16,16px)] relative shrink-0 w-[1080px]" data-node-id="1240:128394" data-name="Sticky action bar">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1240:128395">
              작성 중 · 내용 저장됨
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1240:128396" data-name="Action / 나가기">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128396;215:1232">
                나가기
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1240:128397" data-name="Action / 이전: 기본 정보">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128397;215:1232">
                이전: 기본 정보
              </p>
            </div>
            <div className="bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1240:128398" data-name="Action / 다음: 수량·확인">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-disabled,#a3a3a3)] whitespace-nowrap" data-node-id="I1240:128398;213:1282">
                다음: 수량·확인
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}