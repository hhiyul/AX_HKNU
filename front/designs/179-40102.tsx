const imgAxIconHome = "/assets/1f1341cd-58ff-4206-b1fc-e64ff446a0cb.svg";
const imgAxIconFolderPlus = "/assets/dd04a2ec-5c4f-418c-b1c1-4b1faa73d342.svg";
const imgUploadedBrandImage = "/assets/4fd5d509-1574-4f8f-9fbb-de407450e2fb.png";
const imgAxAvatarImageDefault = "/assets/4357a013-7806-4c4a-b6fd-1102e9764e82.svg";
const imgIcon = "/assets/d3c028e6-ec63-4c4c-a37f-eefca7bff71e.svg";
const imgIcon1 = "/assets/1c760c0d-6f5b-4fd4-a76a-bbeb187a8565.svg";
const imgIcon2 = "/assets/d304bd26-4077-4d83-9ecc-a63f8d1d7f75.svg";
const imgIcon3 = "/assets/08c40171-cf1c-41f9-ac07-2f974acccc54.svg";
const imgIcon4 = "/assets/c7f615ae-df7f-4510-adbd-d640055c9229.svg";
const imgGroup = "/assets/1b040e2c-c5d3-4f00-a172-e6df4ca26618.svg";
const imgGroup1 = "/assets/4e4f9833-94ac-447a-adb1-b417338917e6.svg";
const imgIcon5 = "/assets/4a02b1c4-2492-4e58-91ec-c567e271563b.svg";
const imgIcon6 = "/assets/385c92e6-d04e-44a9-9084-b577c3c1489a.svg";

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

export default function Global() {
  return (
    <div className="relative size-full" data-node-id="179:40102" data-name="GLOBAL / 공통 / 지난 대화 패널">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[var(--wf-canvas-height,1080px)] items-start left-0 overflow-clip top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="1156:74748" data-name="Origin context / AI conversation">
        <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1156:74749" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:74749;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1156:74749;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1156:74749;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1156:74749;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1156:74749;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1156:74749;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1156:74749;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1156:74749;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I1156:74749;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1156:74750" data-name="Navigation / chat">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1156:74750;182:15153" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1156:74750;182:15154">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1156:74750;182:15155">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1156:74750;182:15156">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1156:74750;182:15157" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1156:74750;182:15158" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:74750;182:15158;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1156:74750;1372:50" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1156:74750;1372:50;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:74750;1372:50;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1156:74750;182:15163" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1156:74750;182:15163;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:74750;182:15163;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1156:74750;182:15168" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1156:74750;182:15168;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:74750;182:15168;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1156:74750;182:15173" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1156:74750;182:15173;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:74750;182:15173;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1156:74750;182:15178" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1156:74750;182:15178;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:74750;182:15178;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1156:74750;182:15183" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1156:74750;182:15183;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I1156:74750;182:15183;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1156:74750;182:15183;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:74750;182:15183;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1156:74750;182:15188" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1156:74750;182:15189" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1156:74750;182:15189;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:74750;182:15189;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1156:74750;182:15194" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1156:74750;182:15194;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1156:74750;182:15194;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="1156:74751" data-name="Workspace">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] h-[100px] items-start overflow-clip pb-[24px] pt-[32px] px-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1156:74752" data-name="Conversation header">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="1156:74753" data-name="Conversation identity">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1156:74754">
                AI 어시
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1156:74756" data-name="Action / 참고 정보">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:74756;215:1232">
                참고 정보
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1156:74757" data-name="Action / 지난 대화">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:74757;215:1232">
                지난 대화
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center justify-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="1156:74759" data-name="Conversation viewport">
            <div className="content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-0,0px)] relative shrink-0 w-[640px]" data-node-id="1156:74760" data-name="Conversation stream">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-center w-full" data-node-id="1156:74761" data-name="New conversation guidance">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[24px] w-full" data-node-id="1156:74762">
                  무엇을 도와드릴까요?
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="1156:74763">
                  현재 프로젝트의 제품·문서·참고 자료를 바탕으로 답해드려요.
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-16,16px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1156:74770" data-name="Composer dock">
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-14,14px)] shrink-0 w-full" data-node-id="1156:74771" data-name="Pinned chat composer">
              <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1156:74771;200:360" data-name="Field / 메시지">
                <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[56px] items-start min-h-[56px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-8,8px)] relative shrink-0 w-full" data-node-id="I1156:74771;200:360;225:332" data-name="Input">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1156:74771;200:360;225:333">
                    이 프로젝트에서 찾거나 준비할 내용을 적어주세요.
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1156:74771;200:365" data-name="Composer actions">
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:74771;200:366" data-name="Scope opener / Global">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1156:74771;200:366;215:1232">
                    참고 범위
                  </p>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1156:74771;200:368">
                  선택한 자료만 참고
                </p>
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1156:74771;200:369" data-name="Action / 보내기">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1156:74771;200:369;213:1242">
                    보내기
                  </p>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="1156:74772">
              AI 제안은 내용을 확인한 뒤 문서·할 일에 반영해주세요.
            </p>
            <button className="absolute bg-[var(--ax-bg-surface,white)] block cursor-pointer h-[44px] left-[25px] opacity-0 top-[97px] w-[86px]" data-node-id="1156:74773" data-name="HIT / Open reference scope / 179:35895" />
          </div>
        </div>
      </div>
      <button className="absolute bg-[var(--ax-bg-inverse,black)] block cursor-pointer h-[1080px] left-0 opacity-40 top-0 w-[1455px]" data-node-id="179:40103" data-name="지난 대화 바깥 닫기" />
      <div className="absolute bg-[var(--ax-bg-subtle,#fafafa)] h-[1080px] left-[1455px] top-0 w-px" data-node-id="179:40104" data-name="Panel left border" />
      <div className="absolute bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[1080px] items-start left-[1456px] overflow-clip p-[var(--ax-space-24,24px)] top-0 w-[464px]" data-node-id="179:40105" data-name="지난 대화 오른쪽 패널">
        <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:40106" data-name="지난 대화 제목과 닫기">
          <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="179:40107">
            지난 대화
          </p>
          <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:40108" data-name="Action / 지난 대화 닫기">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:40108;215:1352">
              닫기
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[416px]" data-node-id="179:40109" data-name="지난 대화 주제 필터">
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="179:40110">
            주제로 대화 찾기
          </p>
          <div className="content-start cursor-pointer flex flex-wrap gap-[var(--ax-space-8,8px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[416px]" data-node-id="179:40111" data-name="주제 선택">
            <button className="block h-[36px] overflow-clip relative shrink-0 w-[66px]" data-node-id="179:40112" data-name="주제 선택 / 전체">
              <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-small,32px)] items-center justify-center left-0 px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-0" data-node-id="179:40113" data-name="주제 / 전체">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:40113;215:1607">
                  전체
                </p>
              </div>
              <div className="absolute bg-[var(--ax-bg-subtle,#fafafa)] content-stretch flex gap-[var(--ax-space-0,0px)] h-[36px] items-center justify-center left-0 overflow-clip p-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-0 w-[66px]" data-node-id="179:40114" data-name="선택한 주제 / 전체">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="179:40115">
                  전체
                </p>
              </div>
            </button>
            <button className="block h-[36px] overflow-clip relative shrink-0 w-[66px]" data-node-id="179:40116" data-name="주제 선택 / 촬영">
              <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-small,32px)] items-center justify-center left-0 px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-0" data-node-id="179:40117" data-name="주제 / 촬영">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:40117;215:1607">
                  촬영
                </p>
              </div>
            </button>
            <button className="block h-[36px] overflow-clip relative shrink-0 w-[66px]" data-node-id="179:40120" data-name="주제 선택 / 펀딩">
              <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-small,32px)] items-center justify-center left-0 px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-0" data-node-id="179:40121" data-name="주제 / 펀딩">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:40121;215:1607">
                  펀딩
                </p>
              </div>
            </button>
            <button className="block h-[36px] overflow-clip relative shrink-0 w-[64px]" data-node-id="179:40124" data-name="주제 선택 / SNS">
              <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-small,32px)] items-center justify-center left-0 px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-0" data-node-id="179:40125" data-name="주제 / SNS">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:40125;215:1607">
                  SNS
                </p>
              </div>
            </button>
            <button className="block h-[36px] overflow-clip relative shrink-0 w-[100px]" data-node-id="179:40128" data-name="주제 선택 / 제작·발주">
              <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-small,32px)] items-center justify-center left-0 px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-0" data-node-id="179:40129" data-name="주제 / 제작·발주">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:40129;215:1607">
                  제작·발주
                </p>
              </div>
            </button>
            <button className="block h-[36px] overflow-clip relative shrink-0 w-[150px]" data-node-id="179:40132" data-name="주제 선택 / 사업계획·브랜드">
              <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-small,32px)] items-center justify-center left-0 px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-0" data-node-id="179:40133" data-name="주제 / 사업계획·브랜드">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:40133;215:1607">
                  사업계획·브랜드
                </p>
              </div>
            </button>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="179:40136">
            전체 대화 8개
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] items-start min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="179:40141" data-name="지난 대화 목록">
          <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] h-[80px] items-start leading-[1.5] not-italic overflow-clip px-[var(--ax-space-4,4px)] py-[var(--ax-space-16,16px)] relative shrink-0 text-[17px] text-left w-full" data-node-id="179:40142" data-name="Conversation row / c1">
            <div className="content-stretch flex gap-[var(--ax-space-12,12px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:40143" data-name="제목과 날짜">
              <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[132px]" data-node-id="179:40144">
                칠보 팔찌 활용 시작하기
              </p>
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-[68px]" data-node-id="179:40145">
                2026.11.25
              </p>
            </div>
            <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="179:40146">
              공방에 확인할 내용과 다음 할 일 정리
            </p>
          </a>
          <div className="bg-[var(--ax-bg-subtle,#fafafa)] h-px relative shrink-0 w-full" data-node-id="179:40147" data-name="Conversation row divider" />
          <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] h-[80px] items-start leading-[1.5] not-italic overflow-clip px-[var(--ax-space-4,4px)] py-[var(--ax-space-16,16px)] relative shrink-0 text-[17px] text-left w-full" data-node-id="179:40148" data-name="Conversation row / c2">
            <div className="content-stretch flex gap-[var(--ax-space-12,12px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:40149" data-name="제목과 날짜">
              <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[80px]" data-node-id="179:40150">
                제품 촬영 준비
              </p>
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-[68px]" data-node-id="179:40151">
                2026.11.25
              </p>
            </div>
            <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="179:40152">
              촬영할 제품과 준비 사항 확인
            </p>
          </a>
          <div className="bg-[var(--ax-bg-subtle,#fafafa)] h-px relative shrink-0 w-full" data-node-id="179:40153" data-name="Conversation row divider" />
          <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] h-[80px] items-start leading-[1.5] not-italic overflow-clip px-[var(--ax-space-4,4px)] py-[var(--ax-space-16,16px)] relative shrink-0 text-[17px] text-left w-full" data-node-id="179:40154" data-name="Conversation row / c3">
            <div className="content-stretch flex gap-[var(--ax-space-12,12px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:40155" data-name="제목과 날짜">
              <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[92px]" data-node-id="179:40156">
                펀딩 리워드 구성
              </p>
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-[68px]" data-node-id="179:40157">
                2026.11.24
              </p>
            </div>
            <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="179:40158">
              단품·세트 리워드 구성 정리
            </p>
          </a>
          <div className="bg-[var(--ax-bg-subtle,#fafafa)] h-px relative shrink-0 w-full" data-node-id="179:40159" data-name="Conversation row divider" />
          <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] h-[80px] items-start leading-[1.5] not-italic overflow-clip px-[var(--ax-space-4,4px)] py-[var(--ax-space-16,16px)] relative shrink-0 text-[17px] text-left w-full" data-node-id="179:40160" data-name="Conversation row / c4">
            <div className="content-stretch flex gap-[var(--ax-space-12,12px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:40161" data-name="제목과 날짜">
              <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[107px]" data-node-id="179:40162">
                SNS 소개글 다듬기
              </p>
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-[68px]" data-node-id="179:40163">
                2026.11.23
              </p>
            </div>
            <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="179:40164">
              제품 소개글의 말투와 길이 검토
            </p>
          </a>
          <div className="bg-[var(--ax-bg-subtle,#fafafa)] h-px relative shrink-0 w-full" data-node-id="179:40165" data-name="Conversation row divider" />
          <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] h-[80px] items-start leading-[1.5] not-italic overflow-clip px-[var(--ax-space-4,4px)] py-[var(--ax-space-16,16px)] relative shrink-0 text-[17px] text-left w-full" data-node-id="179:40166" data-name="Conversation row / c5">
            <div className="content-stretch flex gap-[var(--ax-space-12,12px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:40167" data-name="제목과 날짜">
              <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[108px]" data-node-id="179:40168">
                공방 제작 일정 확인
              </p>
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-[67px]" data-node-id="179:40169">
                2026.11.22
              </p>
            </div>
            <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="179:40170">
              제작 수량·기간과 검수·포장 일정 확인
            </p>
          </a>
          <div className="bg-[var(--ax-bg-subtle,#fafafa)] h-px relative shrink-0 w-full" data-node-id="179:40171" data-name="Conversation row divider" />
          <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] h-[80px] items-start leading-[1.5] not-italic overflow-clip px-[var(--ax-space-4,4px)] py-[var(--ax-space-16,16px)] relative shrink-0 text-[17px] text-left w-full" data-node-id="179:40172" data-name="Conversation row / c6">
            <div className="content-stretch flex gap-[var(--ax-space-12,12px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:40173" data-name="제목과 날짜">
              <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[92px]" data-node-id="179:40174">
                포장재 발주 확인
              </p>
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-[68px]" data-node-id="179:40175">
                2026.11.20
              </p>
            </div>
            <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="179:40176">
              포장재 준비와 확인할 사항 정리
            </p>
          </a>
          <div className="bg-[var(--ax-bg-subtle,#fafafa)] h-px relative shrink-0 w-full" data-node-id="179:40177" data-name="Conversation row divider" />
          <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] h-[80px] items-start leading-[1.5] not-italic overflow-clip px-[var(--ax-space-4,4px)] py-[var(--ax-space-16,16px)] relative shrink-0 text-[17px] text-left w-full" data-node-id="179:40178" data-name="Conversation row / c7">
            <div className="content-stretch flex gap-[var(--ax-space-12,12px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:40179" data-name="제목과 날짜">
              <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[89px]" data-node-id="179:40180">
                사업계획서 구성
              </p>
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-[65px]" data-node-id="179:40181">
                2026.11.19
              </p>
            </div>
            <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="179:40182">
              사업계획서 항목과 필요한 자료 확인
            </p>
          </a>
          <div className="bg-[var(--ax-bg-subtle,#fafafa)] h-px relative shrink-0 w-full" data-node-id="179:40183" data-name="Conversation row divider" />
          <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] h-[80px] items-start leading-[1.5] not-italic overflow-clip px-[var(--ax-space-4,4px)] py-[var(--ax-space-16,16px)] relative shrink-0 text-[17px] text-left w-full" data-node-id="179:40184" data-name="Conversation row / c8">
            <div className="content-stretch flex gap-[var(--ax-space-12,12px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:40185" data-name="제목과 날짜">
              <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[92px]" data-node-id="179:40186">
                브랜드 소개 정리
              </p>
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-[64px]" data-node-id="179:40187">
                2026.11.18
              </p>
            </div>
            <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="179:40188">
              브랜드 소개와 제품 라인업 정리
            </p>
          </a>
          <div className="bg-[var(--ax-bg-subtle,#fafafa)] h-px relative shrink-0 w-full" data-node-id="179:40189" data-name="Conversation row divider" />
        </div>
        <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="461:30041" data-name="Action / 전체 대화 보기">
          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I461:30041;215:1172">
            전체 대화 보기
          </p>
        </a>
      </div>
    </div>
  );
}