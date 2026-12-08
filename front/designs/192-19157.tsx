const imgAxIconHome = "/assets/b05d6ea6-15fc-422c-9633-c01716daed7e.svg";
const imgAxIconFolderPlus = "/assets/1656f557-cc5f-422a-a07d-a0b977d3fa51.svg";
const imgAxAvatarImageDefault = "/assets/8a846050-50d1-4f31-b06e-a088a2c13aea.svg";
const imgIcon = "/assets/ddd9c621-2c06-4bb8-a6a9-8529afdb0b3c.svg";
const imgIcon1 = "/assets/557e50c5-c7ba-459d-bf02-19f02dbe6900.svg";
const imgIcon2 = "/assets/1bdff7b9-f89a-4b6d-8b90-d74f1f1db66a.svg";
const imgIcon3 = "/assets/24da02c5-58f0-44c5-ab48-9f958a19d874.svg";
const imgIcon4 = "/assets/27a6e0ff-8316-4e57-9480-32ba876643bc.svg";
const imgGroup = "/assets/eb1c5818-116e-4057-827d-796395fa885c.svg";
const imgGroup1 = "/assets/27a2cfd5-8fed-41b0-8276-705699ededef.svg";
const imgIcon5 = "/assets/c0e722d2-44ba-4f51-9183-3899b231e053.svg";
const imgIcon6 = "/assets/19bb8a66-f780-4040-a48e-9634b7fe4b42.svg";

type AxHfContextualAiSingle960Props = {
  className?: string;
  hint?: string;
  label?: string;
  showHint?: boolean;
  value?: string;
};

function AxHfContextualAiSingle960({ className, hint = "입력 안내", label = "항목 이름", showHint = true, value = "내용을 입력하세요." }: AxHfContextualAiSingle960Props) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[960px]"} data-node-id="457:30082" data-name="AX / HF / Contextual AI single / 960">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[960px]" data-node-id="457:30083">
        {label}
      </p>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[960px]" data-node-id="457:30084" data-name="Input">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[928px]" data-node-id="457:30085">
          {value}
        </p>
      </div>
      {showHint && (
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[960px]" data-node-id="457:30086">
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

export default function Aai3Applied() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] items-start relative size-full" data-node-id="192:19157" data-name="AAI-3 / APPLIED">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="192:19158" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I192:19158;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I192:19158;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I192:19158;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I192:19158;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I192:19158;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I192:19158;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I192:19158;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I192:19158;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I192:19158;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I192:19158;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I192:19158;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I192:19158;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="192:19159" data-name="Navigation / accounting">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I192:19159;182:15106" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I192:19159;182:15107">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I192:19159;182:15108">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I192:19159;182:15109">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I192:19159;182:15110" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I192:19159;182:15111" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I192:19159;182:15111;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I192:19159;1372:45" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I192:19159;1372:45;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I192:19159;1372:45;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I192:19159;182:15116" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I192:19159;182:15116;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I192:19159;182:15116;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I192:19159;182:15121" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I192:19159;182:15121;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I192:19159;182:15121;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I192:19159;182:15126" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I192:19159;182:15126;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I192:19159;182:15126;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I192:19159;182:15131" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I192:19159;182:15131;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I192:19159;182:15131;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I192:19159;182:15136" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I192:19159;182:15136;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I192:19159;182:15136;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I192:19159;182:15136;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I192:19159;182:15136;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I192:19159;182:15141" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I192:19159;182:15142" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I192:19159;182:15142;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I192:19159;182:15142;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I192:19159;182:15147" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I192:19159;182:15147;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I192:19159;182:15147;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] h-full items-center min-w-px overflow-clip px-[88px] relative" data-node-id="192:19160" data-name="Workspace">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-start min-h-px overflow-x-clip overflow-y-auto pb-[32px] pt-[var(--ax-space-32,32px)] relative w-full" data-node-id="192:19163" data-name="Content scroll">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip relative shrink-0 w-[960px]" data-node-id="192:19164" data-name="Reading column">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-[960px]" data-node-id="192:19166">
              수입·지출을 기록해요.
            </p>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="192:19167" data-name="Form">
              <AxHfContextualAiSingle960 className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-[960px]" hint="" label="구분" showHint={false} value="지출" />
              <AxHfContextualAiSingle960 className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-[960px]" hint="" label="내역(필수)" showHint={false} value="포장 상자 추가 구입" />
              <AxHfContextualAiSingle960 className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-[960px]" hint="" label="금액(필수)" showHint={false} value="20,000" />
              <AxHfContextualAiSingle960 className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-[960px]" hint="" label="날짜(필수)" showHint={false} value="2026.12.04" />
              <AxHfContextualAiSingle960 className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-[960px]" hint="" label="메모" showHint={false} value="추가 포장재 구매" />
            </div>
            <div className="content-start cursor-pointer flex flex-wrap gap-[var(--ax-space-12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="192:19173" data-name="Actions">
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="192:19174" data-name="ACTION / 기록 저장">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I192:19174;213:1242">
                  기록 저장
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="192:19175" data-name="ACTION / 금액 오류 확인">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I192:19175;215:1232">
                  금액 오류 확인
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="192:19176" data-name="ACTION / 취소">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I192:19176;215:1397">
                  취소
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}