const imgImageArea = "/assets/93fad590-5d16-4b25-bf4e-fa6a51f2414c.png";
const imgAxIconHome = "/assets/c6fb741a-d578-4905-88c8-6d63c93e841b.svg";
const imgAxIconFolderPlus = "/assets/570f6fc8-4a7c-44a7-a458-74bd139460da.svg";
const imgAxAvatarImageDefault = "/assets/96d4609d-b178-469b-91ed-5a7eba35e82f.svg";
const imgIcon = "/assets/b521eaee-26d3-4bd6-8589-509846e6fd9f.svg";
const imgIcon1 = "/assets/0460537f-ebc5-4e66-b75f-b59752ce8c40.svg";
const imgIcon2 = "/assets/df5e99eb-a173-4730-9cc8-69b475935912.svg";
const imgIcon3 = "/assets/803d29be-fdb6-4df1-b884-e94b5f0113d6.svg";
const imgIcon4 = "/assets/036586bb-42d5-4f26-83ed-0011a0d5484f.svg";
const imgGroup = "/assets/ae324b93-94f5-47b7-87d6-cdbf17a69425.svg";
const imgGroup1 = "/assets/3ceb9a29-9f31-44e0-b600-827dade868ec.svg";
const imgIcon5 = "/assets/e1433953-28af-464d-a5c2-c57c488867ce.svg";
const imgIcon6 = "/assets/1b274848-67e3-410b-b41d-397df8c11a81.svg";

type AxHfField258SingleLineProps = {
  className?: string;
  hint?: string;
  label?: string;
  showHint?: boolean;
  value?: string;
};

function AxHfField258SingleLine({ className, hint = "입력 안내", label = "항목 이름", showHint = true, value = "내용을 입력하세요." }: AxHfField258SingleLineProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[258px]"} data-node-id="399:24635" data-name="AX / HF / Field / 258 / Single line">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[258px]" data-node-id="399:24636">
        {label}
      </p>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[258px]" data-node-id="399:24637" data-name="Input">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[226px]" data-node-id="399:24638">
          {value}
        </p>
      </div>
      {showHint && (
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[258px]" data-node-id="399:24639">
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
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--ax-radius-12,12px)] size-full" src={imgImageArea} />
      </div>
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="372:24713">
        {caption}
      </p>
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

export default function Prd10E() {
  return (
    <div
      className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full"
      data-node-id="179:35627"
      data-annotations="AX Studio 운영 검수 · 2026.12.07
----------------------------

  

### AX-17 · P2 · 구현 수정 기준

제품 수정의 취소·저장 버튼이 본문과 고정 바에 중복됨

  

기준: 같은 저장 행동의 주된 위치와 상태가 일관돼야 한다.

  

수정: 저장·취소를 공통 고정 행동 영역으로 통합하거나 중복 노출의 필요와 키보드 순서를 정리한다.

  

완료 확인: 동일 행동이 반복되어 탭 순서와 주 행동을 혼동시키지 않는다.

  

재현 경로
-----

  

****AX-17 재현**** · /products/{id}/edit

제품 정보 → 제품 정보 수정 → 본문 끝과 하단 고정 바 확인."
      data-name="PRD-10E / 제품 정보 수정"
    >
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="185:21091" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:21091;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I185:21091;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I185:21091;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I185:21091;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I185:21091;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I185:21091;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I185:21091;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I185:21091;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I185:21091;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21091;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I185:21091;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I185:21091;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="185:21100" data-name="Navigation / products">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I185:21100;182:14965" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I185:21100;182:14966">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I185:21100;182:14967">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I185:21100;182:14968">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I185:21100;182:14969" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21100;182:14970" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21100;182:14970;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21100;1372:30" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21100;1372:30;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21100;1372:30;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21100;182:14975" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21100;182:14975;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21100;182:14975;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21100;182:14980" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21100;182:14980;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21100;182:14980;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21100;182:14985" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21100;182:14985;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21100;182:14985;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21100;182:14990" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21100;182:14990;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21100;182:14990;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21100;182:14995" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I185:21100;182:14995;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I185:21100;182:14995;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I185:21100;182:14995;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21100;182:14995;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I185:21100;182:15000" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21100;182:15001" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21100;182:15001;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21100;182:15001;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21100;182:15006" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21100;182:15006;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21100;182:15006;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="179:35630" data-name="Workspace">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[1.5] not-italic overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[1080px]" data-node-id="179:35631" data-name="Local screen heading">
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="179:35632">
            칠보 컬러 팔찌 · 제품 정보 수정
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="179:35633">
            설명·사진·가격을 수정합니다. 재고 수량은 개별 기록으로 관리합니다.
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="179:35634" data-name="Content viewport">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="179:35635" data-name="Scrollable content">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35695" data-name="Edit facts">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="179:35696">
                제품 기본 정보
              </p>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35697" data-name="Name and material">
                <AxHfField532SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="제품명(필수)" showHint={false} value="칠보 컬러 팔찌" />
                <AxHfField532SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="소재(필수)" showHint={false} value="칠보 장식 · 은 체인" />
              </div>
              <AxHfField1080Multiline className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="" label="제작 의도(필수)" showHint={false} value="일상의 옷차림에 작은 색을 더할 수 있는 칠보 팔찌를 만듭니다." />
              <AxHfField1080Multiline className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="작업 순서대로 적어주세요. 단계마다 줄을 바꿔도 좋아요." label="제작 과정(필수)" value="도안 제작 → 칠보 채색·소성 → 체인 조립 → 검수·포장" />
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35702" data-name="Images">
                <AxHfProductPhotoTile className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" />
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35704" data-name="Action / 사진 추가·순서 변경">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35704;215:1232">
                    사진 추가·순서 변경
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35705" data-name="Edit prices">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="179:35706">
                기본 가격과 옵션별 적용
              </p>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35707" data-name="Base prices">
                <AxHfField532SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="기본 제작원가" showHint={false} value="12,000원" />
                <AxHfField532SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="기본 판매가" showHint={false} value="30,000원" />
              </div>
              <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="179:35710">
                <p className="leading-[1.5] mb-0">기본 금액 적용: 레드/S · 블루/S / 개별 금액: 레드/M · 블루/M 35,000원</p>
                <p className="leading-[1.5]">기본 가격을 바꾸면 기본 금액 적용 옵션만 변경됩니다. 기존 판매 금액은 유지됩니다.</p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35711" data-name="Price basis">
                <button className="bg-[var(--ax-button-bg-selected,#f3f3f3)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35712" data-name="AX / BUTTON / FILTER">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I179:35712;215:1695">
                    실제 기록
                  </p>
                </button>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35713" data-name="AX / BUTTON / FILTER">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35713;215:1655">
                    예상 가격
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35714" data-name="Edit inventory guard">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="179:35715">
                수량 정보 · 읽기 전용
              </p>
              <div className="[word-break:break-word] content-stretch flex gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35716" data-name="Read-only inventory">
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[100px] min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)]" data-node-id="405:24203" data-name="Metric / 제작 수량">
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24203;405:23978">
                    제작 수량
                  </p>
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] whitespace-nowrap" data-node-id="I405:24203;405:23979">
                    100개
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24203;405:23980">
                    기록으로 관리
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[100px] min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)]" data-node-id="405:24207" data-name="Metric / 누적 판매량">
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24207;405:23978">
                    누적 판매량
                  </p>
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] whitespace-nowrap" data-node-id="I405:24207;405:23979">
                    20개
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24207;405:23980">
                    판매 기록으로 관리
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-[100px] min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)]" data-node-id="405:24211" data-name="Metric / 현재 재고">
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24211;405:23978">
                    현재 재고
                  </p>
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] whitespace-nowrap" data-node-id="I405:24211;405:23979">
                    80개
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[299.33px]" data-node-id="I405:24211;405:23980">
                    재고 조정으로 관리
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="179:35720">
                제작·판매·재고 수량을 변경하려면 제품 상세의 기록 버튼을 이용하세요.
              </p>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35721" data-name="Edit replenishment thresholds">
                <AxHfField258SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="레드 / S · 보충 기준" showHint={false} value="5개" />
                <AxHfField258SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="레드 / M · 보충 기준" showHint={false} value="5개" />
                <AxHfField258SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="블루 / S · 보충 기준" showHint={false} value="5개" />
                <AxHfField258SingleLine className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="블루 / M · 보충 기준" showHint={false} value="5개" />
              </div>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative shrink-0 w-full" data-node-id="179:35726" data-name="Edit source notice">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35727">
                연결된 문서는 현재 내용을 유지합니다. 제품 정보 변경을 확인한 뒤 문서에서 반영할 수 있습니다.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-solid border-t content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35731" data-name="Pinned footer">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center min-h-[88px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-16,16px)] relative shrink-0 w-[1080px]" data-node-id="179:35732" data-name="Sticky action bar">
            <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] items-center justify-end min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="179:35737" data-name="Pinned edit controls">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="179:35738">
                기존 제품 정보를 수정합니다. 수량 이력은 유지됩니다.
              </p>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35739" data-name="Action / 취소">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35739;215:1397">
                  취소
                </p>
              </div>
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35740" data-name="Action / 변경 사항 저장">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:35740;213:1242">
                  변경 사항 저장
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}