const imgAxIconHome = "/assets/64a0b737-8596-4526-b591-5b9cbea911f7.svg";
const imgAxIconFolderPlus = "/assets/37b91fd3-ee8d-4345-98f5-caccbac0377b.svg";
const imgUploadedBrandImage = "/assets/7ec8fdbd-3232-4891-84f1-4e4f7b7deac0.png";
const imgAxAvatarImageDefault = "/assets/83e6a4f0-f45f-4644-b635-c8b67198db5f.svg";
const imgIcon = "/assets/10c1f140-a8fc-426a-b900-e95d35f2fcf3.svg";
const imgIcon1 = "/assets/eb15b8b1-3812-4526-bb67-0b2d0bd12b3b.svg";
const imgIcon2 = "/assets/21d4b9b9-596e-4391-9bee-a8c2b5307087.svg";
const imgIcon3 = "/assets/1fa2a3a9-d35f-4b99-a6ac-7ca174a9b001.svg";
const imgIcon4 = "/assets/0af790fa-6780-4ef1-a363-5d98e4e183dc.svg";
const imgGroup = "/assets/8c0b3105-81dc-47ff-b03d-0e1779c7567b.svg";
const imgGroup1 = "/assets/e3e2a763-1290-444d-a4a8-96414e7b66c7.svg";
const imgIcon5 = "/assets/db275052-6b2e-4bb5-9cd5-6ffa571a85fb.svg";
const imgIcon6 = "/assets/d7ba9a5a-0c73-40f9-be4e-6dcc37c68306.svg";
const imgAxIconX = "/assets/7294cf18-d251-47e8-8604-c6ced7ffb477.svg";

type HfContextualHelpProps = {
  className?: string;
  state?: "Default";
};

function HfContextualHelp({ className, state = "Default" }: HfContextualHelpProps) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1150:71534">
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex items-center justify-center left-[2px] overflow-clip rounded-[10px] size-[20px] top-[2px]" data-node-id="1150:71535" data-name="Question control">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="1150:71536">
          ?
        </p>
      </div>
    </div>
  );
}

type AxHfSummary34933Props = {
  className?: string;
  body?: string;
  title?: string;
};

function AxHfSummary34933({ className, body = "안내 내용", title = "안내" }: AxHfSummary34933Props) {
  return (
    <div className={className || "[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] text-[color:var(--ax-text-primary,#222)] w-[349.33px]"} data-node-id="405:23974" data-name="AX / HF / Summary / 349.33">
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-[299.33px]" data-node-id="405:23975">
        {title}
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-[299.33px]" data-node-id="405:23976">
        {body}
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

export default function Doc29D() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] relative size-full" data-node-id="1205:71384" data-name="DOC-29D / 작성 중 문서 · 초안 미리보기">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] h-[1080px] isolate items-start left-0 overflow-clip p-[var(--ax-space-0,0px)] top-0 w-[1920px]" data-node-id="1205:71385" data-name="Origin screen / download">
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px] z-[3]" data-node-id="1205:71386" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1205:71386;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1205:71386;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1205:71386;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1205:71386;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1205:71386;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1205:71386;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1205:71386;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1205:71386;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I1205:71386;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-16,16px)] h-[1080px] items-start pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px] z-[2]" data-node-id="1205:71387" data-name="Navigation / docs">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1205:71387;182:15012" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1205:71387;182:15013">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1205:71387;182:15014">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1205:71387;182:15015">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1205:71387;182:15016" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71387;182:15017" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71387;182:15017;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71387;1372:35" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71387;1372:35;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71387;1372:35;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71387;182:15022" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71387;182:15022;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71387;182:15022;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71387;182:15027" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71387;182:15027;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71387;182:15027;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71387;182:15032" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71387;182:15032;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71387;182:15032;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71387;182:15037" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71387;182:15037;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71387;182:15037;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71387;182:15042" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1205:71387;182:15042;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I1205:71387;182:15042;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1205:71387;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71387;182:15042;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1205:71387;182:15047" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71387;182:15048" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71387;182:15048;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71387;182:15048;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71387;182:15053" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71387;182:15053;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71387;182:15053;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] isolate items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px] z-[1]" data-node-id="1205:71388" data-name="Workspace">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[1.5] not-italic overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[1080px] z-[2]" data-node-id="1205:71389" data-name="Local screen heading">
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="1205:71390">
              문서를 작성하고 있어요.
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="1205:71391">
              저장한 내용만 미리볼 수 있어요.
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] isolate items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full z-[1]" data-node-id="1205:71392" data-name="Content viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] isolate items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px] z-[1]" data-node-id="1205:71393" data-name="Scrollable content">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full z-[4]" data-node-id="1205:71394">
                칠보 팔찌 제품 사업계획서
              </p>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full z-[3]" data-node-id="1205:71395" data-name="Separate completion states">
                <AxHfSummary34933 body="저장한 항목만 미리보기에 반영돼요." className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] min-w-px not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] text-[color:var(--ax-text-primary,#222)]" title="문서 작성 중" />
                <AxHfSummary34933 body="기존 할 일과 새로 등록한 일을 확인하세요." className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] min-w-px not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] text-[color:var(--ax-text-primary,#222)]" title="남은 실행할 일" />
                <AxHfSummary34933 body="문서 완료와 실행 상태는 별도로 관리해요." className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] min-w-px not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] text-[color:var(--ax-text-primary,#222)]" title="프로젝트 준비 진행 중" />
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full z-[2]" data-node-id="1205:71399" data-name="Completion result">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1205:71400">
                  정리된 문서를 확인하고 활용하세요.
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1205:71401">
                  제공 양식에 맞춘 문서로 미리보고, 수정 가능한 Word 또는 PDF로 내려받을 수 있어요.
                </p>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1205:71402" data-name="Export actions">
                  <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1205:71403" data-name="Action / 미리보기·다운로드">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1205:71403;213:1242">
                      초안 미리보기
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1205:71404" data-name="Action / 문서 목록">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1205:71404;215:1232">
                      문서 목록
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] isolate items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full z-[1]" data-node-id="1205:71405" data-name="Section / 연결된 실행할 일">
                <div className="content-stretch flex gap-[8px] isolate items-center relative shrink-0 w-[1080px] z-[2]" data-node-id="1205:71406" data-name="연결된 실행할 일 / contextual help">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] h-full leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-[102px] z-[2]">연결된 실행할 일</p>
                  <HfContextualHelp className="relative shrink-0 size-[24px] z-[1]" />
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 z-[1]" data-node-id="1205:71409" data-name="Action / 연결된 할 일 확인">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1205:71409;215:1232">
                    연결된 할 일 확인
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-inverse,rgba(0,0,0,0.4))] h-[var(--wf-canvas-height,1080px)] left-0 top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="1205:71435" data-name="Dialog dim / shared" />
      <div className="absolute content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[480px] p-[var(--ax-space-32,32px)] rounded-[var(--ax-radius-8,8px)] top-[178px] w-[960px]" data-node-id="1205:71436" data-name="Dialog panel / download">
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid inset-0 rounded-[var(--ax-radius-8,8px)]" data-node-id="1205:71437" data-name="Dialog surface / shared" />
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="1205:71438" data-name="Modal introduction">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1205:71439" data-name="Dialog heading">
            <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] items-center min-h-[48px] min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="1205:71442" data-name="Dialog header / shared">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1205:71442;273:414">
                초안 미리보기
              </p>
              <div className="content-stretch cursor-pointer flex items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[6px] shrink-0 size-[44px]" data-node-id="I1205:71442;273:415" data-name="Close control">
                <div className="relative shrink-0 size-[20px]" data-node-id="I1205:71442;273:415;215:1588" data-name="AX / Icon / x">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
                </div>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1205:71443">
            온결 공방 사업계획서 · 브랜드 전체
          </p>
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-24,24px)] isolate items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1205:71444" data-name="Preview and formats">
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-center overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[520px] z-[2]" data-node-id="1205:71445" data-name="Preview viewport">
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[510px] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-24,24px)] relative shrink-0 w-[360px]" data-node-id="1205:71446" data-name="Formatted page preview">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1205:71447">
                사업계획서
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1205:71448">
                온결 공방
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1205:71449">
                브랜드 전체 · 작성 중
              </p>
              <div className="bg-[var(--ax-bg-subtle,#fafafa)] h-px relative shrink-0 w-full" data-node-id="1205:71450" data-name="Divider" />
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full whitespace-pre-wrap" data-node-id="1205:71451">{`01  브랜드와 사업 개요 · 미작성`}</p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1205:71452">
                아직 저장한 내용이 없어요.
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full whitespace-pre-wrap" data-node-id="1205:71453">{`02  제품 라인업`}</p>
              <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] content-stretch flex font-['Pretendard:Bold'] gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-8,8px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1205:71454" data-name="Table header">
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="1205:71455">
                  제품
                </p>
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="1205:71456">
                  주요 특징
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1205:71457" data-name="Table body">
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="1205:71458">
                  칠보 컬러 팔찌
                </p>
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="1205:71459">
                  컬러·크기 4개 옵션
                </p>
              </div>
              <div className="bg-[var(--ax-bg-subtle,#fafafa)] h-px relative shrink-0 w-full" data-node-id="1205:71460" data-name="Divider" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-center w-full" data-node-id="1205:71461">
                1
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] isolate items-start min-w-px p-[var(--ax-space-0,0px)] relative z-[1]" data-node-id="1205:71462" data-name="Download controls">
            <div className="content-stretch flex gap-[8px] isolate items-center relative shrink-0 w-[352px] z-[3]" data-node-id="1205:71463" data-name="파일 형식 선택 / contextual help">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] h-full leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[100px] z-[2]">파일 형식 선택</p>
              <HfContextualHelp className="relative shrink-0 size-[24px] z-[1]" />
            </div>
            <div className="content-stretch flex flex-col gap-[8px] h-[44px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full z-[2]" data-node-id="1205:71466" data-name="Download format actions">
              <div className="bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="1205:71467" data-name="Action / Word 내려받기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-disabled,#a3a3a3)] whitespace-nowrap" data-node-id="I1205:71467;215:1272">
                  Word 내려받기
                </p>
              </div>
              <div className="bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="1205:71468" data-name="Action / PDF 내려받기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-disabled,#a3a3a3)] whitespace-nowrap" data-node-id="I1205:71468;215:1272">
                  PDF 내려받기
                </p>
              </div>
              <div className="bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[95px]" data-node-id="1248:138688" data-name="Action / 텍스트 md 내려받기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-disabled,#a3a3a3)] whitespace-nowrap" data-node-id="I1248:138688;215:1272">
                  텍스트(.md) 내려받기
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content] z-[1]" data-node-id="1205:71469">
              작성·검토 후 다운로드할 수 있어요.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}