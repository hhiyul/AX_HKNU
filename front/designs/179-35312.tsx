const imgImageArea = "/assets/fa1f18a0-5d51-4fc7-b0f8-819652ac6993.png";
const imgAxIconHome = "/assets/fdacdbdb-321d-45e5-af2c-fbead123056b.svg";
const imgAxIconFolderPlus = "/assets/09bc4bb1-c77c-42d8-98a3-bc8c294e3560.svg";
const imgAxAvatarImageDefault = "/assets/14cefc4d-c5f1-4cb4-aa7f-2e5795435429.svg";
const imgIcon = "/assets/664197e4-f92f-4412-beba-76acffab4c92.svg";
const imgIcon1 = "/assets/24a60d20-6cc8-45fe-93e0-d1756d538a0f.svg";
const imgIcon2 = "/assets/611d6d36-2869-4c9b-af0b-f78137bb757c.svg";
const imgIcon3 = "/assets/80c45267-4c70-48c3-8a83-f446bfbf0191.svg";
const imgIcon4 = "/assets/5f23e437-1f88-4fda-acd1-58b33b2ceab6.svg";
const imgGroup = "/assets/8fb2c29c-9553-43bf-987b-578a006d9dab.svg";
const imgGroup1 = "/assets/19841482-041d-4e25-ba5e-a6fa0e1e5557.svg";
const imgIcon5 = "/assets/e597fdb5-0924-4a63-bf77-928c8f04f91b.svg";
const imgIcon6 = "/assets/67df9cae-2cb8-4d84-9ed5-6f9dfdcc78b3.svg";
const imgAxIconX = "/assets/2e74ab6f-f37f-4614-a264-3b7339d54894.svg";

type AxHfProductPhotoTileProps = {
  className?: string;
  caption?: string;
};

function AxHfProductPhotoTile({ className, caption = "대표 이미지" }: AxHfProductPhotoTileProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[442px]"} data-node-id="372:24711" data-name="AX / HF / Product photo tile">
      <div className="h-[248px] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="372:24712" data-name="Image area">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--ax-radius-12,12px)] size-full" src={imgImageArea} />
      </div>
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="372:24713">
        {caption}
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
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgImageArea} />
        </div>
      )}
      {selected && <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="1391:76323" data-name="Selected brand outline" />}
    </div>
  );
}

export default function Prd12() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] relative size-full" data-node-id="179:35312" data-name="PRD-12 / 판매 기록">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] h-[var(--wf-canvas-height,1080px)] items-start left-0 overflow-clip p-[var(--ax-space-0,0px)] top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="179:35313" data-name="Origin screen / product detail">
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="179:35314" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35314;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I179:35314;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I179:35314;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I179:35314;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I179:35314;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I179:35314;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I179:35314;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I179:35314;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I179:35314;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-16,16px)] h-[1080px] items-start pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="179:35315" data-name="Navigation / products">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I179:35315;182:14965" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I179:35315;182:14966">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I179:35315;182:14967">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I179:35315;182:14968">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I179:35315;182:14969" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35315;182:14970" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35315;182:14970;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35315;1372:30" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35315;1372:30;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35315;1372:30;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35315;182:14975" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35315;182:14975;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35315;182:14975;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35315;182:14980" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35315;182:14980;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35315;182:14980;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35315;182:14985" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35315;182:14985;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35315;182:14985;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35315;182:14990" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35315;182:14990;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35315;182:14990;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35315;182:14995" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I179:35315;182:14995;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I179:35315;182:14995;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I179:35315;182:14995;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35315;182:14995;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I179:35315;182:15000" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35315;182:15001" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35315;182:15001;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35315;182:15001;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35315;182:15006" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35315;182:15006;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35315;182:15006;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="179:35316" data-name="Workspace">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[1.5] not-italic overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[1080px]" data-node-id="179:35317" data-name="Local screen heading">
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="179:35318">
              칠보 컬러 팔찌
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="179:35319">
              온결 공방 · 칠보 팔찌 컬렉션 · 등록 완료
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="179:35320" data-name="Content viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="179:35321" data-name="Scrollable content">
              <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35322" data-name="Product operations overview">
                <div className="[word-break:break-word] content-stretch flex gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35323" data-name="Metric row">
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[100px] min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)]" data-node-id="405:24167" data-name="Metric / 오늘 판매량">
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24167;405:23978">
                      오늘 판매량
                    </p>
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] whitespace-nowrap" data-node-id="I405:24167;405:23979">
                      0개
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24167;405:23980">
                      오늘 날짜의 판매 기록
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[100px] min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)]" data-node-id="405:24171" data-name="Metric / 누적 판매량">
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24171;405:23978">
                      누적 판매량
                    </p>
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] whitespace-nowrap" data-node-id="I405:24171;405:23979">
                      20개
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24171;405:23980">
                      기존 판매 + 이후 판매 기록
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[100px] min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)]" data-node-id="405:24175" data-name="Metric / 현재 재고">
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24175;405:23978">
                      현재 재고
                    </p>
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] whitespace-nowrap" data-node-id="I405:24175;405:23979">
                      80개
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24175;405:23980">
                      제작 100 − 판매 20 + 조정 0
                    </p>
                  </div>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35327" data-name="Inventory quick actions">
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35328" data-name="Action / 제작 수량 기록">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35328;215:1232">
                      제작 수량 기록
                    </p>
                  </div>
                  <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35329" data-name="Action / 판매 기록">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:35329;213:1242">
                      판매 기록
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35330" data-name="Action / 재고 조정">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35330;215:1232">
                      재고 조정
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35331" data-name="Action / 변동 이력 보기">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35331;215:1232">
                      변동 이력 보기
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="179:35332">
                  제품별 수량은 옵션별 기록을 합산합니다. 반품·불량·증정은 재고 조정에 사유를 남겨주세요.
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35333" data-name="Section / 옵션별 수량">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35334">
                  옵션별 수량
                </p>
                <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35336" data-name="Quantity table">
                  <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] content-stretch flex font-['Pretendard:Bold'] gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-16,16px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35337" data-name="Header">
                    <p className="relative shrink-0 w-[200px]" data-node-id="179:35338">
                      옵션
                    </p>
                    <p className="flex-[1_0_0] min-w-px relative" data-node-id="179:35339">
                      제작 수량
                    </p>
                    <p className="flex-[1_0_0] min-w-px relative" data-node-id="179:35340">
                      누적 판매량
                    </p>
                    <p className="flex-[1_0_0] min-w-px relative" data-node-id="179:35341">
                      현재 재고
                    </p>
                    <p className="flex-[1_0_0] min-w-px relative" data-node-id="179:35342">
                      보충 기준
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:35343" data-name="Quantity / 레드 / S">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[200px]" data-node-id="I179:35343;103:64">
                      레드 / S
                    </p>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35343;103:69" data-name="Made">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35343;103:70">
                        30
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35343;103:71" data-name="Sold">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35343;103:72">
                        6
                      </p>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35343;103:73" data-name="Stock">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35343;103:74">
                        24
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35343;103:75" data-name="Minimum">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35343;103:76">
                        5
                      </p>
                    </div>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:35344" data-name="Quantity / 레드 / M">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[200px]" data-node-id="I179:35344;103:64">
                      레드 / M
                    </p>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35344;103:69" data-name="Made">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35344;103:70">
                        20
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35344;103:71" data-name="Sold">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35344;103:72">
                        4
                      </p>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35344;103:73" data-name="Stock">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35344;103:74">
                        16
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35344;103:75" data-name="Minimum">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35344;103:76">
                        5
                      </p>
                    </div>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:35345" data-name="Quantity / 블루 / S">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[200px]" data-node-id="I179:35345;103:64">
                      블루 / S
                    </p>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35345;103:69" data-name="Made">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35345;103:70">
                        30
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35345;103:71" data-name="Sold">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35345;103:72">
                        5
                      </p>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35345;103:73" data-name="Stock">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35345;103:74">
                        25
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35345;103:75" data-name="Minimum">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35345;103:76">
                        5
                      </p>
                    </div>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:35346" data-name="Quantity / 블루 / M">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[200px]" data-node-id="I179:35346;103:64">
                      블루 / M
                    </p>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35346;103:69" data-name="Made">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35346;103:70">
                        20
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35346;103:71" data-name="Sold">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35346;103:72">
                        5
                      </p>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35346;103:73" data-name="Stock">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35346;103:74">
                        15
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35346;103:75" data-name="Minimum">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35346;103:76">
                        5
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35347" data-name="Form and supporting information">
                <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35348" data-name="Form">
                  <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35349" data-name="Work photos">
                    <AxHfProductPhotoTile className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" />
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" data-node-id="372:24834" data-name="Image / 작품 사진 02">
                      <div className="h-[248px] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I372:24834;372:24712" data-name="Image area">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--ax-radius-12,12px)] size-full" src={imgImageArea} />
                      </div>
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I372:24834;372:24713">
                        상세 이미지
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start not-italic p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35352" data-name="Section / 작품 정보">
                    <p className="font-['Pretendard:Bold'] leading-[1.5] relative shrink-0 text-[24px] w-full" data-node-id="179:35353">
                      제품 정보
                    </p>
                    <div className="font-['Pretendard:Regular'] leading-[0] relative shrink-0 text-[17px] w-full" data-node-id="179:35354">
                      <p className="leading-[1.5] mb-0">제작 의도</p>
                      <p className="leading-[1.5]">일상의 옷차림에 작은 색을 더할 수 있는 칠보 팔찌를 만듭니다.</p>
                    </div>
                    <div className="font-['Pretendard:Regular'] leading-[0] relative shrink-0 text-[17px] w-full" data-node-id="179:35355">
                      <p className="leading-[1.5] mb-0">소재</p>
                      <p className="leading-[1.5]">칠보 장식 · 은 체인</p>
                    </div>
                    <div className="font-['Pretendard:Regular'] leading-[0] relative shrink-0 text-[17px] w-full" data-node-id="179:35356">
                      <p className="leading-[1.5] mb-0">제작 과정</p>
                      <p className="leading-[1.5]">도안 제작 → 칠보 채색·소성 → 체인 조립 → 검수·포장</p>
                    </div>
                    <div className="font-['Pretendard:Regular'] leading-[0] relative shrink-0 text-[17px] w-full" data-node-id="179:35357">
                      <p className="leading-[1.5] mb-0">컬러·크기</p>
                      <p className="leading-[1.5]">레드·블루 / S: 둘레 16cm, M: 둘레 18cm</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35358" data-name="Support">
                  <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35365" data-name="Purpose links">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="179:35366">
                      프로젝트 목적
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="179:35367">
                      펀딩 · SNS 홍보
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="179:35368">
                      연결된 문서·할 일 없음
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35369" data-name="Section / 옵션별 가격">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35370">
                  옵션별 가격
                </p>
                <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35371" data-name="Price table">
                  <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] content-stretch flex font-['Pretendard:Bold'] gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-16,16px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35372" data-name="Header">
                    <p className="flex-[1_0_0] min-w-px relative" data-node-id="179:35373">
                      옵션
                    </p>
                    <p className="flex-[1_0_0] min-w-px relative" data-node-id="179:35374">
                      제작원가
                    </p>
                    <p className="flex-[1_0_0] min-w-px relative" data-node-id="179:35375">
                      판매가
                    </p>
                    <p className="relative shrink-0 w-[168px]" data-node-id="179:35376">
                      금액 기준
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:35377" data-name="Price / 레드 / S">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="I179:35377;103:57">
                      레드 / S
                    </p>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35377;103:58" data-name="Cost">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35377;103:59">
                        12,000원
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35377;103:60" data-name="Price">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35377;103:61">
                        30,000원
                      </p>
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="I179:35377;103:62">
                      기본 금액 적용
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:35378" data-name="Price / 레드 / M">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="I179:35378;103:57">
                      레드 / M
                    </p>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35378;103:58" data-name="Cost">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35378;103:59">
                        13,000원
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35378;103:60" data-name="Price">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35378;103:61">
                        35,000원
                      </p>
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="I179:35378;103:62">
                      개별 금액
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:35379" data-name="Price / 블루 / S">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="I179:35379;103:57">
                      블루 / S
                    </p>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35379;103:58" data-name="Cost">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35379;103:59">
                        12,000원
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35379;103:60" data-name="Price">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35379;103:61">
                        30,000원
                      </p>
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="I179:35379;103:62">
                      기본 금액 적용
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:35380" data-name="Price / 블루 / M">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[321.333px]" data-node-id="I179:35380;103:57">
                      블루 / M
                    </p>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35380;103:58" data-name="Cost">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35380;103:59">
                        13,000원
                      </p>
                    </div>
                    <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center min-w-px overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)]" data-node-id="I179:35380;103:60" data-name="Price">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35380;103:61">
                        35,000원
                      </p>
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[168px]" data-node-id="I179:35380;103:62">
                      개별 금액
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-solid border-t content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35381" data-name="Pinned footer">
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center min-h-[88px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-16,16px)] relative shrink-0 w-[1080px]" data-node-id="179:35382" data-name="Sticky action bar">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="179:35383">
                수량 변경은 제작·판매·재고 조정으로 기록합니다.
              </p>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35384" data-name="Action / 프로젝트 홈">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35384;215:1232">
                  제품 목록
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35385" data-name="Action / 정보 수정">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35385;215:1232">
                  제품 정보 수정
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35386" data-name="Action / AI에서 활용하기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35386;215:1232">
                  AI에서 활용하기
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-inverse,rgba(0,0,0,0.4))] h-[var(--wf-canvas-height,1080px)] left-0 top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="179:35387" data-name="Dialog dim / shared" />
      <div className="absolute content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[480px] overflow-clip p-[var(--ax-space-32,32px)] top-[92.5px] w-[960px]" data-node-id="179:35388" data-name="Dialog panel / sale">
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid h-[895px] left-0 rounded-[var(--ax-radius-8,8px)] top-0 w-[960px]" data-node-id="179:35389" data-name="Dialog surface / shared" />
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="950:47701" data-name="Modal introduction">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center min-h-[48px] p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35390" data-name="Dialog header / shared">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:35390;273:414">
              판매 기록
            </p>
            <div className="content-stretch cursor-pointer flex items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[6px] shrink-0 size-[44px]" data-node-id="I179:35390;273:415" data-name="Action / Product sale close">
              <div className="relative shrink-0 size-[20px]" data-node-id="I179:35390;273:415;215:1588" data-name="AX / Icon / x">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35391">
            칠보 컬러 팔찌 · 판매 수량과 실제 판매가를 한 번만 기록해요.
          </p>
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35392" data-name="Record fields">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-[288px]" data-node-id="399:25050" data-name="Field / 판매일 · 필수">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I399:25050;937:47451">
              판매일(필수)
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex h-[56px] items-center overflow-clip px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I399:25050;937:47452" data-name="Input">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I399:25050;937:47453">
                2026.11.25
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-[288px]" data-node-id="399:25055" data-name="Field / 거래처 · 선택">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I399:25055;937:47451">
              거래처
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex h-[56px] items-center overflow-clip px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I399:25055;937:47452" data-name="Input">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I399:25055;937:47453">
                직접 판매
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-[288px]" data-node-id="399:25060" data-name="Field / 거래 메모 · 선택">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I399:25060;937:47451">
              거래 메모
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex h-[56px] items-center overflow-clip px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I399:25060;937:47452" data-name="Input">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I399:25060;937:47453">
                오프라인 판매
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[93px] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35396" data-name="Payment status / Same sale">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px relative w-[896px]" data-node-id="926:47491" data-name="입금 상태 / 미입금">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I926:47491;926:47426">
              입금 상태
            </p>
            <div className="bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch cursor-pointer flex h-[44px] items-start overflow-clip p-[4px] relative rounded-[var(--ax-radius-full,9999px)] shrink-0 w-full" data-node-id="I926:47491;926:47427" data-name="Payment status choices">
              <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[36px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-full,9999px)] shrink-0 w-[296px]" data-node-id="I926:47491;926:47428" data-name="Payment choice / 미입금">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I926:47491;926:47428;215:1172">
                  미입금
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[36px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[296px]" data-node-id="I926:47491;926:47434" data-name="Payment choice / 일부 입금">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I926:47491;926:47434;215:1172">
                  일부 입금
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[36px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-[296px]" data-node-id="I926:47491;926:47440" data-name="Payment choice / 입금 완료">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I926:47491;926:47440;215:1172">
                  입금 완료
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I926:47491;926:47446">
              입금되면 이 판매 내역에서 상태를 바꿀 수 있어요.
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35412" data-name="Record preview">
          <p className="relative shrink-0 w-full" data-node-id="179:35413">
            판매 5개 · 150,000원 · 재고 80 → 75개
          </p>
          <p className="relative shrink-0 w-full" data-node-id="179:35414">
            미입금 150,000원 · 입금되면 이 판매 내역의 상태만 바꾸세요.
          </p>
        </div>
        <div className="border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35400" data-name="Record table">
          <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] content-stretch flex font-['Pretendard:Bold'] gap-[var(--ax-space-16,16px)] h-[40px] items-center leading-[1.5] not-italic overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35401" data-name="Record table header">
            <p className="relative shrink-0 w-[198px]" data-node-id="179:35402">
              옵션
            </p>
            <p className="relative shrink-0 w-[88px]" data-node-id="179:35403">
              현재 재고
            </p>
            <p className="relative shrink-0 w-[96px]" data-node-id="179:35404">
              판매 수량
            </p>
            <p className="relative shrink-0 w-[136px]" data-node-id="179:35405">
              실제 단가
            </p>
            <p className="relative shrink-0 w-[152px]" data-node-id="179:35406">
              판매 금액
            </p>
            <p className="relative shrink-0 w-[112px]" data-node-id="179:35407">
              변경 후 재고
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[64px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-8,8px)] relative shrink-0 w-full" data-node-id="179:35408" data-name="Record row / 레드 / S">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:35408;937:47461">
              레드 / S
            </p>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[88px]" data-node-id="I179:35408;937:47462">
              24개
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[44px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[96px]" data-node-id="I179:35408;937:47463" data-name="Quantity">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35408;937:47463;937:47459">
                5
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[44px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[136px]" data-node-id="I179:35408;937:47465" data-name="UnitPrice">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35408;937:47465;937:47459">
                30,000원
              </p>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I179:35408;937:47467">
              150,000원
            </p>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[112px]" data-node-id="I179:35408;937:47468">
              19개
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[64px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-8,8px)] relative shrink-0 w-full" data-node-id="179:35409" data-name="Record row / 레드 / M">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:35409;937:47461">
              레드 / M
            </p>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[88px]" data-node-id="I179:35409;937:47462">
              16개
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[44px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[96px]" data-node-id="I179:35409;937:47463" data-name="Quantity">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35409;937:47463;937:47459">
                0
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[44px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[136px]" data-node-id="I179:35409;937:47465" data-name="UnitPrice">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35409;937:47465;937:47459">
                35,000원
              </p>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I179:35409;937:47467">
              0원
            </p>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[112px]" data-node-id="I179:35409;937:47468">
              16개
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[64px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-8,8px)] relative shrink-0 w-full" data-node-id="179:35410" data-name="Record row / 블루 / S">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:35410;937:47461">
              블루 / S
            </p>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[88px]" data-node-id="I179:35410;937:47462">
              25개
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[44px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[96px]" data-node-id="I179:35410;937:47463" data-name="Quantity">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35410;937:47463;937:47459">
                0
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[44px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[136px]" data-node-id="I179:35410;937:47465" data-name="UnitPrice">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35410;937:47465;937:47459">
                30,000원
              </p>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I179:35410;937:47467">
              0원
            </p>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[112px]" data-node-id="I179:35410;937:47468">
              25개
            </p>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[64px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-8,8px)] relative shrink-0 w-full" data-node-id="179:35411" data-name="Record row / 블루 / M">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:35411;937:47461">
              블루 / M
            </p>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[88px]" data-node-id="I179:35411;937:47462">
              15개
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[44px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[96px]" data-node-id="I179:35411;937:47463" data-name="Quantity">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35411;937:47463;937:47459">
                0
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[44px] items-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[136px]" data-node-id="I179:35411;937:47465" data-name="UnitPrice">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35411;937:47465;937:47459">
                35,000원
              </p>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I179:35411;937:47467">
              0원
            </p>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[112px]" data-node-id="I179:35411;937:47468">
              15개
            </p>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="179:35415">
          판매 수량은 현재 재고 이하로 입력해주세요.
        </p>
        <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center justify-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35416" data-name="Record actions">
          <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35417" data-name="Action / 취소">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35417;215:1397">
              취소
            </p>
          </div>
          <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35418" data-name="Action / 판매 기록 저장">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:35418;213:1242">
              판매 기록 저장
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}