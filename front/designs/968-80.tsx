const imgLeadingIcon = "/assets/2724aac6-7578-4505-939e-004170687b41.svg";
const imgAxIconHome = "/assets/281e8bde-9bf4-42d6-b70f-ca105ed650bd.svg";
const imgAxIconFolderPlus = "/assets/de0e9b24-6bd1-46d0-b562-af89215d780c.svg";
const imgAxAvatarImageDefault = "/assets/a986cd70-ec1d-43d0-b3a3-fff8535758db.svg";
const imgIcon = "/assets/57ade343-69f2-4f60-9cd5-05976f5c55f2.svg";
const imgIcon1 = "/assets/c6f44681-3583-487b-acf1-04b4166e6fa3.svg";
const imgIcon2 = "/assets/d4f79933-4e69-461c-b449-0b42b00ce777.svg";
const imgIcon3 = "/assets/26213c88-f0fc-466e-b24e-a86fa6852993.svg";
const imgIcon4 = "/assets/0256be6f-4e06-4263-bbe3-69887a69ef20.svg";
const imgGroup = "/assets/482dcba4-c425-4eb2-a0d8-60ca1bec3936.svg";
const imgGroup1 = "/assets/c268ef2d-1506-4421-96f0-a77073073822.svg";
const imgIcon5 = "/assets/951b1b61-9366-4bb5-9f87-93f071af405b.svg";
const imgIcon6 = "/assets/4f5d9014-79e4-46e4-a7b4-487f0a1d4391.svg";
const imgLeadingIcon1 = "/assets/267a0b6c-2eb6-4226-be82-bf6c609ec987.svg";
const imgLeadingIcon2 = "/assets/777b4f34-dd10-4fd9-982b-3d446b89663f.svg";
const imgLeadingIcon3 = "/assets/ec455550-65b7-4afe-b6b6-0c2de878a610.svg";
const imgLeadingIcon4 = "/assets/a33611cc-876a-4b13-a2d2-60d91ea5379f.svg";
const imgLeadingIcon5 = "/assets/1e7691ca-5557-443e-95a7-8da35c0e8cd1.svg";
const imgLeadingIcon6 = "/assets/df84775d-723f-47ec-b369-5645fa289886.svg";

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

export default function Ai26() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="968:80" data-name="AI-26 / 긴 대화 · 위치 탐색">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="968:81" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I968:81;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I968:81;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I968:81;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I968:81;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I968:81;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I968:81;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I968:81;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I968:81;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I968:81;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:81;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I968:81;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I968:81;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="968:82" data-name="Navigation / chat">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I968:82;182:15153" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I968:82;182:15154">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I968:82;182:15155">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I968:82;182:15156">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I968:82;182:15157" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:82;182:15158" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:82;182:15158;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:82;1372:50" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:82;1372:50;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:82;1372:50;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:82;182:15163" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:82;182:15163;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:82;182:15163;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:82;182:15168" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:82;182:15168;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:82;182:15168;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:82;182:15173" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:82;182:15173;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:82;182:15173;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:82;182:15178" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:82;182:15178;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:82;182:15178;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:82;182:15183" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I968:82;182:15183;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I968:82;182:15183;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I968:82;182:15183;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:82;182:15183;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I968:82;182:15188" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:82;182:15189" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:82;182:15189;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:82;182:15189;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I968:82;182:15194" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I968:82;182:15194;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:82;182:15194;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="968:83" data-name="Workspace">
        <div className="content-stretch flex gap-[var(--ax-space-16,16px)] h-[100px] items-start overflow-clip pb-[24px] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1440px]" data-node-id="968:84" data-name="Conversation header">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="968:85" data-name="Conversation identity">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="968:86">
              칠보 팔찌 활용 시작하기
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="968:88" data-name="Action / 참고 정보">
            <div className="relative shrink-0 size-[20px]" data-node-id="I968:88;215:1228" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I968:88;215:1232">
              참고 정보
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="968:89" data-name="Action / 지난 대화">
            <div className="relative shrink-0 size-[20px]" data-node-id="I968:89;215:1228" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I968:89;215:1232">
              지난 대화
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="968:90" data-name="Action / 새 대화">
            <div className="relative shrink-0 size-[20px]" data-node-id="I968:90;215:1228" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I968:90;215:1232">
              새 대화
            </p>
          </div>
        </div>
        <div className="flex-[1_0_0] min-h-px overflow-x-clip overflow-y-auto relative w-[1008px]" data-node-id="968:91" data-name="Conversation viewport">
          <div className="absolute content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start left-0 overflow-clip p-[var(--ax-space-32,32px)] top-0 w-[1008px]" data-node-id="969:595" data-name="Long conversation stream">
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
            <AxHfConversationTurn
              answer="SNS 소개 글 초안을 정리했어요.

손끝에서 완성한 작은 색의 조각, 칠보 컬러 팔찌.
칠보의 색과 질감을 살린 포인트에 가벼운 체인을 더했어요.
원하는 길이로 조절해 일상에서 편하게 착용할 수 있어요.

함께 준비할 사진
• 칠보의 색이 잘 보이는 대표 사진
• 팔찌의 길이와 크기를 알 수 있는 착용 사진
• 마감과 체인을 확인할 수 있는 상세 사진

게시 전에는 실제 제품 정보와 사진이 맞는지 확인해주세요."
              className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start relative shrink-0 w-full"
              question="칠보 팔찌를 소개할 SNS 글 초안을 써줘."
            />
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
            <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="971:2" data-name="Next actions">
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[36px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="971:13" data-name="Action / 할 일로 정리">
                <div className="relative shrink-0 size-[20px]" data-node-id="I971:13;213:1238" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon4} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I971:13;213:1242">
                  할 일로 정리
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="971:29" data-name="Action / 더보기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I971:29;215:1232">
                  더보기
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[210px] items-start overflow-clip pt-[24px] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1008px]" data-node-id="968:107" data-name="Composer dock">
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-14,14px)] shrink-0 w-full" data-node-id="968:108" data-name="Pinned chat composer">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:108;200:360" data-name="Field / 메시지">
              <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[56px] items-start min-h-[56px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-8,8px)] relative shrink-0 w-full" data-node-id="I968:108;200:360;225:332" data-name="Input">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I968:108;200:360;225:333">
                  이어서 질문하거나 다음 작업을 요청하세요.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:108;200:365" data-name="Composer actions">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I968:108;200:366" data-name="Scope opener / AI04">
                <div className="relative shrink-0 size-[20px]" data-node-id="I968:108;200:366;215:1228" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon5} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I968:108;200:366;215:1232">
                  참고 범위
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I968:108;200:368">
                선택한 자료만 참고
              </p>
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I968:108;200:369" data-name="Action / 보내기">
                <div className="relative shrink-0 size-[20px]" data-node-id="I968:108;200:369;213:1238" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon6} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I968:108;200:369;213:1242">
                  보내기
                </p>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="968:109">
            AI 답변은 틀릴 수 있어요. 문서나 일정에 반영하기 전에 확인해주세요.
          </p>
          <button className="absolute bg-[var(--ax-bg-surface,white)] block cursor-pointer h-[44px] left-[25px] opacity-0 top-[105px] w-[114px]" data-node-id="968:110" data-name="HIT / Open reference scope / 179:22069" />
        </div>
        <div className="absolute bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[24px] h-[671px] items-start left-[1120px] p-[24px] top-[120px] w-[408px]" data-node-id="968:112" data-name="AI history / Persistent conversation list">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[8px] h-[46px] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[17px] w-full" data-node-id="I968:112;728:3" data-name="AI history / Current project">
            <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I968:112;728:4">
              현재 프로젝트
            </p>
            <p className="min-w-full relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I968:112;728:5">
              칠보 팔찌 컬렉션
            </p>
          </div>
          <div className="bg-[var(--ax-border-subtle,#e4e1de)] h-px relative shrink-0 w-full" data-node-id="I968:112;728:6" data-name="Divider" />
          <div className="content-stretch flex gap-[16px] h-[44px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I968:112;728:7" data-name="AI history / Heading">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I968:112;728:8">
              지난 대화
            </p>
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[86px]" data-node-id="I968:112;728:14" data-name="AI history source / Open all conversations">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I968:112;728:14;215:1172">
                전체 대화 보기
              </p>
            </a>
          </div>
          <div className="content-stretch cursor-pointer flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px overflow-clip relative w-full" data-node-id="I968:112;728:20" data-name="AI history / Recent conversation list">
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:112;728:21" data-name="AI history source / c1">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:112;728:22" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:112;728:23">
                  칠보 팔찌 활용 시작하기
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:112;728:26" data-name="AI history source / c2">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:112;728:27" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:112;728:28">
                  제품 촬영 준비
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:112;728:31" data-name="AI history source / c3">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:112;728:32" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:112;728:33">
                  펀딩 리워드 구성
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:112;728:36" data-name="AI history source / c4">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:112;728:37" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:112;728:38">
                  SNS 소개글 다듬기
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:112;728:41" data-name="AI history source / c5">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:112;728:42" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:112;728:43">
                  공방 제작 일정 확인
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:112;728:46" data-name="AI history source / c6">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:112;728:47" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:112;728:48">
                  포장재 발주 확인
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:112;728:51" data-name="AI history source / c7">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:112;728:52" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:112;728:53">
                  사업계획서 구성
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I968:112;728:56" data-name="AI history source / c8">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I968:112;728:57" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I968:112;728:58">
                  브랜드 소개 정리
                </p>
              </div>
            </a>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I968:112;728:61">
            제목을 누르면 이전 대화를 이어갈 수 있어요.
          </p>
        </div>
        <div className="absolute content-stretch flex gap-[var(--ax-space-8,8px)] items-center left-[16px] top-[433px]" data-node-id="969:645" data-name="Conversation position navigator / Default">
          <div className="content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0" data-node-id="I969:645;968:14" data-name="Conversation positions">
            <AxHfConversationPositionMarker className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[40px]" state="Current" />
            <AxHfConversationPositionMarker className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[40px]" />
            <AxHfConversationPositionMarker className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[40px]" />
          </div>
        </div>
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex h-[40px] items-center justify-center left-[522px] px-[var(--ax-space-16,16px)] rounded-[var(--ax-radius-12,12px)] top-[814px] w-[140px]" data-node-id="969:657" data-name="Return to latest message">
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I969:657;968:58">
            최신 메시지
          </p>
        </div>
      </div>
    </div>
  );
}