const imgAxIconHome = "/assets/d1ae1169-dcc3-496b-982e-fca7adbadd6b.svg";
const imgAxIconFolderPlus = "/assets/fd55bfba-92c9-4b66-a4ba-4e6048d44c0d.svg";
const imgAxAvatarImageDefault = "/assets/16c57dc9-2637-4ab0-af0b-d5846d02453b.svg";
const imgIcon = "/assets/6c2b0ae6-4b36-4585-a903-b4a6952a541f.svg";
const imgIcon1 = "/assets/f1cd55a7-aaa8-420d-919a-1cff24f9a325.svg";
const imgIcon2 = "/assets/5d5b2a05-a5fc-4060-81aa-9647e52d1f19.svg";
const imgIcon3 = "/assets/dc14d379-0197-4812-8d79-f931997069b2.svg";
const imgIcon4 = "/assets/22548fae-7cd7-49ca-b742-b6604d3031a8.svg";
const imgGroup = "/assets/73e944c7-c896-4b38-93bd-0825721952ad.svg";
const imgGroup1 = "/assets/7c346816-8186-4f12-891c-01713b7144e0.svg";
const imgIcon5 = "/assets/97d52c51-a8e5-406a-9522-26aa07265bb7.svg";
const imgIcon6 = "/assets/c899d76b-eee0-46e3-baa5-1b800506be82.svg";
const imgLeadingIcon = "/assets/326c544c-a68a-48e6-9bc9-f3b1b0b7b51c.svg";
const imgLeadingIcon1 = "/assets/2faffbf3-1678-4087-95e8-9a27b8118c3e.svg";
const imgLeadingIcon2 = "/assets/104a2a1c-7187-4ae0-af98-17b18d8661b6.svg";
const imgLeadingIcon3 = "/assets/9eb6595b-e9c5-4f53-bbd7-13ef0956a3d6.svg";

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

export default function Ai09() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="179:22201" data-name="AI-09 / 답변 생성 중">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="185:19093" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:19093;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I185:19093;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I185:19093;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I185:19093;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I185:19093;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I185:19093;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I185:19093;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I185:19093;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I185:19093;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19093;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I185:19093;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I185:19093;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="371:25445" data-name="Navigation / chat">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I371:25445;182:15153" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I371:25445;182:15154">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I371:25445;182:15155">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I371:25445;182:15156">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I371:25445;182:15157" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25445;182:15158" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25445;182:15158;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25445;1372:50" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25445;1372:50;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25445;1372:50;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25445;182:15163" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25445;182:15163;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25445;182:15163;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25445;182:15168" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25445;182:15168;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25445;182:15168;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25445;182:15173" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25445;182:15173;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25445;182:15173;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25445;182:15178" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25445;182:15178;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25445;182:15178;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25445;182:15183" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I371:25445;182:15183;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I371:25445;182:15183;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I371:25445;182:15183;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25445;182:15183;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I371:25445;182:15188" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25445;182:15189" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25445;182:15189;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25445;182:15189;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25445;182:15194" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25445;182:15194;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25445;182:15194;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="179:22204" data-name="Workspace">
        <div className="content-stretch flex gap-[var(--ax-space-16,16px)] h-[100px] items-start overflow-clip pb-[24px] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1440px]" data-node-id="179:22205" data-name="Conversation header">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="179:22206" data-name="Conversation identity">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:22207">
              칠보 팔찌 활용 시작하기
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22209" data-name="Action / 참고 정보">
            <div className="relative shrink-0 size-[20px]" data-node-id="I179:22209;215:1228" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22209;215:1232">
              참고 정보
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22210" data-name="Action / 지난 대화">
            <div className="relative shrink-0 size-[20px]" data-node-id="I179:22210;215:1228" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22210;215:1232">
              지난 대화
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22211" data-name="Action / 새 대화">
            <div className="relative shrink-0 size-[20px]" data-node-id="I179:22211;215:1228" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22211;215:1232">
              새 대화
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-[1008px]" data-node-id="179:22212" data-name="Conversation viewport">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip px-[32px] py-[var(--ax-space-32,32px)] relative shrink-0 w-full" data-node-id="179:22213" data-name="Conversation stream">
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22214" data-name="User message aligned right">
              <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="179:22215" data-name="Reading margin" />
              <div className="bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-14,14px)] shrink-0 w-[408px]" data-node-id="179:22216" data-name="User message">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I179:22216;200:348">
                  포장 메모를 보고, 공방에 확인할 내용과 다음 할 일을 정리해줘.
                </p>
              </div>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col items-start p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="340:25173" data-name="Assistant message">
              <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I340:25173;330:25000">
                <p className="leading-[1.5] mb-0">현재 프로젝트의 제품 정보와 선택한 자료를 확인하고 있어요.</p>
                <p className="leading-[1.5]">질문에 맞는 답변을 정리하는 중이에요.</p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:22218">
              답변 작성 중 · 입력한 요청과 이전 대화는 유지돼요.
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[210px] items-start overflow-clip pt-[24px] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1008px]" data-node-id="179:22219" data-name="Composer dock">
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-14,14px)] shrink-0 w-full" data-node-id="179:22220" data-name="Pinned chat composer">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I179:22220;200:360" data-name="Field / 메시지">
              <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[56px] items-start min-h-[56px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-8,8px)] relative shrink-0 w-full" data-node-id="I179:22220;200:360;225:332" data-name="Input">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I179:22220;200:360;225:333">
                  답변을 작성하고 있어요.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I179:22220;200:365" data-name="Composer actions">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:22220;200:366" data-name="Action / 참고 자료">
                <div className="relative shrink-0 size-[20px]" data-node-id="I179:22220;200:366;215:1228" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22220;200:366;215:1232">
                  참고 범위
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:22220;200:368">
                선택한 자료만 참고
              </p>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:22220;200:369" data-name="AI09 / Stop generation">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22220;200:369;215:1232">
                  생성 중지
                </p>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="179:22221">
            AI 답변은 틀릴 수 있어요. 문서나 일정에 반영하기 전에 확인해주세요.
          </p>
          <button className="absolute bg-[var(--ax-bg-surface,white)] block cursor-pointer h-[44px] left-[25px] opacity-0 top-[105px] w-[114px]" data-node-id="645:43852" data-name="HIT / Open reference scope / 179:22201" />
          <div className="absolute h-[20px] left-0 top-0 w-[1008px]" data-node-id="757:46407" data-name="AI / Persistent input label">
            <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[1.5] left-0 not-italic text-[17px] text-[color:var(--ax-text-primary,#222)] top-0 w-[1008px]" data-node-id="I757:46407;757:46392">
              AI에게 질문하기
            </p>
          </div>
        </div>
        <div className="absolute bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[24px] h-[671px] items-start left-[1120px] p-[24px] top-[120px] w-[408px]" data-node-id="711:943" data-name="AI history / Persistent conversation list">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[8px] h-[46px] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[17px] w-full" data-node-id="I711:943;728:3" data-name="AI history / Current project">
            <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I711:943;728:4">
              현재 프로젝트
            </p>
            <p className="min-w-full relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I711:943;728:5">
              칠보 팔찌 컬렉션
            </p>
          </div>
          <div className="bg-[var(--ax-border-subtle,#e4e1de)] h-px relative shrink-0 w-full" data-node-id="I711:943;728:6" data-name="Divider" />
          <div className="content-stretch flex gap-[16px] h-[44px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I711:943;728:7" data-name="AI history / Heading">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I711:943;728:8">
              지난 대화
            </p>
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[86px]" data-node-id="I711:943;728:14" data-name="AI history source / Open all conversations">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I711:943;728:14;215:1172">
                전체 대화 보기
              </p>
            </a>
          </div>
          <div className="content-stretch cursor-pointer flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px overflow-clip relative w-full" data-node-id="I711:943;728:20" data-name="AI history / Recent conversation list">
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:943;728:21" data-name="AI history source / c1">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:943;728:22" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:943;728:23">
                  칠보 팔찌 활용 시작하기
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:943;728:26" data-name="AI history source / c2">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:943;728:27" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:943;728:28">
                  제품 촬영 준비
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:943;728:31" data-name="AI history source / c3">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:943;728:32" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:943;728:33">
                  펀딩 리워드 구성
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:943;728:36" data-name="AI history source / c4">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:943;728:37" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:943;728:38">
                  SNS 소개글 다듬기
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:943;728:41" data-name="AI history source / c5">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:943;728:42" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:943;728:43">
                  공방 제작 일정 확인
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:943;728:46" data-name="AI history source / c6">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:943;728:47" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:943;728:48">
                  포장재 발주 확인
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:943;728:51" data-name="AI history source / c7">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:943;728:52" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:943;728:53">
                  사업계획서 구성
                </p>
              </div>
            </a>
            <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:943;728:56" data-name="AI history source / c8">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:943;728:57" data-name="제목과 날짜">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:943;728:58">
                  브랜드 소개 정리
                </p>
              </div>
            </a>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I711:943;728:61">
            제목을 누르면 이전 대화를 이어갈 수 있어요.
          </p>
        </div>
      </div>
    </div>
  );
}