const imgAxIconCircleAlert = "/assets/4ed379f3-f7a3-4f96-bbef-938b736f56f2.svg";

function AxIconCircleAlert({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="44:69" data-name="AX / Icon / circle-alert">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconCircleAlert} />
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

export default function GlFeedback() {
  return (
    <div className="relative size-full" data-node-id="354:25291" data-name="GL / FEEDBACK / 필수 약관 동의를 확인해주세요.">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] h-[1080px] items-start left-0 overflow-clip top-0 w-[1920px]" data-node-id="1158:83112" data-name="Origin context / full screen">
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] h-full items-start min-w-px overflow-clip relative" data-node-id="1158:83113" data-name="Workspace">
          <div className="bg-gradient-to-b content-stretch flex flex-[1_0_0] from-[80.847%] from-white items-center justify-center min-h-px overflow-x-clip overflow-y-auto relative to-[#ffdddc] to-[120.98%] w-[1920px]" data-node-id="1158:83116" data-name="Content scroll">
            <div className="bg-[var(--ax-bg-surface,white)] content-stretch drop-shadow-[0px_27px_35px_rgba(73,47,47,0.15)] flex h-[716px] items-start justify-center relative shrink-0 w-[1116.816px]" data-node-id="1158:83117" data-name="Authentication layout">
              <AxAuthBrandPanel className="bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch flex flex-col h-[716px] items-start justify-between overflow-clip p-[var(--ax-space-48,48px)] relative shrink-0 w-[636.816px]" />
              <div className="bg-[rgba(255,255,255,0.92)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[716px] items-start p-[var(--ax-space-32,32px)] relative shrink-0 w-[480px]" data-node-id="1158:83119" data-name="Reading column">
                <div className="content-stretch flex items-center justify-center relative shrink-0 w-[416px]" data-node-id="1158:83120" data-name="AX STUDIO">
                  <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[32px] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="I1158:83120;380:24549">
                    AX STUDIO
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,black)] text-center w-[min-content]" data-node-id="1158:83122">
                  작가님의 작업 공간을 만들어요.
                </p>
                <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="1158:83123" data-name="Form">
                  <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="1158:83124" data-name="FIELD / 이름 · 필수">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I1158:83124;400:24307">
                      이름(필수)
                    </p>
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I1158:83124;400:24308" data-name="Input">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1158:83124;400:24309">
                        김은서
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="1158:83125" data-name="FIELD / 이메일 · 필수">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I1158:83125;400:24307">
                      이메일(필수)
                    </p>
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I1158:83125;400:24308" data-name="Input">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1158:83125;400:24309">
                        maker@example.com
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="1158:83126" data-name="FIELD / 비밀번호 · 필수">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I1158:83126;400:24307">
                      비밀번호(필수)
                    </p>
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I1158:83126;400:24308" data-name="Input">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1158:83126;400:24309">
                        ••••••••
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="1158:83127" data-name="FIELD / 비밀번호 확인 · 필수">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I1158:83127;400:24307">
                      비밀번호 확인(필수)
                    </p>
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I1158:83127;400:24308" data-name="Input">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1158:83127;400:24309">
                        ••••••••
                      </p>
                    </div>
                  </div>
                  <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="1158:83128" data-name="Terms agreement">
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[4px] shrink-0 size-[24px]" data-node-id="1158:83129" data-name="Checkbox" />
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="1158:83131">
                      서비스 약관과 개인정보 처리 내용에 동의해요(필수)
                    </p>
                  </button>
                </div>
                <div className="content-center flex flex-col flex-wrap gap-[16px_12px] h-[104px] items-center max-h-[104px] min-h-[104px] relative shrink-0 w-[416px]" data-node-id="1158:83132" data-name="Actions">
                  <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center max-h-[44px] min-h-[44px] px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[416px]" data-node-id="1158:83133" data-name="ACTION / 가입하고 이메일 인증">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-center whitespace-nowrap" data-node-id="I1158:83133;213:1242">
                      가입하고 이메일 인증
                    </p>
                  </div>
                  <div className="content-stretch flex h-[44px] items-center justify-center max-h-[44px] min-h-[44px] relative shrink-0 w-[416px]" data-node-id="1158:83134" data-name="Account support links">
                    <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center max-h-[44px] min-h-[44px] px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[416px]" data-node-id="1158:83135" data-name="ACTION / 로그인으로">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-center whitespace-nowrap" data-node-id="I1158:83135;215:1232">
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
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-button-fg-accent,#461c18)] border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[56px] items-center left-[750px] overflow-clip px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] rounded-[var(--ax-radius-8,8px)] top-[960px] w-[420px]" data-node-id="354:25292" data-name="Status message">
        <AxIconCircleAlert className="relative shrink-0 size-[20px]" />
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-button-fg-accent,#461c18)] w-[336px]" data-node-id="354:25294">
          필수 약관 동의를 확인해주세요.
        </p>
      </div>
    </div>
  );
}