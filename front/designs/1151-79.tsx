const imgSliderTouchTarget = "/assets/7dd8e34b-bb8e-437f-8e31-1916d8a62616.svg";
const imgImageArea = "/assets/85b5b962-ee61-4be6-9fd1-8ba72857dfb1.png";
const imgAxIconHome = "/assets/093da5cb-db38-4ce8-b167-729a00c0fd84.svg";
const imgAxIconFolderPlus = "/assets/3994ca3e-5099-4575-9857-71f7ed7585af.svg";
const imgAxAvatarImageDefault = "/assets/834bb476-e25d-409c-b3c3-07159ad39dcd.svg";
const imgIcon = "/assets/4762c25c-6b2e-451b-87d5-e5849ca39675.svg";
const imgIcon1 = "/assets/8c3d9079-f1c3-4d54-b344-e9eabf5cde10.svg";
const imgIcon2 = "/assets/4959f1b5-943c-4d42-a07f-79bcc80329d1.svg";
const imgIcon3 = "/assets/83cb267c-57e5-4792-ace3-2e2fbd531f3c.svg";
const imgIcon4 = "/assets/8cb56af0-5663-4bd7-8645-334ef163f1a1.svg";
const imgGroup = "/assets/6ead7cfa-70af-4be3-887c-bda3cc049f34.svg";
const imgGroup1 = "/assets/18bc6e90-ee21-4bff-9c1f-23c41ca82f25.svg";
const imgIcon5 = "/assets/d8fcc599-a8b2-4b82-8354-00038c32753f.svg";
const imgIcon6 = "/assets/f745dfe2-2057-4be3-a359-3ec680c1f52b.svg";
const imgIcon7 = "/assets/a03acc43-7e93-43ce-ad91-037100569822.svg";

function HfImageEditorAdjustment({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[64px] items-start relative w-[352px]"} data-node-id="1144:71004" data-name="HF / Image editor / Adjustment">
      <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[28px] items-center overflow-clip relative shrink-0 w-[352px]" data-node-id="1144:71005" data-name="Label and value">
        <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1144:71006">
          노출
        </p>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[28px] items-center justify-center overflow-clip relative rounded-[4px] shrink-0 w-[44px]" data-node-id="1144:71007" data-name="Value field">
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="1144:71008">
            0
          </p>
        </div>
      </div>
      <div className="h-[28px] relative shrink-0 w-[352px]" data-node-id="1144:71009" data-name="Slider touch target">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSliderTouchTarget} />
      </div>
    </div>
  );
}

type AxHfButtonSecondaryProps = {
  className?: string;
  label?: string;
};

function AxHfButtonSecondary({ className, label = "작업 시작" }: AxHfButtonSecondaryProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)]"} data-node-id="182:14913" data-name="AX / HF / Button / SECONDARY">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,black)] whitespace-nowrap" data-node-id="182:14914">
        {label}
      </p>
    </div>
  );
}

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

export default function DocHover() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] relative size-full" data-node-id="1151:79" data-name="DOC / 이미지 편집 / 도움말 Hover">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] h-[1080px] items-start left-0 overflow-clip p-[var(--ax-space-0,0px)] top-0 w-[1920px]" data-node-id="1151:80" data-name="Origin screen / imageEdit">
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1151:81" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:81;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1151:81;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1151:81;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1151:81;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1151:81;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1151:81;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1151:81;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1151:81;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I1151:81;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-16,16px)] h-[1080px] items-start pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1151:82" data-name="Navigation / docs">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1151:82;182:15012" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1151:82;182:15013">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1151:82;182:15014">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1151:82;182:15015">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1151:82;182:15016" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:82;182:15017" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:82;182:15017;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:82;1372:35" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:82;1372:35;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:82;1372:35;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:82;182:15022" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:82;182:15022;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:82;182:15022;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:82;182:15027" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:82;182:15027;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:82;182:15027;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:82;182:15032" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:82;182:15032;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:82;182:15032;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:82;182:15037" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:82;182:15037;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:82;182:15037;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:82;182:15042" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1151:82;182:15042;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I1151:82;182:15042;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1151:82;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:82;182:15042;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1151:82;182:15047" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:82;182:15048" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:82;182:15048;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:82;182:15048;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:82;182:15053" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:82;182:15053;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:82;182:15053;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1216px]" data-node-id="1151:83" data-name="Document column">
          <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip pb-[var(--ax-space-16,16px)] pl-[88px] pr-[var(--ax-space-32,32px)] pt-[32px] relative shrink-0 w-full" data-node-id="1158:83661" data-name="Fixed document header">
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1096px]" data-node-id="1158:83662" data-name="Title and actions">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="1158:83663" data-name="Document identity">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="1158:83664">
                  칠보 팔찌 펀딩 상세페이지
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="1158:83665">
                  칠보 팔찌 컬렉션 · 펀딩 상세페이지
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:83666" data-name="Action / 문서 관리">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:83666;215:1232">
                  문서 관리
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:83667" data-name="Action / 참고 제품">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:83667;215:1232">
                  참고 제품
                </p>
              </div>
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:83668" data-name="Action / 검토하기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1158:83668;213:1242">
                  검토하기
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[1096px]" data-node-id="1158:83669" data-name="Save state">
              <p className="flex-[1_0_0] min-w-px relative" data-node-id="1158:83670">
                변경 내용 저장됨
              </p>
              <p className="relative shrink-0 text-right w-[120px]" data-node-id="1158:83671">
                작성 완료 2/8
              </p>
            </div>
            <div className="bg-[var(--line\/divider,#ddd)] h-[4px] overflow-clip relative shrink-0 w-[1216px]" data-node-id="1158:83681" data-name="작성 완료 프로그레스">
              <div className="absolute bg-[var(--ax-button-bg-default,#461c18)] h-[4px] left-0 top-0 w-[274px]" data-node-id="I1158:83681;1116:963" data-name="Verified completion" />
            </div>
            <div className="border-[var(--line\/divider,#ddd)] border-b border-solid content-stretch cursor-pointer flex h-[44px] items-center p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:83672" data-name="Fixed document outline">
              <a className="border-[var(--ax-button-bg-default,#461c18)] border-b-2 border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83673" data-name="Choice / F01 소개">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83673;215:1655">
                  1. 사진
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83674" data-name="Choice / F02 특징">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83674;215:1655">
                  2. 제품 소개
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83675" data-name="Choice / F03 배경">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83675;215:1655">
                  3. 특징·규격
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83676" data-name="Choice / F04 리워드">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83676;215:1655">
                  4. 리워드 구성
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83677" data-name="Choice / F05 예산">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83677;215:1655">
                  5. 만든 배경
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83678" data-name="Choice / F06 제작·배송">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83678;215:1655">
                  6. 예산
                </p>
              </a>
              <a className="border-[var(--ax-border-default,#e4e1de)] border-b-2 border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83679" data-name="Choice / F07 이미지">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1158:83679;215:1695">
                  7. 제작·배송
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83680" data-name="Choice / F08 안내">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83680;215:1655">
                  8. 안내
                </p>
              </a>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-h-px overflow-x-clip overflow-y-auto px-[88px] py-[var(--ax-space-0,0px)] relative w-full" data-node-id="1151:105" data-name="Document scroll viewport">
            <div className="content-stretch flex flex-col items-start px-[var(--ax-space-0,0px)] py-[24px] relative shrink-0 w-[1000px]" data-node-id="1151:106" data-name="Document step content">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[24px] items-start p-[24px] relative rounded-[8px] shrink-0 w-full" data-node-id="1151:107" data-name="Document section / F07">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[950px]" data-node-id="I1151:107;373:24610">
                  07 · 이미지·참고 자료
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I1151:107;373:24611">
                  사진을 추가하고, 선택한 사진의 설명과 표시 순서를 정리하세요.
                </p>
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1151:107;373:24612" data-name="Images">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" data-node-id="I1151:107;373:24613" data-name="대표 이미지 / 선택됨">
                    <div className="border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid h-[248px] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I1151:107;373:24613;372:24712" data-name="Image area">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--ax-radius-12,12px)] size-full" src={imgImageArea} />
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:107;373:24613;372:24713">
                      대표 이미지 · 선택됨
                    </p>
                  </div>
                  <AxHfProductPhotoTile caption="상세 이미지" className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" />
                </div>
                <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1151:107;373:24619" data-name="Image actions">
                  <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="이미지 추가" />
                  <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="선택 이미지 편집" />
                  <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="선택 이미지 제외" />
                </div>
                <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="I1151:107;373:24626" data-name="Field / 이미지 설명(필수)">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[950px]" data-node-id="I1151:107;373:24626;400:24297">
                    이미지 설명(필수)
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start justify-center min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[950px]" data-node-id="I1151:107;373:24626;400:24298" data-name="Input">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[918px]" data-node-id="I1151:107;373:24626;400:24299">
                      칠보 장식의 색과 은 체인의 형태를 보여주는 대표 사진이에요.
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-start justify-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1151:107;373:24630" data-name="Section actions">
                  <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="항목 저장" />
                  <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="AI 도움" />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-24,24px)] items-center justify-between pb-[var(--ax-space-20,20px)] pt-[var(--ax-space-24,24px)] px-[88px] relative shrink-0 w-[1216px]" data-node-id="1151:108" data-name="Document step footer">
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[112px]" data-node-id="I1151:108;1114:125" data-name="Step previous">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:108;1114:125;215:1232">
                이전
              </p>
            </a>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[640px] whitespace-pre-wrap" data-node-id="I1151:108;1114:131">{`현재 사진 · 1/8   /   작성 완료 2/8`}</p>
            <a className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[160px]" data-node-id="I1151:108;1114:132" data-name="Step next">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I1151:108;1114:132;213:1242">
                다음 단계
              </p>
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,black)] border-l border-solid content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[400px]" data-node-id="1151:109" data-name="Right AI panel">
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-24,24px)] relative shrink-0 w-full" data-node-id="1151:110" data-name="AI fixed context">
            <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1151:111" data-name="AI panel title and sources">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1151:112">
                AI 어시
              </p>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1151:113" data-name="Action / 참고 자료">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1151:113;215:1232">
                  참고 자료
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="1151:114">
              선택 항목 · 사진
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start max-h-[906px] min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="1151:117" data-name="AI message viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-end overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-16,16px)] px-[var(--ax-space-24,24px)] relative shrink-0 w-full" data-node-id="1151:118" data-name="AI independent scroll content">
              <div className="bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip p-[12px] relative rounded-[var(--ax-radius-8,8px)] shrink-0" data-node-id="1151:119" data-name="User request">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[132px]" data-node-id="1151:121">
                  사진 내용을 다듬어줘.
                </p>
              </div>
              <div className="[word-break:break-word] bg-[var(--ax-bg-subtle,#fafafa)] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="1151:122" data-name="AI response">
                <p className="relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1151:124">
                  사진 내용을 정리했어요. 수정안을 비교한 뒤 반영해 주세요.
                </p>
                <p className="relative shrink-0 text-[13px] text-[color:var(--ax-text-secondary,black)] w-full" data-node-id="1151:125">
                  참고 · 제품 정보·브랜드 소개
                </p>
              </div>
              <div className="content-center cursor-pointer flex flex-wrap gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1151:126" data-name="AI answer actions">
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1151:127" data-name="Action / 수정안 비교">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1151:127;213:1242">
                    수정안 비교
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1151:128" data-name="Action / 할 일로 정리">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:128;215:1232">
                    할 일로 정리
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-solid border-t content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1151:129" data-name="AI composer">
            <div className="flex flex-row items-center self-stretch" data-node-id="1151:130">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-full items-start justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[279px]" data-name="AI 요청 입력">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ink,#22252d)] w-full" data-node-id="I1151:130;138:1308">
                  바꿀 내용을 입력하세요.
                </p>
              </div>
            </div>
            <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[48px] items-center justify-center px-[var(--ax-space-24,24px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[80px]" data-node-id="1151:131" data-name="Action / 보내기">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1151:131;213:1302">
                보내기
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute bg-[var(--ax-bg-inverse,rgba(0,0,0,0.4))] h-[var(--wf-canvas-height,1080px)] left-0 top-1/2 w-[var(--wf-canvas-width,1920px)]" data-node-id="1151:133" data-name="Dialog dim / shared" />
      <div className="absolute bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col h-[824px] isolate items-start left-[296px] rounded-[12px] top-[128px] w-[1328px]" data-node-id="1151:134" data-name="Image editor / Adjust">
        <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[88px] isolate items-center px-[var(--ax-space-32,32px)] relative shrink-0 w-[1328px] z-[3]" data-node-id="I1151:134;1144:71014" data-name="Editor header">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] isolate items-start min-w-px relative z-[2]" data-node-id="I1151:134;1144:71015" data-name="Editor identity">
            <div className="content-stretch flex gap-[8px] isolate items-center relative shrink-0 w-[110px] z-[2]" data-node-id="I1151:134;1150:71587" data-name="이미지 편집 / contextual help">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap z-[2]" data-node-id="I1151:134;1144:71016">
                이미지 편집
              </p>
              <div className="relative shrink-0 size-[24px] z-[1]" data-node-id="I1151:134;1150:71588" data-name="편집본 적용 / 도움말">
                <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-button-bg-default,#461c18)] border-solid content-stretch flex items-center justify-center left-[2px] overflow-clip rounded-[10px] size-[20px] top-[2px]" data-node-id="I1151:134;1150:71588;1150:71541" data-name="Question control">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-button-bg-default,#461c18)] whitespace-nowrap" data-node-id="I1151:134;1150:71588;1150:71542">
                    ?
                  </p>
                </div>
                <div className="[word-break:break-word] absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col font-['Pretendard:Regular'] gap-[8px] items-start leading-[1.5] left-0 not-italic overflow-clip p-[16px] rounded-[8px] text-[17px] text-[color:var(--ax-text-primary,#222)] top-[32px] w-[300px]" data-node-id="I1151:134;1150:71588;1150:71543" data-name="Help popover">
                  <p className="relative shrink-0 w-[268px]" data-node-id="I1151:134;1150:71588;1150:71544">
                    편집본 적용
                  </p>
                  <p className="relative shrink-0 w-[268px]" data-node-id="I1151:134;1150:71588;1150:71545">
                    원본은 보관하고, 문서에 사용할 편집본만 적용해요.
                  </p>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap z-[1]" data-node-id="I1151:134;1144:71017">
              대표 이미지 · 칠보 컬러 팔찌
            </p>
          </div>
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[44px] z-[1]" data-node-id="I1151:134;1144:71018" data-name="Close editor">
            <div className="relative shrink-0 size-[20px]" data-node-id="I1151:134;1144:71018;215:1588" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
            </div>
          </button>
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-24,24px)] h-[648px] items-start overflow-clip px-[var(--ax-space-32,32px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[1328px] z-[2]" data-node-id="I1151:134;1144:71021" data-name="Editor workspace">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[600px] items-start overflow-clip relative shrink-0 w-[888px]" data-node-id="I1151:134;1144:71022" data-name="Image preview">
            <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[552px] items-center justify-center overflow-clip relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[888px]" data-node-id="I1151:134;1144:71023" data-name="Photo stage">
              <div className="h-[520px] relative rounded-[4px] shrink-0 w-[856px]" data-node-id="I1151:134;1144:71024" data-name="Product image preview">
                <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[4px] size-full" src={imgImageArea} />
              </div>
            </div>
            <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[888px]" data-node-id="I1151:134;1144:71025" data-name="Preview toolbar">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="I1151:134;1144:71026">
                편집 미리보기
              </p>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[96px]" data-node-id="I1151:134;1144:71027" data-name="Action / 원본 보기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:134;1144:71027;215:1232">
                  원본 보기
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[600px] items-start overflow-clip relative shrink-0 w-[352px]" data-node-id="I1151:134;1144:71033" data-name="Editor controls">
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-24,24px)] h-[44px] items-start overflow-clip relative shrink-0 w-[352px]" data-node-id="I1151:134;1144:71034" data-name="Editor mode tabs">
              <div className="border-[var(--ax-button-bg-default,#461c18)] border-b-2 border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[76px]" data-node-id="I1151:134;1144:71035" data-name="Action / 보정">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:134;1144:71035;215:1397">
                  보정
                </p>
              </div>
              <button className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[76px]" data-node-id="I1151:134;1144:71039" data-name="Action / 필터">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:134;1144:71039;215:1397">
                  필터
                </p>
              </button>
              <button className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[76px]" data-node-id="I1151:134;1144:71043" data-name="Action / 자르기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:134;1144:71043;215:1397">
                  자르기
                </p>
              </button>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:134;1144:71047">
              빛과 색감
            </p>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-20,20px)] items-start overflow-clip relative shrink-0 w-[352px]" data-node-id="I1151:134;1144:71048" data-name="Adjustment group">
              <HfImageEditorAdjustment className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[64px] items-start relative shrink-0 w-[352px]" />
              <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[64px] items-start relative shrink-0 w-[352px]" data-node-id="I1151:134;1144:71057" data-name="Adjustment / 대비">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[28px] items-center overflow-clip relative shrink-0 w-[352px]" data-node-id="I1151:134;1144:71057;1144:71005" data-name="Label and value">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1151:134;1144:71057;1144:71006">
                    대비
                  </p>
                  <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[28px] items-center justify-center overflow-clip relative rounded-[4px] shrink-0 w-[44px]" data-node-id="I1151:134;1144:71057;1144:71007" data-name="Value field">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:134;1144:71057;1144:71008">
                      0
                    </p>
                  </div>
                </div>
                <div className="h-[28px] relative shrink-0 w-[352px]" data-node-id="I1151:134;1144:71057;1144:71009" data-name="Slider touch target">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSliderTouchTarget} />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[64px] items-start relative shrink-0 w-[352px]" data-node-id="I1151:134;1144:71065" data-name="Adjustment / 채도">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[28px] items-center overflow-clip relative shrink-0 w-[352px]" data-node-id="I1151:134;1144:71065;1144:71005" data-name="Label and value">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1151:134;1144:71065;1144:71006">
                    채도
                  </p>
                  <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[28px] items-center justify-center overflow-clip relative rounded-[4px] shrink-0 w-[44px]" data-node-id="I1151:134;1144:71065;1144:71007" data-name="Value field">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:134;1144:71065;1144:71008">
                      0
                    </p>
                  </div>
                </div>
                <div className="h-[28px] relative shrink-0 w-[352px]" data-node-id="I1151:134;1144:71065;1144:71009" data-name="Slider touch target">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSliderTouchTarget} />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[64px] items-start relative shrink-0 w-[352px]" data-node-id="I1151:134;1144:71073" data-name="Adjustment / 색온도">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[28px] items-center overflow-clip relative shrink-0 w-[352px]" data-node-id="I1151:134;1144:71073;1144:71005" data-name="Label and value">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1151:134;1144:71073;1144:71006">
                    색온도
                  </p>
                  <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[28px] items-center justify-center overflow-clip relative rounded-[4px] shrink-0 w-[44px]" data-node-id="I1151:134;1144:71073;1144:71007" data-name="Value field">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:134;1144:71073;1144:71008">
                      0
                    </p>
                  </div>
                </div>
                <div className="h-[28px] relative shrink-0 w-[352px]" data-node-id="I1151:134;1144:71073;1144:71009" data-name="Slider touch target">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSliderTouchTarget} />
                </div>
              </div>
            </div>
            <button className="border-[var(--ax-border-default,#e4e1de)] border-solid border-t content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[352px]" data-node-id="I1151:134;1144:71081" data-name="Action / 세부 보정 보기">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:134;1144:71081;215:1397">
                세부 보정 보기
              </p>
            </button>
          </div>
        </div>
        <div className="border-[var(--ax-border-default,#e4e1de)] border-solid border-t content-stretch flex gap-[var(--ax-space-12,12px)] h-[88px] items-center overflow-clip px-[var(--ax-space-32,32px)] relative shrink-0 w-[1328px] z-[1]" data-node-id="I1151:134;1144:71085" data-name="Editor footer">
          <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[80px]" data-node-id="I1151:134;1144:71086" data-name="Action / 초기화">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:134;1144:71086;215:1397">
              초기화
            </p>
          </div>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="I1151:134;1150:71592" data-name="Footer flexible space" />
          <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[88px]" data-node-id="I1151:134;1144:71091" data-name="Action / 취소">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:134;1144:71091;215:1232">
              취소
            </p>
          </button>
          <button className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[144px]" data-node-id="I1151:134;1144:71097" data-name="Action / 편집본 적용">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I1151:134;1144:71097;213:1242">
              편집본 적용
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}