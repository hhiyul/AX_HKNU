const imgAxIconHome = "/assets/fb279a06-a243-423c-bfba-50cf099d8b8c.svg";
const imgAxIconFolderPlus = "/assets/f72119d6-4636-47e1-864f-57e7ec631f92.svg";
const imgUploadedBrandImage = "/assets/faa5c9f7-f898-4490-b435-43910a5bf9a8.png";
const imgAxAvatarImageDefault = "/assets/5ba56f88-4bdf-438b-a576-4e7b8d0c9ee2.svg";
const imgIcon = "/assets/597f6171-9076-4032-aeb3-824e0bd2864c.svg";
const imgIcon1 = "/assets/95c0fac4-b8be-4c0b-91fe-9e37fde236e7.svg";
const imgIcon2 = "/assets/bdfc18f0-b684-4848-bf9a-a9334dfc15b5.svg";
const imgIcon3 = "/assets/9a4adbbc-c0f9-4d68-9790-8553e8c8d66d.svg";
const imgIcon4 = "/assets/5aab0234-2cca-4e0e-b69c-95398a6be38b.svg";
const imgGroup = "/assets/c265b9af-4f5b-401e-91e1-0b9c6484a0fd.svg";
const imgGroup1 = "/assets/433317fb-f799-454d-aa4e-3f18230fcefb.svg";
const imgIcon5 = "/assets/92a97e65-99e6-478e-adec-fdac90857adf.svg";
const imgIcon6 = "/assets/88a7bdeb-f800-445f-b1b9-9f67c45a8168.svg";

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

export default function GlContactReference() {
  return (
    <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center justify-center p-[var(--ax-space-0,0px)] relative size-full" data-node-id="379:24545" data-name="GL / CONTACT REFERENCE">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] h-[1080px] left-0 overflow-clip top-0 w-[1920px]" data-node-id="1158:82845" data-name="Origin context / full screen">
        <AxHfBrandRail className="absolute bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center left-0 px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] top-0 w-[var(--ax-layout-rail-width,64px)]" />
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start left-[64px] pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] top-0 w-[var(--ax-layout-navigation-width,240px)]" data-node-id="I1158:82845;1130:52961" data-name="Navigation / docs">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1158:82845;1130:52961;182:15012" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1158:82845;1130:52961;182:15013">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1158:82845;1130:52961;182:15014">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1158:82845;1130:52961;182:15015">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1158:82845;1130:52961;182:15016" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82845;1130:52961;182:15017" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82845;1130:52961;182:15017;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82845;1130:52961;1372:35" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82845;1130:52961;1372:35;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82845;1130:52961;1372:35;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82845;1130:52961;182:15022" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82845;1130:52961;182:15022;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82845;1130:52961;182:15022;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82845;1130:52961;182:15027" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82845;1130:52961;182:15027;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82845;1130:52961;182:15027;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82845;1130:52961;182:15032" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82845;1130:52961;182:15032;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82845;1130:52961;182:15032;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82845;1130:52961;182:15037" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82845;1130:52961;182:15037;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82845;1130:52961;182:15037;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82845;1130:52961;182:15042" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1158:82845;1130:52961;182:15042;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I1158:82845;1130:52961;182:15042;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1158:82845;1130:52961;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82845;1130:52961;182:15042;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1158:82845;1130:52961;182:15047" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82845;1130:52961;182:15048" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82845;1130:52961;182:15048;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82845;1130:52961;182:15048;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82845;1130:52961;182:15053" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82845;1130:52961;182:15053;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82845;1130:52961;182:15053;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center left-[304px] overflow-clip px-[88px] py-[var(--ax-space-0,0px)] top-0 w-[1616px]" data-node-id="I1158:82845;1130:53024" data-name="Workspace">
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="I1158:82845;1130:53025" data-name="Local screen heading">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1158:82845;1130:53026">
              문서를 한곳에서 관리하세요
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="I1158:82845;1130:53028" data-name="Content viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="I1158:82845;1130:53029" data-name="Scrollable content">
              <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82845;1130:53030" data-name="Document tools">
                <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82845;1130:53031" data-name="Document tabs">
                  <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="I1158:82845;1130:53032" data-name="Choice / 전체 문서 4">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1158:82845;1130:53032;215:1695">
                      전체 문서 4
                    </p>
                  </button>
                  <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="I1158:82845;1130:53033" data-name="Choice / 참고 자료 3">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82845;1130:53033;215:1655">
                      참고 자료 3
                    </p>
                  </div>
                  <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="I1158:82845;1130:53034">
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] h-full items-center justify-end min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-name="Document scope">
                      <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="I1158:82845;1130:53035" data-name="Choice / 현재 프로젝트 + 브랜드 공통">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1158:82845;1130:53035;215:1695">
                          현재 프로젝트 + 브랜드 공통
                        </p>
                      </button>
                      <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="I1158:82845;1130:53036" data-name="Action / 브랜드 전체 보기">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82845;1130:53036;215:1232">
                          브랜드 전체 보기
                        </p>
                      </div>
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)] text-right" data-node-id="I1158:82845;1130:53037">
                        온결 공방
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82845;1130:53038" data-name="Document search and create">
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[56px] min-w-px overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)]" data-node-id="I1158:82845;399:24607" data-name="Search input">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[960px]" data-node-id="I1158:82845;399:24608">
                      제목이나 내용을 입력하세요.
                    </p>
                  </div>
                  <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1158:82845;1130:53041" data-name="Action / 새 문서">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1158:82845;1130:53041;213:1242">
                      새 문서
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82845;1130:53042" data-name="Document filters">
                <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="I1158:82845;1130:53043" data-name="Choice / 전체 4">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1158:82845;1130:53043;215:1695">
                    전체 4
                  </p>
                </button>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="I1158:82845;1130:53044" data-name="Choice / 펀딩 1">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82845;1130:53044;215:1655">
                    펀딩 1
                  </p>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="I1158:82845;1130:53045" data-name="Choice / 사업계획서 2">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82845;1130:53045;215:1655">
                    사업계획서 2
                  </p>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="I1158:82845;1130:53046" data-name="Choice / SNS 글 1">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82845;1130:53046;215:1655">
                    SNS 글 1
                  </p>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="I1158:82845;1130:53047" data-name="Action / 전체 상태">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82845;1130:53047;215:1232">
                    전체 상태
                  </p>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-right" data-node-id="I1158:82845;1130:53048">
                  최근 수정순
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82845;1130:53049" data-name="All documents">
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="I1158:82845;1130:53050" data-name="Document / 칠보 팔찌 펀딩 상세페이지">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1158:82845;1130:53050;127:734" data-name="Document identity">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1158:82845;1130:53050;127:735">
                      칠보 팔찌 펀딩 상세페이지
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1158:82845;1130:53050;127:736">
                      펀딩 상세페이지 · 칠보 팔찌 컬렉션 · 펀딩
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1158:82845;1130:53050;127:737">
                      최근 수정 · 오늘
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1158:82845;1130:53050;127:738" data-name="Document state">
                    <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1158:82845;1130:53050;127:739">
                      작성 중
                    </p>
                    <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1158:82845;1130:53050;127:740">
                      검토 2/8
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1158:82845;1130:53050;127:741" data-name="Linked tasks">
                    <p className="relative shrink-0 w-full" data-node-id="I1158:82845;1130:53050;127:742">
                      남은 할 일 3개
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="I1158:82845;1130:53050;127:743">
                      공방 제작 수량 확인
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1158:82845;1130:53050;127:744" data-name="Manage document">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82845;1130:53050;127:744;215:1232">
                      관리하기
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="I1158:82845;1130:53051" data-name="Document / 칠보 팔찌 제품 사업계획서">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1158:82845;1130:53051;127:734" data-name="Document identity">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1158:82845;1130:53051;127:735">
                      칠보 팔찌 제품 사업계획서
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1158:82845;1130:53051;127:736">
                      사업계획서 · 칠보 팔찌 컬렉션 · 펀딩
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1158:82845;1130:53051;127:737">
                      최근 수정 · 오늘
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1158:82845;1130:53051;127:738" data-name="Document state">
                    <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1158:82845;1130:53051;127:739">
                      검토 필요
                    </p>
                    <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1158:82845;1130:53051;127:740">
                      검토 7/8
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1158:82845;1130:53051;127:741" data-name="Linked tasks">
                    <p className="relative shrink-0 w-full" data-node-id="I1158:82845;1130:53051;127:742">
                      남은 할 일 1개
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="I1158:82845;1130:53051;127:743">
                      제작원가 근거 확인
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1158:82845;1130:53051;127:744" data-name="Manage document">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82845;1130:53051;127:744;215:1232">
                      관리하기
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="I1158:82845;1130:53052" data-name="Document / 온결 공방 사업계획서">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1158:82845;1130:53052;127:734" data-name="Document identity">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1158:82845;1130:53052;127:735">
                      온결 공방 사업계획서
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1158:82845;1130:53052;127:736">
                      사업계획서 · 브랜드 전체 · 공통 문서
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1158:82845;1130:53052;127:737">
                      최근 수정 · 어제
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1158:82845;1130:53052;127:738" data-name="Document state">
                    <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1158:82845;1130:53052;127:739">
                      작성 완료
                    </p>
                    <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1158:82845;1130:53052;127:740">
                      검토 8/8
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1158:82845;1130:53052;127:741" data-name="Linked tasks">
                    <p className="relative shrink-0 w-full" data-node-id="I1158:82845;1130:53052;127:742">
                      남은 할 일 2개
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="I1158:82845;1130:53052;127:743">
                      제안서 전달 준비
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1158:82845;1130:53052;127:744" data-name="Manage document">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82845;1130:53052;127:744;215:1232">
                      관리하기
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="I1158:82845;1130:53053" data-name="Document / 칠보 컬러 팔찌 첫 소개글">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1158:82845;1130:53053;127:734" data-name="Document identity">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1158:82845;1130:53053;127:735">
                      칠보 컬러 팔찌 첫 소개글
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1158:82845;1130:53053;127:736">
                      SNS 글 · 칠보 팔찌 컬렉션 · SNS 홍보
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1158:82845;1130:53053;127:737">
                      최근 수정 · 오늘
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1158:82845;1130:53053;127:738" data-name="Document state">
                    <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1158:82845;1130:53053;127:739">
                      작성 완료
                    </p>
                    <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1158:82845;1130:53053;127:740">
                      본문·이미지 확인 완료
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1158:82845;1130:53053;127:741" data-name="Linked tasks">
                    <p className="relative shrink-0 w-full" data-node-id="I1158:82845;1130:53053;127:742">
                      게시할 일 1개
                    </p>
                    <p className="relative shrink-0 w-full" data-node-id="I1158:82845;1130:53053;127:743">
                      11월 28일 · 직접 게시
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1158:82845;1130:53053;127:744" data-name="Manage document">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82845;1130:53053;127:744;215:1232">
                      관리하기
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button className="absolute bg-[rgba(0,0,0,0.4)] block cursor-pointer h-[1080px] left-0 top-0 w-[1920px]" data-node-id="379:24546" data-name="Dismiss backdrop" />
      <div className="bg-white content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip p-[var(--ax-space-32,32px)] relative rounded-[var(--ax-radius-16,16px)] shrink-0 w-[560px]" data-node-id="379:24547" data-name="Contact reference dialog">
        <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[#222] text-[24px] w-full" data-node-id="379:24548">
          칠보 제작 공방
        </p>
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#222] text-[17px] w-full" data-node-id="379:24549">
          거래처 · 칠보 팔찌 컬렉션
        </p>
        <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[#222] text-[17px] w-full" data-node-id="379:24550">
          <p className="leading-[1.5] mb-0">제작과 납기 확인에 참고하는 거래처 기록이에요.</p>
          <p className="leading-[1.5]">연결된 문서에서 같은 기록을 활용해요.</p>
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-0,0px)] items-start justify-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="379:24551" data-name="Actions">
          <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="닫기" />
        </div>
      </div>
    </div>
  );
}