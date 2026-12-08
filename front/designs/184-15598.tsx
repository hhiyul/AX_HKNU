type AxHfNoticeProps = {
  className?: string;
  body?: string;
  title?: string;
};

function AxHfNotice({ className, body = "필요한 내용을 확인한 뒤 작업을 이어가세요.", title = "확인해 주세요" }: AxHfNoticeProps) {
  return (
    <div className={className || '[word-break:break-word] bg-[var(--ax-bg-subtle,#fafafa)] content-stretch flex flex-col font-["Pretendard:Regular"] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] text-[17px] text-[color:var(--ax-text-primary,#222)] w-[900px]'} data-node-id="183:15305" data-name="AX / HF / Notice">
      <p className="relative shrink-0 whitespace-nowrap" data-node-id="183:15306">
        {title}
      </p>
      <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="183:15307">
        {body}
      </p>
    </div>
  );
}

function AxAuthBrandPanel({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch flex flex-col h-[593.004px] items-start justify-between overflow-clip p-[var(--ax-space-48,48px)] relative w-[636.816px]"} data-node-id="1014:48299" data-name="AX / Auth / Brand panel">
      <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[16px] text-[color:var(--ax-button-fg-accent,#461c18)] tracking-[0.32px] whitespace-nowrap" data-node-id="1014:48300">
        AX STUDIO
      </p>
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="1014:48301" data-name="Brand message">
        <div className="[word-break:break-word] font-['Pretendard:Bold'] leading-[0] not-italic relative shrink-0 text-[44px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1014:48302">
          <p className="leading-[1.5] mb-0">당신의 작업이</p>
          <p className="leading-[1.5]">자산으로 쌓이는 곳</p>
        </div>
      </div>
      <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] min-w-full not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="1014:48303">
        <p className="leading-[1.5] mb-0">기획부터 판매 준비까지,</p>
        <p className="leading-[1.5]">작가님의 작업을 함께 정리해요.</p>
      </div>
    </div>
  );
}

export default function Au04VerifyEmail() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] items-start relative size-full" data-node-id="184:15598" data-name="AU-04 / VERIFY EMAIL">
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] h-full items-start min-w-px overflow-clip relative" data-node-id="184:15599" data-name="Workspace">
        <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px overflow-x-clip overflow-y-auto relative w-[1920px]" data-node-id="184:15602" data-name="Content scroll">
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch drop-shadow-[0px_27px_35px_rgba(73,47,47,0.15)] flex h-[594px] items-start justify-center relative shrink-0 w-[1116.816px]" data-node-id="1015:48319" data-name="Authentication layout">
            <AxAuthBrandPanel className="bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch flex flex-col h-[594px] items-start justify-between overflow-clip p-[var(--ax-space-48,48px)] relative shrink-0 w-[636.816px]" />
            <div className="bg-[rgba(255,255,255,0.92)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[594px] items-center justify-center p-[var(--ax-space-32,32px)] relative shrink-0 w-[480px]" data-node-id="184:15603" data-name="Reading column">
              <div className="content-stretch flex items-center justify-center relative shrink-0 w-[416px]" data-node-id="380:24556" data-name="AX STUDIO">
                <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[32px] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="I380:24556;380:24549">
                  AX STUDIO
                </p>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,black)] text-center w-[min-content]" data-node-id="184:15605">
                이메일을 확인해 주세요.
              </p>
              <AxHfNotice body="maker@example.com으로 보낸 메일에서 인증 링크를 확인해 주세요." className="[word-break:break-word] bg-[var(--ax-bg-subtle,#fafafa)] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" title="인증 안내" />
              <div className="content-center cursor-pointer flex flex-col flex-wrap gap-[16px_12px] h-[104px] items-center max-h-[104px] min-h-[104px] relative shrink-0 w-[416px]" data-node-id="184:15609" data-name="Actions">
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center max-h-[44px] min-h-[44px] px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[416px]" data-node-id="184:15610" data-name="ACTION / 인증 완료 후 시작">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-center whitespace-nowrap" data-node-id="I184:15610;213:1242">
                    인증 완료 후 시작
                  </p>
                </div>
                <div className="content-stretch flex gap-[8px] h-[44px] items-center justify-center max-h-[44px] min-h-[44px] relative shrink-0 w-[416px]" data-node-id="1015:48318" data-name="Account support links">
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center max-h-[44px] min-h-[44px] px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[204px]" data-node-id="184:15612" data-name="ACTION / 인증 메일 다시 받기">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-center whitespace-nowrap" data-node-id="I184:15612;215:1232">
                      인증 메일 다시 받기
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center max-h-[44px] min-h-[44px] px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[204px]" data-node-id="184:15614" data-name="ACTION / 로그인으로">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-center whitespace-nowrap" data-node-id="I184:15614;215:1232">
                      로그인으로
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}