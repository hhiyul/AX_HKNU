const imgAxIconHome = "/assets/4d9cff5b-cd68-4c57-8d1e-961a9ffc90f1.svg";
const imgAxIconFolderPlus = "/assets/044f2ab5-e7a3-446d-88c8-5215b99a7c5b.svg";
const imgAxAvatarImageDefault = "/assets/c2db5c03-4768-4bf7-8582-4a02ddb6e1d1.svg";
const imgIcon = "/assets/e5f4ecb4-417f-4417-b468-80017b998d5f.svg";
const imgIcon1 = "/assets/58e17cd5-19f0-47c9-86e3-a600c6568751.svg";
const imgIcon2 = "/assets/513f63ee-fda5-4867-89cd-f1f2d4d6439e.svg";
const imgIcon3 = "/assets/41d632fd-aa71-458a-be26-84756bfa50d7.svg";
const imgIcon4 = "/assets/b0823758-f12c-4442-b200-5bb3a786d4ed.svg";
const imgGroup = "/assets/22f39673-af12-4695-89dc-4aa6ca6f1bf6.svg";
const imgGroup1 = "/assets/805a7b21-7b30-477b-a6d6-830facea7603.svg";
const imgIcon5 = "/assets/40cf2aa2-ebd8-4a3f-b9a1-9483a7b9b5e8.svg";
const imgIcon6 = "/assets/7af0d5c8-8e6d-4265-b484-5d782acf7d41.svg";
const imgColorSwatch = "/assets/b299f7a1-015c-4b82-b094-db3c9bc93661.svg";
const imgColorSwatch1 = "/assets/d651015c-dadc-4e00-b9c7-44c27f06a8aa.svg";
const imgColorSwatch2 = "/assets/95c20348-bbd1-4258-97df-6fcee68c5cce.svg";
const imgColorSwatch3 = "/assets/5be4ef57-1955-48ab-b42e-c3b586d35d18.svg";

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

type AxHfButtonSecondaryProps = {
  className?: string;
  label?: string;
};

function AxHfButtonSecondary({ className, label = "작업 시작" }: AxHfButtonSecondaryProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)]"} data-node-id="182:14913" data-name="AX / HF / Button / SECONDARY">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,black)] whitespace-nowrap" data-node-id="182:14914">
        {label}
      </p>
    </div>
  );
}

type AxHfBrandAssetEmptyProps = {
  className?: string;
  caption?: string;
  hint?: string;
};

function AxHfBrandAssetEmpty({ className, caption = "로고 추가", hint = "브랜드를 대표하는 로고 파일을 선택해요.\n로고가 없어도 시작할 수 있어요." }: AxHfBrandAssetEmptyProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-dashed content-stretch flex flex-col gap-[var(--ax-space-12,12px)] h-[200px] items-center justify-center p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] w-[532px]"} data-node-id="471:49463" data-name="AX / HF / Brand asset empty">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="471:49464">
        {caption}
      </p>
      <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] text-center w-[min-content]" data-node-id="471:49465">
        {hint ? (
          <p className="leading-[1.5] mb-0">{hint}</p>
        ) : (
          <>
            <p className="leading-[1.5] mb-0">브랜드를 대표하는 로고 파일을 선택해요.</p>
            <p className="leading-[1.5]">로고가 없어도 시작할 수 있어요.</p>
          </>
        )}
      </div>
      <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="파일 선택" />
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

export default function Br03C34() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="1036:49144" data-name="BR-03C / 선택 정보 3·4 · 로고와 이미지">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1036:49145" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:49145;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1036:49145;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1036:49145;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1036:49145;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1036:49145;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1036:49145;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1036:49145;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1036:49145;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I1036:49145;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49145;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I1036:49145;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I1036:49145;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1036:49161" data-name="Navigation / brand">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1036:49161;182:15200" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1036:49161;182:15201">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1036:49161;182:15202">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1036:49161;182:15203">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1036:49161;182:15204" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49161;182:15205" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49161;182:15205;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49161;1372:55" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49161;1372:55;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49161;1372:55;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49161;182:15210" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49161;182:15210;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49161;182:15210;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49161;182:15215" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49161;182:15215;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49161;182:15215;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49161;182:15220" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49161;182:15220;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49161;182:15220;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49161;182:15225" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49161;182:15225;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49161;182:15225;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49161;182:15230" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1036:49161;182:15230;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I1036:49161;182:15230;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1036:49161;182:15230;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49161;182:15230;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1036:49161;182:15235" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49161;182:15236" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49161;182:15236;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49161;182:15236;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1036:49161;182:15241" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49161;182:15241;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49161;182:15241;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col h-[1080px] items-start relative shrink-0 w-[1616px]" data-node-id="1036:49224" data-name="Workspace / Brand setup">
        <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] content-stretch flex font-['Pretendard:Regular'] h-[64px] items-center justify-between leading-[1.5] not-italic overflow-clip px-[48px] relative shrink-0 text-[17px] w-[1616px] whitespace-nowrap" data-node-id="I1036:49224;1034:48502" data-name="Application header">
          <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)]" data-node-id="I1036:49224;1034:48503">
            브랜드 정보
          </p>
          <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1036:49224;1034:48504">
            브랜드 공통
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] h-[920px] items-start overflow-clip px-[268px] py-[40px] relative shrink-0 w-[1616px]" data-node-id="I1036:49224;1034:48505" data-name="Step content">
          <div className="content-stretch flex flex-col gap-[16px] h-[88px] items-start pb-[8px] relative shrink-0 w-[1080px]" data-node-id="I1036:49224;1034:48506" data-name="Progress">
            <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] h-[24px] items-center justify-between leading-[1.5] not-italic overflow-clip relative shrink-0 text-[17px] w-[1080px] whitespace-nowrap" data-node-id="I1036:49224;1034:48506;1034:48469" data-name="Progress status">
              <p className="relative shrink-0 text-[color:var(--ax-button-fg-accent,#461c18)]" data-node-id="I1036:49224;1034:48506;1034:48470">
                추가 정보 · 선택
              </p>
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1036:49224;1034:48506;1034:48471">
                3 / 4
              </p>
            </div>
            <div className="bg-[var(--ax-color-gray-150,#ebebeb)] h-[4px] overflow-clip relative rounded-[2px] shrink-0 w-[1080px]" data-node-id="I1036:49224;1034:48506;1034:48472" data-name="Progress track">
              <div className="absolute bg-[var(--ax-button-fg-accent,#461c18)] h-[4px] left-0 rounded-[2px] top-0 w-[810px]" data-node-id="I1036:49224;1034:48506;1034:48473" data-name="Progress fill" />
            </div>
            <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] h-[20px] items-start not-italic overflow-clip relative shrink-0 text-[17px] w-[1080px]" data-node-id="I1036:49224;1034:48506;1034:48474" data-name="Step labels">
              <a className="block cursor-pointer leading-[0] relative shrink-0 text-[color:var(--ax-button-fg-accent,#461c18)] w-[270px]" data-node-id="I1036:49224;1034:48506;1034:48475">
                <p className="leading-[1.5]">1. 이야기와 고객</p>
              </a>
              <a className="block cursor-pointer leading-[0] relative shrink-0 text-[color:var(--ax-button-fg-accent,#461c18)] w-[270px]" data-node-id="I1036:49224;1034:48506;1034:48476">
                <p className="leading-[1.5]">2. 말투와 표현</p>
              </a>
              <p className="leading-[1.5] relative shrink-0 text-[color:var(--ax-button-fg-accent,#461c18)] w-[270px]" data-node-id="I1036:49224;1034:48506;1034:48477">
                3. 로고와 이미지
              </p>
              <a className="block cursor-pointer leading-[0] relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-[270px]" data-node-id="I1036:49224;1034:48506;1034:48478">
                <p className="leading-[1.5]">4. 채널과 문의</p>
              </a>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] h-[88px] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1036:49224;1034:48515" data-name="Step heading">
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:49224;1034:48516">
              브랜드를 보여줄 자료가 있나요?
            </p>
            <p className="font-['Pretendard:Regular'] min-w-full relative shrink-0 text-[19px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I1036:49224;1034:48517">
              로고·참고 이미지·대표 컬러가 없어도 다음으로 넘어갈 수 있어요.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start relative shrink-0 w-[1080px]" data-node-id="I1036:49224;1034:48518" data-name="Step form">
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1036:49224;1034:48518;1034:48393" data-name="Logo and references">
              <AxHfBrandAssetEmpty className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-dashed content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-12,12px)] h-[200px] items-center justify-center min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)]" />
              <AxHfBrandAssetEmpty
                caption="참고 이미지 추가"
                className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-dashed content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-12,12px)] h-[200px] items-center justify-center min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)]"
                hint="작업의 분위기·재료·제작 모습을 모아요.
원본 사진은 그대로 보관해요."
              />
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-12,12px)] h-[92px] items-start relative shrink-0 w-[1080px]" data-node-id="I1036:49224;1034:48518;1127:52574" data-name="대표 컬러 팔레트">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52515">
                대표 컬러(선택)
              </p>
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[56px] items-start overflow-clip relative shrink-0 w-[1080px]" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52516" data-name="Color choices">
                <div className="bg-[var(--ax-bg-surface,white)] border-2 border-[var(--ax-button-bg-default,#461c18)] border-solid content-stretch flex gap-[var(--ax-space-12,12px)] h-[56px] items-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[160px]" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52517" data-name="Choose 다크 레드">
                  <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52517;1127:52502" data-name="Color swatch">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgColorSwatch} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52517;1127:52503">
                    다크 레드
                  </p>
                </div>
                <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] h-[56px] items-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[160px]" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52520" data-name="Choose 블랙">
                  <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52520;1127:52505" data-name="Color swatch">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgColorSwatch1} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52520;1127:52506">
                    블랙
                  </p>
                </button>
                <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] h-[56px] items-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[160px]" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52523" data-name="Choose 그레이">
                  <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52523;1127:52508" data-name="Color swatch">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgColorSwatch2} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52523;1127:52509">
                    그레이
                  </p>
                </button>
                <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] h-[56px] items-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[160px]" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52526" data-name="Choose 화이트">
                  <div className="relative shrink-0 size-[24px]" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52526;1127:52511" data-name="Color swatch">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgColorSwatch3} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1036:49224;1034:48518;1127:52574;1127:52526;1127:52512">
                    화이트
                  </p>
                </button>
              </div>
            </div>
            <AxHfField1080SingleLine className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="다른 컬러를 사용하려면 색상 코드를 입력해 주세요." label="직접 입력(선택)" value="예: #541E18" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1036:49224;1034:48518;1034:48401">
              로고와 사진은 원본으로 보관해요. 자료가 없어도 건너뛸 수 있어요.
            </p>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex h-[96px] items-center justify-between overflow-clip pb-[28px] pt-[24px] px-[268px] relative shrink-0 w-[1616px]" data-node-id="I1036:49224;1034:48529" data-name="Pinned footer">
          <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[112px]" data-node-id="I1036:49224;1034:48530" data-name="Action / Previous">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:49224;1034:48530;215:1397">
              이전
            </p>
          </div>
          <div className="content-stretch flex gap-[16px] h-[44px] items-start justify-end overflow-clip relative shrink-0 w-[428px]" data-node-id="I1036:49224;1034:48534" data-name="Forward actions">
            <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[232px]" data-node-id="I1036:49224;1034:48535" data-name="Action / Secondary">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1036:49224;1034:48535;215:1397">
                이 단계 건너뛰기
              </p>
            </div>
            <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[180px]" data-node-id="I1036:49224;1034:48539" data-name="Action / Next">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1036:49224;1034:48539;213:1242">
                다음
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}