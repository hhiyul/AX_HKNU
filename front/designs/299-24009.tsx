const imgAxIconHome = "/assets/c8edf58a-317f-47c4-aee9-1bee36cacdae.svg";
const imgAxIconFolderPlus = "/assets/ad976e45-8434-4d0f-89a5-92b4b0c829b8.svg";
const imgUploadedBrandImage = "/assets/46f0652f-63e9-435f-8fad-cfb6e84d7013.png";
const imgAxAvatarImageDefault = "/assets/e231657b-b3dc-4d81-96b4-3ca008998731.svg";
const imgIcon = "/assets/2fb36f42-fafd-4b58-b24b-65b97e12c648.svg";
const imgIcon1 = "/assets/41bdbda6-baa0-4b18-b86f-b5d37871782c.svg";
const imgIcon2 = "/assets/9d6774c3-bec2-4906-92bd-c7870384e9d8.svg";
const imgIcon3 = "/assets/3a7dbf00-9499-4474-b4a4-85151cb1a7ae.svg";
const imgIcon4 = "/assets/d6140092-0446-4ec6-9dab-daeea87bf1a3.svg";
const imgGroup = "/assets/22d72e80-421e-4678-9fcb-d04947c97dcc.svg";
const imgGroup1 = "/assets/b681000c-21a8-46f1-bd34-0c43a7917ac0.svg";
const imgIcon5 = "/assets/ffc8b22a-493c-4c2d-b4d5-71e0c03adfbf.svg";
const imgIcon6 = "/assets/8537c644-ea7a-4e9f-aedd-157316cf85c7.svg";
const imgAxIconX = "/assets/9b39ef8a-da5d-4e48-8b7d-5268addb2007.svg";
const imgUnreadIndicator = "/assets/7ace7b58-f38e-4162-82bf-29c4ea6812cc.svg";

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

function AxHfBrandRail({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative w-[var(--ax-layout-rail-width,64px)]"} data-node-id="182:15293" data-name="AX / HF / Brand rail">
      <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="182:15294">
        AX
      </p>
      <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="1123:1449" data-name="Workspace home / 44px hit area">
        <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
      </a>
      <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="1123:1453" data-name="Profile / hover and click / 44px hit area">
        <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="300:24232" data-name="Profile / hover and click">
          <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="300:24233" data-name="Current account avatar">
            <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I300:24233;298:23388" data-name="Avatar">
              <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
              </div>
            </div>
          </div>
        </div>
      </button>
      <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="1391:76324" data-name="Brand list">
        <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
        <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="1391:76329" data-name="Add brand / 44px hit area">
          <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
      </div>
    </div>
  );
}

function HfOverlayContextDocumentLibraryHost({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--ax-bg-canvas,#f7f6f4)] h-[1080px] overflow-clip relative w-[1920px]"} data-node-id="1130:52941" data-name="HF / Overlay context / Document library host">
      <AxHfBrandRail className="absolute bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center left-0 px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] top-0 w-[var(--ax-layout-rail-width,64px)]" />
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start left-[64px] pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] top-0 w-[var(--ax-layout-navigation-width,240px)]" data-node-id="1130:52961" data-name="Navigation / docs">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1130:52961;182:15012" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1130:52961;182:15013">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1130:52961;182:15014">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1130:52961;182:15015">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1130:52961;182:15016" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15017" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15017;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;1372:35" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;1372:35;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;1372:35;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15022" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15022;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15022;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15027" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15027;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15027;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15032" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15032;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15032;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15037" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15037;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15037;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15042" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15042;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I1130:52961;182:15042;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1130:52961;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15042;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1130:52961;182:15047" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15048" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15048;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15048;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15053" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15053;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15053;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center left-[304px] overflow-clip px-[88px] py-[var(--ax-space-0,0px)] top-0 w-[1616px]" data-node-id="1130:53024" data-name="Workspace">
        <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="1130:53025" data-name="Local screen heading">
          <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1130:53026">
            문서를 한곳에서 관리하세요
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="1130:53028" data-name="Content viewport">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="1130:53029" data-name="Scrollable content">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1130:53030" data-name="Document tools">
              <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1130:53031" data-name="Document tabs">
                <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53032" data-name="Choice / 전체 문서 4">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1130:53032;215:1695">
                    전체 문서 4
                  </p>
                </button>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53033" data-name="Choice / 참고 자료 3">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53033;215:1655">
                    참고 자료 3
                  </p>
                </div>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="1130:53034">
                  <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] h-full items-center justify-end min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-name="Document scope">
                    <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53035" data-name="Choice / 현재 프로젝트 + 브랜드 공통">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1130:53035;215:1695">
                        현재 프로젝트 + 브랜드 공통
                      </p>
                    </button>
                    <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53036" data-name="Action / 브랜드 전체 보기">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53036;215:1232">
                        브랜드 전체 보기
                      </p>
                    </div>
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)] text-right" data-node-id="1130:53037">
                      온결 공방
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1130:53038" data-name="Document search and create">
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[56px] min-w-px overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)]" data-node-id="1130:53039" data-name="Search input">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[960px]" data-node-id="1130:53040">
                    제목이나 내용을 입력하세요.
                  </p>
                </div>
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1130:53041" data-name="Action / 새 문서">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1130:53041;213:1242">
                    새 문서
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1130:53042" data-name="Document filters">
              <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53043" data-name="Choice / 전체 4">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1130:53043;215:1695">
                  전체 4
                </p>
              </button>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53044" data-name="Choice / 펀딩 1">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53044;215:1655">
                  펀딩 1
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53045" data-name="Choice / 사업계획서 2">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53045;215:1655">
                  사업계획서 2
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53046" data-name="Choice / SNS 글 1">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53046;215:1655">
                  SNS 글 1
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53047" data-name="Action / 전체 상태">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53047;215:1232">
                  전체 상태
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-right" data-node-id="1130:53048">
                최근 수정순
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1130:53049" data-name="All documents">
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1130:53050" data-name="Document / 칠보 팔찌 펀딩 상세페이지">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1130:53050;127:734" data-name="Document identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1130:53050;127:735">
                    칠보 팔찌 펀딩 상세페이지
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1130:53050;127:736">
                    펀딩 상세페이지 · 칠보 팔찌 컬렉션 · 펀딩
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1130:53050;127:737">
                    최근 수정 · 오늘
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1130:53050;127:738" data-name="Document state">
                  <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1130:53050;127:739">
                    작성 중
                  </p>
                  <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1130:53050;127:740">
                    검토 2/8
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1130:53050;127:741" data-name="Linked tasks">
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53050;127:742">
                    남은 할 일 3개
                  </p>
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53050;127:743">
                    공방 제작 수량 확인
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1130:53050;127:744" data-name="Manage document">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53050;127:744;215:1232">
                    관리하기
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1130:53051" data-name="Document / 칠보 팔찌 제품 사업계획서">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1130:53051;127:734" data-name="Document identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1130:53051;127:735">
                    칠보 팔찌 제품 사업계획서
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1130:53051;127:736">
                    사업계획서 · 칠보 팔찌 컬렉션 · 펀딩
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1130:53051;127:737">
                    최근 수정 · 오늘
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1130:53051;127:738" data-name="Document state">
                  <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1130:53051;127:739">
                    검토 필요
                  </p>
                  <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1130:53051;127:740">
                    검토 7/8
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1130:53051;127:741" data-name="Linked tasks">
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53051;127:742">
                    남은 할 일 1개
                  </p>
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53051;127:743">
                    제작원가 근거 확인
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1130:53051;127:744" data-name="Manage document">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53051;127:744;215:1232">
                    관리하기
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1130:53052" data-name="Document / 온결 공방 사업계획서">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1130:53052;127:734" data-name="Document identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1130:53052;127:735">
                    온결 공방 사업계획서
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1130:53052;127:736">
                    사업계획서 · 브랜드 전체 · 공통 문서
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1130:53052;127:737">
                    최근 수정 · 어제
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1130:53052;127:738" data-name="Document state">
                  <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1130:53052;127:739">
                    작성 완료
                  </p>
                  <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1130:53052;127:740">
                    검토 8/8
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1130:53052;127:741" data-name="Linked tasks">
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53052;127:742">
                    남은 할 일 2개
                  </p>
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53052;127:743">
                    제안서 전달 준비
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1130:53052;127:744" data-name="Manage document">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53052;127:744;215:1232">
                    관리하기
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1130:53053" data-name="Document / 칠보 컬러 팔찌 첫 소개글">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1130:53053;127:734" data-name="Document identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1130:53053;127:735">
                    칠보 컬러 팔찌 첫 소개글
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1130:53053;127:736">
                    SNS 글 · 칠보 팔찌 컬렉션 · SNS 홍보
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1130:53053;127:737">
                    최근 수정 · 오늘
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1130:53053;127:738" data-name="Document state">
                  <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1130:53053;127:739">
                    작성 완료
                  </p>
                  <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1130:53053;127:740">
                    본문·이미지 확인 완료
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1130:53053;127:741" data-name="Linked tasks">
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53053;127:742">
                    게시할 일 1개
                  </p>
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53053;127:743">
                    11월 28일 · 직접 게시
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1130:53053;127:744" data-name="Manage document">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53053;127:744;215:1232">
                    관리하기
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

export default function GlNotificationsUnread() {
  return (
    <div className="relative size-full" data-node-id="299:24009" data-name="GL / NOTIFICATIONS UNREAD">
      <HfOverlayContextDocumentLibraryHost className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] h-[1080px] left-0 overflow-clip top-0 w-[1920px]" />
      <button className="absolute bg-[rgba(0,0,0,0.4)] block cursor-pointer h-[1080px] left-0 top-0 w-[1920px]" data-node-id="299:24010" data-name="Dismiss backdrop" />
      <div className="absolute bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[1080px] items-start left-[1400px] overflow-clip p-[var(--ax-space-24,24px)] top-0 w-[520px]" data-node-id="299:24011" data-name="Notification drawer">
        <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="299:24012" data-name="Header">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)]" data-node-id="299:24013">
            알림함
          </p>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="299:24014">
            3
          </p>
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[44px]" data-node-id="299:24015" data-name="Close">
            <div className="relative shrink-0 size-[20px]" data-node-id="I299:24015;215:1588" data-name="AX / Icon / x">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
            </div>
          </button>
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="299:24018" data-name="Filters">
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="299:24019" data-name="All notifications">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I299:24019;215:1607">
              전체
            </p>
          </button>
          <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="299:24024" data-name="Unread notifications">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="I299:24024;215:1647">
              안 읽음
            </p>
          </div>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="299:24029" data-name="Spacer" />
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="299:24030" data-name="모두 읽음">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I299:24030;215:1397">
              모두 읽음
            </p>
          </button>
        </div>
        <div className="bg-[var(--ax-border-subtle,#e4e1de)] h-px relative shrink-0 w-full" data-node-id="299:24034" data-name="Divider" />
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="299:24035" data-name="Notification list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="299:24036" data-name="Notification 1">
            <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I299:24036;298:23551" data-name="Heading">
              <div className="relative shrink-0 size-[6px]" data-node-id="I299:24036;298:23552" data-name="Unread indicator">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnreadIndicator} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="I299:24036;298:23553">
                문서 초안이 준비됐어요.
              </p>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-tertiary,#666)] text-left w-[min-content]" data-node-id="I299:24036;298:23554">
              작성 중이던 상품 소개 초안을 확인하고 다듬어보세요.
            </p>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-disabled,#a3a3a3)] text-left whitespace-nowrap" data-node-id="I299:24036;298:23555">
              방금 전
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="299:24042" data-name="Notification 2">
            <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I299:24042;298:23551" data-name="Heading">
              <div className="relative shrink-0 size-[6px]" data-node-id="I299:24042;298:23552" data-name="Unread indicator">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnreadIndicator} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="I299:24042;298:23553">
                제품 정보를 확인해주세요.
              </p>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-tertiary,#666)] text-left w-[min-content]" data-node-id="I299:24042;298:23554">
              제품의 옵션·가격 정보를 확인할 수 있어요.
            </p>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-disabled,#a3a3a3)] text-left whitespace-nowrap" data-node-id="I299:24042;298:23555">
              오늘
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="299:24048" data-name="Notification 3">
            <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I299:24048;298:23551" data-name="Heading">
              <div className="relative shrink-0 size-[6px]" data-node-id="I299:24048;298:23552" data-name="Unread indicator">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnreadIndicator} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="I299:24048;298:23553">
                검토할 작업이 있어요.
              </p>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-tertiary,#666)] text-left w-[min-content]" data-node-id="I299:24048;298:23554">
              AI가 정리한 내용을 확인하고 작업에 반영해보세요.
            </p>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-disabled,#a3a3a3)] text-left whitespace-nowrap" data-node-id="I299:24048;298:23555">
              오늘
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}