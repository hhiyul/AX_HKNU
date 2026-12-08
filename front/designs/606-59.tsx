const imgCheckIcon = "/assets/5d674cb5-597c-4a92-a6a1-14b0348cb377.svg";
const imgAxIconHome = "/assets/02792ce6-868c-4a72-8321-546dfbc7fbda.svg";
const imgAxIconFolderPlus = "/assets/4f2d8e12-f48a-4b7a-bc63-c2e1eabc20b1.svg";
const imgUploadedBrandImage = "/assets/afbc29a7-c4a4-4ff4-bf37-e2105f357440.png";
const imgAxAvatarImageDefault = "/assets/4c597b59-c159-4aa5-befa-f0d60f992a01.svg";
const imgIcon = "/assets/e4349683-47f2-46d3-86f0-2e6ce3f4c5b7.svg";
const imgIcon1 = "/assets/cfa5adfd-a47c-4199-82a7-e192d79e5e1b.svg";
const imgIcon2 = "/assets/883183d6-c373-40af-868d-0df347b4105e.svg";
const imgIcon3 = "/assets/61555816-9e78-4697-a328-e7de17f9d992.svg";
const imgIcon4 = "/assets/6a08cebb-6497-4d2a-99e8-9bb659434468.svg";
const imgGroup = "/assets/c7978076-dcb0-4bee-b302-dd0a7fe700fc.svg";
const imgGroup1 = "/assets/5cd3ec04-fcb2-47a9-a3d9-37c1ccfd37b8.svg";
const imgIcon5 = "/assets/39b2774d-43f4-4f88-9194-1e2abd9fe698.svg";
const imgIcon6 = "/assets/d9e1dd8d-ae40-41e5-a56a-f2ba3385fc6e.svg";
const imgLeadingIcon = "/assets/995e95b1-25bc-493d-ae83-f1044d8da8f3.svg";
const imgLeadingIcon1 = "/assets/87e98876-003b-4b1d-9165-b58d5bfeb4fd.svg";
const imgLeadingIcon2 = "/assets/4dfaec4f-5b4a-48c9-82db-947230eb5e6a.svg";
const imgLeadingIcon3 = "/assets/c7327e6a-9925-40c1-8988-83e971d95d23.svg";
const imgLeadingIcon4 = "/assets/8d0977c5-2a10-4c64-9c1a-14e49da3db58.svg";
const imgLeadingIcon5 = "/assets/467c7b56-a13d-40b6-9726-004d43f2aad6.svg";
const imgLeadingIcon6 = "/assets/cf7629a6-2ea7-4cdc-868f-d32a0d90920b.svg";
const imgAxIconX = "/assets/0f1f8c3a-c8de-4671-8166-5dd3363e4126.svg";

function AiReferenceCheckboxVisualOn({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[44px]"} data-node-id="766:46493" data-name="AI / Reference checkbox visual / On">
      <div className="absolute bg-[var(--ax-button-bg-default,#461c18)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex items-center justify-center left-[12px] overflow-clip rounded-[var(--ax-radius-4,4px)] size-[20px] top-[12px]" data-node-id="766:46494" data-name="Checkbox box">
        <div className="relative shrink-0 size-[16px]" data-node-id="766:46495" data-name="Check icon">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckIcon} />
        </div>
      </div>
    </div>
  );
}

function AiReferenceCheckboxVisualOff({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[44px]"} data-node-id="766:46490" data-name="AI / Reference checkbox visual / Off">
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-strong,#848484)] border-solid content-stretch flex items-center justify-center left-[12px] overflow-clip rounded-[var(--ax-radius-4,4px)] size-[20px] top-[12px]" data-node-id="766:46491" data-name="Checkbox box" />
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

type AxHfBrandItemImageOrInitialProps = {
  className?: string;
  initial?: string;
  selected?: boolean;
  showImage?: boolean;
};

function AxHfBrandItemImageOrInitial({ className, initial = "온", selected = true, showImage = false }: AxHfBrandItemImageOrInitialProps) {
  return (
    <div className={className || "bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] size-[44px]"} data-node-id="1391:76320" data-name="AX / HF / Brand item / image or initial">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="1391:76321">
        {initial}
      </p>
      {showImage && (
        <div className="absolute left-0 rounded-[12px] size-[44px] top-0" data-node-id="1391:76322" data-name="Uploaded brand image">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgUploadedBrandImage} />
        </div>
      )}
      {selected && <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="1391:76323" data-name="Selected brand outline" />}
    </div>
  );
}

export default function OverlayAi() {
  return (
    <div className="relative size-full" data-node-id="606:59" data-name="OVERLAY / AI 참고 범위 선택">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] h-[1080px] items-start left-0 overflow-clip p-[var(--ax-space-0,0px)] top-0 w-[1920px]" data-node-id="1168:67424" data-name="Origin screen / AI context">
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1168:67425" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1168:67425;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1168:67425;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1168:67425;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1168:67425;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1168:67425;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1168:67425;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1168:67425;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1168:67425;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I1168:67425;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1168:67426" data-name="Navigation / chat">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1168:67426;182:15153" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1168:67426;182:15154">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1168:67426;182:15155">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1168:67426;182:15156">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1168:67426;182:15157" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67426;182:15158" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67426;182:15158;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67426;1372:50" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67426;1372:50;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67426;1372:50;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67426;182:15163" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67426;182:15163;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67426;182:15163;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67426;182:15168" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67426;182:15168;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67426;182:15168;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67426;182:15173" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67426;182:15173;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67426;182:15173;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67426;182:15178" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67426;182:15178;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67426;182:15178;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67426;182:15183" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1168:67426;182:15183;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I1168:67426;182:15183;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1168:67426;182:15183;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67426;182:15183;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1168:67426;182:15188" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67426;182:15189" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67426;182:15189;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67426;182:15189;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67426;182:15194" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67426;182:15194;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67426;182:15194;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="1168:67427" data-name="Workspace">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] h-[100px] items-start overflow-clip pb-[24px] pt-[32px] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1440px]" data-node-id="1168:67428" data-name="Conversation header">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="1168:67429" data-name="Conversation identity">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1168:67430">
                칠보 팔찌 활용 시작하기
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1168:67432" data-name="Action / 참고 정보">
              <div className="relative shrink-0 size-[20px]" data-node-id="I1168:67432;215:1228" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1168:67432;215:1232">
                참고 정보
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1168:67433" data-name="Action / 지난 대화">
              <div className="relative shrink-0 size-[20px]" data-node-id="I1168:67433;215:1228" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1168:67433;215:1232">
                지난 대화
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1168:67434" data-name="Action / 새 대화">
              <div className="relative shrink-0 size-[20px]" data-node-id="I1168:67434;215:1228" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1168:67434;215:1232">
                새 대화
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-[1008px]" data-node-id="1168:67435" data-name="Conversation viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip px-[32px] py-[var(--ax-space-32,32px)] relative shrink-0 w-full" data-node-id="1168:67436" data-name="Conversation stream">
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1168:67437" data-name="User message aligned right">
                <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="1168:67438" data-name="Reading margin" />
                <div className="bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-14,14px)] shrink-0 w-[408px]" data-node-id="1168:67439" data-name="User message">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1168:67439;200:348">
                    포장 메모를 보고, 공방에 확인할 내용과 다음 할 일을 정리해줘.
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col items-start p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="1168:67440" data-name="Assistant message">
                <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full whitespace-pre-wrap" data-node-id="I1168:67440;330:25000">
                  <p className="leading-[1.5] mb-0">공방에 확인할 내용은 세 가지예요.</p>
                  <p className="leading-[1.5] mb-0">​</p>
                  <p className="leading-[1.5] mb-0">• 제작 가능 수량과 추가 제작에 걸리는 기간</p>
                  <p className="leading-[1.5] mb-0">• 제품 검수·포장에 필요한 기간</p>
                  <p className="leading-[1.5] mb-0">• 포장재 발주일과 도착 예정일</p>
                  <p className="leading-[1.5] mb-0">​</p>
                  <p className="leading-[1.5] mb-0">확인한 내용은 펀딩 문서의 제작·배송 계획에 반영할 수 있어요.</p>
                  <p className="leading-[1.5]">필요하면 확인할 일을 날짜와 함께 정리해드릴게요.</p>
                </div>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1168:67441" data-name="Action / 참고 자료 2개">
                <div className="relative shrink-0 size-[20px]" data-node-id="I1168:67441;215:1228" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1168:67441;215:1232">
                  참고 자료 2개 보기
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1168:67445" data-name="Answer actions">
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1168:67446" data-name="Action / 답변 복사">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I1168:67446;215:1228" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1168:67446;215:1232">
                    복사
                  </p>
                </div>
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1168:67447" data-name="Action / 할 일로 정리">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I1168:67447;213:1238" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon4} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1168:67447;213:1242">
                    할 일로 정리
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1168:67450" data-name="Action / 더보기">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1168:67450;215:1232">
                    더보기
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[210px] items-start overflow-clip pt-[24px] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1008px]" data-node-id="1168:67451" data-name="Composer dock">
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-14,14px)] shrink-0 w-full" data-node-id="1168:67452" data-name="Pinned chat composer">
              <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1168:67452;200:360" data-name="Field / 메시지">
                <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[56px] items-start min-h-[56px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-8,8px)] relative shrink-0 w-full" data-node-id="I1168:67452;200:360;225:332" data-name="Input">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1168:67452;200:360;225:333">
                    이어서 질문하거나 다음 작업을 요청하세요.
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1168:67452;200:365" data-name="Composer actions">
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1168:67452;200:366" data-name="Action / 참고 자료">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I1168:67452;200:366;215:1228" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon5} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1168:67452;200:366;215:1232">
                    참고 범위
                  </p>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1168:67452;200:368">
                  선택한 자료만 참고
                </p>
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1168:67452;200:369" data-name="Action / 보내기">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I1168:67452;200:369;213:1238" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon6} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1168:67452;200:369;213:1242">
                    보내기
                  </p>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="1168:67453">
              AI 답변은 틀릴 수 있어요. 문서나 일정에 반영하기 전에 확인해주세요.
            </p>
            <button className="absolute bg-[var(--ax-bg-surface,white)] block cursor-pointer h-[44px] left-[25px] opacity-0 top-[105px] w-[114px]" data-node-id="1168:67454" data-name="HIT / Open reference scope / 179:22271" />
            <div className="absolute h-[20px] left-0 top-0 w-[1008px]" data-node-id="1168:67455" data-name="AI / Persistent input label">
              <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[1.5] left-0 not-italic text-[17px] text-[color:var(--ax-text-primary,#222)] top-0 w-[1008px]" data-node-id="I1168:67455;757:46392">
                AI에게 질문하기
              </p>
            </div>
          </div>
          <div className="absolute bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[24px] h-[671px] items-start left-[1120px] p-[24px] top-[120px] w-[408px]" data-node-id="1168:67456" data-name="AI history / Persistent conversation list">
            <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[8px] h-[46px] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[17px] w-full" data-node-id="I1168:67456;728:3" data-name="AI history / Current project">
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1168:67456;728:4">
                현재 프로젝트
              </p>
              <p className="min-w-full relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I1168:67456;728:5">
                칠보 팔찌 컬렉션
              </p>
            </div>
            <div className="bg-[var(--ax-border-subtle,#e4e1de)] h-px relative shrink-0 w-full" data-node-id="I1168:67456;728:6" data-name="Divider" />
            <div className="content-stretch flex gap-[16px] h-[44px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I1168:67456;728:7" data-name="AI history / Heading">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1168:67456;728:8">
                지난 대화
              </p>
              <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[86px]" data-node-id="I1168:67456;728:14" data-name="AI history source / Open all conversations">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67456;728:14;215:1172">
                  전체 대화 보기
                </p>
              </a>
            </div>
            <div className="content-stretch cursor-pointer flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px overflow-clip relative w-full" data-node-id="I1168:67456;728:20" data-name="AI history / Recent conversation list">
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I1168:67456;728:21" data-name="AI history source / c1">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1168:67456;728:22" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I1168:67456;728:23">
                    칠보 팔찌 활용 시작하기
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I1168:67456;728:26" data-name="AI history source / c2">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1168:67456;728:27" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I1168:67456;728:28">
                    제품 촬영 준비
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I1168:67456;728:31" data-name="AI history source / c3">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1168:67456;728:32" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I1168:67456;728:33">
                    펀딩 리워드 구성
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I1168:67456;728:36" data-name="AI history source / c4">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1168:67456;728:37" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I1168:67456;728:38">
                    SNS 소개글 다듬기
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I1168:67456;728:41" data-name="AI history source / c5">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1168:67456;728:42" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I1168:67456;728:43">
                    공방 제작 일정 확인
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I1168:67456;728:46" data-name="AI history source / c6">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1168:67456;728:47" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I1168:67456;728:48">
                    포장재 발주 확인
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I1168:67456;728:51" data-name="AI history source / c7">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1168:67456;728:52" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I1168:67456;728:53">
                    사업계획서 구성
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I1168:67456;728:56" data-name="AI history source / c8">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1168:67456;728:57" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I1168:67456;728:58">
                    브랜드 소개 정리
                  </p>
                </div>
              </a>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I1168:67456;728:61">
              제목을 누르면 이전 대화를 이어갈 수 있어요.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-inverse,rgba(0,0,0,0.4))] h-[var(--wf-canvas-height,1080px)] left-0 top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="1168:67457" data-name="Dialog dim / shared" />
      <div className="absolute content-stretch flex flex-col gap-[24px] h-[658px] items-start left-[600px] overflow-clip p-[32px] rounded-[8px] top-[211px] w-[720px]" data-node-id="1168:67423" data-name="Dialog panel / AI scope">
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid inset-[0_0_-2890px_0] rounded-[var(--ax-radius-8,8px)]" data-node-id="606:60" data-name="Dialog surface / shared" />
        <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="606:61" data-name="Dialog heading">
          <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] items-center min-h-[48px] min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="606:64" data-name="AI dialog / Scope header">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I606:64;273:414">
              AI가 참고할 정보를 확인하세요.
            </p>
            <div className="content-stretch cursor-pointer flex items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[6px] shrink-0 size-[44px]" data-node-id="I606:64;273:415" data-name="Close control">
              <div className="relative shrink-0 size-[20px]" data-node-id="I606:64;273:415;215:1588" data-name="AX / Icon / x">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
              </div>
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="606:65">
          AI가 답변할 때 참고할 자료를 선택하세요.
        </p>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="606:69" data-name="Source selection">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="637:43796" data-name="Scope group / Brand">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="637:43797">
              브랜드 공통
            </p>
            <div className="content-stretch cursor-pointer flex flex-col h-[52px] items-start relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-full" data-node-id="637:43798" data-name="Reference checkbox / 브랜드 자료">
              <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[52px] items-center overflow-clip px-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-full" data-node-id="I637:43798;637:43785" data-name="Scope toggle / Brand / On">
                <AiReferenceCheckboxVisualOff className="relative shrink-0 size-[44px]" />
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="I637:43798;637:43789">
                  브랜드 소개·말투·공통 자료
                </p>
              </button>
              <button className="absolute bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[52px] items-center left-0 overflow-clip px-[var(--ax-space-8,8px)] right-0 rounded-[var(--ax-radius-4,4px)] top-0" data-node-id="I637:43798;637:43790" data-name="Scope toggle / Brand / Off">
                <AiReferenceCheckboxVisualOn className="relative shrink-0 size-[44px]" />
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="I637:43798;637:43795">
                  브랜드 소개·말투·공통 자료
                </p>
              </button>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="637:43810" data-name="Scope group / Project">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="637:43811">
              현재 프로젝트 · 칠보 팔찌 컬렉션
            </p>
            <div className="content-stretch cursor-pointer flex flex-col h-[52px] items-start relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-full" data-node-id="637:43812" data-name="Reference checkbox / 제품">
              <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[52px] items-center overflow-clip px-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-full" data-node-id="I637:43812;637:43785" data-name="Scope toggle / Product / On">
                <AiReferenceCheckboxVisualOff className="relative shrink-0 size-[44px]" />
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="I637:43812;637:43789">
                  제품 정보 · 칠보 컬러 팔찌
                </p>
              </button>
              <button className="absolute bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[52px] items-center left-0 overflow-clip px-[var(--ax-space-8,8px)] right-0 rounded-[var(--ax-radius-4,4px)] top-0" data-node-id="I637:43812;637:43790" data-name="Scope toggle / Product / Off">
                <AiReferenceCheckboxVisualOn className="relative shrink-0 size-[44px]" />
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="I637:43812;637:43795">
                  제품 정보 · 칠보 컬러 팔찌
                </p>
              </button>
            </div>
            <div className="content-stretch cursor-pointer flex flex-col h-[52px] items-start relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-full" data-node-id="637:43824" data-name="Reference checkbox / 문서">
              <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[52px] items-center overflow-clip px-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-full" data-node-id="I637:43824;637:43785" data-name="Scope toggle / Documents / On">
                <AiReferenceCheckboxVisualOff className="relative shrink-0 size-[44px]" />
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="I637:43824;637:43789">
                  문서 · 펀딩·사업계획서·SNS 글
                </p>
              </button>
              <button className="absolute bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[52px] items-center left-0 overflow-clip px-[var(--ax-space-8,8px)] right-0 rounded-[var(--ax-radius-4,4px)] top-0" data-node-id="I637:43824;637:43790" data-name="Scope toggle / Documents / Off">
                <AiReferenceCheckboxVisualOn className="relative shrink-0 size-[44px]" />
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="I637:43824;637:43795">
                  문서 · 펀딩·사업계획서·SNS 글
                </p>
              </button>
            </div>
            <div className="content-stretch cursor-pointer flex flex-col h-[52px] items-start relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-full" data-node-id="637:43836" data-name="Reference checkbox / 참고 자료">
              <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[52px] items-center overflow-clip px-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-full" data-node-id="I637:43836;637:43785" data-name="Scope toggle / References / On">
                <AiReferenceCheckboxVisualOff className="relative shrink-0 size-[44px]" />
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="I637:43836;637:43789">
                  참고 자료 · 포장 메모·견적서·거래처
                </p>
              </button>
              <button className="absolute bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[52px] items-center left-0 overflow-clip px-[var(--ax-space-8,8px)] right-0 rounded-[var(--ax-radius-4,4px)] top-0" data-node-id="I637:43836;637:43790" data-name="Scope toggle / References / Off">
                <AiReferenceCheckboxVisualOn className="relative shrink-0 size-[44px]" />
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="I637:43836;637:43795">
                  참고 자료 · 포장 메모·견적서·거래처
                </p>
              </button>
            </div>
            <div className="content-stretch cursor-pointer flex flex-col h-[52px] items-start relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-full" data-node-id="637:43848" data-name="Reference checkbox / 할 일·정산">
              <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[52px] items-center overflow-clip px-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-full" data-node-id="I637:43848;637:43785" data-name="Scope toggle / Tasks / On">
                <AiReferenceCheckboxVisualOff className="relative shrink-0 size-[44px]" />
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="I637:43848;637:43789">
                  할 일·정산 기록
                </p>
              </button>
              <button className="absolute bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[52px] items-center left-0 overflow-clip px-[var(--ax-space-8,8px)] right-0 rounded-[var(--ax-radius-4,4px)] top-0" data-node-id="I637:43848;637:43790" data-name="Scope toggle / Tasks / Off">
                <AiReferenceCheckboxVisualOn className="relative shrink-0 size-[44px]" />
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="I637:43848;637:43795">
                  할 일·정산 기록
                </p>
              </button>
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="606:75">
          선택한 범위는 다음 요청부터 적용돼요. 모두 해제하면 자료 없이 대화해요.
        </p>
        <div className="content-stretch flex gap-[var(--ax-space-12,12px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="606:76" data-name="Dialog footer / actions">
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="606:77" data-name="AI dialog / Scope source summary">
            <div className="relative shrink-0 size-[20px]" data-node-id="I606:77;215:1228" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I606:77;215:1232">
              참고 자료 요약
            </p>
          </div>
          <div className="flex flex-row items-center self-stretch" data-node-id="606:78">
            <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] h-full items-center justify-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0" data-name="Scope apply">
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="606:79" data-name="AI dialog / Scope cancel">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I606:79;215:1397">
                  취소
                </p>
              </div>
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="606:80" data-name="AI dialog / Scope apply">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I606:80;213:1242">
                  선택한 범위 적용
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}