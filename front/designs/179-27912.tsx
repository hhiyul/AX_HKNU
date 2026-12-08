const imgAxIconHome = "/assets/813bea77-d926-437e-88a2-3370d753f577.svg";
const imgAxIconFolderPlus = "/assets/a8d897ee-91d1-4b37-b2d7-f10537e265be.svg";
const imgUploadedBrandImage = "/assets/c19e6b9e-e03a-4ba9-a94f-ac573f406219.png";
const imgAxAvatarImageDefault = "/assets/b07e63ad-42b4-48a1-9c0e-fc641fbc50e4.svg";
const imgIcon = "/assets/eee20298-7ba5-407d-8b3f-2391fb302f63.svg";
const imgIcon1 = "/assets/e0656662-cdef-4f6c-93f1-90192d43dda9.svg";
const imgIcon2 = "/assets/99ae386b-51cf-49ab-b67d-658119ea31ec.svg";
const imgIcon3 = "/assets/c1cd1d07-8d70-4c03-9356-f53b680a6afc.svg";
const imgIcon4 = "/assets/02cb3b1a-13a2-4b3b-a14a-dab4e682565c.svg";
const imgGroup = "/assets/541b8604-ded7-491e-ae08-567628cde281.svg";
const imgGroup1 = "/assets/30135872-908b-4e10-8766-01b5f94498f1.svg";
const imgIcon5 = "/assets/3d619270-ad6e-4966-adac-a580b9de18cd.svg";
const imgIcon6 = "/assets/122f50c5-0fcb-4854-bf90-b47b9b1769a9.svg";
const imgAxIconX = "/assets/e6f5ec49-1398-43aa-a672-9d71690783eb.svg";
const imgGroup2 = "/assets/a6978193-e8c1-4451-bf6e-35dab6c81ef9.svg";

type AxHfField992SingleLinePlaceholderProps = {
  className?: string;
  hint?: string;
  label?: string;
  showHint?: boolean;
  value?: string;
};

function AxHfField992SingleLinePlaceholder({ className, hint = "입력 안내", label = "항목 이름", showHint = true, value = "내용을 입력하세요." }: AxHfField992SingleLinePlaceholderProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[992px]"} data-node-id="399:24605" data-name="AX / HF / Field / 992 / Single line / Placeholder">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[992px]" data-node-id="399:24606">
        {label}
      </p>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start justify-center min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[992px]" data-node-id="399:24607" data-name="Input">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[960px]" data-node-id="399:24608">
          {value}
        </p>
      </div>
      {showHint && (
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[992px]" data-node-id="399:24609">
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

export default function Doc01() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] relative size-full" data-node-id="179:27912" data-name="DOC-01 / 새 문서 · 제공 양식 선택">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] h-[1080px] items-start left-0 overflow-clip p-[var(--ax-space-0,0px)] top-0 w-[1920px]" data-node-id="179:27913" data-name="Origin screen / newDocument">
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="179:27914" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27914;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I179:27914;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I179:27914;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I179:27914;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I179:27914;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I179:27914;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I179:27914;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I179:27914;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I179:27914;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-16,16px)] h-[1080px] items-start pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="179:27915" data-name="Navigation / docs">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I179:27915;182:15012" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I179:27915;182:15013">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I179:27915;182:15014">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I179:27915;182:15015">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I179:27915;182:15016" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:27915;182:15017" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:27915;182:15017;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:27915;1372:35" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:27915;1372:35;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:27915;1372:35;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:27915;182:15022" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:27915;182:15022;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:27915;182:15022;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:27915;182:15027" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:27915;182:15027;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:27915;182:15027;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:27915;182:15032" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:27915;182:15032;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:27915;182:15032;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:27915;182:15037" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:27915;182:15037;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:27915;182:15037;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:27915;182:15042" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I179:27915;182:15042;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I179:27915;182:15042;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I179:27915;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:27915;182:15042;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I179:27915;182:15047" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:27915;182:15048" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:27915;182:15048;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:27915;182:15048;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:27915;182:15053" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:27915;182:15053;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:27915;182:15053;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="179:27916" data-name="Workspace">
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="179:27917" data-name="Local screen heading">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:27918">
              문서를 한곳에서 관리하세요
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="179:27920" data-name="Content viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="179:27921" data-name="Scrollable content">
              <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27922" data-name="Document tools">
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27923" data-name="Document tabs">
                  <button className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27924" data-name="Choice / 전체 문서 4">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I179:27924;215:1695">
                      전체 문서 4
                    </p>
                  </button>
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27925" data-name="Choice / 참고 자료 3">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27925;215:1655">
                      참고 자료 3
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27926" data-name="Document scope">
                  <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27927" data-name="Choice / 현재 프로젝트 + 브랜드 공통">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I179:27927;215:1695">
                      현재 프로젝트 + 브랜드 공통
                    </p>
                  </button>
                  <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27928" data-name="Action / 브랜드 전체 보기">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27928;215:1232">
                      브랜드 전체 보기
                    </p>
                  </div>
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)] text-right" data-node-id="179:27929">
                    온결 공방
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27930" data-name="Document search and create">
                  <AxHfField992SingleLinePlaceholder className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="문서 검색" showHint={false} value="제목이나 내용을 입력하세요." />
                  <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:27932" data-name="Action / 새 문서">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:27932;213:1242">
                      새 문서
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27933" data-name="Document filters">
                <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27934" data-name="Choice / 전체 4">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I179:27934;215:1695">
                    전체 4
                  </p>
                </button>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27935" data-name="Choice / 펀딩 1">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27935;215:1655">
                    펀딩 1
                  </p>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27936" data-name="Choice / 사업계획서 2">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27936;215:1655">
                    사업계획서 2
                  </p>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27937" data-name="Choice / SNS 글 1">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27937;215:1655">
                    SNS 글 1
                  </p>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27938" data-name="Action / 전체 상태">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27938;215:1232">
                    전체 상태
                  </p>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-right" data-node-id="179:27939">
                  최근 수정순
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27940" data-name="All documents">
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:27941" data-name="Document / 칠보 팔찌 펀딩 상세페이지">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:27941;127:734" data-name="Document identity">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:27941;127:735">
                      칠보 팔찌 펀딩 상세페이지
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I179:27941;127:736">
                      펀딩 상세페이지 · 칠보 팔찌 컬렉션 · 펀딩
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I179:27941;127:737">
                      최근 수정 · 오늘
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I179:27941;127:738" data-name="Document state">
                    <p className="relative shrink-0 text-[15px] w-full" data-node-id="I179:27941;127:739">
                      작성 중
                    </p>
                    <p className="relative shrink-0 text-[17px] w-full" data-node-id="I179:27941;127:740">
                      검토 2/8
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I179:27941;127:741" data-name="Linked tasks">
                    <p className="relative shrink-0 w-full" data-node-id="I179:27941;127:742">
                      남은 할 일 3개
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="I179:27941;127:743">
                      공방 제작 수량 확인
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:27941;127:744" data-name="Manage document">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27941;127:744;215:1232">
                      관리하기
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:27942" data-name="Document / 칠보 팔찌 제품 사업계획서">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:27942;127:734" data-name="Document identity">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:27942;127:735">
                      칠보 팔찌 제품 사업계획서
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I179:27942;127:736">
                      사업계획서 · 칠보 팔찌 컬렉션 · 펀딩
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I179:27942;127:737">
                      최근 수정 · 오늘
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I179:27942;127:738" data-name="Document state">
                    <p className="relative shrink-0 text-[15px] w-full" data-node-id="I179:27942;127:739">
                      검토 필요
                    </p>
                    <p className="relative shrink-0 text-[17px] w-full" data-node-id="I179:27942;127:740">
                      검토 7/8
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I179:27942;127:741" data-name="Linked tasks">
                    <p className="relative shrink-0 w-full" data-node-id="I179:27942;127:742">
                      남은 할 일 1개
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="I179:27942;127:743">
                      제작원가 근거 확인
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:27942;127:744" data-name="Manage document">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27942;127:744;215:1232">
                      관리하기
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:27943" data-name="Document / 온결 공방 사업계획서">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:27943;127:734" data-name="Document identity">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:27943;127:735">
                      온결 공방 사업계획서
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I179:27943;127:736">
                      사업계획서 · 브랜드 전체 · 공통 문서
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I179:27943;127:737">
                      최근 수정 · 어제
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I179:27943;127:738" data-name="Document state">
                    <p className="relative shrink-0 text-[15px] w-full" data-node-id="I179:27943;127:739">
                      작성 완료
                    </p>
                    <p className="relative shrink-0 text-[17px] w-full" data-node-id="I179:27943;127:740">
                      검토 8/8
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I179:27943;127:741" data-name="Linked tasks">
                    <p className="relative shrink-0 w-full" data-node-id="I179:27943;127:742">
                      남은 할 일 2개
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="I179:27943;127:743">
                      제안서 전달 준비
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:27943;127:744" data-name="Manage document">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27943;127:744;215:1232">
                      관리하기
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:27944" data-name="Document / 칠보 컬러 팔찌 첫 소개글">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:27944;127:734" data-name="Document identity">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:27944;127:735">
                      칠보 컬러 팔찌 첫 소개글
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I179:27944;127:736">
                      SNS 글 · 칠보 팔찌 컬렉션 · SNS 홍보
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I179:27944;127:737">
                      최근 수정 · 오늘
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I179:27944;127:738" data-name="Document state">
                    <p className="relative shrink-0 text-[15px] w-full" data-node-id="I179:27944;127:739">
                      작성 완료
                    </p>
                    <p className="relative shrink-0 text-[17px] w-full" data-node-id="I179:27944;127:740">
                      본문·이미지 확인 완료
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I179:27944;127:741" data-name="Linked tasks">
                    <p className="relative shrink-0 w-full" data-node-id="I179:27944;127:742">
                      게시할 일 1개
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="I179:27944;127:743">
                      11월 28일 · 직접 게시
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:27944;127:744" data-name="Manage document">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27944;127:744;215:1232">
                      관리하기
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-inverse,rgba(0,0,0,0.4))] h-[var(--wf-canvas-height,1080px)] left-0 top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="179:27946" data-name="Dialog dim / shared" />
      <div className="absolute content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[480px] p-[var(--ax-space-32,32px)] rounded-[var(--ax-radius-8,8px)] top-[274.5px] w-[960px]" data-node-id="179:27947" data-name="Dialog panel / newDocument">
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid inset-0 rounded-[var(--ax-radius-8,8px)]" data-node-id="179:27948" data-name="Dialog surface / shared" />
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="956:170" data-name="Modal introduction">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27949" data-name="Dialog heading">
            <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] items-center min-h-[48px] min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="179:27952" data-name="Dialog header / shared">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:27952;273:414">
                어떤 문서를 만들까요?
              </p>
              <div className="content-stretch cursor-pointer flex items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[6px] shrink-0 size-[44px]" data-node-id="I179:27952;273:415" data-name="Close control">
                <div className="relative shrink-0 size-[20px]" data-node-id="I179:27952;273:415;215:1588" data-name="AX / Icon / x">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
                </div>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:27953">
            제공하는 양식을 고르고, 활용할 제품과 자료를 선택해 시작하세요.
          </p>
        </div>
        <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-24,24px)] h-[149px] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27954" data-name="Template choices">
          <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[149px] items-start min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="179:27955" data-name="Template / 펀딩 상세페이지">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full" data-node-id="I179:27955;236:23215" data-name="Information">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:27955;236:23216">
                펀딩 상세페이지
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I179:27955;236:23217">
                현재 프로젝트 · 제품 소개·리워드·제작·배송
              </p>
            </div>
            <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="I179:27955;236:23218" data-name="Action row">
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:27955;236:23219" data-name="Action">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I179:27955;236:23219;215:1487">
                  펀딩 양식 선택
                </p>
                <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I179:27955;236:23219;215:1488" data-name="Trailing icon">
                  <div className="absolute flex inset-[20.83%] items-center justify-center" data-node-id="I179:27955;236:23219;215:1488;44:86" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="relative size-full" data-name="Group">
                        <div className="absolute inset-[-7.14%]">
                          <img alt="" className="block max-w-none size-full" src={imgGroup2} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[149px] items-start min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="179:27956" data-name="Template / 프로젝트 사업계획서">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full" data-node-id="I179:27956;236:23215" data-name="Information">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:27956;236:23216">
                프로젝트 사업계획서
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I179:27956;236:23217">
                현재 프로젝트 · 브랜드 소개와 타 제품 라인업 포함
              </p>
            </div>
            <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="I179:27956;236:23218" data-name="Action row">
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:27956;236:23219" data-name="Action">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I179:27956;236:23219;215:1487">
                  프로젝트 양식 선택
                </p>
                <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I179:27956;236:23219;215:1488" data-name="Trailing icon">
                  <div className="absolute flex inset-[20.83%] items-center justify-center" data-node-id="I179:27956;236:23219;215:1488;44:86" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="relative size-full" data-name="Group">
                        <div className="absolute inset-[-7.14%]">
                          <img alt="" className="block max-w-none size-full" src={imgGroup2} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </button>
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-24,24px)] h-[151px] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27957" data-name="Template choices">
          <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[151px] items-start min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="179:27958" data-name="Template / 브랜드 사업계획서">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full" data-node-id="I179:27958;236:23215" data-name="Information">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:27958;236:23216">
                브랜드 사업계획서
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I179:27958;236:23217">
                브랜드 전체 · 프로젝트·제품 전체 포함 후 제외 가능
              </p>
            </div>
            <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="I179:27958;236:23218" data-name="Action row">
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:27958;236:23219" data-name="Action">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I179:27958;236:23219;215:1487">
                  브랜드 양식 선택
                </p>
                <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I179:27958;236:23219;215:1488" data-name="Trailing icon">
                  <div className="absolute flex inset-[20.83%] items-center justify-center" data-node-id="I179:27958;236:23219;215:1488;44:86" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="relative size-full" data-name="Group">
                        <div className="absolute inset-[-7.14%]">
                          <img alt="" className="block max-w-none size-full" src={imgGroup2} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[151px] items-start min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="179:27959" data-name="Template / SNS 글">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I179:27959;236:23215" data-name="Information">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:27959;236:23216">
                SNS 글
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I179:27959;236:23217">
                현재 프로젝트 · 목적·말투·길이 설정 후 초안 작성
              </p>
            </div>
            <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="I179:27959;236:23218" data-name="Action row">
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:27959;236:23219" data-name="Action">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="I179:27959;236:23219;215:1487">
                  SNS 초안 준비
                </p>
                <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I179:27959;236:23219;215:1488" data-name="Trailing icon">
                  <div className="absolute flex inset-[20.83%] items-center justify-center" data-node-id="I179:27959;236:23219;215:1488;44:86" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="relative size-full" data-name="Group">
                        <div className="absolute inset-[-7.14%]">
                          <img alt="" className="block max-w-none size-full" src={imgGroup2} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="179:27960">
          제품 정보 입력을 마친 제품을 문서에 활용할 수 있어요.
        </p>
      </div>
    </div>
  );
}