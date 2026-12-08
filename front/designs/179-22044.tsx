const imgLeadingIcon = "/assets/b6025fd6-cb28-484f-918b-1d5e0fe4b28b.svg";
const imgLeadingIcon1 = "/assets/c1737201-fa18-4832-870d-5da36dc4ca07.svg";
const imgLeadingIcon2 = "/assets/fd66bafc-af18-445d-b9a3-52179d55c629.svg";
const imgAxIconHome = "/assets/53959682-5804-47f5-8020-8352b02e6d65.svg";
const imgAxIconFolderPlus = "/assets/fa569834-8ef8-4f3b-9d3b-87c20fe22b1d.svg";
const imgAxAvatarImageDefault = "/assets/6671b489-f3dc-4d33-a58c-4ca8a9905b37.svg";
const imgIcon = "/assets/d05ea142-9a9f-4f38-adde-3a9a975a6cbd.svg";
const imgIcon1 = "/assets/a9ebae7f-d9bf-47cd-a95f-e951dd55460d.svg";
const imgIcon2 = "/assets/40421b6c-0ae2-4ff0-932c-969592713cc2.svg";
const imgIcon3 = "/assets/c7ec2a4e-a4aa-4ea7-b3ef-900d55646219.svg";
const imgIcon4 = "/assets/c78756ad-2d9d-409e-9657-58db8017250a.svg";
const imgGroup = "/assets/3b0da080-f8a2-48a0-8c22-dae8cf2df2b9.svg";
const imgGroup1 = "/assets/63164125-bb94-4443-a0c2-7fed422d456a.svg";
const imgIcon5 = "/assets/03bbb40a-7a9d-4b1e-b842-d22ceb573435.svg";
const imgIcon6 = "/assets/f319b0af-9bf0-48b6-b963-633272a2b9aa.svg";
const imgLeadingIcon3 = "/assets/841d56f0-8503-4eed-bba9-00435bd0318d.svg";
const imgLeadingIcon4 = "/assets/0b45c919-bc48-406a-949f-715a22484e39.svg";
const imgLeadingIcon5 = "/assets/0feeba84-f3aa-4775-a2c7-bf8a75e24066.svg";
const imgLeadingIcon6 = "/assets/7d748919-1914-4bf5-ab55-c2e1cda9f35f.svg";
const imgLeadingIcon7 = "/assets/52498171-e8fd-4e41-babc-5684b37431b0.svg";

type AxHfAiCapabilityInformationRowProps = {
  className?: string;
  description?: string;
  title?: string;
};

function AxHfAiCapabilityInformationRow({ className, description = "프로젝트에 등록한 자료에서 필요한 내용을 찾아요.", title = "자료 찾기" }: AxHfAiCapabilityInformationRowProps) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative w-[360px]"} data-node-id="711:804" data-name="AX / HF / AI capability information row">
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="711:805">
        {title}
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="711:806">
        {description}
      </p>
    </div>
  );
}

type AxHfPromptPresetProps = {
  className?: string;
  example?: "Packaging" | "ShortIntro" | "ProductSummary";
};

function AxHfPromptPreset({ className, example = "Packaging" }: AxHfPromptPresetProps) {
  const isProductSummary = example === "ProductSummary";
  const isShortIntro = example === "ShortIntro";
  return (
    <div className={className || "content-stretch flex items-start relative"} id={isProductSummary ? "node-726_216" : isShortIntro ? "node-726_209" : "node-726_202"}>
      <div className="bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-default,black)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0" id={isProductSummary ? "node-726_217" : isShortIntro ? "node-726_210" : "node-726_203"} data-name="AX / BUTTON / SECONDARY">
        <div className="relative shrink-0 size-[20px]" id={isProductSummary ? "node-I726_217-215_1228" : isShortIntro ? "node-I726_210-215_1228" : "node-I726_203-215_1228"} data-name="Leading icon">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={isProductSummary ? imgLeadingIcon2 : isShortIntro ? imgLeadingIcon1 : imgLeadingIcon} />
        </div>
        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" id={isProductSummary ? "node-I726_217-215_1232" : isShortIntro ? "node-I726_210-215_1232" : "node-I726_203-215_1232"}>
          {isProductSummary ? "이 제품의 특징과 제작 의도를 정리해줘" : isShortIntro ? "팔찌 소개를 더 짧고 쉽게 다듬어줘" : "포장 메모에서 확인할 내용만 찾아줘"}
        </p>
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

export default function Ai03Ai() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="179:22044" data-name="AI-03 / AI 어시 · 새 대화">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="185:19039" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:19039;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I185:19039;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I185:19039;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I185:19039;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I185:19039;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I185:19039;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I185:19039;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I185:19039;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I185:19039;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19039;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I185:19039;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I185:19039;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="371:25067" data-name="Navigation / chat">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I371:25067;182:15153" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I371:25067;182:15154">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I371:25067;182:15155">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I371:25067;182:15156">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I371:25067;182:15157" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25067;182:15158" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25067;182:15158;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25067;1372:50" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25067;1372:50;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25067;1372:50;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25067;182:15163" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25067;182:15163;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25067;182:15163;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25067;182:15168" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25067;182:15168;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25067;182:15168;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25067;182:15173" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25067;182:15173;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25067;182:15173;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25067;182:15178" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25067;182:15178;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25067;182:15178;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25067;182:15183" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I371:25067;182:15183;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I371:25067;182:15183;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I371:25067;182:15183;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25067;182:15183;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I371:25067;182:15188" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25067;182:15189" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25067;182:15189;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25067;182:15189;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:25067;182:15194" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I371:25067;182:15194;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:25067;182:15194;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="179:22047" data-name="Workspace">
        <div className="content-stretch flex gap-[var(--ax-space-16,16px)] h-[100px] items-start overflow-clip pb-[24px] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1440px]" data-node-id="179:22048" data-name="Conversation header">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="179:22049" data-name="Conversation identity">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:22050">
              AI 어시
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22052" data-name="Action / 참고 정보">
            <div className="relative shrink-0 size-[20px]" data-node-id="I179:22052;215:1228" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22052;215:1232">
              참고 정보
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22053" data-name="Action / 지난 대화">
            <div className="relative shrink-0 size-[20px]" data-node-id="I179:22053;215:1228" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22053;215:1232">
              지난 대화
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center justify-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-[1008px]" data-node-id="179:22055" data-name="Conversation viewport">
          <div className="content-stretch flex flex-col gap-[32px] items-center overflow-clip px-[var(--ax-space-32,32px)] relative shrink-0 w-full" data-node-id="179:22056" data-name="Conversation stream">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-center w-full" data-node-id="179:22057" data-name="New conversation guidance">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[24px] w-full" data-node-id="179:22058">
                무엇을 도와드릴까요?
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="179:22059">
                현재 프로젝트의 제품·문서·참고 자료를 바탕으로 답해드려요.
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0 w-[944px]" data-node-id="758:46423" data-name="AI03 / Example requests">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-center whitespace-nowrap" data-node-id="758:46424">
                이런 요청도 가능해요
              </p>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="758:46425" data-name="AI03 / Prompt preset buttons">
                <AxHfPromptPreset className="content-stretch cursor-pointer flex items-start relative shrink-0" />
                <AxHfPromptPreset className="content-stretch cursor-pointer flex items-start relative shrink-0" example="ShortIntro" />
                <AxHfPromptPreset className="content-stretch cursor-pointer flex items-start relative shrink-0" example="ProductSummary" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[210px] items-start overflow-clip pt-[24px] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1008px]" data-node-id="179:22066" data-name="Composer dock">
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-14,14px)] shrink-0 w-full" data-node-id="179:22067" data-name="Pinned chat composer">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I179:22067;200:360" data-name="Field / 메시지">
              <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[56px] items-start min-h-[56px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-8,8px)] relative shrink-0 w-full" data-node-id="I179:22067;200:360;225:332" data-name="Input">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I179:22067;200:360;225:333">
                  제품이나 작업에 관해 궁금한 점을 물어보세요.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I179:22067;200:365" data-name="Composer actions">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center opacity-0 px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:22067;200:366" data-name="AI03 / Open reference scope">
                <div className="relative shrink-0 size-[20px]" data-node-id="I179:22067;200:366;215:1228" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon5} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22067;200:366;215:1232">
                  참고 범위
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:22067;200:368">
                선택한 자료만 참고
              </p>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="179:22068">
            AI 답변은 틀릴 수 있어요. 문서나 일정에 반영하기 전에 확인해주세요.
          </p>
          <div className="absolute h-[20px] left-0 top-0 w-[1008px]" data-node-id="757:46395" data-name="AI / Persistent input label">
            <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[1.5] left-0 not-italic text-[17px] text-[color:var(--ax-text-primary,#222)] top-0 w-[1008px]" data-node-id="I757:46395;757:46392">
              AI에게 질문하기
            </p>
          </div>
          <div className="absolute bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-medium,44px)] items-center justify-center left-[886px] px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-[105px] w-[97px]" data-node-id="758:46417" data-name="AI03 / Send disabled / Empty draft">
            <div className="relative shrink-0 size-[20px]" data-node-id="I758:46417;213:1278" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-disabled,#a3a3a3)] whitespace-nowrap" data-node-id="I758:46417;213:1282">
              보내기
            </p>
          </div>
          <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-medium,44px)] items-center justify-center left-[25px] px-[16px] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-[105px]" data-node-id="762:46454" data-name="AI03 / Reset reference scope opener">
            <div className="relative shrink-0 size-[20px]" data-node-id="I762:46454;215:1228" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon7} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I762:46454;215:1232">
              참고 범위
            </p>
          </div>
        </div>
        <div className="absolute bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[1120px] p-[var(--ax-space-24,24px)] rounded-[var(--ax-radius-12,12px)] top-[120px] w-[408px]" data-node-id="711:1261" data-name="AI / Project context and capabilities">
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I711:1261;711:808">
            현재 프로젝트
          </p>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 w-full" data-node-id="I711:1261;711:809" data-name="Project identity">
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I711:1261;711:810">
              칠보 팔찌 컬렉션
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I711:1261;711:811">
              제품·문서·참고 자료를 바탕으로 답변해요. 참고 범위는 입력창에서 바꿀 수 있어요.
            </p>
          </div>
          <div className="bg-[var(--ax-border-default,#e4e1de)] h-px relative shrink-0 w-full" data-node-id="I711:1261;711:812" data-name="Divider" />
          <div className="content-stretch flex flex-col gap-[var(--ax-space-20,20px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I711:1261;711:813" data-name="AI capabilities">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I711:1261;711:814">
              AI에게 요청할 수 있는 일
            </p>
            <AxHfAiCapabilityInformationRow className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-full" description="제품·문서·참고 자료에서 필요한 기록 찾기" />
            <AxHfAiCapabilityInformationRow className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-full" description="긴 메모와 여러 조건을 간단하게 정리하기" title="요약·비교하기" />
            <AxHfAiCapabilityInformationRow className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-full" description="제품 특징과 제작 의도가 드러나게 고치기" title="소개 문구 다듬기" />
            <AxHfAiCapabilityInformationRow className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-full" description="등록한 정보를 바탕으로 글의 초안 준비하기" title="펀딩·SNS 초안 만들기" />
            <AxHfAiCapabilityInformationRow className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-full" description="준비할 일과 확인할 조건을 목록으로 만들기" title="다음 할 일 정리하기" />
            <AxHfAiCapabilityInformationRow className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-full" description="제안한 내용과 날짜를 확인하고 직접 등록하기" title="일정으로 연결하기" />
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I711:1261;711:833">
            답변에 사용한 자료는 답변 아래에서 확인해요.
          </p>
        </div>
      </div>
    </div>
  );
}