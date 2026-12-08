const imgAxIconHome = "/assets/066cd5f9-6779-42bb-97d9-a4fe72209881.svg";
const imgAxIconFolderPlus = "/assets/0b6d56ea-3cdc-44d8-8ead-b2bde6a3679b.svg";
const imgUploadedBrandImage = "/assets/8699a91f-7055-4018-8135-4c512973b1f3.png";
const imgAxAvatarImageDefault = "/assets/61110504-0f8e-49a4-afaf-9c90f8427537.svg";
const imgIcon = "/assets/f64fcb37-abc4-445e-8a10-ac9946a1e7cb.svg";
const imgIcon1 = "/assets/25ec21e7-8b15-4f59-b957-e0ee5282c1a6.svg";
const imgIcon2 = "/assets/dff2d279-f340-41e3-949a-7d76e7861a93.svg";
const imgIcon3 = "/assets/24cf15aa-ba3b-4955-8b8f-8cfc0f0d11b9.svg";
const imgIcon4 = "/assets/9d0947ad-6b42-4756-9d7a-23f3fe07b2c6.svg";
const imgGroup = "/assets/a63bb093-1ee6-49b0-84e1-99425426e3f4.svg";
const imgGroup1 = "/assets/e8c33f85-41f9-4df0-98a5-c082247e9c70.svg";
const imgIcon5 = "/assets/6fc5e26a-1d1e-4fae-98c8-1351c3397ab6.svg";
const imgIcon6 = "/assets/9fed08cf-41a1-4b9f-b104-0adefeade017.svg";
const imgLeadingIcon = "/assets/cf628177-442e-4dac-ac4e-9627e5c2cb54.svg";
const imgLeadingIcon1 = "/assets/1fc25bc1-c27f-4ac9-9ea7-c7ecbfb8f56d.svg";
const imgLeadingIcon2 = "/assets/cf764211-6106-463a-8fc8-189b22437297.svg";
const imgLeadingIcon3 = "/assets/acfda01c-4fb7-4b39-b22d-6104077b1003.svg";
const imgLeadingIcon4 = "/assets/e09f7bcc-34d1-40ea-857e-d47cc5675189.svg";
const imgLeadingIcon5 = "/assets/85838c71-2eb2-4403-af06-fb72aced736d.svg";
const imgLeadingIcon6 = "/assets/02404172-e0ea-47cc-8751-b9ce77bed7c0.svg";
const imgAxIconX = "/assets/8a3b3613-833d-47b8-840a-ca767d917be7.svg";
const imgLeadingIcon7 = "/assets/99bb6e0e-75fc-4484-8875-d5b5cdf73770.svg";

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

export default function Ai25() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] relative size-full" data-node-id="179:22994" data-name="AI-25 / 지난 대화 전체 보기">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] h-[1080px] left-0 overflow-clip top-0 w-[1920px]" data-node-id="179:22995" data-name="Origin screen / fullConversation">
        <div className="absolute bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-0,0px)] h-[1080px] items-start left-0 overflow-clip p-[var(--ax-space-0,0px)] top-0 w-[1920px]" data-node-id="179:23038" data-name="Sidebar search / expanded view">
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="179:23039" data-name="Brand rail">
            <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:23039;182:15294">
              AX
            </p>
            <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I179:23039;1123:1449" data-name="Workspace home / 44px hit area">
              <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
            <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I179:23039;1123:1453" data-name="Profile / hover and click / 44px hit area">
              <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I179:23039;300:24232" data-name="Profile / hover and click">
                <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I179:23039;300:24233" data-name="Current account avatar">
                  <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I179:23039;300:24233;298:23388" data-name="Avatar">
                    <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I179:23039;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                    </div>
                  </div>
                </div>
              </div>
            </button>
            <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I179:23039;1391:76324" data-name="Brand list">
              <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
              <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I179:23039;1391:76329" data-name="Add brand / 44px hit area">
                <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
              </a>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="371:26642" data-name="Navigation / chat">
            <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I371:26642;182:15153" data-name="Context">
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I371:26642;182:15154">
                브랜드 선택·변경
              </p>
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I371:26642;182:15155">
                온결 공방
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I371:26642;182:15156">
                브랜드 전체
              </p>
            </a>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I371:26642;182:15157" data-name="Work menus">
              <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26642;182:15158" data-name="NAV / home">
                <AxIconHome className="relative shrink-0 size-[24px]" />
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26642;182:15158;182:14910">
                  홈
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26642;1372:50" data-name="NAV / projects">
                <div className="relative shrink-0 size-[24px]" data-node-id="I371:26642;1372:50;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26642;1372:50;182:14910">
                  프로젝트
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26642;182:15163" data-name="NAV / products">
                <div className="relative shrink-0 size-[24px]" data-node-id="I371:26642;182:15163;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26642;182:15163;182:14910">
                  제품 관리
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26642;182:15168" data-name="NAV / docs">
                <div className="relative shrink-0 size-[24px]" data-node-id="I371:26642;182:15168;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26642;182:15168;182:14910">
                  문서 관리
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26642;182:15173" data-name="NAV / schedule">
                <div className="relative shrink-0 size-[24px]" data-node-id="I371:26642;182:15173;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26642;182:15173;182:14910">
                  일정 관리
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26642;182:15178" data-name="NAV / accounting">
                <div className="relative shrink-0 size-[24px]" data-node-id="I371:26642;182:15178;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26642;182:15178;182:14910">
                  정산 관리
                </p>
              </a>
              <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26642;182:15183" data-name="NAV / chat">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I371:26642;182:15183;182:14907" data-name="Icon">
                  <div className="absolute contents inset-0" data-node-id="I371:26642;182:15183;182:14907;44:12" data-name="Clip path group">
                    <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I371:26642;182:15183;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                      <div className="absolute inset-[-5%]">
                        <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26642;182:15183;182:14910">
                  AI 어시
                </p>
              </a>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I371:26642;182:15188" data-name="Common services">
              <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26642;182:15189" data-name="NAV / notifications">
                <div className="relative shrink-0 size-[24px]" data-node-id="I371:26642;182:15189;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26642;182:15189;182:14910">
                  알림함
                </p>
              </button>
              <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26642;182:15194" data-name="NAV / settings">
                <div className="relative shrink-0 size-[24px]" data-node-id="I371:26642;182:15194;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26642;182:15194;182:14910">
                  설정
                </p>
              </button>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="179:23041" data-name="Workspace">
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] h-[100px] items-start overflow-clip pb-[24px] pt-[32px] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1440px]" data-node-id="179:23042" data-name="Conversation header">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="179:23043" data-name="Conversation identity">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:23044">
                  칠보 팔찌 활용 시작하기
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:23046" data-name="Action / 참고 정보">
                <div className="relative shrink-0 size-[20px]" data-node-id="I179:23046;215:1228" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:23046;215:1232">
                  참고 정보
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:23047" data-name="Action / 지난 대화">
                <div className="relative shrink-0 size-[20px]" data-node-id="I179:23047;215:1228" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:23047;215:1232">
                  지난 대화
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:23048" data-name="Action / 새 대화">
                <div className="relative shrink-0 size-[20px]" data-node-id="I179:23048;215:1228" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:23048;215:1232">
                  새 대화
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="179:23049" data-name="Conversation viewport">
              <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-32,32px)] relative shrink-0 w-full" data-node-id="179:23050" data-name="Conversation stream">
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:23051" data-name="User message aligned right">
                  <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="179:23052" data-name="Reading margin" />
                  <div className="bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-14,14px)] shrink-0 w-[408px]" data-node-id="179:23053" data-name="User message">
                    <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I179:23053;200:348">
                      포장 메모를 보고, 공방에 확인할 내용과 다음 할 일을 정리해줘.
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col items-start p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="340:25191" data-name="Assistant message">
                  <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[1048px] whitespace-pre-wrap" data-node-id="I340:25191;330:25000">
                    <p className="leading-[1.5] mb-0">공방에 확인할 내용은 세 가지예요.</p>
                    <p className="leading-[1.5] mb-0">​</p>
                    <p className="leading-[1.5] mb-0">• 제작 가능 수량과 추가 제작에 걸리는 기간</p>
                    <p className="leading-[1.5] mb-0">• 제품 검수·포장에 필요한 기간</p>
                    <p className="leading-[1.5] mb-0">• 포장재 발주일과 도착 예정일</p>
                    <p className="leading-[1.5] mb-0">​</p>
                    <p className="leading-[1.5] mb-0">확인한 내용은 펀딩 문서의 제작·배송 계획에 반영할 수 있어요.</p>
                    <p className="leading-[1.5]">필요하면 확인할 일을 날짜와 함께 정리해드릴게요.</p>
                  </div>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:23055" data-name="Action / 참고 자료 2개">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I179:23055;215:1228" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I179:23055;215:1232">
                    참고 자료 2개 보기
                  </p>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:23059" data-name="Answer actions">
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:23060" data-name="Action / 답변 복사">
                    <div className="relative shrink-0 size-[20px]" data-node-id="I179:23060;215:1228" data-name="Leading icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:23060;215:1232">
                      복사
                    </p>
                  </div>
                  <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:23061" data-name="Action / 할 일로 정리">
                    <div className="relative shrink-0 size-[20px]" data-node-id="I179:23061;213:1238" data-name="Leading icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon4} />
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:23061;213:1242">
                      할 일로 정리
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:23064" data-name="Action / 더보기">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:23064;215:1232">
                      더보기
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-center overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-16,16px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:23065" data-name="Composer dock">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-14,14px)] shrink-0 w-full" data-node-id="179:23066" data-name="Pinned chat composer">
                <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I179:23066;200:360" data-name="Field / 메시지">
                  <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[56px] items-start min-h-[56px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-8,8px)] relative shrink-0 w-full" data-node-id="I179:23066;200:360;225:332" data-name="Input">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I179:23066;200:360;225:333">
                      이어서 질문하거나 다음 작업을 요청하세요.
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I179:23066;200:365" data-name="Composer actions">
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:23066;200:366" data-name="Action / 참고 자료">
                    <div className="relative shrink-0 size-[20px]" data-node-id="I179:23066;200:366;215:1228" data-name="Leading icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon5} />
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:23066;200:366;215:1232">
                      참고 범위
                    </p>
                  </div>
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:23066;200:368">
                    선택한 자료만 참고
                  </p>
                  <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:23066;200:369" data-name="Action / 보내기">
                    <div className="relative shrink-0 size-[20px]" data-node-id="I179:23066;200:369;213:1238" data-name="Leading icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon6} />
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:23066;200:369;213:1242">
                      보내기
                    </p>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="179:23067">
                AI 답변은 틀릴 수 있어요. 문서나 일정에 반영하기 전에 확인해주세요.
              </p>
              <button className="absolute bg-[var(--ax-bg-surface,white)] block cursor-pointer h-[44px] left-[25px] opacity-0 top-[105px] w-[114px]" data-node-id="645:43862" data-name="HIT / Open reference scope / 179:22994" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-inverse,rgba(0,0,0,0.4))] h-[var(--wf-canvas-height,1080px)] left-0 top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="179:23069" data-name="Dialog dim / shared" />
      <div className="absolute content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[600px] overflow-clip p-[var(--ax-space-32,32px)] rounded-[var(--ax-radius-8,8px)] top-[315px] w-[720px]" data-node-id="179:23070" data-name="Dialog panel / fullConversation">
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid inset-0 rounded-[var(--ax-radius-8,8px)]" data-node-id="179:23071" data-name="Dialog surface / shared" />
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="956:166" data-name="Modal introduction">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:23072" data-name="Full conversation heading">
            <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] items-center min-h-[48px] min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="802:46514" data-name="Dialog header / shared">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="802:46515">
                공방 제작 일정 확인
              </p>
              <div className="content-stretch cursor-pointer flex items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[6px] shrink-0 size-[44px]" data-node-id="802:46516" data-name="Close control">
                <div className="relative shrink-0 size-[20px]" data-node-id="I802:46516;215:1588" data-name="AX / Icon / x">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
                </div>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:23076">
            2026.11.22 · 메시지 2개
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start max-h-[520px] overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:23077" data-name="Full history scroll area">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip px-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:23078" data-name="Full history messages">
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start justify-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:23079" data-name="Full history user row">
              <div className="[word-break:break-word] bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 text-[17px] w-[560px]" data-node-id="801:46471" data-name="Full history / user">
                <p className="relative shrink-0 text-[color:var(--ink,#22252d)] w-full" data-node-id="801:46472">
                  내 질문
                </p>
                <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="801:46473">
                  공방에 제작 일정을 확인하려고 해. 어떤 내용을 준비하면 좋을까?
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] bg-[var(--ax-bg-subtle,#fafafa)] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="802:46519" data-name="Full history / assistant">
              <p className="relative shrink-0 text-[17px] text-[color:var(--ink,#22252d)] w-full" data-node-id="802:46520">
                AI 답변
              </p>
              <p className="relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="802:46521">
                제품별 필요한 수량과 제작 소요 기간, 검수와 포장 일정을 구분해서 확인하면 좋아요. 포장재가 준비되는 날짜도 함께 기록해두세요.
              </p>
              <p className="relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="802:46522">
                참고 자료 · 포장 메모
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start justify-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:23083" data-name="Full history actions">
          <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:23084" data-name="Action / 이 대화 이어서 하기">
            <div className="relative shrink-0 size-[20px]" data-node-id="I179:23084;213:1238" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon7} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:23084;213:1242">
              이 대화 이어서 하기
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}