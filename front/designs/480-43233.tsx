const imgAxIconHome = "/assets/a876c9f4-5e9a-4fad-93c1-b02295473428.svg";
const imgAxIconFolderPlus = "/assets/a18d4265-145f-4cea-923c-e618fd889c58.svg";
const imgUploadedBrandImage = "/assets/a395b3c9-84a1-4565-b7e2-af1b84b6fbcf.png";
const imgIcon = "/assets/cdb2aa06-48fe-43d7-94f2-9c20c0744cdc.svg";
const imgIcon1 = "/assets/3292d1a7-05da-4844-a632-16ace17060e1.svg";
const imgIcon2 = "/assets/74b206e4-b1e9-4af3-bc0c-bf097351aeb4.svg";
const imgIcon3 = "/assets/21ef7b1f-11ed-4a2f-a73e-03577ebd672f.svg";
const imgIcon4 = "/assets/1023a89b-e8b9-46f7-8864-6b60c7e6a5f6.svg";
const imgGroup = "/assets/222f2a97-0b5b-40b1-bdda-79471a287d2b.svg";
const imgGroup1 = "/assets/5ab472b5-7973-4d0f-86af-c0f39379bef3.svg";
const imgIcon5 = "/assets/83862f3f-44e5-494e-b598-084ff91ece24.svg";
const imgIcon6 = "/assets/c452f65b-3dc6-4344-8a10-c9fc0cc99b8d.svg";
const imgAxAvatarImageDefault = "/assets/5586d860-065b-4f48-847e-19bd45fdce86.svg";

type AxHfButtonPrimaryProps = {
  className?: string;
  label?: string;
};

function AxHfButtonPrimary({ className, label = "작업 시작" }: AxHfButtonPrimaryProps) {
  return (
    <div className={className || "bg-[var(--ax-button-fg-accent,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)]"} data-node-id="182:14911" data-name="AX / HF / Button / PRIMARY">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="182:14912">
        {label}
      </p>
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

type AxHfBrandAssetEmptyProps = {
  className?: string;
  caption?: string;
  hint?: string;
};

function AxHfBrandAssetEmpty({ className, caption = "로고 추가", hint = "브랜드를 대표하는 로고 파일을 선택해요.\n로고가 없어도 시작할 수 있어요." }: AxHfBrandAssetEmptyProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-dashed content-stretch flex flex-col gap-[var(--ax-space-12,12px)] h-[200px] items-center justify-center p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] w-[532px]"} data-node-id="471:49463" data-name="AX / HF / Brand asset empty">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="471:49464">
        {caption}
      </p>
      <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] text-center w-[min-content]" data-node-id="471:49465">
        {hint ? (
          <p className="leading-[1.5] mb-0">{hint}</p>
        ) : (
          <>
            <p className="leading-[1.5] mb-0">브랜드를 대표하는 로고 파일을 선택해요.</p>
            <p className="leading-[1.5]">로고가 없어도 시작할 수 있어요.</p>
          </>
        )}
      </div>
      <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="파일 선택" />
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

export default function GlBrandImageReady() {
  return (
    <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center justify-center p-[var(--ax-space-0,0px)] relative size-full" data-node-id="480:43233" data-name="GL / BRAND IMAGE READY">
      <div className="absolute h-[1080px] left-0 overflow-clip top-0 w-[1920px]" data-node-id="1158:82012" data-name="Origin context / full screen">
        <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[1080px] items-start left-0 overflow-clip top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="I1158:82012;1158:79727" data-name="Source viewport context">
          <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="I1158:82012;1158:79728" data-name="Brand rail">
            <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82012;1158:79728;182:15294">
              AX
            </p>
            <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1158:82012;1158:79728;1123:1449" data-name="Workspace home / 44px hit area">
              <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
            <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1158:82012;1158:79728;1391:76324" data-name="Brand list">
              <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
              <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I1158:82012;1158:79728;1391:76329" data-name="Add brand / 44px hit area">
                <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
              </a>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="I1158:82012;1158:79729" data-name="Navigation / brand">
            <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1158:82012;1158:79729;182:14918" data-name="Context">
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1158:82012;1158:79729;182:14919">
                브랜드 선택·변경
              </p>
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1158:82012;1158:79729;182:14920">
                온결 공방
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1158:82012;1158:79729;182:14921">
                브랜드 전체
              </p>
            </a>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1158:82012;1158:79729;182:14922" data-name="Work menus">
              <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82012;1158:79729;182:14923" data-name="NAV / home">
                <AxIconHome className="relative shrink-0 size-[24px]" />
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82012;1158:79729;182:14923;182:14910">
                  홈
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82012;1158:79729;1372:23" data-name="NAV / projects">
                <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82012;1158:79729;1372:23;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82012;1158:79729;1372:23;182:14910">
                  프로젝트
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82012;1158:79729;182:14928" data-name="NAV / products">
                <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82012;1158:79729;182:14928;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82012;1158:79729;182:14928;182:14910">
                  제품 관리
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82012;1158:79729;182:14933" data-name="NAV / docs">
                <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82012;1158:79729;182:14933;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82012;1158:79729;182:14933;182:14910">
                  문서 관리
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82012;1158:79729;182:14938" data-name="NAV / schedule">
                <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82012;1158:79729;182:14938;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82012;1158:79729;182:14938;182:14910">
                  일정 관리
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82012;1158:79729;182:14943" data-name="NAV / accounting">
                <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82012;1158:79729;182:14943;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82012;1158:79729;182:14943;182:14910">
                  정산 관리
                </p>
              </a>
              <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82012;1158:79729;182:14948" data-name="NAV / chat">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1158:82012;1158:79729;182:14948;182:14907" data-name="Icon">
                  <div className="absolute contents inset-0" data-node-id="I1158:82012;1158:79729;182:14948;182:14907;44:12" data-name="Clip path group">
                    <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1158:82012;1158:79729;182:14948;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                      <div className="absolute inset-[-5%]">
                        <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82012;1158:79729;182:14948;182:14910">
                  AI 어시
                </p>
              </a>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1158:82012;1158:79729;182:14953" data-name="Common services">
              <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82012;1158:79729;182:14954" data-name="NAV / notifications">
                <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82012;1158:79729;182:14954;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82012;1158:79729;182:14954;182:14910">
                  알림함
                </p>
              </button>
              <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82012;1158:79729;182:14959" data-name="NAV / settings">
                <div className="relative shrink-0 size-[24px]" data-node-id="I1158:82012;1158:79729;182:14959;182:14907" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:82012;1158:79729;182:14959;182:14910">
                  설정
                </p>
              </button>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="I1158:82012;1158:79730" data-name="Workspace">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[1.5] not-italic overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[1080px]" data-node-id="I1158:82012;1158:79731" data-name="Local screen heading">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="I1158:82012;1158:79732">
                브랜드의 이야기와 표현 기준을 더해요
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1158:82012;1158:79733">
                모두 선택 항목이에요. 아는 내용만 적고, 필요한 그룹부터 나중에 보완할 수 있어요.
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="I1158:82012;1158:79734" data-name="Content viewport">
              <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="I1158:82012;1158:79735" data-name="Scrollable content">
                <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82012;1158:79736" data-name="Form and supporting information">
                  <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82012;1158:79737" data-name="Form">
                    <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82012;1158:79738" data-name="Section / 고객과 제작 가치">
                      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1158:82012;1158:79739">
                        작업 이야기와 고객
                      </p>
                      <AxHfField1080SingleLine className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="" label="주요 고객" showHint={false} value="일상에서 자신의 취향을 표현하는 장신구를 찾는 사람" />
                      <AxHfField1080Multiline className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="작업을 시작한 계기, 재료·제작 방식, 중요하게 생각하는 점을 적어주세요." label="작업 이야기·제작 가치" value="직접 색을 입히고 구워낸 칠보 장식으로 오래 쓸 물건을 만듭니다." />
                    </div>
                    <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82012;1158:79742" data-name="Section / 말투와 표현">
                      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1158:82012;1158:79743">
                        말투와 표현 기준
                      </p>
                      <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82012;1158:79744" data-name="Tone choices">
                        <button className="bg-[var(--ax-button-bg-selected,#f3f3f3)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1158:82012;1158:79745" data-name="Choice / 담백한">
                          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1158:82012;1158:79745;215:1695">
                            담백한
                          </p>
                        </button>
                        <button className="bg-[var(--ax-button-bg-selected,#f3f3f3)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1158:82012;1158:79746" data-name="Choice / 따뜻한">
                          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1158:82012;1158:79746;215:1695">
                            따뜻한
                          </p>
                        </button>
                        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1158:82012;1158:79747" data-name="Choice / 전문적인">
                          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82012;1158:79747;215:1655">
                            전문적인
                          </p>
                        </div>
                        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1158:82012;1158:79748" data-name="Choice / 경쾌한">
                          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82012;1158:79748;215:1655">
                            경쾌한
                          </p>
                        </div>
                      </div>
                      <AxHfField1080Multiline className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="브랜드답다고 느끼는 문장을 적어주세요." label="표현 예시" value="오늘의 옷차림에 작은 색 하나를 더해보세요." />
                      <AxHfField1080SingleLine className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="" label="피할 표현" showHint={false} value="과장된 최상급 표현" />
                    </div>
                    <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82012;1158:79751" data-name="Section / 시각 자료">
                      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1158:82012;1158:79752">
                        로고·이미지·브랜드 색
                      </p>
                      <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82012;1158:79753" data-name="Logo and references">
                        <AxHfBrandAssetEmpty className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-dashed content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-12,12px)] h-[200px] items-center justify-center min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)]" />
                        <AxHfBrandAssetEmpty
                          caption="참고 이미지 추가"
                          className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-dashed content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-12,12px)] h-[200px] items-center justify-center min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)]"
                          hint="작업의 분위기·재료·제작 모습을 모아요.
원본 사진은 그대로 보관해요."
                        />
                      </div>
                      <AxHfField1080SingleLine className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="문서 표지 등에 활용할 컬러를 추가할 수 있어요." label="대표 컬러" value="색상 코드 입력" />
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I1158:82012;1158:79757">
                        로고·사진은 원본을 유지해요. 브랜드 자산으로 저장해 다른 프로젝트와 문서에서 다시 사용할 수 있어요.
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82012;1158:79758" data-name="Section / 운영 정보">
                      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1158:82012;1158:79759">
                        외부 채널과 문의
                      </p>
                      <AxHfField1080SingleLine className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="" label="SNS 주소" showHint={false} value="SNS 주소 입력" />
                      <AxHfField1080SingleLine className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="" label="웹사이트" showHint={false} value="웹사이트 주소 입력" />
                      <AxHfField1080SingleLine className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" hint="" label="문의 연락처" showHint={false} value="문의용 이메일 또는 연락처 입력" />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82012;1158:79763" data-name="Support">
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1158:82012;1158:79764" data-name="Brand summary">
                      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I1158:82012;1158:79765">
                        온결 공방
                      </p>
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I1158:82012;1158:79766">
                        장신구 · 기본 정보 입력 완료
                      </p>
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I1158:82012;1158:79767">
                        기본 소개·작업 이야기·말투·시각 자산을 브랜드 공통 정보로 저장해요.
                      </p>
                      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1158:82012;1158:79768" data-name="Action / 기본 정보 보기">
                        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82012;1158:79768;215:1232">
                          기본 정보 보기
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] border-[var(--ax-border-subtle,#e4e1de)] border-solid border-t content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1158:82012;1158:79769" data-name="Pinned footer">
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center min-h-[88px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-16,16px)] relative shrink-0 w-[1080px]" data-node-id="I1158:82012;1158:79770" data-name="Sticky action bar">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1158:82012;1158:79771">
                  선택 정보는 비워도 저장할 수 있어요. 기존 문서에는 확인 후 적용해요.
                </p>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1158:82012;1158:79772" data-name="Action / 나중에 입력">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:82012;1158:79772;215:1397">
                    나중에 입력
                  </p>
                </div>
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1158:82012;1158:79773" data-name="Action / 저장">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1158:82012;1158:79773;213:1242">
                    저장
                  </p>
                </div>
              </div>
            </div>
          </div>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-[calc(50%-928px)] size-[44px]" data-node-id="I1158:82012;1123:1453" data-name="Profile / full-page bottom">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1158:82012;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1158:82012;1158:79776" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1158:82012;1158:79776;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1158:82012;1158:79776;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
      <button className="absolute bg-[rgba(0,0,0,0.4)] block cursor-pointer h-[1080px] left-0 top-0 w-[1920px]" data-node-id="480:43234" data-name="Dismiss backdrop" />
      <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip p-[var(--ax-space-32,32px)] relative rounded-[var(--ax-radius-16,16px)] shrink-0 w-[560px]" data-node-id="480:43235" data-name="Brand image selected dialog">
        <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="480:43236">
          선택한 브랜드 이미지를 확인하세요.
        </p>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-[496px]" data-node-id="1158:83622" data-name="Selected brand image preview">
          <div className="border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid h-[248px] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I1158:83622;372:24712" data-name="Image area">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--ax-radius-12,12px)] size-full" src={imgUploadedBrandImage} />
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:83622;372:24713">
            온결 공방 · 작업 이미지.jpg · 1개 선택됨
          </p>
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-0,0px)] items-start justify-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="480:43238" data-name="Actions">
          <AxHfButtonPrimary className="bg-[var(--ax-button-fg-accent,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="확인하고 돌아가기" />
        </div>
      </div>
    </div>
  );
}