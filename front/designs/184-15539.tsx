const imgVector1 = "/assets/07c2286e-f5fe-4d9a-ab91-40eaf3c09d96.png";
const imgVector = "/assets/d4a16907-8eed-42b9-a499-0d6737823e05.svg";
const imgGroup = "/assets/c444db1d-8591-43cf-a98d-d6d013afa8cc.svg";
const imgGroup1 = "/assets/181115ea-ad1b-41b7-81d5-1b2d49c1c1d6.svg";
const imgGroup2 = "/assets/236ec9a5-b932-49a9-aa12-9f4b3ead3991.svg";
const imgGroup3 = "/assets/3c9184c9-185f-45cf-82ee-b3240da97055.svg";
const imgGroup4 = "/assets/c66281f4-4a79-4496-b243-76f4fdda7567.svg";
const imgGroup5 = "/assets/04d9595f-c3e5-41b1-b88d-54dff4eafd3a.svg";

type AxHfAuthInputResponsiveProps = {
  className?: string;
  label?: string;
  state?: "Error";
  value?: string;
};

function AxHfAuthInputResponsive({ className, label = "이메일", state = "Error", value = "maker@example.com" }: AxHfAuthInputResponsiveProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[414px]"} data-node-id="937:47454">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="937:47455">
        {label}
      </p>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-color-brand-700,#6e0000)] border-solid content-stretch flex h-[56px] items-center overflow-clip px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="937:47456" data-name="Input">
        <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="937:47457">
          {value}
        </p>
      </div>
    </div>
  );
}

function AxBrandGoogleGOfficial({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[20px]"} data-node-id="948:47455" data-name="AX / Brand / Google G / Official">
      <div className="absolute contents inset-[0_2.13%_0_0]" data-node-id="948:47454" data-name="Mask group">
        <div className="absolute contents inset-[-15.47%_-53.96%_-13.39%_-13.7%]" data-node-id="948:47437" data-name="Group">
          <div className="absolute contents inset-[-15.47%_-14.99%_-13.39%_-13.7%]" data-node-id="948:47438" data-name="Group">
            <div className="absolute inset-[-15.47%_-14.99%_-13.39%_-13.7%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[2.74px_3.094px] mask-size-[19.573px_20px]" data-node-id="948:47439" style={{ maskImage: `url("${imgVector}")` }} data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" height="25.772" src={imgVector1} width="25.738" />
            </div>
          </div>
          <div className="absolute inset-[27.13%_19.32%_24.72%_19.82%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.965px_-5.427px] mask-size-[19.573px_20px]" data-node-id="948:47440" style={{ maskImage: `url("${imgVector}")` }} data-name="Group">
            <div className="absolute inset-[-6.22%_-7.94%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup} />
            </div>
          </div>
          <div className="absolute inset-[25.61%_-53.96%_43.45%_79.57%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-15.916px_-5.121px] mask-size-[19.573px_20px]" data-node-id="948:47442" style={{ maskImage: `url("${imgVector}")` }} data-name="Group">
            <div className="absolute inset-[-32.33%_-13.44%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup1} />
            </div>
          </div>
          <div className="absolute inset-[19.21%_-13.41%_57.01%_39.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-7.867px_-3.841px] mask-size-[19.573px_20px]" data-node-id="948:47444" style={{ maskImage: `url("${imgVector}")` }} data-name="Group">
            <div className="absolute inset-[-42.05%_-13.5%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup2} />
            </div>
          </div>
          <div className="absolute inset-[2.74%_-34.76%_73.48%_60.67%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-12.135px_-0.548px] mask-size-[19.573px_20px]" data-node-id="948:47446" style={{ maskImage: `url("${imgVector}")` }} data-name="Group">
            <div className="absolute inset-[-42.05%_-13.5%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup3} />
            </div>
          </div>
          <div className="absolute inset-[33.84%_-14.94%_35.06%_29.88%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.977px_-6.768px] mask-size-[19.573px_20px]" data-node-id="948:47448" style={{ maskImage: `url("${imgVector}")` }} data-name="Group">
            <div className="absolute inset-[-32.16%_-11.76%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup4} />
            </div>
          </div>
          <div className="absolute inset-[-1.22%_-1.54%_58.58%_50.3%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-10.061px_0.244px] mask-size-[19.573px_20px]" data-node-id="948:47450" style={{ maskImage: `url("${imgVector}")` }} data-name="Group">
            <div className="absolute inset-[-8.82%_-9.96%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup5} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type AxHfGoogleSignInButtonProps = {
  className?: string;
  label?: string;
};

function AxHfGoogleSignInButton({ className, label = "Google로 로그인" }: AxHfGoogleSignInButtonProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-surface,white)] border border-[#747775] border-solid content-stretch flex gap-[10px] h-[44px] items-center px-[12px] relative rounded-[var(--ax-radius-4,4px)] w-[414px]"} data-node-id="948:47456" data-name="AX / HF / Google sign in button">
      <AxBrandGoogleGOfficial className="overflow-clip relative shrink-0 size-[20px]" />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[#1f1f1f] text-[17px] text-center" data-node-id="948:47476">
        {label}
      </p>
      <div className="relative shrink-0 size-[20px]" data-node-id="948:47477" data-name="Balance spacer" />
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

export default function Au02SignIn() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] items-start relative size-full" data-node-id="184:15539" data-name="AU-02 / SIGN IN">
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] h-full items-start min-w-px overflow-clip relative" data-node-id="184:15540" data-name="Workspace">
        <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px overflow-x-clip overflow-y-auto relative w-[1920px]" data-node-id="184:15543" data-name="Content scroll">
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch drop-shadow-[0px_27px_35px_rgba(73,47,47,0.15)] flex h-[734px] items-start justify-center relative shrink-0 w-[1116.816px]" data-node-id="1015:48305" data-name="Authentication layout">
            <AxAuthBrandPanel className="bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch flex flex-col h-full items-start justify-between overflow-clip p-[var(--ax-space-48,48px)] relative shrink-0 w-[636.816px]" />
            <div className="bg-[rgba(255,255,255,0.92)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[734px] items-start p-[var(--ax-space-32,32px)] relative shrink-0 w-[480px]" data-node-id="184:15544" data-name="Reading column">
              <div className="content-stretch flex items-center justify-center relative shrink-0 w-[416px]" data-node-id="380:24552" data-name="AX STUDIO">
                <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[32px] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="I380:24552;380:24549">
                  AX STUDIO
                </p>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,black)] text-center w-[min-content]" data-node-id="184:15546">
                로그인 정보를 확인해주세요.
              </p>
              <AxHfGoogleSignInButton className="bg-[var(--ax-bg-surface,white)] border border-[#747775] border-solid content-stretch flex gap-[10px] h-[44px] items-center px-[12px] relative rounded-[var(--ax-radius-4,4px)] shrink-0 w-full" />
              <div className="content-stretch flex gap-[12px] h-[17px] items-center relative shrink-0 w-full" data-node-id="948:47530" data-name="또는 이메일로 로그인 / 오류">
                <div className="bg-[var(--ax-border-subtle,#e4e1de)] flex-[1_0_0] h-px min-w-px relative" data-node-id="I948:47530;948:47479" data-name="Divider left" />
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I948:47530;948:47480">
                  또는 이메일로 로그인
                </p>
                <div className="bg-[var(--ax-border-subtle,#e4e1de)] flex-[1_0_0] h-px min-w-px relative" data-node-id="I948:47530;948:47481" data-name="Divider right" />
              </div>
              <div className="[word-break:break-word] bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex flex-col font-['Pretendard:Regular'] gap-px items-start leading-[1.5] not-italic px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="184:15547" data-name="Notice / 로그인하지 못했어요.">
                <p className="relative shrink-0 whitespace-nowrap" data-node-id="I184:15547;183:15306">
                  이메일 또는 비밀번호를 확인해주세요.
                </p>
                <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="I184:15547;183:15307">
                  입력한 내용을 확인하고 다시 로그인해주세요.
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="184:15550" data-name="Form">
                <AxHfAuthInputResponsive className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" />
                <AxHfAuthInputResponsive className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" label="비밀번호" value="••••••••" />
              </div>
              <div className="content-center flex flex-col flex-wrap gap-[16px_12px] h-[104px] items-center max-h-[104px] min-h-[104px] relative shrink-0 w-[416px]" data-node-id="184:15559" data-name="Actions">
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center max-h-[44px] min-h-[44px] px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[416px]" data-node-id="184:15560" data-name="ACTION / 다시 로그인">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-center whitespace-nowrap" data-node-id="I184:15560;213:1242">
                    다시 로그인
                  </p>
                </div>
                <div className="content-stretch flex h-[44px] items-center justify-center max-h-[44px] min-h-[44px] relative shrink-0 w-[416px]" data-node-id="1015:48304" data-name="Account support links">
                  <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center max-h-[44px] min-h-[44px] px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0 w-[416px]" data-node-id="184:15562" data-name="ACTION / 비밀번호 재설정">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-center whitespace-nowrap" data-node-id="I184:15562;215:1232">
                      비밀번호 재설정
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