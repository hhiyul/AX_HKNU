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

export default function Au03SignUp() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] items-start relative size-full" data-node-id="184:15564" data-name="AU-03 / SIGN UP">
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] h-full items-start min-w-px overflow-clip relative" data-node-id="184:15565" data-name="Workspace">
        <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px overflow-x-clip overflow-y-auto relative w-[1920px]" data-node-id="184:15568" data-name="Content scroll">
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch drop-shadow-[0px_27px_35px_rgba(73,47,47,0.15)] flex h-[786px] items-start justify-center relative shrink-0 w-[1116.816px]" data-node-id="1015:48312" data-name="Authentication layout">
            <AxAuthBrandPanel className="bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch flex flex-col h-full items-start justify-between overflow-clip p-[var(--ax-space-48,48px)] relative shrink-0 w-[636.816px]" />
            <div className="bg-[rgba(255,255,255,0.92)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[786px] items-start p-[var(--ax-space-32,32px)] relative shrink-0 w-[480px]" data-node-id="184:15569" data-name="Reading column">
              <div className="content-stretch flex items-center justify-center relative shrink-0 w-[416px]" data-node-id="380:24554" data-name="AX STUDIO">
                <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[32px] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="I380:24554;380:24549">
                  AX STUDIO
                </p>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,black)] text-center w-[min-content]" data-node-id="184:15571">
                작가님의 작업 공간을 만들어요.
              </p>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="184:15572" data-name="Form">
                <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="400:24341" data-name="FIELD / 이름 · 필수">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I400:24341;400:24307">
                    이름(필수)
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I400:24341;400:24308" data-name="Input">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I400:24341;400:24309">
                      김은서
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="400:24346" data-name="FIELD / 이메일 · 필수">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I400:24346;400:24307">
                    이메일(필수)
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I400:24346;400:24308" data-name="Input">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I400:24346;400:24309">
                      maker@example.com
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="400:24351" data-name="FIELD / 비밀번호 · 필수">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I400:24351;400:24307">
                    비밀번호(필수)
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I400:24351;400:24308" data-name="Input">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I400:24351;400:24309">
                      ••••••••
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="400:24356" data-name="FIELD / 비밀번호 확인 · 필수">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I400:24356;400:24307">
                    비밀번호 확인(필수)
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="I400:24356;400:24308" data-name="Input">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I400:24356;400:24309">
                      ••••••••
                    </p>
                  </div>
                </div>
                <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="335:24924" data-name="Terms agreement">
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[4px] shrink-0 size-[24px]" data-node-id="335:24925" data-name="Checkbox" />
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-left" data-node-id="335:24928">
                    서비스 약관과 개인정보 처리 내용에 동의해요(필수)
                  </p>
                </button>
              </div>
              <div className="content-center flex flex-col flex-wrap gap-[16px_12px] h-[104px] items-center max-h-[104px] min-h-[104px] relative shrink-0 w-[416px]" data-node-id="184:15593" data-name="Actions">
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center max-h-[44px] min-h-[44px] px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[416px]" data-node-id="184:15594" data-name="ACTION / 가입하고 이메일 인증">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-center whitespace-nowrap" data-node-id="I184:15594;213:1242">
                    가입하고 이메일 인증
                  </p>
                </div>
                <div className="content-stretch flex h-[44px] items-center justify-center max-h-[44px] min-h-[44px] relative shrink-0 w-[416px]" data-node-id="1015:48311" data-name="Account support links">
                  <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center max-h-[44px] min-h-[44px] px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[416px]" data-node-id="184:15596" data-name="ACTION / 로그인으로">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-center whitespace-nowrap" data-node-id="I184:15596;215:1232">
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