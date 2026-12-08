const imgProductPhotoSquarePreview = "/assets/dfae63fb-6752-4f28-91ab-cd74d45b4cb3.png";
const imgAxIconHome = "/assets/1a5cf67d-17be-4d77-87cb-d9e0576e65d3.svg";
const imgAxIconFolderPlus = "/assets/801a6dc4-7955-45ed-8305-6b7b888f781e.svg";
const imgAxAvatarImageDefault = "/assets/9dc68e4f-327a-4ef8-903f-b999fc94810c.svg";
const imgIcon = "/assets/86649660-0186-47ce-a734-24a1550803d4.svg";
const imgIcon1 = "/assets/fe57cd4f-ae0a-4d35-b5b2-ad746802a097.svg";
const imgIcon2 = "/assets/1960f94e-3371-4c4a-b5c1-39a6a244a27b.svg";
const imgIcon3 = "/assets/da8115e7-a465-492d-8c17-7f088b300a38.svg";
const imgIcon4 = "/assets/d7e89ad1-6a78-4f6c-bb61-e2f774d2fc80.svg";
const imgGroup = "/assets/3e26d934-ebea-4f86-87fa-115a4d96d60f.svg";
const imgGroup1 = "/assets/27bc7b92-ba4c-4138-9790-4f240b978656.svg";
const imgIcon5 = "/assets/f8df056e-2a1e-4e03-8b90-ca033f54e5c6.svg";
const imgIcon6 = "/assets/ca54a7d3-1c47-48e6-a2ba-a445d67fff67.svg";
const imgLeadingIcon = "/assets/6e38bc31-8453-4278-b822-75cfc92a8fc6.svg";
const imgAxIconX = "/assets/215d413b-574b-47e8-b5eb-650386a5863b.svg";
const imgLeadingIcon1 = "/assets/43c00903-f2e6-4769-a93b-f6bc8cad4d05.svg";

type AxHfSnsPostPreviewProps = {
  className?: string;
  caption?: string;
};

function AxHfSnsPostPreview({ className, caption = "오늘의 옷차림에 작은 색 하나를 더해보세요.\n직접 색을 입힌 칠보 장식과 은 체인으로 만든 컬러 팔찌를 소개합니다." }: AxHfSnsPostPreviewProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip relative rounded-[var(--ax-radius-12,12px)] w-[336px]"} data-node-id="471:47388" data-name="AX / HF / SNS post preview">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip pt-[var(--ax-space-16,16px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="471:47389" data-name="Preview title">
        <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="471:47390">
          게시물 미리보기
        </p>
        <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="471:47391">
          이미지 게시물 · 게시 전 확인
        </p>
      </div>
      <div className="relative shrink-0 size-[336px]" data-node-id="471:47392" data-name="Product photo / square preview">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProductPhotoSquarePreview} />
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-12,12px)] items-start not-italic overflow-clip pb-[var(--ax-space-16,16px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="471:47393" data-name="Preview content">
        <p className="leading-[1.5] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="471:47394">
          온결 공방
        </p>
        <div className="leading-[0] relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="471:47395">
          {caption ? (
            <p className="leading-[1.5] mb-0">{caption}</p>
          ) : (
            <>
              <p className="leading-[1.5] mb-0">오늘의 옷차림에 작은 색 하나를 더해보세요.</p>
              <p className="leading-[1.5]">직접 색을 입힌 칠보 장식과 은 체인으로 만든 컬러 팔찌를 소개합니다.</p>
            </>
          )}
        </div>
        <p className="leading-[1.5] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="471:47396">
          #온결공방 #칠보팔찌 #핸드메이드
        </p>
        <p className="leading-[1.5] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="471:47397">
          실제 채널에서는 이미지와 글이 다르게 표시될 수 있어요.
        </p>
        <div className="bg-[var(--ax-bg-subtle,#fafafa)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip p-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 text-[17px] w-full" data-node-id="471:47398" data-name="Writing context">
          <p className="leading-[1.5] relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="471:47399">
            작성 조건
          </p>
          <div className="leading-[0] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="471:47400">
            <p className="leading-[1.5] mb-0">제품 소개 · 브랜드 말투</p>
            <p className="leading-[1.5]">보통 길이</p>
          </div>
          <p className="leading-[1.5] relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="471:47401">
            저장한 뒤 게시할 날짜를 정할 수 있어요.
          </p>
        </div>
        <p className="leading-[1.5] relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="471:47402">
          작성 중 → 확인하고 저장 → 게시 준비
        </p>
      </div>
    </div>
  );
}

type AxHfField1080SingleLineProps = {
  className?: string;
  hint?: string;
  label?: string;
  showHint?: boolean;
  value?: string;
};

function AxHfField1080SingleLine({ className, hint = "입력 안내", label = "항목 이름", showHint = true, value = "내용을 입력하세요." }: AxHfField1080SingleLineProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[1080px]"} data-node-id="399:24555" data-name="AX / HF / Field / 1080 / Single line">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[1080px]" data-node-id="399:24556">
        {label}
      </p>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[1080px]" data-node-id="399:24557" data-name="Input">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[1048px]" data-node-id="399:24558">
          {value}
        </p>
      </div>
      {showHint && (
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[1080px]" data-node-id="399:24559">
          {hint}
        </p>
      )}
    </div>
  );
}

type AxHfField1080MultilineProps = {
  className?: string;
  hint?: string;
  label?: string;
  showHint?: boolean;
  value?: string;
};

function AxHfField1080Multiline({ className, hint = "입력 안내", label = "항목 이름", showHint = true, value = "내용을 입력하세요." }: AxHfField1080MultilineProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[1080px]"} data-node-id="398:24560" data-name="AX / HF / Field / 1080 / Multiline">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[1080px]" data-node-id="398:24561">
        {label}
      </p>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[104px] overflow-clip p-[16px] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[1080px]" data-node-id="398:24562" data-name="Input">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[1048px]" data-node-id="398:24563">
          {value}
        </p>
      </div>
      {showHint && (
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[1080px]" data-node-id="398:24564">
          {hint}
        </p>
      )}
    </div>
  );
}

type AxHfField532SingleLineProps = {
  className?: string;
  hint?: string;
  label?: string;
  showHint?: boolean;
  value?: string;
};

function AxHfField532SingleLine({ className, hint = "입력 안내", label = "항목 이름", showHint = true, value = "내용을 입력하세요." }: AxHfField532SingleLineProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[532px]"} data-node-id="399:24595" data-name="AX / HF / Field / 532 / Single line">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[532px]" data-node-id="399:24596">
        {label}
      </p>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[532px]" data-node-id="399:24597" data-name="Input">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[500px]" data-node-id="399:24598">
          {value}
        </p>
      </div>
      {showHint && (
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[532px]" data-node-id="399:24599">
          {hint}
        </p>
      )}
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
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--ax-radius-12,12px)] size-full" src={imgProductPhotoSquarePreview} />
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
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgProductPhotoSquarePreview} />
        </div>
      )}
      {selected && <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="1391:76323" data-name="Selected brand outline" />}
    </div>
  );
}

export default function Ai19Sns() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] relative size-full" data-node-id="179:22692" data-name="AI-19 / SNS 게시할 일 연결">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] h-[1080px] items-start left-0 overflow-clip p-[var(--ax-space-0,0px)] top-0 w-[1920px]" data-node-id="179:22693" data-name="Origin screen / postingConfirm">
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="179:22694" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22694;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I179:22694;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I179:22694;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I179:22694;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I179:22694;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I179:22694;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I179:22694;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I179:22694;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I179:22694;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="371:26201" data-name="Navigation / chat">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I371:26201;182:15153" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I371:26201;182:15154">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I371:26201;182:15155">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I371:26201;182:15156">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I371:26201;182:15157" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26201;182:15158" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26201;182:15158;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26201;1372:50" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26201;1372:50;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26201;1372:50;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26201;182:15163" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26201;182:15163;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26201;182:15163;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26201;182:15168" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26201;182:15168;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26201;182:15168;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26201;182:15173" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26201;182:15173;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26201;182:15173;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26201;182:15178" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26201;182:15178;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26201;182:15178;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26201;182:15183" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I371:26201;182:15183;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I371:26201;182:15183;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I371:26201;182:15183;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26201;182:15183;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I371:26201;182:15188" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26201;182:15189" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26201;182:15189;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26201;182:15189;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26201;182:15194" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26201;182:15194;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26201;182:15194;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="179:22696" data-name="Workspace">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22697" data-name="Form heading">
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22698" data-name="Title and back">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[32px] text-[color:var(--ax-text-primary,#222)]" data-node-id="179:22699">
                칠보 팔찌 소개
              </p>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22700" data-name="Action / 대화로 돌아가기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22700;215:1232">
                  대화로 돌아가기
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-24,24px)] items-start min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="179:22702" data-name="Form viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip pb-[var(--ax-space-32,32px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="179:22703" data-name="Form content">
              <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="179:22704" data-name="Form and supporting information">
                <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22705" data-name="Form">
                  <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22708" data-name="Section / 게시 이미지 · 필수">
                    <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22709" data-name="Field label row">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] h-full leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]">게시 이미지(필수)</p>
                      <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22716" data-name="Action / 이미지 선택">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:22716;215:1232">
                          사진 추가·선택
                        </p>
                      </button>
                    </div>
                    <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22712" data-name="SNS images">
                      <AxHfProductPhotoTile caption="대표 컷" className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" />
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" data-node-id="372:24762" data-name="Image / 게시 이미지 02">
                        <div className="h-[248px] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I372:24762;372:24712" data-name="Image area">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[var(--ax-radius-12,12px)]">
                            <img alt="" className="absolute h-[398.07%] left-[-40.01%] max-w-none top-[-162.86%] w-[185.57%]" src={imgProductPhotoSquarePreview} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I372:24762;372:24713">
                          디테일 컷
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22715" data-name="Image order actions">
                      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22719" data-name="Action / 제외">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22719;215:1232">
                          제외
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22720" data-name="Internal notes">
                      <AxHfField532SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="대표 컷 작업 메모 · 비공개" showHint={false} value="대표 컷" />
                      <AxHfField532SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="디테일 컷 작업 메모 · 비공개" showHint={false} value="디테일 컷" />
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:22723">
                      작업 메모는 비공개예요. 캡션 복사와 이미지 다운로드에 포함되지 않아요.
                    </p>
                  </div>
                  <AxHfField1080Multiline
                    className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full"
                    hint=""
                    label="게시 캡션 · 공개"
                    showHint={false}
                    value="오늘의 옷차림에 작은 색 하나를 더해보세요.
직접 색을 입힌 칠보 장식과 은 체인으로 만든 컬러 팔찌를 소개합니다."
                  />
                  <AxHfField1080SingleLine className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="" label="해시태그" showHint={false} value="#온결공방 #칠보팔찌 #핸드메이드" />
                </div>
              </div>
            </div>
            <AxHfSnsPostPreview className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[336px]" />
          </div>
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] h-[88px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22732" data-name="Form footer">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="179:22733">
              사진·문구·가격·날짜를 확인한 뒤 저장해주세요.
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22731" data-name="Action / 본문·해시태그 복사">
              <div className="relative shrink-0 size-[20px]" data-node-id="I179:22731;215:1228" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22731;215:1232">
                본문·해시태그 복사
              </p>
            </div>
            <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22734" data-name="Action / 문서에 저장">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:22734;213:1242">
                확인하고 저장
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-inverse,rgba(0,0,0,0.4))] h-[var(--wf-canvas-height,1080px)] left-0 top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="179:22736" data-name="Dialog dim / shared" />
      <div className="absolute content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[600px] p-[var(--ax-space-32,32px)] rounded-[var(--ax-radius-8,8px)] top-[307px] w-[720px]" data-node-id="179:22737" data-name="Dialog panel / postingConfirm">
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid inset-0 rounded-[var(--ax-radius-8,8px)]" data-node-id="179:22738" data-name="Dialog surface / shared" />
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="956:162" data-name="Modal introduction">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22739" data-name="Dialog heading">
            <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] items-center min-h-[48px] min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="802:46489" data-name="Dialog header / shared">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="802:46490">
                게시할 날짜 정하기
              </p>
              <div className="content-stretch cursor-pointer flex items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[6px] shrink-0 size-[44px]" data-node-id="802:46491" data-name="Close control">
                <div className="relative shrink-0 size-[20px]" data-node-id="I802:46491;215:1588" data-name="AX / Icon / x">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
                </div>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:22743">
            연결 문서 · 칠보 컬러 팔찌 첫 소개글
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="802:46479" data-name="Field / 할 일 내용">
          <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="802:46480">
            할 일 내용
          </p>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="802:46481" data-name="Input">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="802:46482">
              SNS 소개글 직접 게시
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="802:46484" data-name="Field / 게시할 날짜">
          <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="802:46485">
            게시할 날짜
          </p>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="802:46486" data-name="Input">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="802:46487">
              2026.11.28
            </p>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="179:22746">
          작업 일정에 날짜를 추가해요. SNS에 자동 게시되지 않으며, 날짜는 나중에 바꿀 수 있어요.
        </p>
        <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] items-center justify-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22747" data-name="Posting confirm actions">
          <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22748" data-name="Action / 취소">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22748;215:1397">
              취소
            </p>
          </div>
          <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22749" data-name="Action / 게시할 일 연결">
            <div className="relative shrink-0 size-[20px]" data-node-id="I179:22749;213:1238" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:22749;213:1242">
              일정에 추가
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}