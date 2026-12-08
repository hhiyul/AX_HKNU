const imgAxIconHome = "/assets/110bf419-0e83-446e-b685-63c2706f0702.svg";
const imgAxIconFolderPlus = "/assets/526a6b34-d4d4-49df-a2da-e97e7fd008eb.svg";
const imgAxAvatarImageDefault = "/assets/2d8558e3-035a-4c98-8332-a431a038e2d6.svg";
const imgIcon = "/assets/98e66389-ca4f-4f22-9938-397340e3f870.svg";
const imgIcon1 = "/assets/56f4dba6-980e-45da-9ec5-b7079542e52e.svg";
const imgIcon2 = "/assets/a633382c-2d61-48f5-88ea-808f1d5fd2a5.svg";
const imgIcon3 = "/assets/060849c1-5e1f-409b-9d18-64e322c08aaa.svg";
const imgIcon4 = "/assets/cf3f2024-ea20-4723-b28f-968ccd23a613.svg";
const imgGroup = "/assets/02c57f1b-09f4-473c-a3b1-8db7d98e21d1.svg";
const imgGroup1 = "/assets/39264785-dc9b-4768-b3b4-449ec98082b3.svg";
const imgIcon5 = "/assets/01833ad0-6b2a-472d-b527-64b57d85d4ed.svg";
const imgIcon6 = "/assets/5b8be4a4-b335-45bb-86aa-5b47ad59d185.svg";

type AxHfField1080SingleLineProps = {
  className?: string;
  hint?: string;
  label?: string;
  showHint?: boolean;
  value?: string;
};

function AxHfField1080SingleLine({ className, hint = "입력 안내", label = "항목 이름", showHint = true, value = "내용을 입력하세요." }: AxHfField1080SingleLineProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[1080px]"} data-node-id="399:24555" data-name="AX / HF / Field / 1080 / Single line">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[1080px]" data-node-id="399:24556">
        {label}
      </p>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[1080px]" data-node-id="399:24557" data-name="Input">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[1048px]" data-node-id="399:24558">
          {value}
        </p>
      </div>
      {showHint && (
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[1080px]" data-node-id="399:24559">
          {hint}
        </p>
      )}
    </div>
  );
}

type AxHfBrandImagePlaceholderProps = {
  className?: string;
  label?: string;
};

function AxHfBrandImagePlaceholder({ className, label = "이미지" }: AxHfBrandImagePlaceholderProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[var(--ax-radius-12,12px)] size-[80px]"} data-node-id="853:46440" data-name="AX / HF / Brand image placeholder">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="853:46441">
        {label}
      </p>
    </div>
  );
}

function AxBrandSetupFormIdentity({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start relative w-[1080px]"} data-node-id="1034:48336" data-name="AX / Brand setup / Form / Identity">
      <div className="content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="1370:10" data-name="Brand image field">
        <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1370:11">
          브랜드 이미지 (선택)
        </p>
        <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="1370:12" data-name="Brand image upload row">
          <AxHfBrandImagePlaceholder className="bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[var(--ax-radius-12,12px)] shrink-0 size-[80px]" />
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip relative" data-node-id="1370:14" data-name="Brand image actions">
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1370:15" data-name="Brand create / Upload image">
              <p className="[word-break:break-word] font-['Pretendard:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1370:15;215:1232">
                이미지 업로드
              </p>
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="1370:16">
          PNG 또는 JPG · 최소 200 × 200px
        </p>
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="1370:17">
          이미지가 없으면 브랜드 이름의 첫 글자로 표시해요.
        </p>
      </div>
      <AxHfField1080SingleLine className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="공방·브랜드의 이름이에요. 아직 정하지 않았다면 임시 이름으로 시작해도 돼요." label="브랜드명(필수)" value="온결 공방" />
      <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="1034:48342" data-name="Field / 작가명 · 선택">
        <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[1080px]" data-node-id="I1034:48342;399:24556">
          작가명
        </p>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[1080px]" data-node-id="I1034:48342;399:24557" data-name="Input">
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-tertiary,#666)] w-[1048px]" data-node-id="I1034:48342;399:24558">
            예: 작가 활동명
          </p>
        </div>
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[1080px]" data-node-id="I1034:48342;399:24559">
          브랜드명과 달라도 돼요. 로그인 계정의 이름과 별도로 사용해요.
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

export default function Br0112() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="179:21352" data-annotations="브랜드 등록 / 이미지(선택)·브랜드명(필수)·작가명(선택). 별도 생성 팝업 없이 이 화면에 통합합니다. 브랜드 0개일 때만 메뉴를 비활성화하며, 기존 브랜드가 있으면 등록 완료까지 기존 범위를 유지합니다." data-name="BR-01 / 기본 정보 1·2 · 이미지·이름·작가">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="185:18031" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:18031;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I185:18031;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I185:18031;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I185:18031;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I185:18031;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I185:18031;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I185:18031;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I185:18031;1391:76324" data-name="Brand list">
          <div className="relative shrink-0 size-[44px]" data-node-id="I185:18031;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </div>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="185:18040" data-name="Navigation / brand">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full whitespace-nowrap" data-node-id="I185:18040;182:15200" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I185:18040;182:15201">
            브랜드
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I185:18040;182:15202">
            브랜드 등록 전
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I185:18040;182:15203">
            등록 후 각 기능을 이용해요.
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I185:18040;182:15204" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18040;182:15205" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:18040;182:15205;182:14910">
              홈
            </p>
          </a>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18040;1372:55" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18040;1372:55;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:18040;1372:55;182:14910">
              프로젝트
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18040;182:15210" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18040;182:15210;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:18040;182:15210;182:14910">
              제품 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18040;182:15215" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18040;182:15215;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:18040;182:15215;182:14910">
              문서 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18040;182:15220" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18040;182:15220;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:18040;182:15220;182:14910">
              일정 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18040;182:15225" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18040;182:15225;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:18040;182:15225;182:14910">
              정산 관리
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center opacity-38 px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18040;182:15230" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I185:18040;182:15230;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I185:18040;182:15230;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I185:18040;182:15230;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:18040;182:15230;182:14910">
              AI 어시
            </p>
          </div>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I185:18040;182:15235" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18040;182:15236" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18040;182:15236;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:18040;182:15236;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:18040;182:15241" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:18040;182:15241;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:18040;182:15241;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col h-[1080px] items-start relative shrink-0 w-[1616px]" data-node-id="1035:48443" data-name="Workspace / Brand setup">
        <div className="content-stretch flex h-[64px] items-center justify-between overflow-clip px-[48px] relative shrink-0 w-[1616px]" data-node-id="I1035:48443;1034:48502" data-name="Application header" />
        <div className="content-stretch flex flex-col gap-[45px] h-[920px] items-start overflow-clip px-[268px] py-[40px] relative shrink-0 w-[1616px]" data-node-id="I1035:48443;1034:48505" data-name="Step content">
          <div className="content-stretch flex flex-col gap-[16px] h-[88px] items-start pb-[8px] relative shrink-0 w-[1080px]" data-node-id="I1035:48443;1034:48506" data-name="AX / Brand setup / Progress">
            <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] h-[24px] items-center justify-between leading-[1.5] not-italic overflow-clip relative shrink-0 text-[17px] w-[1080px] whitespace-nowrap" data-node-id="I1035:48443;1034:48506;1034:48420" data-name="Progress status">
              <p className="relative shrink-0 text-[color:var(--ax-button-fg-accent,#461c18)]" data-node-id="I1035:48443;1034:48506;1034:48421">
                기본 정보
              </p>
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1035:48443;1034:48506;1034:48422">
                1 / 2
              </p>
            </div>
            <div className="bg-[var(--ax-color-gray-150,#ebebeb)] h-[4px] overflow-clip relative rounded-[2px] shrink-0 w-[1080px]" data-node-id="I1035:48443;1034:48506;1034:48423" data-name="Progress track">
              <div className="absolute bg-[var(--ax-button-fg-accent,#461c18)] h-[4px] left-0 rounded-[2px] top-0 w-[540px]" data-node-id="I1035:48443;1034:48506;1034:48424" data-name="Progress fill" />
            </div>
            <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] h-[20px] items-start not-italic overflow-clip relative shrink-0 text-[17px] w-[1080px]" data-node-id="I1035:48443;1034:48506;1034:48425" data-name="Step labels">
              <p className="leading-[1.5] relative shrink-0 text-[color:var(--ax-button-fg-accent,#461c18)] w-[540px]" data-node-id="I1035:48443;1034:48506;1034:48426">
                1. 이름과 작가
              </p>
              <a className="block cursor-pointer leading-[0] relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-[540px]" data-node-id="I1035:48443;1034:48506;1034:48427">
                <p className="leading-[1.5]">2. 작업과 소개</p>
              </a>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] h-[88px] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1035:48443;1034:48515" data-name="Step heading">
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1035:48443;1034:48516">
              브랜드 이름과 이미지를 정해주세요.
            </p>
            <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[19px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I1035:48443;1034:48517">
              브랜드명만 입력해도 시작할 수 있어요. 이미지와 작가명은 나중에 추가해도 돼요.
            </p>
          </div>
          <AxBrandSetupFormIdentity className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start relative shrink-0 w-[1080px]" />
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex h-[96px] items-center justify-between overflow-clip pb-[28px] pt-[24px] px-[268px] relative shrink-0 w-[1616px]" data-node-id="I1035:48443;1034:48529" data-name="Pinned footer">
          <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[112px]" data-node-id="I1035:48443;1034:48530" data-name="Action / Previous">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1035:48443;1034:48530;215:1397">
              이전
            </p>
          </div>
          <div className="content-stretch flex gap-[16px] h-[44px] items-start justify-end overflow-clip relative shrink-0 w-[428px]" data-node-id="I1035:48443;1034:48534" data-name="Forward actions">
            <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[180px]" data-node-id="I1035:48443;1034:48539" data-name="Action / Next">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1035:48443;1034:48539;213:1242">
                다음
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}