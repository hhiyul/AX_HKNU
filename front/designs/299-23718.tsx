const imgAxIconSettings = "/assets/0f7cb76f-1fa1-4ecc-97b7-92b94ed813e8.svg";
const imgAxIconHome = "/assets/e64b3fbb-bb9c-4540-bccc-3f1418a13c64.svg";
const imgAxIconFolderPlus = "/assets/3debc604-f7e6-4281-85c5-096e9c16c013.svg";
const imgUploadedBrandImage = "/assets/cf54e69c-19bb-4f7d-b2f2-deacc7fd13bc.png";
const imgAxAvatarImageDefault = "/assets/d6763be9-b21c-4bb0-a10a-5d52a70e2cd7.svg";
const imgIcon = "/assets/fe12d68c-9b83-4f6b-bd10-beb0ee15ab47.svg";
const imgIcon1 = "/assets/e75e1a31-0454-4d96-b8b4-41ecc7ec4681.svg";
const imgIcon2 = "/assets/4a728cf9-29bc-4764-821b-dcf2ffc9bca6.svg";
const imgIcon3 = "/assets/387ef06b-2667-4e00-ade2-cf7d3267e21a.svg";
const imgIcon4 = "/assets/4d961aa2-7055-40c7-83f2-f19753f3a82d.svg";
const imgGroup = "/assets/3add5404-6541-4995-b25d-c08300cdc99e.svg";
const imgGroup1 = "/assets/8bf024e4-6335-4e4e-9322-10db357ea7cb.svg";
const imgIcon5 = "/assets/7df40e84-5e13-44b6-946b-26ccd46a7421.svg";
const imgIcon6 = "/assets/42fa399f-44d6-487e-b435-2ab3633f2d0a.svg";
const imgIcon7 = "/assets/1d9b5a1d-61da-454b-94da-44ae3b114638.svg";
const imgIcon8 = "/assets/11a11650-740d-4901-81d1-8223d8f2802d.svg";
const imgIcon9 = "/assets/9c9967a2-0f97-4add-bcbe-d8352cfe250f.svg";
const imgIcon10 = "/assets/0abfeabc-e01a-4ba0-aa48-4c689b309370.svg";
const imgAxIconX = "/assets/14897486-f98c-402b-9d1a-69bbe24a95a3.svg";

function AxIconSettings({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="44:50" data-name="AX / Icon / settings">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconSettings} />
    </div>
  );
}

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

export default function Gl() {
  return (
    <div className="relative size-full" data-node-id="299:23718" data-name="GL / 데이터 관리">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[1080px] items-start left-0 overflow-clip top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="1160:784" data-name="Origin context / document workspace">
        <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1160:785" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1160:785;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1160:785;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1160:785;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1160:785;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1160:785;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1160:785;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1160:785;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1160:785;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I1160:785;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1160:786" data-name="Navigation / home">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1160:786;182:15012" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1160:786;182:15013">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1160:786;182:15014">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1160:786;182:15015">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1160:786;182:15016" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1160:786;182:15017" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1160:786;182:15017;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1160:786;1372:35" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1160:786;1372:35;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1160:786;1372:35;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1160:786;182:15022" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1160:786;182:15022;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1160:786;182:15022;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1160:786;182:15027" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1160:786;182:15027;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1160:786;182:15027;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1160:786;182:15032" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1160:786;182:15032;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1160:786;182:15032;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1160:786;182:15037" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1160:786;182:15037;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1160:786;182:15037;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1160:786;182:15042" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1160:786;182:15042;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I1160:786;182:15042;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1160:786;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1160:786;182:15042;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1160:786;182:15047" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1160:786;182:15048" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1160:786;182:15048;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1160:786;182:15048;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1160:786;182:15053" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1160:786;182:15053;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1160:786;182:15053;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="1160:787" data-name="Workspace">
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="1160:788" data-name="Local screen heading">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1160:789">
              문서를 한곳에서 관리하세요
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="1160:791" data-name="Content viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="1160:792" data-name="Scrollable content">
              <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1160:793" data-name="Document tools">
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1160:794" data-name="Document tabs">
                  <button className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1160:795" data-name="Choice / 전체 문서 4">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1160:795;215:1695">
                      전체 문서 4
                    </p>
                  </button>
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1160:796" data-name="Choice / 참고 자료 3">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1160:796;215:1655">
                      참고 자료 3
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1160:797" data-name="Document scope">
                  <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1160:798" data-name="Choice / 현재 프로젝트 + 브랜드 공통">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1160:798;215:1695">
                      현재 프로젝트 + 브랜드 공통
                    </p>
                  </button>
                  <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1160:799" data-name="Action / 브랜드 전체 보기">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1160:799;215:1232">
                      브랜드 전체 보기
                    </p>
                  </div>
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)] text-right" data-node-id="1160:800">
                    온결 공방
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1160:801" data-name="Document search and create">
                  <AxHfField992SingleLinePlaceholder className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="문서 검색" showHint={false} value="제목이나 내용을 입력하세요." />
                  <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1160:803" data-name="Action / 새 문서">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1160:803;213:1242">
                      새 문서
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1160:804" data-name="Document filters">
                <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1160:805" data-name="Choice / 전체 4">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1160:805;215:1695">
                    전체 4
                  </p>
                </button>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1160:806" data-name="Choice / 펀딩 1">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1160:806;215:1655">
                    펀딩 1
                  </p>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1160:807" data-name="Choice / 사업계획서 2">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1160:807;215:1655">
                    사업계획서 2
                  </p>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1160:808" data-name="Choice / SNS 글 1">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1160:808;215:1655">
                    SNS 글 1
                  </p>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1160:809" data-name="Action / 전체 상태">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1160:809;215:1232">
                    전체 상태
                  </p>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-right" data-node-id="1160:810">
                  최근 수정순
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1160:811" data-name="All documents">
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1160:812" data-name="Document / 칠보 팔찌 펀딩 상세페이지">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1160:812;127:734" data-name="Document identity">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1160:812;127:735">
                      칠보 팔찌 펀딩 상세페이지
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1160:812;127:736">
                      펀딩 상세페이지 · 칠보 팔찌 컬렉션 · 펀딩
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1160:812;127:737">
                      최근 수정 · 오늘
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1160:812;127:738" data-name="Document state">
                    <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1160:812;127:739">
                      작성 중
                    </p>
                    <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1160:812;127:740">
                      검토 2/8
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1160:812;127:741" data-name="Linked tasks">
                    <p className="relative shrink-0 w-full" data-node-id="I1160:812;127:742">
                      남은 할 일 3개
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="I1160:812;127:743">
                      공방 제작 수량 확인
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1160:812;127:744" data-name="Manage document">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1160:812;127:744;215:1232">
                      관리하기
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1160:813" data-name="Document / 칠보 팔찌 제품 사업계획서">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1160:813;127:734" data-name="Document identity">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1160:813;127:735">
                      칠보 팔찌 제품 사업계획서
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1160:813;127:736">
                      사업계획서 · 칠보 팔찌 컬렉션 · 펀딩
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1160:813;127:737">
                      최근 수정 · 오늘
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1160:813;127:738" data-name="Document state">
                    <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1160:813;127:739">
                      검토 필요
                    </p>
                    <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1160:813;127:740">
                      검토 7/8
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1160:813;127:741" data-name="Linked tasks">
                    <p className="relative shrink-0 w-full" data-node-id="I1160:813;127:742">
                      남은 할 일 1개
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="I1160:813;127:743">
                      제작원가 근거 확인
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1160:813;127:744" data-name="Manage document">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1160:813;127:744;215:1232">
                      관리하기
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1160:814" data-name="Document / 온결 공방 사업계획서">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1160:814;127:734" data-name="Document identity">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1160:814;127:735">
                      온결 공방 사업계획서
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1160:814;127:736">
                      사업계획서 · 브랜드 전체 · 공통 문서
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1160:814;127:737">
                      최근 수정 · 어제
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1160:814;127:738" data-name="Document state">
                    <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1160:814;127:739">
                      작성 완료
                    </p>
                    <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1160:814;127:740">
                      검토 8/8
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1160:814;127:741" data-name="Linked tasks">
                    <p className="relative shrink-0 w-full" data-node-id="I1160:814;127:742">
                      남은 할 일 2개
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="I1160:814;127:743">
                      제안서 전달 준비
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1160:814;127:744" data-name="Manage document">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1160:814;127:744;215:1232">
                      관리하기
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1160:815" data-name="Document / 칠보 컬러 팔찌 첫 소개글">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1160:815;127:734" data-name="Document identity">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1160:815;127:735">
                      칠보 컬러 팔찌 첫 소개글
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1160:815;127:736">
                      SNS 글 · 칠보 팔찌 컬렉션 · SNS 홍보
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1160:815;127:737">
                      최근 수정 · 오늘
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1160:815;127:738" data-name="Document state">
                    <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1160:815;127:739">
                      작성 완료
                    </p>
                    <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1160:815;127:740">
                      본문·이미지 확인 완료
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1160:815;127:741" data-name="Linked tasks">
                    <p className="relative shrink-0 w-full" data-node-id="I1160:815;127:742">
                      게시할 일 1개
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="I1160:815;127:743">
                      11월 28일 · 직접 게시
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1160:815;127:744" data-name="Manage document">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1160:815;127:744;215:1232">
                      관리하기
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button className="absolute bg-[rgba(0,0,0,0.4)] block cursor-pointer h-[1080px] left-0 top-0 w-[1920px]" data-node-id="299:23719" data-name="Dismiss backdrop" />
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex h-[920px] items-start left-[480px] overflow-clip rounded-[var(--ax-radius-12,12px)] top-[80px] w-[960px]" data-node-id="299:23720" data-name="Settings dialog">
        <div className="bg-[var(--ax-bg-subtle,#fafafa)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-full items-start overflow-clip px-[var(--ax-space-12,12px)] py-[var(--ax-space-32,32px)] relative shrink-0 w-[208px]" data-node-id="299:23721" data-name="Settings navigation">
          <div className="content-stretch flex h-[44px] items-center overflow-clip px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="303:166" data-name="Settings heading inset">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)]" data-node-id="299:23722">
              설정
            </p>
          </div>
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="299:23723" data-name="Tab / general">
            <AxIconSettings className="relative shrink-0 size-[20px]" />
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I299:23723;298:23527">
              일반
            </p>
          </button>
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="299:23728" data-name="Tab / brand">
            <div className="relative shrink-0 size-[20px]" data-node-id="I299:23728;298:23524" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I299:23728;298:23527">
              브랜드
            </p>
          </button>
          <div className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-12,12px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="299:23733" data-name="Tab / data">
            <div className="relative shrink-0 size-[20px]" data-node-id="I299:23733;298:23534" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="I299:23733;298:23537">
              데이터 관리
            </p>
          </div>
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="299:23738" data-name="Tab / security">
            <div className="relative shrink-0 size-[20px]" data-node-id="I299:23738;298:23524" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon9} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I299:23738;298:23527">
              보안
            </p>
          </button>
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="299:23743" data-name="Tab / profile">
            <div className="relative shrink-0 size-[20px]" data-node-id="I299:23743;298:23524" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon10} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I299:23743;298:23527">
              계정
            </p>
          </button>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] h-full items-start min-w-px overflow-clip p-[var(--ax-space-32,32px)] relative" data-node-id="299:23748" data-name="Settings content">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="299:23749" data-name="Header">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="299:23750">
              데이터 관리
            </p>
            <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[44px]" data-node-id="299:23751" data-name="Close">
              <div className="relative shrink-0 size-[20px]" data-node-id="I299:23751;215:1588" data-name="AX / Icon / x">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
              </div>
            </button>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-start min-h-px overflow-x-clip overflow-y-auto relative w-full" data-node-id="1240:128839" data-name="Settings scroll body">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] items-start min-h-px overflow-x-clip overflow-y-auto relative w-full" data-node-id="302:24813" data-name="Settings body">
              <div className="content-stretch flex flex-col items-start overflow-clip pb-[var(--ax-space-24,24px)] relative shrink-0 w-[688px]" data-node-id="435:24250" data-name="Settings sections / data">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[688px]" data-node-id="435:24251">
                  자료의 저장 위치를 확인하고 필요한 관리 화면으로 이동해요.
                </p>
                <div className="content-stretch flex items-start overflow-clip pb-[var(--ax-space-8,8px)] pt-[var(--ax-space-24,24px)] relative shrink-0 w-[688px]" data-node-id="435:24252" data-name="Section / 저장 안내">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="435:24253">
                    저장 안내
                  </p>
                </div>
                <div className="border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start min-h-[82px] py-[20px] relative shrink-0 w-[688px]" data-node-id="435:24254" data-name="Setting / 저장 위치">
                  <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center justify-between overflow-clip relative shrink-0 w-[688px]" data-node-id="I435:24254;435:24038" data-name="Row heading">
                    <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[160px]" data-node-id="I435:24254;435:24039">
                      저장 위치
                    </p>
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-24,24px)] items-center min-w-px overflow-clip relative" data-node-id="I435:24254;435:24555" data-name="Setting value and action">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I435:24254;435:24040">
                        현재 브라우저
                      </p>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I435:24254;435:24047">
                    다른 기기나 브라우저에서는 저장한 내용이 보이지 않을 수 있어요.
                  </p>
                </div>
                <div className="border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start min-h-[82px] py-[20px] relative shrink-0 w-[688px]" data-node-id="435:24265" data-name="Setting / 작업 저장">
                  <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center justify-between overflow-clip relative shrink-0 w-[688px]" data-node-id="I435:24265;435:24038" data-name="Row heading">
                    <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[160px]" data-node-id="I435:24265;435:24039">
                      작업 저장
                    </p>
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-24,24px)] items-center min-w-px overflow-clip relative" data-node-id="I435:24265;435:24555" data-name="Setting value and action">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I435:24265;435:24040">
                        자동 저장
                      </p>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I435:24265;435:24047">
                    작성한 정보는 해당 프로젝트와 문서에서 다시 확인할 수 있어요.
                  </p>
                </div>
                <div className="content-stretch flex items-start overflow-clip pb-[var(--ax-space-8,8px)] pt-[var(--ax-space-24,24px)] relative shrink-0 w-[688px]" data-node-id="435:24276" data-name="Section / 자료 관리">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="435:24277">
                    자료 관리
                  </p>
                </div>
                <div className="border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start min-h-[82px] py-[20px] relative shrink-0 w-[688px]" data-node-id="435:24278" data-name="Setting / 제품과 사진">
                  <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center justify-between overflow-clip relative shrink-0 w-[688px]" data-node-id="I435:24278;435:24038" data-name="Row heading">
                    <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[160px]" data-node-id="I435:24278;435:24039">
                      제품과 사진
                    </p>
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-24,24px)] items-center min-w-px overflow-clip relative" data-node-id="I435:24278;435:24555" data-name="Setting value and action">
                      <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I435:24278;435:24041" data-name="Action">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I435:24278;435:24041;215:1172">
                          보기
                        </p>
                      </a>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I435:24278;435:24047">
                    등록한 제품 정보와 원본 사진을 함께 관리해요.
                  </p>
                </div>
                <div className="border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start min-h-[82px] py-[20px] relative shrink-0 w-[688px]" data-node-id="435:24289" data-name="Setting / 문서와 참고 자료">
                  <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center justify-between overflow-clip relative shrink-0 w-[688px]" data-node-id="I435:24289;435:24038" data-name="Row heading">
                    <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[160px]" data-node-id="I435:24289;435:24039">
                      문서와 참고 자료
                    </p>
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-24,24px)] items-center min-w-px overflow-clip relative" data-node-id="I435:24289;435:24555" data-name="Setting value and action">
                      <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I435:24289;435:24041" data-name="Action">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I435:24289;435:24041;215:1172">
                          보기
                        </p>
                      </a>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I435:24289;435:24047">
                    작성한 문서와 연결된 파일·기록·거래처 정보를 찾아봐요.
                  </p>
                </div>
                <div className="border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start min-h-[82px] py-[20px] relative shrink-0 w-[688px]" data-node-id="435:24300" data-name="Setting / 프로젝트별 정보">
                  <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center justify-between overflow-clip relative shrink-0 w-[688px]" data-node-id="I435:24300;435:24038" data-name="Row heading">
                    <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[160px]" data-node-id="I435:24300;435:24039">
                      프로젝트별 정보
                    </p>
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-24,24px)] items-center min-w-px overflow-clip relative" data-node-id="I435:24300;435:24555" data-name="Setting value and action">
                      <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I435:24300;435:24041" data-name="Action">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I435:24300;435:24041;215:1172">
                          보기
                        </p>
                      </a>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I435:24300;435:24047">
                    프로젝트를 골라 제품·사진·문서를 확인해요.
                  </p>
                </div>
                <div className="border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start min-h-[82px] py-[20px] relative shrink-0 w-[688px]" data-node-id="435:24311" data-name="Setting / 문서 내보내기">
                  <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center justify-between overflow-clip relative shrink-0 w-[688px]" data-node-id="I435:24311;435:24038" data-name="Row heading">
                    <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[160px]" data-node-id="I435:24311;435:24039">
                      문서 내보내기
                    </p>
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-24,24px)] items-center min-w-px overflow-clip relative" data-node-id="I435:24311;435:24555" data-name="Setting value and action">
                      <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I435:24311;435:24041" data-name="Action">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I435:24311;435:24041;215:1172">
                          문서 선택
                        </p>
                      </a>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I435:24311;435:24047">
                    문서를 선택한 뒤 제공되는 형식으로 내보낼 수 있어요.
                  </p>
                </div>
                <div className="border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start min-h-[82px] py-[20px] relative shrink-0 w-[688px]" data-node-id="435:24322" data-name="Setting / 삭제한 일정">
                  <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center justify-between overflow-clip relative shrink-0 w-[688px]" data-node-id="I435:24322;435:24038" data-name="Row heading">
                    <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[160px]" data-node-id="I435:24322;435:24039">
                      삭제한 일정
                    </p>
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-24,24px)] items-center min-w-px overflow-clip relative" data-node-id="I435:24322;435:24555" data-name="Setting value and action">
                      <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I435:24322;435:24041" data-name="Action">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I435:24322;435:24041;215:1172">
                          보기
                        </p>
                      </a>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I435:24322;435:24047">
                    삭제한 할 일을 확인하고 필요한 일정을 다시 가져와요.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}