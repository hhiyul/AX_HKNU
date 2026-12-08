const imgAxAvatarImageDefault = "/assets/03ca303b-ca89-4a16-bc29-0ba6a29a7629.svg";
const imgAxIconHome = "/assets/0149fcaa-173b-4788-9387-9ccea5183490.svg";
const imgAxIconFolderPlus = "/assets/9dbb7c5f-384b-40d5-bf32-b555a982ad74.svg";
const imgUploadedBrandImage = "/assets/b6265b10-4d4d-4c70-b842-e9b462edd1d1.png";
const imgAxAvatarImageDefault1 = "/assets/1326ba7b-f2a0-4db7-82c8-9a89b28df62f.svg";
const imgIcon = "/assets/f4a1e84c-bee9-4888-9da2-7c31edf83f31.svg";
const imgIcon1 = "/assets/cb5e7da9-af04-4598-80db-10733edb10d4.svg";
const imgIcon2 = "/assets/7be77082-ff68-4652-a38f-d54cb713ebb9.svg";
const imgIcon3 = "/assets/8b500bc8-dc73-4a4c-9a5b-2775ef6eca0f.svg";
const imgIcon4 = "/assets/f24aeff5-8762-4c57-b6a5-d99ac3556fe6.svg";
const imgGroup = "/assets/88c366e8-20b6-4ed4-bfdc-6e6a179a0106.svg";
const imgGroup1 = "/assets/08c0e60d-e044-4787-a716-47d48912004b.svg";
const imgIcon5 = "/assets/f900c4a9-134f-4850-9523-8ef87269dcd7.svg";
const imgIcon6 = "/assets/34b9b24f-fe00-455d-8489-29fd3a840988.svg";
const imgLeadingIcon = "/assets/87bd8a69-848b-4d44-93a7-5ad8c034868a.svg";
const imgLeadingIcon1 = "/assets/6cc93832-d65f-461d-878b-cb24817168ed.svg";

function AxAvatarImageDefault({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[256px]"} data-node-id="288:13" data-name="AX / AVATAR / IMAGE / DEFAULT">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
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
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault1} />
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

export default function GlProfileHoverMenu() {
  return (
    <div className="relative size-full" data-node-id="299:24061" data-name="GL / PROFILE HOVER MENU">
      <HfOverlayContextDocumentLibraryHost className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] h-[1080px] left-0 overflow-clip top-0 w-[1920px]" />
      <button className="absolute block cursor-pointer h-[1080px] left-0 top-0 w-[1920px]" data-node-id="299:24062" data-name="Dismiss backdrop" />
      <div className="absolute h-[251px] left-[12px] top-[805px] w-[344px]" data-node-id="300:24239" data-name="Profile hover safe region">
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start left-[64px] overflow-clip p-[var(--ax-space-16,16px)] rounded-[var(--ax-radius-12,12px)] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.08)] top-0 w-[280px]" data-node-id="299:24063" data-name="Profile popover">
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] items-center overflow-clip px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="299:24064" data-name="Open profile">
            <div className="content-stretch flex items-start relative shrink-0 size-[40px]" data-node-id="299:24065" data-name="Account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,9999px)]" data-node-id="I299:24065;298:23388" data-name="Avatar">
                <AxAvatarImageDefault className="flex-[1_0_0] h-full min-w-px relative" />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-4,4px)] items-start leading-[1.5] min-w-px not-italic overflow-clip relative text-[17px] text-left" data-node-id="299:24071" data-name="Identity">
              <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="299:24072">
                김은서
              </p>
              <p className="relative shrink-0 text-[color:var(--ax-text-tertiary,#666)] w-full" data-node-id="299:24073">
                maker@example.com
              </p>
            </div>
          </button>
          <div className="bg-[var(--ax-border-subtle,#e4e1de)] h-px relative shrink-0 w-full" data-node-id="299:24074" data-name="Divider" />
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="299:24075" data-name="설정">
            <div className="relative shrink-0 size-[20px]" data-node-id="I299:24075;215:1393" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I299:24075;215:1397">
              설정
            </p>
          </button>
          <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="299:24079" data-name="Notifications menu row">
            <button className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center min-w-px px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="299:24080" data-name="알림함">
              <div className="relative shrink-0 size-[20px]" data-node-id="I299:24080;215:1393" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I299:24080;215:1397">
                알림함
              </p>
            </button>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-button-fg-accent,#461c18)] w-[9px]" data-node-id="299:24084">
              3
            </p>
          </div>
          <div className="bg-[var(--ax-border-subtle,#e4e1de)] h-px relative shrink-0 w-full" data-node-id="299:24085" data-name="Divider" />
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center pl-[var(--ax-space-40,40px)] pr-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="299:24086" data-name="로그아웃">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I299:24086;215:1397">
              로그아웃
            </p>
          </button>
        </div>
        <button className="absolute content-stretch cursor-pointer flex items-start left-0 size-[40px] top-[211px]" data-node-id="299:24090" data-name="Account avatar">
          <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,9999px)]" data-node-id="I299:24090;298:23388" data-name="Avatar">
            <AxAvatarImageDefault className="flex-[1_0_0] h-full min-w-px relative" />
          </div>
        </button>
      </div>
      <button className="absolute bg-[rgba(0,0,0,0)] block cursor-pointer h-[805px] left-0 top-0 w-[1920px]" data-node-id="300:24240" data-name="Dismiss hover / above" />
      <button className="absolute bg-[rgba(0,0,0,0)] block cursor-pointer h-[275px] left-[356px] top-[805px] w-[1564px]" data-node-id="300:24241" data-name="Dismiss hover / right" />
      <button className="absolute bg-[rgba(0,0,0,0)] block cursor-pointer h-[275px] left-0 top-[805px] w-[12px]" data-node-id="300:24242" data-name="Dismiss hover / left" />
      <button className="absolute bg-[rgba(0,0,0,0)] block cursor-pointer h-[24px] left-[12px] top-[1056px] w-[344px]" data-node-id="300:24243" data-name="Dismiss hover / below" />
    </div>
  );
}