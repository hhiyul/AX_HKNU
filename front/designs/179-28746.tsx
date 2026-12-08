const imgSliderTouchTarget = "/assets/0b105e87-ec42-4705-8421-e1c37259b860.svg";
const imgProductImagePreview = "/assets/da6a2269-9127-499b-8239-93a8016fcc74.png";
const imgIcon = "/assets/8a09c3d6-43b7-4d4e-b51b-d91e5d4224d2.svg";
const imgAxIconHome = "/assets/fb9aa653-17f2-4991-9b42-33cb02f50c20.svg";
const imgAxIconFolderPlus = "/assets/5800caba-136e-4c51-9486-d6e65bbb502f.svg";
const imgAxAvatarImageDefault = "/assets/8484ff35-f5c9-48b0-b1b1-d97e1f1b2b7d.svg";
const imgIcon1 = "/assets/71c18f86-f1b0-4e0d-9c9b-321910d254db.svg";
const imgIcon2 = "/assets/092ad52d-3cf9-4f52-8325-2866e982306b.svg";
const imgIcon3 = "/assets/aabe3383-f34d-4257-8667-4acaefb87a58.svg";
const imgIcon4 = "/assets/4dd9f0d1-c9f6-4eca-ae25-7727f902561e.svg";
const imgIcon5 = "/assets/a72ac7e7-49d8-44b4-aa53-c31f0e1378e7.svg";
const imgGroup = "/assets/b3879d09-fef5-449f-bf52-5452061a9ac0.svg";
const imgGroup1 = "/assets/2ae685e3-7028-4df9-bfa0-5d21fb287b95.svg";
const imgIcon6 = "/assets/8560120a-c376-447a-8243-115708bdf549.svg";
const imgIcon7 = "/assets/fa7bb628-a239-422a-8da6-41bd1d84b69d.svg";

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

type HfImageEditorProps = {
  className?: string;
  state?: "Adjust";
};

function HfImageEditor({ className, state = "Adjust" }: HfImageEditorProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col h-[824px] isolate items-start relative rounded-[12px] w-[1328px]"} data-node-id="1144:71013">
      <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[88px] isolate items-center px-[var(--ax-space-32,32px)] relative shrink-0 w-[1328px] z-[3]" data-node-id="1144:71014" data-name="Editor header">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] isolate items-start min-w-px relative z-[2]" data-node-id="1144:71015" data-name="Editor identity">
          <div className="content-stretch flex gap-[8px] isolate items-center relative shrink-0 w-[110px] z-[2]" data-node-id="1150:71587" data-name="이미지 편집 / contextual help">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap z-[2]" data-node-id="1144:71016">
              이미지 편집
            </p>
            <div className="relative shrink-0 size-[24px] z-[1]" data-node-id="1150:71588" data-name="편집본 적용 / 도움말">
              <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex items-center justify-center left-[2px] overflow-clip rounded-[10px] size-[20px] top-[2px]" data-node-id="I1150:71588;1150:71535" data-name="Question control">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1150:71588;1150:71536">
                  ?
                </p>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap z-[1]" data-node-id="1144:71017">
            대표 이미지 · 칠보 컬러 팔찌
          </p>
        </div>
        <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[44px] z-[1]" data-node-id="1144:71018" data-name="Close editor">
          <div className="relative shrink-0 size-[20px]" data-node-id="I1144:71018;215:1588" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
          </div>
        </button>
      </div>
      <div className="content-stretch flex gap-[var(--ax-space-24,24px)] h-[648px] items-start overflow-clip px-[var(--ax-space-32,32px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[1328px] z-[2]" data-node-id="1144:71021" data-name="Editor workspace">
        <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[600px] items-start overflow-clip relative shrink-0 w-[888px]" data-node-id="1144:71022" data-name="Image preview">
          <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[552px] items-center justify-center overflow-clip relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[888px]" data-node-id="1144:71023" data-name="Photo stage">
            <div className="h-[520px] relative rounded-[4px] shrink-0 w-[856px]" data-node-id="1144:71024" data-name="Product image preview">
              <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[4px] size-full" src={imgProductImagePreview} />
            </div>
          </div>
          <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[888px]" data-node-id="1144:71025" data-name="Preview toolbar">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-secondary,#484848)]" data-node-id="1144:71026">
              편집 미리보기
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[96px]" data-node-id="1144:71027" data-name="Action / 원본 보기">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1144:71027;215:1232">
                원본 보기
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[600px] items-start overflow-clip relative shrink-0 w-[352px]" data-node-id="1144:71033" data-name="Editor controls">
          <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-24,24px)] h-[44px] items-start overflow-clip relative shrink-0 w-[352px]" data-node-id="1144:71034" data-name="Editor mode tabs">
            <div className="border-[var(--ax-button-bg-default,#461c18)] border-b-2 border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[76px]" data-node-id="1144:71035" data-name="Action / 보정">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1144:71035;215:1397">
                보정
              </p>
            </div>
            <button className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[76px]" data-node-id="1144:71039" data-name="Action / 필터">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1144:71039;215:1397">
                필터
              </p>
            </button>
            <button className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[76px]" data-node-id="1144:71043" data-name="Action / 자르기">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1144:71043;215:1397">
                자르기
              </p>
            </button>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="1144:71047">
            빛과 색감
          </p>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-20,20px)] items-start overflow-clip relative shrink-0 w-[352px]" data-node-id="1144:71048" data-name="Adjustment group">
            <HfImageEditorAdjustment className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[64px] items-start relative shrink-0 w-[352px]" />
            <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[64px] items-start relative shrink-0 w-[352px]" data-node-id="1144:71057" data-name="Adjustment / 대비">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[28px] items-center overflow-clip relative shrink-0 w-[352px]" data-node-id="I1144:71057;1144:71005" data-name="Label and value">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1144:71057;1144:71006">
                  대비
                </p>
                <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[28px] items-center justify-center overflow-clip relative rounded-[4px] shrink-0 w-[44px]" data-node-id="I1144:71057;1144:71007" data-name="Value field">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1144:71057;1144:71008">
                    0
                  </p>
                </div>
              </div>
              <div className="h-[28px] relative shrink-0 w-[352px]" data-node-id="I1144:71057;1144:71009" data-name="Slider touch target">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSliderTouchTarget} />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[64px] items-start relative shrink-0 w-[352px]" data-node-id="1144:71065" data-name="Adjustment / 채도">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[28px] items-center overflow-clip relative shrink-0 w-[352px]" data-node-id="I1144:71065;1144:71005" data-name="Label and value">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1144:71065;1144:71006">
                  채도
                </p>
                <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[28px] items-center justify-center overflow-clip relative rounded-[4px] shrink-0 w-[44px]" data-node-id="I1144:71065;1144:71007" data-name="Value field">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1144:71065;1144:71008">
                    0
                  </p>
                </div>
              </div>
              <div className="h-[28px] relative shrink-0 w-[352px]" data-node-id="I1144:71065;1144:71009" data-name="Slider touch target">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSliderTouchTarget} />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[64px] items-start relative shrink-0 w-[352px]" data-node-id="1144:71073" data-name="Adjustment / 색온도">
              <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[28px] items-center overflow-clip relative shrink-0 w-[352px]" data-node-id="I1144:71073;1144:71005" data-name="Label and value">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1144:71073;1144:71006">
                  색온도
                </p>
                <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex h-[28px] items-center justify-center overflow-clip relative rounded-[4px] shrink-0 w-[44px]" data-node-id="I1144:71073;1144:71007" data-name="Value field">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1144:71073;1144:71008">
                    0
                  </p>
                </div>
              </div>
              <div className="h-[28px] relative shrink-0 w-[352px]" data-node-id="I1144:71073;1144:71009" data-name="Slider touch target">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSliderTouchTarget} />
              </div>
            </div>
          </div>
          <button className="border-[var(--ax-border-default,#e4e1de)] border-solid border-t content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[352px]" data-node-id="1144:71081" data-name="Action / 세부 보정 보기">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1144:71081;215:1397">
              세부 보정 보기
            </p>
          </button>
        </div>
      </div>
      <div className="border-[var(--ax-border-default,#e4e1de)] border-solid border-t content-stretch flex gap-[var(--ax-space-12,12px)] h-[88px] items-center overflow-clip px-[var(--ax-space-32,32px)] relative shrink-0 w-[1328px] z-[1]" data-node-id="1144:71085" data-name="Editor footer">
        <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[80px]" data-node-id="1144:71086" data-name="Action / 초기화">
          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1144:71086;215:1397">
            초기화
          </p>
        </div>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="1150:71592" data-name="Footer flexible space" />
        <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[88px]" data-node-id="1144:71091" data-name="Action / 취소">
          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1144:71091;215:1232">
            취소
          </p>
        </button>
        <button className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[144px]" data-node-id="1144:71097" data-name="Action / 편집본 적용">
          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I1144:71097;213:1242">
            편집본 적용
          </p>
        </button>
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
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--ax-radius-12,12px)] size-full" src={imgProductImagePreview} />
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
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgProductImagePreview} />
        </div>
      )}
      {selected && <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="1391:76323" data-name="Selected brand outline" />}
    </div>
  );
}

export default function Doc17() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] relative size-full" data-node-id="179:28746" data-name="DOC-17 / 문서 이미지 편집">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] h-[1080px] items-start left-0 overflow-clip p-[var(--ax-space-0,0px)] top-0 w-[1920px]" data-node-id="179:28747" data-name="Origin screen / imageEdit">
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="179:28748" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:28748;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I179:28748;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I179:28748;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I179:28748;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I179:28748;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I179:28748;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I179:28748;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I179:28748;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I179:28748;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-16,16px)] h-[1080px] items-start pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="179:28749" data-name="Navigation / docs">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I179:28749;182:15012" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I179:28749;182:15013">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I179:28749;182:15014">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I179:28749;182:15015">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I179:28749;182:15016" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:28749;182:15017" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28749;182:15017;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:28749;1372:35" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:28749;1372:35;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28749;1372:35;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:28749;182:15022" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:28749;182:15022;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28749;182:15022;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:28749;182:15027" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:28749;182:15027;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28749;182:15027;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:28749;182:15032" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:28749;182:15032;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28749;182:15032;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:28749;182:15037" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:28749;182:15037;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28749;182:15037;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:28749;182:15042" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I179:28749;182:15042;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I179:28749;182:15042;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I179:28749;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28749;182:15042;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I179:28749;182:15047" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:28749;182:15048" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:28749;182:15048;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28749;182:15048;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:28749;182:15053" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:28749;182:15053;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28749;182:15053;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1216px]" data-node-id="179:28750" data-name="Document column">
          <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip pb-[var(--ax-space-16,16px)] pl-[88px] pr-[var(--ax-space-32,32px)] pt-[32px] relative shrink-0 w-full" data-node-id="179:28751" data-name="Fixed document header">
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1096px]" data-node-id="179:28752" data-name="Title and actions">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="179:28753" data-name="Document identity">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="179:28754">
                  칠보 팔찌 펀딩 상세페이지
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="179:28755">
                  칠보 팔찌 컬렉션 · 펀딩 상세페이지
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:28756" data-name="Action / 문서 관리">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:28756;215:1232">
                  문서 관리
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:28757" data-name="Action / 참고 제품">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:28757;215:1232">
                  참고 제품
                </p>
              </div>
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:28758" data-name="Action / 검토하기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:28758;213:1242">
                  검토하기
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[1096px]" data-node-id="179:28759" data-name="Save state">
              <p className="flex-[1_0_0] min-w-px relative" data-node-id="179:28760">
                변경 내용 저장됨
              </p>
              <p className="relative shrink-0 text-right w-[120px]" data-node-id="179:28761">
                작성 완료 2/8
              </p>
            </div>
            <div className="bg-[var(--line\/divider,#ddd)] h-[4px] overflow-clip relative shrink-0 w-[1216px]" data-node-id="1116:13113" data-name="작성 완료 프로그레스">
              <div className="absolute bg-[var(--ax-button-bg-default,#461c18)] h-[4px] left-0 top-0 w-[274px]" data-node-id="I1116:13113;1116:963" data-name="Verified completion" />
            </div>
            <div className="border-[var(--line\/divider,#ddd)] border-b border-solid content-stretch cursor-pointer flex h-[44px] items-center p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:28762" data-name="Fixed document outline">
              <a className="border-[var(--ax-button-bg-default,#461c18)] border-b-2 border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="179:28763" data-name="Choice / F01 소개">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28763;215:1655">
                  1. 사진
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="179:28764" data-name="Choice / F02 특징">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28764;215:1655">
                  2. 제품 소개
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="179:28765" data-name="Choice / F03 배경">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28765;215:1655">
                  3. 특징·규격
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="179:28766" data-name="Choice / F04 리워드">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28766;215:1655">
                  4. 리워드 구성
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="179:28767" data-name="Choice / F05 예산">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28767;215:1655">
                  5. 만든 배경
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="179:28768" data-name="Choice / F06 제작·배송">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28768;215:1655">
                  6. 예산
                </p>
              </a>
              <a className="border-[var(--ax-border-default,#e4e1de)] border-b-2 border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="179:28769" data-name="Choice / F07 이미지">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I179:28769;215:1695">
                  7. 제작·배송
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="179:28770" data-name="Choice / F08 안내">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:28770;215:1655">
                  8. 안내
                </p>
              </a>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-h-px overflow-x-clip overflow-y-auto px-[88px] py-[var(--ax-space-0,0px)] relative w-full" data-node-id="179:28771" data-name="Document scroll viewport">
            <div className="content-stretch flex flex-col items-start px-[var(--ax-space-0,0px)] py-[24px] relative shrink-0 w-[1000px]" data-node-id="179:28772" data-name="Document step content">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[24px] items-start p-[24px] relative rounded-[8px] shrink-0 w-full" data-node-id="373:24819" data-name="Document section / F07">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[950px]" data-node-id="I373:24819;373:24610">
                  07 · 이미지·참고 자료
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I373:24819;373:24611">
                  사진을 추가하고, 선택한 사진의 설명과 표시 순서를 정리하세요.
                </p>
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I373:24819;373:24612" data-name="Images">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" data-node-id="I373:24819;373:24613" data-name="대표 이미지 / 선택됨">
                    <div className="border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid h-[248px] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I373:24819;373:24613;372:24712" data-name="Image area">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--ax-radius-12,12px)] size-full" src={imgProductImagePreview} />
                    </div>
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I373:24819;373:24613;372:24713">
                      대표 이미지 · 선택됨
                    </p>
                  </div>
                  <AxHfProductPhotoTile caption="상세 이미지" className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" />
                </div>
                <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I373:24819;373:24619" data-name="Image actions">
                  <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="이미지 추가" />
                  <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="선택 이미지 편집" />
                  <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="선택 이미지 제외" />
                </div>
                <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="I373:24819;373:24626" data-name="Field / 이미지 설명(필수)">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[950px]" data-node-id="I373:24819;373:24626;400:24297">
                    이미지 설명(필수)
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start justify-center min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[950px]" data-node-id="I373:24819;373:24626;400:24298" data-name="Input">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[918px]" data-node-id="I373:24819;373:24626;400:24299">
                      칠보 장식의 색과 은 체인의 형태를 보여주는 대표 사진이에요.
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-start justify-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I373:24819;373:24630" data-name="Section actions">
                  <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="항목 저장" />
                  <AxHfButtonSecondary className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" label="AI 도움" />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-24,24px)] items-center justify-between pb-[var(--ax-space-20,20px)] pt-[var(--ax-space-24,24px)] px-[88px] relative shrink-0 w-[1216px]" data-node-id="1116:13099" data-name="Document step footer">
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[112px]" data-node-id="I1116:13099;1114:125" data-name="Step previous">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1116:13099;1114:125;215:1232">
                이전
              </p>
            </a>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[640px] whitespace-pre-wrap" data-node-id="I1116:13099;1114:131">{`현재 사진 · 1/8   /   작성 완료 2/8`}</p>
            <a className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[160px]" data-node-id="I1116:13099;1114:132" data-name="Step next">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I1116:13099;1114:132;213:1242">
                다음 단계
              </p>
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,black)] border-l border-solid content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[400px]" data-node-id="179:28775" data-name="Right AI panel">
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-24,24px)] relative shrink-0 w-full" data-node-id="179:28776" data-name="AI fixed context">
            <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:28777" data-name="AI panel title and sources">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)]" data-node-id="179:28778">
                AI 어시
              </p>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:28779" data-name="Action / 참고 자료">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I179:28779;215:1232">
                  참고 자료
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="179:28780">
              선택 항목 · 사진
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start max-h-[906px] min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="179:28783" data-name="AI message viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-end overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-16,16px)] px-[var(--ax-space-24,24px)] relative shrink-0 w-full" data-node-id="179:28784" data-name="AI independent scroll content">
              <div className="bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip p-[12px] relative rounded-[var(--ax-radius-8,8px)] shrink-0" data-node-id="179:28785" data-name="User request">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[132px]" data-node-id="179:28787">
                  사진 내용을 다듬어줘.
                </p>
              </div>
              <div className="[word-break:break-word] bg-[var(--ax-bg-subtle,#fafafa)] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="179:28788" data-name="AI response">
                <p className="relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:28790">
                  사진 내용을 정리했어요. 수정안을 비교한 뒤 반영해 주세요.
                </p>
                <p className="relative shrink-0 text-[13px] text-[color:var(--ax-text-secondary,black)] w-full" data-node-id="179:28791">
                  참고 · 제품 정보·브랜드 소개
                </p>
              </div>
              <div className="content-center cursor-pointer flex flex-wrap gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:28792" data-name="AI answer actions">
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:28793" data-name="Action / 수정안 비교">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:28793;213:1242">
                    수정안 비교
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:28794" data-name="Action / 할 일로 정리">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:28794;215:1232">
                    할 일로 정리
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-solid border-t content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:28795" data-name="AI composer">
            <div className="flex flex-row items-center self-stretch" data-node-id="179:28796">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-full items-start justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[279px]" data-name="AI 요청 입력">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ink,#22252d)] w-full" data-node-id="I179:28796;138:1308">
                  바꿀 내용을 입력하세요.
                </p>
              </div>
            </div>
            <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[48px] items-center justify-center px-[var(--ax-space-24,24px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[80px]" data-node-id="230:35592" data-name="Action / 보내기">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I230:35592;213:1302">
                보내기
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[var(--ax-bg-inverse,rgba(0,0,0,0.4))] h-[var(--wf-canvas-height,1080px)] left-1/2 top-1/2 w-[var(--wf-canvas-width,1920px)]" data-node-id="179:28800" data-name="Dialog dim / shared" />
      <HfImageEditor className="absolute bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col h-[824px] isolate items-start left-[296px] rounded-[12px] top-[128px] w-[1328px]" />
    </div>
  );
}