const imgLeadingIcon = "/assets/4ac9c95e-e19d-4734-9b91-381ff33dabcd.svg";
const imgAxIconHome = "/assets/95846dd9-31d8-4fcb-9586-3ba090ed5c7b.svg";
const imgAxIconFolderPlus = "/assets/c636c90e-b4b4-4ef5-b727-5fc975c7c703.svg";
const imgAxAvatarImageDefault = "/assets/290cf120-c5bc-4689-a761-165342c3eff5.svg";
const imgIcon = "/assets/a78668ac-bfbd-4e4f-8a9e-78ff457c9f73.svg";
const imgIcon1 = "/assets/60556053-09e2-4bf0-b318-cd49536f285e.svg";
const imgIcon2 = "/assets/49ff3dd6-890e-48fe-b087-0f8cb220600d.svg";
const imgIcon3 = "/assets/eb154e59-0a8d-45bd-b960-f5faa7e20b0f.svg";
const imgIcon4 = "/assets/bfc56c0f-2e6b-4808-8688-5f5b0768f2b0.svg";
const imgGroup = "/assets/7bd0ec36-7ea1-42d3-94d9-7d4ef14771e5.svg";
const imgGroup1 = "/assets/cba69ff7-6533-45e8-a80e-b37367a1925f.svg";
const imgIcon5 = "/assets/fb106583-56e5-4d1c-9d0d-d093de756634.svg";
const imgIcon6 = "/assets/b3b9677c-9e74-4f06-9930-55c705aea106.svg";
const imgLeadingIcon1 = "/assets/d5268cfb-4ab0-4a56-8fee-bc1eb589eeb5.svg";
const imgLeadingIcon2 = "/assets/9c8ae924-a62e-434c-92a2-ea1e5a1e165b.svg";
const imgLeadingIcon3 = "/assets/f8ab8f2d-1dc7-486d-9ad6-641590380ec8.svg";
const imgLeadingIcon4 = "/assets/cb8c238d-2e87-48e5-b21c-3f0b52f96e8a.svg";
const imgLeadingIcon5 = "/assets/172a2687-f2a3-45d6-b681-7f41a75b6653.svg";
const imgLeadingIcon6 = "/assets/9202c727-93b7-4588-a028-e91ebb9fa6bc.svg";
const imgLeadingIcon7 = "/assets/c2016d4c-49d2-4d6c-88f3-cb38de8b2037.svg";

type AxHfConversationPositionMarkerProps = {
  className?: string;
  state?: "Default" | "Current";
};

function AxHfConversationPositionMarker({ className, state = "Default" }: AxHfConversationPositionMarkerProps) {
  const isCurrent = state === "Current";
  return (
    <div className={className || "content-stretch flex h-[32px] items-center justify-center relative w-[40px]"} id={isCurrent ? "node-968_5" : "node-968_3"}>
      <div className={`h-[2px] relative rounded-[1px] shrink-0 ${isCurrent ? "bg-[var(--ax-color-brand-700,#6e0000)] w-[24px]" : "bg-[var(--ax-color-gray-500,#848484)] w-[16px]"}`} id={isCurrent ? "node-968_6" : "node-968_4"} data-name="Position mark" />
    </div>
  );
}

type AxHfConversationTurnProps = {
  className?: string;
  answer?: string;
  question?: string;
};

function AxHfConversationTurn({ className, answer = "공방에 확인할 내용은 세 가지예요.\n\n• 제작 가능한 수량과 추가 제작 기간\n• 검수와 포장에 필요한 기간\n• 포장재 발주일과 도착 예정일\n\n확인한 날짜를 일정에 기록하면 판매 준비를 이어갈 수 있어요.", question = "포장 메모를 보고, 공방에 확인할 내용을 정리해줘." }: AxHfConversationTurnProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start relative w-[944px]"} data-node-id="968:59" data-name="AX / HF / Conversation turn">
      <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="968:60" data-name="Question row">
        <div className="bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[600px]" data-node-id="968:61" data-name="Question">
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="968:62">
            {question}
          </p>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="968:63" data-name="Answer">
        <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content] whitespace-pre-wrap" data-node-id="968:64">
          {answer ? (
            <p className="leading-[1.5] mb-0">{answer}</p>
          ) : (
            <>
              <p className="leading-[1.5] mb-0">공방에 확인할 내용은 세 가지예요.</p>
              <p className="leading-[1.5] mb-0">​</p>
              <p className="leading-[1.5] mb-0">• 제작 가능한 수량과 추가 제작 기간</p>
              <p className="leading-[1.5] mb-0">• 검수와 포장에 필요한 기간</p>
              <p className="leading-[1.5] mb-0">• 포장재 발주일과 도착 예정일</p>
              <p className="leading-[1.5] mb-0">​</p>
              <p className="leading-[1.5]">확인한 날짜를 일정에 기록하면 판매 준비를 이어갈 수 있어요.</p>
            </>
          )}
        </div>
        <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[8px] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="968:72" data-name="Action / 답변 복사">
          <div className="relative shrink-0 size-[20px]" data-node-id="I968:72;215:1228" data-name="Leading icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I968:72;215:1232">
            복사
          </p>
        </div>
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

export default function Ai27() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="968:113" data-name="AI-27 / 대화 구간으로 이동">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="968:114" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I968:114;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I968:114;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I968:114;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I968:114;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I968:114;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I968:114;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I968:114;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I968:114;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I968:114;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:114;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I968:114;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I968:114;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="968:115" data-name="Navigation / chat">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I968:115;182:15153" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I968:115;182:15154">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I968:115;182:15155">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I968:115;182:15156">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I968:115;182:15157" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:115;182:15158" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:115;182:15158;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:115;1372:50" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:115;1372:50;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:115;1372:50;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:115;182:15163" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:115;182:15163;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:115;182:15163;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:115;182:15168" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:115;182:15168;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:115;182:15168;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:115;182:15173" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:115;182:15173;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:115;182:15173;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:115;182:15178" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:115;182:15178;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:115;182:15178;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:115;182:15183" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I968:115;182:15183;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I968:115;182:15183;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I968:115;182:15183;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:115;182:15183;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I968:115;182:15188" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:115;182:15189" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:115;182:15189;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:115;182:15189;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:115;182:15194" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:115;182:15194;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:115;182:15194;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="968:116" data-name="Workspace">
        <div className="content-stretch flex gap-[var(--ax-space-16,16px)] h-[100px] items-start overflow-clip pb-[24px] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1440px]" data-node-id="968:117" data-name="Conversation header">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="968:118" data-name="Conversation identity">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="968:119">
              칠보 팔찌 활용 시작하기
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="968:121" data-name="Action / 참고 정보">
            <div className="relative shrink-0 size-[20px]" data-node-id="I968:121;215:1228" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I968:121;215:1232">
              참고 정보
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="968:122" data-name="Action / 지난 대화">
            <div className="relative shrink-0 size-[20px]" data-node-id="I968:122;215:1228" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I968:122;215:1232">
              지난 대화
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="968:123" data-name="Action / 새 대화">
            <div className="relative shrink-0 size-[20px]" data-node-id="I968:123;215:1228" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I968:123;215:1232">
              새 대화
            </p>
          </div>
        </div>
        <div className="flex-[1_0_0] min-h-px overflow-x-clip overflow-y-auto relative w-[1008px]" data-node-id="968:124" data-name="Conversation viewport">
          <div className="absolute content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start left-0 overflow-clip p-[var(--ax-space-32,32px)] top-0 w-[1008px]" data-node-id="969:659" data-name="Long conversation stream">
            <AxHfConversationTurn
              answer="공방에는 제작·검수·포장재 순서로 확인하면 좋아요.

1. 제작 수량과 기간
현재 제작 가능한 수량과 추가 제작 소요 기간을 확인해주세요.

2. 검수와 포장
제품 검수에 필요한 시간과 포장 작업을 시작할 수 있는 날짜를 확인해주세요.

3. 포장재 준비
포장재 발주일과 도착 예정일을 확인해주세요.

확인한 날짜를 일정에 기록하면 다음 준비 사항을 이어서 관리할 수 있어요."
              className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start relative shrink-0 w-full"
            />
            <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start relative shrink-0 w-full" data-node-id="969:674" data-name="Turn / 2">
              <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="I969:674;968:60" data-name="Question row">
                <div className="bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[600px]" data-node-id="I969:674;968:61" data-name="Question">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I969:674;968:62">
                    칠보 팔찌를 소개할 SNS 글 초안을 써줘.
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-color-brand-700,#6e0000)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I969:674;968:63" data-name="Answer">
                <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content] whitespace-pre-wrap" data-node-id="I969:674;968:64">
                  <p className="leading-[1.5] mb-0">SNS 소개 글 초안을 정리했어요.</p>
                  <p className="leading-[1.5] mb-0">​</p>
                  <p className="leading-[1.5] mb-0">손끝에서 완성한 작은 색의 조각, 칠보 컬러 팔찌.</p>
                  <p className="leading-[1.5] mb-0">칠보의 색과 질감을 살린 포인트에 가벼운 체인을 더했어요.</p>
                  <p className="leading-[1.5] mb-0">원하는 길이로 조절해 일상에서 편하게 착용할 수 있어요.</p>
                  <p className="leading-[1.5] mb-0">​</p>
                  <p className="leading-[1.5] mb-0">함께 준비할 사진</p>
                  <p className="leading-[1.5] mb-0">• 칠보의 색이 잘 보이는 대표 사진</p>
                  <p className="leading-[1.5] mb-0">• 팔찌의 길이와 크기를 알 수 있는 착용 사진</p>
                  <p className="leading-[1.5] mb-0">• 마감과 체인을 확인할 수 있는 상세 사진</p>
                  <p className="leading-[1.5] mb-0">​</p>
                  <p className="leading-[1.5]">게시 전에는 실제 제품 정보와 사진이 맞는지 확인해주세요.</p>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[8px] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I969:674;968:72" data-name="Action / 답변 복사">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I969:674;968:72;215:1228" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon4} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I969:674;968:72;215:1232">
                    복사
                  </p>
                </div>
              </div>
            </div>
            <AxHfConversationTurn
              answer="일정으로 옮길 준비 사항을 정리했어요.

1. 공방 제작 가능 수량·기간 확인
이번에 제작할 수량과 추가 제작에 필요한 기간을 확인해요.

2. 제품 검수·포장 일정 확인
제품 검수가 끝나는 날짜와 포장을 시작할 수 있는 날짜를 확인해요.

3. 포장재 납기 확인
포장재 도착 예정일을 확인하고 포장 일정과 맞춰요.

아직 확인하지 않은 날짜는 비워두세요.
실제 날짜를 확인한 뒤 선택한 항목을 일정에 등록할 수 있어요."
              className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start relative shrink-0 w-full"
              question="앞에서 정리한 준비 사항을 일정에 추가할 수 있게 정리해줘."
            />
            <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="971:35" data-name="Next actions">
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[36px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="971:36" data-name="Action / 할 일로 정리">
                <div className="relative shrink-0 size-[20px]" data-node-id="I971:36;213:1238" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon5} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I971:36;213:1242">
                  할 일로 정리
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="971:47" data-name="Action / 더보기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I971:47;215:1232">
                  더보기
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[210px] items-start overflow-clip pt-[24px] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1008px]" data-node-id="968:140" data-name="Composer dock">
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-14,14px)] shrink-0 w-full" data-node-id="968:141" data-name="Pinned chat composer">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:141;200:360" data-name="Field / 메시지">
              <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[56px] items-start min-h-[56px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-8,8px)] relative shrink-0 w-full" data-node-id="I968:141;200:360;225:332" data-name="Input">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I968:141;200:360;225:333">
                  이어서 질문하거나 다음 작업을 요청하세요.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:141;200:365" data-name="Composer actions">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I968:141;200:366" data-name="Scope opener / AI04">
                <div className="relative shrink-0 size-[20px]" data-node-id="I968:141;200:366;215:1228" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon6} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I968:141;200:366;215:1232">
                  참고 범위
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I968:141;200:368">
                선택한 자료만 참고
              </p>
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I968:141;200:369" data-name="Action / 보내기">
                <div className="relative shrink-0 size-[20px]" data-node-id="I968:141;200:369;213:1238" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon7} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I968:141;200:369;213:1242">
                  보내기
                </p>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="968:142">
            AI 답변은 틀릴 수 있어요. 문서나 일정에 반영하기 전에 확인해주세요.
          </p>
          <button className="absolute bg-[var(--ax-bg-surface,white)] block cursor-pointer h-[44px] left-[25px] opacity-0 top-[105px] w-[114px]" data-node-id="968:143" data-name="HIT / Open reference scope / 179:22069" />
          <div className="absolute h-[20px] left-0 top-0 w-[1008px]" data-node-id="968:144" data-name="AI / Persistent input label">
            <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[1.5] left-0 not-italic text-[17px] text-[color:var(--ax-text-primary,#222)] top-0 w-[1008px]" data-node-id="I968:144;757:46392">
              AI에게 질문하기
            </p>
          </div>
        </div>
        <div className="absolute bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[24px] h-[671px] items-start left-[1120px] p-[24px] top-[120px] w-[408px]" data-node-id="968:145" data-name="AI history / Persistent conversation list">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[8px] h-[46px] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[17px] w-full" data-node-id="I968:145;728:3" data-name="AI history / Current project">
            <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I968:145;728:4">
              현재 프로젝트
            </p>
            <p className="min-w-full relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I968:145;728:5">
              칠보 팔찌 컬렉션
            </p>
          </div>
          <div className="bg-[var(--ax-border-subtle,#e4e1de)] h-px relative shrink-0 w-full" data-node-id="I968:145;728:6" data-name="Divider" />
          <div className="content-stretch flex gap-[16px] h-[44px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I968:145;728:7" data-name="AI history / Heading">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I968:145;728:8">
              지난 대화
            </p>
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[86px]" data-node-id="I968:145;728:14" data-name="AI history source / Open all conversations">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:145;728:14;215:1172">
                전체 대화 보기
              </p>
            </a>
          </div>
          <div className="content-stretch cursor-pointer flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px overflow-clip relative w-full" data-node-id="I968:145;728:20" data-name="AI history / Recent conversation list">
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:145;728:21" data-name="AI history source / c1">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:145;728:22" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:145;728:23">
                  칠보 팔찌 활용 시작하기
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:145;728:26" data-name="AI history source / c2">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:145;728:27" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:145;728:28">
                  제품 촬영 준비
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:145;728:31" data-name="AI history source / c3">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:145;728:32" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:145;728:33">
                  펀딩 리워드 구성
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:145;728:36" data-name="AI history source / c4">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:145;728:37" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:145;728:38">
                  SNS 소개글 다듬기
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:145;728:41" data-name="AI history source / c5">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:145;728:42" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:145;728:43">
                  공방 제작 일정 확인
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:145;728:46" data-name="AI history source / c6">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:145;728:47" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:145;728:48">
                  포장재 발주 확인
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:145;728:51" data-name="AI history source / c7">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:145;728:52" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:145;728:53">
                  사업계획서 구성
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:145;728:56" data-name="AI history source / c8">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:145;728:57" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:145;728:58">
                  브랜드 소개 정리
                </p>
              </div>
            </a>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I968:145;728:61">
            제목을 누르면 이전 대화를 이어갈 수 있어요.
          </p>
        </div>
        <div className="absolute content-stretch flex gap-[var(--ax-space-8,8px)] items-center left-[16px] top-[433px]" data-node-id="969:702" data-name="Conversation position navigator / Selected">
          <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0" data-node-id="I969:702;968:36" data-name="Conversation positions">
            <AxHfConversationPositionMarker className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[40px]" />
            <AxHfConversationPositionMarker className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[40px]" state="Current" />
            <AxHfConversationPositionMarker className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[40px]" />
          </div>
        </div>
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex h-[40px] items-center justify-center left-[522px] px-[var(--ax-space-16,16px)] rounded-[var(--ax-radius-12,12px)] top-[814px] w-[140px]" data-node-id="969:711" data-name="Return to latest message">
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I969:711;968:58">
            최신 메시지
          </p>
        </div>
      </div>
    </div>
  );
}