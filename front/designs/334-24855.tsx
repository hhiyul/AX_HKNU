const imgAxIconHome = "/assets/84185f14-ce81-44f2-b18a-e30c8e2b2bbe.svg";
const imgAxIconFolderPlus = "/assets/8015e125-3118-4378-9c25-d2217886e6ee.svg";
const imgUploadedBrandImage = "/assets/2f93d99b-0826-474b-8dc9-2de6063849a0.png";
const imgAxAvatarImageDefault = "/assets/0c63fe45-496f-4e78-8e28-b3433d6eb1da.svg";
const imgIcon = "/assets/6d784da9-5ce9-46e3-baee-dc30d5ff11e8.svg";
const imgIcon1 = "/assets/493ab6c8-cd3d-413f-89c0-f53a4f9e656c.svg";
const imgIcon2 = "/assets/e5040abd-666f-4cc4-9798-415ddf2a3650.svg";
const imgIcon3 = "/assets/e4c2afb5-c14a-4034-9b91-b3c82caa75de.svg";
const imgIcon4 = "/assets/86503e91-72f2-4351-bc31-12ff753de760.svg";
const imgGroup = "/assets/099d3a58-4082-425c-9884-9ac2586366a2.svg";
const imgGroup1 = "/assets/b7dae296-7eca-47bb-a19a-69722c600b46.svg";
const imgIcon5 = "/assets/470900bf-1880-4db0-b8b5-c5e0a25ce11a.svg";
const imgIcon6 = "/assets/4239cca6-227f-44aa-b7c0-be087b1bb056.svg";
const imgIcon7 = "/assets/6b86e90c-b694-42be-af58-ef26a738382a.svg";
const imgIcon8 = "/assets/7d92418d-0b98-46b4-b581-7451ffbc7a71.svg";

type AxHfField592SingleLineProps = {
  className?: string;
  hint?: string;
  label?: string;
  showHint?: boolean;
  value?: string;
};

function AxHfField592SingleLine({ className, hint = "입력 안내", label = "항목 이름", showHint = true, value = "내용을 입력하세요." }: AxHfField592SingleLineProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[592px]"} data-node-id="400:24316" data-name="AX / HF / Field / 592 / Single line">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="400:24317">
        {label}
      </p>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="400:24318" data-name="Input">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[560px]" data-node-id="400:24319">
          {value}
        </p>
      </div>
      {showHint && (
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="400:24320">
          {hint}
        </p>
      )}
    </div>
  );
}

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

function HfOverlayContextProductOptionsHost({ className }: { className?: string }) {
  return (
    <div className={className || "h-[1080px] overflow-clip relative w-[1920px]"} data-node-id="1158:79594" data-name="HF / Overlay context / Product options host">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[1080px] items-start left-0 overflow-clip top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="1158:79595" data-name="Source viewport context">
        <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1158:79596" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79596;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1158:79596;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1158:79596;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1158:79596;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1158:79596;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1158:79596;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1158:79596;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1158:79596;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I1158:79596;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1158:79597" data-name="Navigation / products">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1158:79597;182:14965" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1158:79597;182:14966">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1158:79597;182:14967">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1158:79597;182:14968">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1158:79597;182:14969" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:79597;182:14970" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:79597;182:14970;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:79597;1372:30" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:79597;1372:30;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:79597;1372:30;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:79597;182:14975" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:79597;182:14975;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:79597;182:14975;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:79597;182:14980" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:79597;182:14980;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:79597;182:14980;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:79597;182:14985" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:79597;182:14985;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:79597;182:14985;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:79597;182:14990" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:79597;182:14990;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:79597;182:14990;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:79597;182:14995" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1158:79597;182:14995;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I1158:79597;182:14995;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1158:79597;182:14995;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:79597;182:14995;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1158:79597;182:15000" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:79597;182:15001" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:79597;182:15001;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:79597;182:15001;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:79597;182:15006" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:79597;182:15006;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:79597;182:15006;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="1158:79598" data-name="Workspace">
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="1158:79599" data-name="Local screen heading">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1158:79600">
              컬러·크기별 옵션과 가격을 정리하세요
            </p>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1158:79601">
              칠보 컬러 팔찌 · 기본 금액을 적용하고 필요한 옵션만 수정할 수 있어요.
            </p>
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79602" data-name="Registration steps">
              <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] h-[64px] items-center leading-[1.5] min-w-px not-italic px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] text-[color:var(--ax-text-primary,#222)]" data-node-id="1158:79603" data-name="Step / 1">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[17px] w-[28px]" data-node-id="I1158:79603;103:16">
                  1
                </p>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="I1158:79603;103:17" data-name="Step label">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[17px] w-full" data-node-id="I1158:79603;103:18">
                    기본 정보
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1158:79603;103:19">
                    입력 완료
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-2 border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] h-[64px] items-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="1158:79604" data-name="Step / 2">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[28px]" data-node-id="I1158:79604;103:16">
                  2
                </p>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="I1158:79604;103:17" data-name="Step label">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1158:79604;103:18">
                    옵션·가격
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] h-[64px] items-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="1158:79605" data-name="Step / 3">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[28px]" data-node-id="I1158:79605;103:16">
                  3
                </p>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="I1158:79605;103:17" data-name="Step label">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1158:79605;103:18">
                    수량·확인
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="1158:79606" data-name="Content viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="1158:79607" data-name="Scrollable content">
              <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79608" data-name="Section / 기본 가격">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1158:79609">
                  기본 가격
                </p>
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79610" data-name="Basic prices">
                  <AxHfField34933SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="기본 제작원가(필수)" showHint={false} value="12,000원" />
                  <AxHfField34933SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="기본 판매가(필수)" showHint={false} value="30,000원" />
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="1158:79613" data-name="Price information basis">
                    <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79614" data-name="Field label row">
                      <p className="[word-break:break-word] font-['Pretendard:Bold'] h-full leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[129px]">가격 정보 기준(필수)</p>
                    </div>
                    <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79617" data-name="Basis choices">
                      <button className="bg-[var(--ax-button-bg-selected,#f3f3f3)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:79618" data-name="Choice / 실제 기록">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1158:79618;215:1695">
                          실제 기록
                        </p>
                      </button>
                      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:79619" data-name="Choice / 예상·예정">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79619;215:1655">
                          예상값
                        </p>
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1158:79620">
                      제작 전이라면 예상 가격으로 기록할 수 있어요.
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79621" data-name="Section / 옵션 구성">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1158:79622">
                  옵션 구성
                </p>
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79623" data-name="Option dimensions">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="1158:79626" data-name="Option dimension / 컬러">
                    <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1158:79627" data-name="Field label row">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[66px]" data-node-id="1158:79628">
                        컬러(필수)
                      </p>
                    </div>
                    <div className="content-center flex flex-wrap gap-[var(--ax-space-16,8px_16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79630" data-name="Option values">
                      <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[48px] items-center min-h-[48px] pl-[var(--ax-space-16,16px)] pr-[var(--ax-space-0,0px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:79631" data-name="Option / 레드">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79631;332:436">
                          레드
                        </p>
                        <div className="content-stretch flex gap-[var(--ax-space-0,0px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[48px]" data-node-id="I1158:79631;332:437" data-name="Remove value">
                          <div className="relative shrink-0 size-[24px]" data-node-id="I1158:79631;332:437;273:398" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
                          </div>
                        </div>
                      </div>
                      <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[48px] items-center min-h-[48px] pl-[var(--ax-space-16,16px)] pr-[var(--ax-space-0,0px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:79632" data-name="Option / 블루">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79632;332:436">
                          블루
                        </p>
                        <div className="content-stretch flex gap-[var(--ax-space-0,0px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[48px]" data-node-id="I1158:79632;332:437" data-name="Remove value">
                          <div className="relative shrink-0 size-[24px]" data-node-id="I1158:79632;332:437;273:398" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79634" data-name="Add option value">
                      <AxHfAccountNameInput className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-0,0px)] h-[48px] items-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" value="컬러 이름 입력" />
                      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:79636" data-name="Action / 컬러 추가">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79636;215:1232">
                          컬러 추가
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="1158:79637" data-name="Option dimension / 크기·규격">
                    <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1158:79638" data-name="Field label row">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[98px]" data-node-id="1158:79639">
                        크기·규격(필수)
                      </p>
                    </div>
                    <div className="content-center flex flex-wrap gap-[var(--ax-space-16,8px_16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79641" data-name="Option values">
                      <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[48px] items-center min-h-[48px] pl-[var(--ax-space-16,16px)] pr-[var(--ax-space-0,0px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0" data-node-id="1158:79642" data-name="Option / S · 둘레 16cm">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79642;332:436">
                          S · 둘레 16cm
                        </p>
                        <div className="content-stretch flex gap-[var(--ax-space-0,0px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[48px]" data-node-id="I1158:79642;332:437" data-name="Remove value">
                          <div className="relative shrink-0 size-[24px]" data-node-id="I1158:79642;332:437;273:398" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
                          </div>
                        </div>
                      </div>
                      <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[48px] items-center min-h-[48px] pl-[var(--ax-space-16,16px)] pr-[var(--ax-space-0,0px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0" data-node-id="1158:79643" data-name="Option / M · 둘레 18cm">
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79643;332:436">
                          M · 둘레 18cm
                        </p>
                        <div className="content-stretch flex gap-[var(--ax-space-0,0px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[48px]" data-node-id="I1158:79643;332:437" data-name="Remove value">
                          <div className="relative shrink-0 size-[24px]" data-node-id="I1158:79643;332:437;273:398" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79645" data-name="Add option value">
                      <AxHfAccountNameInput className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-0,0px)] h-[48px] items-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" value="규격명·치수 입력" />
                      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:79647" data-name="Action / 크기·규격 추가">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79647;215:1232">
                          크기·규격 추가
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] h-[44px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79648" data-name="Option actions">
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="1158:79649" data-name="Combination summary states">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1158:79650">
                      컬러 2개 × 크기 2개 = 옵션 4개 · 아래에서 조합과 가격을 확인하세요.
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1158:79654">
                  값을 추가하면 조합이 생성됩니다. 제작·판매 이력이 있는 옵션은 삭제 대신 사용 중지로 관리합니다.
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79655" data-name="Section / 옵션별 가격">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1158:79656">
                  옵션별 가격
                </p>
                <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79657" data-name="Price table">
                  <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1158:79658" data-name="Price table header">
                    <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="1158:79659">
                      옵션
                    </p>
                    <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[255.333px]" data-node-id="1158:79660" data-name="Field label row">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1158:79661">
                        제작원가(필수)
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[255.333px]" data-node-id="1158:79663" data-name="Field label row">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1158:79664">
                        판매가(필수)
                      </p>
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="1158:79666">
                      금액 기준
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1158:79667" data-name="Option price / 레드 / S">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="I1158:79667;103:57">
                      레드 / S
                    </p>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I1158:79667;103:58" data-name="Cost">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79667;103:59">
                        12,000원
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I1158:79667;103:60" data-name="Price">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79667;103:61">
                        30,000원
                      </p>
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="I1158:79667;103:62">
                      기본 금액 적용
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1158:79668" data-name="Option price / 레드 / M">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="I1158:79668;103:57">
                      레드 / M
                    </p>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I1158:79668;103:58" data-name="Cost">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79668;103:59">
                        13,000원
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I1158:79668;103:60" data-name="Price">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79668;103:61">
                        35,000원
                      </p>
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="I1158:79668;103:62">
                      개별 금액
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1158:79669" data-name="Option price / 블루 / S">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="I1158:79669;103:57">
                      블루 / S
                    </p>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I1158:79669;103:58" data-name="Cost">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79669;103:59">
                        12,000원
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I1158:79669;103:60" data-name="Price">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79669;103:61">
                        30,000원
                      </p>
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="I1158:79669;103:62">
                      기본 금액 적용
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1158:79670" data-name="Option price / 블루 / M">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="I1158:79670;103:57">
                      블루 / M
                    </p>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I1158:79670;103:58" data-name="Cost">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79670;103:59">
                        13,000원
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I1158:79670;103:60" data-name="Price">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79670;103:61">
                        35,000원
                      </p>
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="I1158:79670;103:62">
                      개별 금액
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1158:79676">
                  옵션의 금액을 수정해도 다른 옵션의 금액은 유지돼요.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-solid border-t content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:79677" data-name="Pinned footer">
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center min-h-[88px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-16,16px)] relative shrink-0 w-[1080px]" data-node-id="1158:79678" data-name="Sticky action bar">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1158:79679">
                작성 중 · 내용 저장됨
              </p>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:79680" data-name="Action / 나가기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79680;215:1232">
                  나가기
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:79681" data-name="Action / 이전: 기본 정보">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:79681;215:1232">
                  이전: 기본 정보
                </p>
              </div>
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:79682" data-name="Action / 다음: 수량·확인">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1158:79682;213:1242">
                  다음: 수량·확인
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GlAddReward() {
  return (
    <div className="relative size-full" data-node-id="334:24855" data-name="GL / ADD REWARD">
      <HfOverlayContextProductOptionsHost className="absolute h-[1080px] left-0 overflow-clip top-0 w-[1920px]" />
      <button className="absolute bg-[rgba(0,0,0,0.4)] block cursor-pointer h-[1080px] left-0 top-0 w-[1920px]" data-node-id="334:24856" data-name="Dismiss backdrop" />
      <div className="absolute bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[640px] overflow-clip p-[var(--ax-space-32,32px)] rounded-[var(--ax-radius-12,12px)] top-[285.5px] w-[640px]" data-node-id="334:24857" data-name="Dialog panel">
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="956:186" data-name="Modal introduction">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="334:24858" data-name="Header">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="334:24859">
              리워드 추가
            </p>
            <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[32px]" data-node-id="334:24860" data-name="Close">
              <div className="relative shrink-0 size-[16px]" data-node-id="I334:24860;215:1573" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
              </div>
            </button>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="334:24863">
            선택한 제품으로 구성과 금액을 정리해주세요.
          </p>
        </div>
        <AxHfField592SingleLine className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="" label="리워드 이름" showHint={false} value="팔찌 단품" />
        <AxHfField592SingleLine className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="" label="구성" showHint={false} value="칠보 컬러 팔찌 1개" />
        <AxHfField592SingleLine className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="" label="금액" showHint={false} value="30,000원" />
        <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="334:24876" data-name="Actions">
          <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="334:24877" data-name="Action / 취소">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I334:24877;215:1232">
              취소
            </p>
          </button>
          <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="334:24883" data-name="Action / 리워드 추가">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I334:24883;213:1242">
              리워드 추가
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}