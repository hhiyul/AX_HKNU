const imgAxIconCircleAlert = "/assets/b631a593-b6e8-4253-955c-142a8502d35f.svg";
const imgAxIconHome = "/assets/5a5dd1bc-a1ac-4da4-a806-b0a22be71a4b.svg";
const imgAxIconFolderPlus = "/assets/06c0192c-eeca-4790-9425-c3372a2b03d3.svg";
const imgUploadedBrandImage = "/assets/794e135f-4330-4884-80f9-6799baef9954.png";
const imgAxAvatarImageDefault = "/assets/6563815d-c6b2-4b46-bc0a-d19c91ddd8d4.svg";
const imgIcon = "/assets/f7a50a55-6d60-466d-af8b-f38961cdca8c.svg";
const imgIcon1 = "/assets/12a8ce2c-0009-4baa-8e6a-27cb6c2c45ae.svg";
const imgIcon2 = "/assets/ca208f8d-a334-4752-9f5a-d2b9a4fbcbbe.svg";
const imgIcon3 = "/assets/9f28407a-df06-4fff-a5aa-cf11c675bf81.svg";
const imgIcon4 = "/assets/fb1ee0bb-80a4-41dc-99ec-58828609f9d8.svg";
const imgGroup = "/assets/37f573d7-429e-433d-ba91-4d6a957c80f0.svg";
const imgGroup1 = "/assets/07275343-c258-4ac7-8969-ce95a88237f2.svg";
const imgIcon5 = "/assets/e10277ae-82bd-46dc-a3d5-960723beb85a.svg";
const imgIcon6 = "/assets/f2db770b-4c66-4c7e-9947-245bfff6ce77.svg";

function AxIconCircleAlert({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="44:69" data-name="AX / Icon / circle-alert">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconCircleAlert} />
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

export default function GlFeedback() {
  return (
    <div className="relative size-full" data-node-id="354:25295" data-name="GL / FEEDBACK / 사용할 제품을 하나 이상 선택해주세요.">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[var(--wf-canvas-height,1080px)] items-start left-0 overflow-clip top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="1158:83136" data-name="Origin context / full screen">
        <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1158:83137" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:83137;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1158:83137;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1158:83137;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1158:83137;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1158:83137;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1158:83137;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1158:83137;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1158:83137;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I1158:83137;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1158:83138" data-name="Navigation / docs">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1158:83138;182:15012" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1158:83138;182:15013">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1158:83138;182:15014">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1158:83138;182:15015">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1158:83138;182:15016" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:83138;182:15017" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83138;182:15017;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:83138;1372:35" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:83138;1372:35;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83138;1372:35;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:83138;182:15022" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:83138;182:15022;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83138;182:15022;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:83138;182:15027" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:83138;182:15027;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83138;182:15027;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:83138;182:15032" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:83138;182:15032;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83138;182:15032;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:83138;182:15037" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:83138;182:15037;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83138;182:15037;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:83138;182:15042" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1158:83138;182:15042;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I1158:83138;182:15042;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1158:83138;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83138;182:15042;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1158:83138;182:15047" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:83138;182:15048" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:83138;182:15048;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83138;182:15048;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:83138;182:15053" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1158:83138;182:15053;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83138;182:15053;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="1158:83139" data-name="Workspace">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[1.5] not-italic overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[1080px]" data-node-id="1158:83140" data-name="Local screen heading">
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="1158:83141">
              문서에 활용할 제품을 선택하세요
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="1158:83142">
              프로젝트 사업계획서
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="1158:83143" data-name="Content viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="1158:83144" data-name="Scrollable content">
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:83145" data-name="Scope">
                <button className="bg-[var(--ax-button-bg-selected,#f3f3f3)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:83146" data-name="Choice / 현재 프로젝트">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1158:83146;215:1695">
                    현재 프로젝트
                  </p>
                </button>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:83147" data-name="Action / 선택 범위 변경">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:83147;215:1232">
                    선택 범위 변경
                  </p>
                </div>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-24,24px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:83149" data-name="Completed products">
                <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[134px] items-start min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="1158:83150" data-name="Selectable product / 칠보 컬러 팔찌">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left w-[334px]" data-node-id="I1158:83150;236:23193">
                    칠보 컬러 팔찌
                  </p>
                  <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[388px]" data-node-id="I1158:83150;236:23194">
                    <p className="leading-[1.5] mb-0">등록 완료 · 레드·블루 / S·M</p>
                    <p className="leading-[1.5]">기본 판매가 30,000원</p>
                  </div>
                  <div className="absolute content-stretch flex items-center justify-center p-[var(--ax-space-12,12px)] right-[11px] size-[44px] top-[11px]" data-node-id="I1158:83150;236:23196" data-name="Selection control">
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-strong,#848484)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-4,4px)] shrink-0 size-[20px]" data-node-id="I1158:83150;236:23196;236:23178" data-name="Checkbox box" />
                  </div>
                </button>
                <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[134px] items-start min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="1158:83151" data-name="Selectable product / 칠보 미니 목걸이">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left w-[334px]" data-node-id="I1158:83151;236:23193">
                    칠보 미니 목걸이
                  </p>
                  <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[388px]" data-node-id="I1158:83151;236:23194">
                    <p className="leading-[1.5] mb-0">등록 완료 · 체인 45cm</p>
                    <p className="leading-[1.5]">기본 판매가 50,000원</p>
                  </div>
                  <div className="absolute content-stretch flex items-center justify-center p-[var(--ax-space-12,12px)] right-[11px] size-[44px] top-[11px]" data-node-id="I1158:83151;236:23196" data-name="Selection control">
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-strong,#848484)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-4,4px)] shrink-0 size-[20px]" data-node-id="I1158:83151;236:23196;236:23178" data-name="Checkbox box" />
                  </div>
                </button>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:83152" data-name="Section / 작성 중인 제품">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1158:83153">
                  작성 중인 제품
                </p>
                <div className="bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[184px] items-start p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="1158:83154" data-name="Selectable product / 칠보 브로치">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[334px]" data-node-id="I1158:83154;236:23208">
                    칠보 브로치
                  </p>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[388px]" data-node-id="I1158:83154;236:23209">
                    가격·소재 정보 입력 중
                  </p>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-disabled,#a3a3a3)] w-[388px]" data-node-id="I1158:83154;236:23210">
                    입력 완료 후 선택 가능
                  </p>
                  <div className="absolute content-stretch flex items-center justify-center p-[var(--ax-space-12,12px)] right-[11px] size-[44px] top-[11px]" data-node-id="I1158:83154;236:23211" data-name="Selection control">
                    <div className="bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-4,4px)] shrink-0 size-[20px]" data-node-id="I1158:83154;236:23211;236:23186" data-name="Checkbox box" />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1158:83155" data-name="Import behavior">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="1158:83156">
                  기록된 사실부터 가져와요.
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="1158:83157">
                  제품명·소재·규격·가격·사진을 해당 항목에 채워요. 설명 글은 직접 쓰거나 오른쪽 AI 도움으로 작성할 수 있어요.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-solid border-t content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:83158" data-name="Pinned footer">
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center min-h-[88px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-16,16px)] relative shrink-0 w-[1080px]" data-node-id="1158:83159" data-name="Sticky action bar">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1158:83160">
                제품을 선택해 주세요
              </p>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:83161" data-name="Action / 양식 다시 선택">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:83161;215:1232">
                  양식 다시 선택
                </p>
              </div>
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:83162" data-name="Action / 선택한 제품으로 시작">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1158:83162;213:1242">
                  선택한 제품으로 시작
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-button-fg-accent,#461c18)] border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[56px] items-center left-[750px] overflow-clip px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] rounded-[var(--ax-radius-8,8px)] top-[960px] w-[420px]" data-node-id="354:25296" data-name="Status message">
        <AxIconCircleAlert className="relative shrink-0 size-[20px]" />
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-button-fg-accent,#461c18)] w-[336px]" data-node-id="354:25298">
          사용할 제품을 하나 이상 선택해주세요.
        </p>
      </div>
    </div>
  );
}