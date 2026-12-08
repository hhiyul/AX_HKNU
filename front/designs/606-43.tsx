const imgAxIconHome = "/assets/a73ed332-5b0a-4c1d-a9fc-fecc3b45d8ca.svg";
const imgAxIconFolderPlus = "/assets/5f182057-9b89-4431-b0b1-10611b5faf40.svg";
const imgUploadedBrandImage = "/assets/ce3e90bc-4f99-429d-926b-252153eed8f7.png";
const imgAxAvatarImageDefault = "/assets/b0d67de8-da02-4823-9dc0-f788003edf4c.svg";
const imgIcon = "/assets/f4859cfd-0636-4695-b0a3-41526156e139.svg";
const imgIcon1 = "/assets/8a9e2c4d-83fb-4965-9c45-fd4b79c68cdb.svg";
const imgIcon2 = "/assets/f5522056-11ab-48ab-8191-9a5b2630b273.svg";
const imgIcon3 = "/assets/2522dd2f-0f75-4c83-8983-ca4c1f1760f6.svg";
const imgIcon4 = "/assets/815f217d-94c6-4535-ad14-6670fc2190c2.svg";
const imgGroup = "/assets/2ed1bc92-c69d-4ef8-9550-54df391a98a7.svg";
const imgGroup1 = "/assets/c09f2a0d-5cda-4953-bab8-2b4dc64cc08e.svg";
const imgIcon5 = "/assets/4a4c305b-b0ab-4179-83f7-daa1e1e3f799.svg";
const imgIcon6 = "/assets/a551a5b0-0c9a-428b-aab8-0b6fd5540656.svg";
const imgLeadingIcon = "/assets/fc2e24b3-829f-44e2-b65a-cb96effe9ed2.svg";
const imgLeadingIcon1 = "/assets/718e3d3f-fb70-48ac-8f07-d5b1fbda7574.svg";
const imgGroup2 = "/assets/b5676e40-8056-4701-9f60-8f753e0f55d2.svg";
const imgLeadingIcon2 = "/assets/15fea558-abb1-4f12-9f79-b7eb46e41482.svg";
const imgLeadingIcon3 = "/assets/1f35dead-79de-430a-a1bc-838df35f32cf.svg";
const imgLeadingIcon4 = "/assets/1ff91476-cf58-4aad-9e1d-ced2c65b705e.svg";
const imgLeadingIcon5 = "/assets/aa43e0ea-52a3-4353-a32d-4b6cd9d97785.svg";
const imgAxIconX = "/assets/616a8884-3608-4dff-9928-0711f07bb7f1.svg";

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

export default function OverlayAi() {
  return (
    <div className="relative size-full" data-node-id="606:43" data-name="OVERLAY / AI 기본 참고 정보">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[var(--wf-canvas-height,1080px)] items-start left-0 overflow-clip top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="1168:67369" data-name="Origin screen / AI context">
        <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1168:67370" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1168:67370;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1168:67370;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1168:67370;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1168:67370;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1168:67370;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1168:67370;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1168:67370;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1168:67370;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I1168:67370;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1168:67371" data-name="Navigation / chat">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1168:67371;182:15153" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1168:67371;182:15154">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1168:67371;182:15155">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1168:67371;182:15156">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1168:67371;182:15157" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67371;182:15158" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67371;182:15158;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67371;1372:50" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67371;1372:50;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67371;1372:50;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67371;182:15163" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67371;182:15163;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67371;182:15163;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67371;182:15168" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67371;182:15168;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67371;182:15168;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67371;182:15173" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67371;182:15173;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67371;182:15173;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67371;182:15178" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67371;182:15178;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67371;182:15178;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67371;182:15183" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1168:67371;182:15183;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I1168:67371;182:15183;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1168:67371;182:15183;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67371;182:15183;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1168:67371;182:15188" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67371;182:15189" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67371;182:15189;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67371;182:15189;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1168:67371;182:15194" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1168:67371;182:15194;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1168:67371;182:15194;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="1168:67372" data-name="Workspace">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] h-[100px] items-start overflow-clip pb-[24px] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1168:67373" data-name="AI-01 / Conversation header">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="1168:67374" data-name="Conversation identity">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1168:67375">
                AI 어시
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1168:67377" data-name="AI01 / Open reference information">
              <div className="relative shrink-0 size-[20px]" data-node-id="I1168:67377;215:1228" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1168:67377;215:1232">
                참고 정보
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1168:67378" data-name="AI01 / Open past conversations">
              <div className="relative shrink-0 size-[20px]" data-node-id="I1168:67378;215:1228" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1168:67378;215:1232">
                지난 대화
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[770px] items-start overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative shrink-0 w-[1008px]" data-node-id="1168:67380" data-name="Conversation viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-48,48px)] px-[var(--ax-space-48,48px)] relative shrink-0 w-full" data-node-id="1168:67381" data-name="Scrollable content">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[1.5] not-italic overflow-clip px-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1168:67382" data-name="Local screen heading">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="1168:67383">
                  제품으로 무엇을 준비할까요?
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="1168:67384">
                  칠보 컬러 팔찌 정보로 초안을 만들거나, 필요한 할 일을 정리해요.
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1168:67385" data-name="Section / 이 작품으로 할 수 있는 작업">
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1168:67387" data-name="Suggested next actions">
                  <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-[1_0_0] flex-col gap-[var(--ax-space-12,12px)] h-[144px] items-start justify-between min-w-px p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="1168:67388" data-name="Next action / funding">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full" data-node-id="I1168:67388;236:23215" data-name="Information">
                      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1168:67388;236:23216">
                        펀딩 문서 만들기
                      </p>
                      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1168:67388;236:23217">
                        리워드와 제작 계획의 초안을 준비해요.
                      </p>
                    </div>
                    <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="I1168:67388;236:23218" data-name="Action row">
                      <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1168:67388;236:23219" data-name="Action">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1168:67388;236:23219;215:1487">
                          제품 선택으로
                        </p>
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I1168:67388;236:23219;215:1488" data-name="Trailing icon">
                          <div className="absolute flex inset-[20.83%] items-center justify-center" data-node-id="I1168:67388;236:23219;215:1488;44:86" style={{ containerType: "size" }}>
                            <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                              <div className="relative size-full" data-name="Group">
                                <div className="absolute inset-[-7.14%]">
                                  <img alt="" className="block max-w-none size-full" src={imgGroup2} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-12,12px)] h-[144px] items-start justify-between min-w-px p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="1168:67389" data-name="Next action / sns">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1168:67389;236:23215" data-name="Information">
                      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1168:67389;236:23216">
                        SNS 글 작성
                      </p>
                      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1168:67389;236:23217">
                        목적과 말투에 맞는 게시글을 준비해요.
                      </p>
                    </div>
                    <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="I1168:67389;236:23218" data-name="Action row">
                      <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1168:67389;236:23219" data-name="Action">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="I1168:67389;236:23219;215:1487">
                          SNS 초안 준비
                        </p>
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I1168:67389;236:23219;215:1488" data-name="Trailing icon">
                          <div className="absolute flex inset-[20.83%] items-center justify-center" data-node-id="I1168:67389;236:23219;215:1488;44:86" style={{ containerType: "size" }}>
                            <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                              <div className="relative size-full" data-name="Group">
                                <div className="absolute inset-[-7.14%]">
                                  <img alt="" className="block max-w-none size-full" src={imgGroup2} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-12,12px)] h-[144px] items-start justify-between min-w-px p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="1168:67390" data-name="Next action / tasks">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1168:67390;236:23215" data-name="Information">
                      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1168:67390;236:23216">
                        할 일 정리
                      </p>
                      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1168:67390;236:23217">
                        준비할 일을 확인하고 일정에 등록해요.
                      </p>
                    </div>
                    <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="I1168:67390;236:23218" data-name="Action row">
                      <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1168:67390;236:23219" data-name="Action">
                        <div className="relative shrink-0 size-[16px]" data-node-id="I1168:67390;236:23219;215:1483" data-name="Leading icon">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
                        </div>
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="I1168:67390;236:23219;215:1487">
                          할 일 제안받기
                        </p>
                        <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I1168:67390;236:23219;215:1488" data-name="Trailing icon">
                          <div className="absolute flex inset-[20.83%] items-center justify-center" data-node-id="I1168:67390;236:23219;215:1488;44:86" style={{ containerType: "size" }}>
                            <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                              <div className="relative size-full" data-name="Group">
                                <div className="absolute inset-[-7.14%]">
                                  <img alt="" className="block max-w-none size-full" src={imgGroup2} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1168:67391" data-name="Secondary actions / 제품 정보·AI 참고 자료">
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1168:67392" data-name="Action / 작품 정보 보기">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1168:67392;215:1232">
                    제품 정보 보기
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[210px] items-start overflow-clip pt-[24px] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1008px]" data-node-id="1168:67409" data-name="Composer dock">
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[142px] items-end overflow-clip px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="1168:67410" data-name="Pinned chat composer">
              <div className="bg-[var(--ax-ux-paper,white)] content-stretch flex flex-col gap-[var(--ax-ux-space-8,8px)] h-[56px] items-start relative shrink-0 w-full" data-node-id="1168:67411" data-name="Field / AI에게 요청하기">
                <div className="content-stretch flex flex-col gap-[var(--ax-ux-space-16,16px)] h-[56px] items-start min-h-[56px] overflow-clip py-[var(--ax-space-8,8px)] relative shrink-0 w-full" data-node-id="I1168:67411;225:332" data-name="Input">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ink,#22252d)] w-full" data-node-id="I1168:67411;225:333">
                    제품이나 작업에 관해 궁금한 점을 물어보세요.
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center overflow-clip relative shrink-0 w-full" data-node-id="1168:67412" data-name="Composer actions">
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1168:67413" data-name="Action / Reference scope">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I1168:67413;215:1228" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1168:67413;215:1232">
                    참고 범위
                  </p>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1168:67414">
                  선택한 자료만 참고
                </p>
                <div className="bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[97px]" data-node-id="1168:67416" data-name="AI01 / Send disabled / Empty draft">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I1168:67416;213:1278" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon4} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-disabled,#a3a3a3)] whitespace-nowrap" data-node-id="I1168:67416;213:1282">
                    보내기
                  </p>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="1168:67417">
              AI 답변은 틀릴 수 있어요. 문서나 일정에 반영하기 전에 확인해주세요.
            </p>
            <div className="absolute h-[20px] left-0 top-0 w-[1008px]" data-node-id="1168:67419" data-name="AI / Persistent input label">
              <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[1.5] left-0 not-italic text-[17px] text-[color:var(--ax-text-primary,#222)] top-0 w-[1008px]" data-node-id="I1168:67419;757:46392">
                AI에게 질문하기
              </p>
            </div>
            <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-medium,44px)] items-center justify-center left-[25px] px-[16px] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-[105px]" data-node-id="1168:67420" data-name="AI01 / Reset reference scope opener">
              <div className="relative shrink-0 size-[20px]" data-node-id="I1168:67420;215:1228" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1168:67420;215:1232">
                참고 범위
              </p>
            </div>
          </div>
          <div className="absolute bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[1120px] p-[var(--ax-space-24,24px)] rounded-[var(--ax-radius-12,12px)] top-[120px] w-[408px]" data-node-id="1168:67421" data-name="AI / Project context and capabilities">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I1168:67421;711:808">
              현재 프로젝트
            </p>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 w-full" data-node-id="I1168:67421;711:809" data-name="Project identity">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1168:67421;711:810">
                칠보 팔찌 컬렉션
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I1168:67421;711:811">
                제품·문서·참고 자료를 바탕으로 답변해요. 참고 범위는 입력창에서 바꿀 수 있어요.
              </p>
            </div>
            <div className="bg-[var(--ax-border-default,#e4e1de)] h-px relative shrink-0 w-full" data-node-id="I1168:67421;711:812" data-name="Divider" />
            <div className="content-stretch flex flex-col gap-[var(--ax-space-20,20px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1168:67421;711:813" data-name="AI capabilities">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1168:67421;711:814">
                AI에게 요청할 수 있는 일
              </p>
              <AxHfAiCapabilityInformationRow className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-full" description="제품·문서·참고 자료에서 필요한 기록 찾기" />
              <AxHfAiCapabilityInformationRow className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-full" description="긴 메모와 여러 조건을 간단하게 정리하기" title="요약·비교하기" />
              <AxHfAiCapabilityInformationRow className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-full" description="제품 특징과 제작 의도가 드러나게 고치기" title="소개 문구 다듬기" />
              <AxHfAiCapabilityInformationRow className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-full" description="등록한 정보를 바탕으로 글의 초안 준비하기" title="펀딩·SNS 초안 만들기" />
              <AxHfAiCapabilityInformationRow className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-full" description="준비할 일과 확인할 조건을 목록으로 만들기" title="다음 할 일 정리하기" />
              <AxHfAiCapabilityInformationRow className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 w-full" description="제안한 내용과 날짜를 확인하고 직접 등록하기" title="일정으로 연결하기" />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I1168:67421;711:833">
              답변에 사용한 자료는 답변 아래에서 확인해요.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-inverse,rgba(0,0,0,0.4))] h-[var(--wf-canvas-height,1080px)] left-0 top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="1168:67422" data-name="Dialog dim / shared" />
      <div className="absolute content-stretch flex flex-col gap-[16px] h-[441px] items-start left-[640px] overflow-clip p-[32px] rounded-[8px] top-[319.5px] w-[640px]" data-node-id="1168:67368" data-name="Dialog panel / AI reference">
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid inset-[0_0_-2649px_0] rounded-[var(--ax-radius-8,8px)]" data-node-id="606:44" data-name="Dialog surface / shared" />
        <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="606:45" data-name="Dialog heading">
          <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] items-center min-h-[48px] min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="802:46523" data-name="AI dialog / Context header">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="802:46524">
              AI가 참고할 수 있는 자료
            </p>
            <div className="content-stretch cursor-pointer flex items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[6px] shrink-0 size-[44px]" data-node-id="802:46525" data-name="Close control">
              <div className="relative shrink-0 size-[20px]" data-node-id="I802:46525;215:1588" data-name="AX / Icon / x">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
              </div>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="606:49">
          <p className="leading-[1.5] mb-0">참고 범위에서 사용할 자료를 고를 수 있어요.</p>
          <p className="leading-[1.5]">실제로 사용한 출처는 각 답변의 ‘참고 자료’에서 확인하세요.</p>
        </div>
        <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-4,4px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="606:50" data-name="Brand source">
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-[544px]" data-node-id="606:51">
            브랜드 정보
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-[544px]" data-node-id="606:52">
            온결 공방 소개 · 주요 제품 분야
          </p>
        </div>
        <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-4,4px)] items-start not-italic overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="606:53" data-name="Project source">
          <p className="font-['Pretendard:Bold'] leading-[1.5] relative shrink-0 text-[19px] w-[544px]" data-node-id="606:54">
            프로젝트 자료
          </p>
          <div className="font-['Pretendard:Regular'] leading-[0] relative shrink-0 text-[17px] w-[544px]" data-node-id="606:55">
            <p className="leading-[1.5] mb-0">프로젝트 목적·목표, 제품·옵션</p>
            <p className="leading-[1.5]">문서·참고 자료, 할 일·정산</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-0,0px)] items-start justify-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="606:57" data-name="Dialog footer / 닫기">
          <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="606:58" data-name="AI dialog / Context close">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I606:58;213:1242">
              닫기
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}