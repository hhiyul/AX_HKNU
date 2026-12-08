const imgAxIconChevronDown = "/assets/91338ab7-56ee-4f44-9a7e-c26b011d90fb.svg";
const imgGroup = "/assets/ecb3c6d8-c607-4e26-9e4f-a15acbfc8e7b.svg";
const imgAxIconX = "/assets/98a1bb2f-1064-4668-be1d-43feb9c91a52.svg";
const imgGroup1 = "/assets/0bb15a63-0fd3-42fa-bcb2-a61698359cf6.svg";
const imgTodayRing = "/assets/4df3ba84-55fc-4a49-8b15-652aae5f18b3.svg";

function AxIconChevronDown({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="44:81" data-name="AX / Icon / chevron-down">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconChevronDown} />
    </div>
  );
}

function AxIconChevronLeft({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[24px]"} data-node-id="44:96" data-name="AX / Icon / chevron-left">
      <div className="absolute bottom-1/4 flex items-center justify-center left-[37.5%] right-[37.5%] top-1/4" data-node-id="44:94" style={{ containerType: "size" }}>
        <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
          <div className="relative size-full" data-name="Group">
            <div className="absolute inset-[-16.67%_-8.33%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AxIconX({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="44:78" data-name="AX / Icon / x">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
    </div>
  );
}

export default function WeekDatePickerDialog() {
  return (
    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] size-full" data-node-id="1156:74202" data-name="Week date picker dialog">
      <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="545:43200" data-name="Week date picker heading">
        <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="545:43201">
          날짜 선택
        </p>
        <button className="content-stretch cursor-pointer flex items-center justify-center overflow-clip relative shrink-0 size-[32px]" data-node-id="545:43202" data-name="WEEK DATE PICKER CLOSE">
          <AxIconX className="relative shrink-0 size-[20px]" />
        </button>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start relative shrink-0 w-[616px]" data-node-id="545:43205" data-name="Week date picker / Compact month">
        <div className="content-stretch flex h-[36px] items-center justify-between overflow-clip relative shrink-0 w-[616px]" data-node-id="I545:43205;454:25316" data-name="Month navigation / Persistent">
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 size-[36px]" data-node-id="I545:43205;454:25321" data-name="Previous month">
            <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[36px]" data-node-id="I545:43205;454:25510" data-name="Previous / 2026-12">
              <AxIconChevronLeft className="overflow-clip relative shrink-0 size-[20px]" />
            </button>
          </div>
          <div className="content-stretch cursor-pointer flex h-[36px] items-center justify-center overflow-clip relative shrink-0 w-[544px]" data-node-id="I545:43205;518:43372" data-name="Centered year and month">
            <button className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I545:43205;454:25317" data-name="Choose year and month">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25318">
                2026년 12월
              </p>
              <AxIconChevronDown className="relative shrink-0 size-[20px]" />
            </button>
            <button className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-small,32px)] items-center justify-center left-[368.5px] px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-[2px]" data-node-id="I545:43205;454:25803" data-name="Today">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25803;215:1172">
                오늘
              </p>
            </button>
          </div>
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 size-[36px]" data-node-id="I545:43205;454:25562" data-name="Next month">
            <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[36px]" data-node-id="I545:43205;454:25751" data-name="Next / 2026-12">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="I545:43205;454:25751;435:24888" data-name="Direction">
                <div className="absolute bottom-1/4 flex items-center justify-center left-[37.5%] right-[37.5%] top-1/4" data-node-id="I545:43205;454:25751;435:24888;44:90" style={{ containerType: "size" }}>
                  <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
                    <div className="relative size-full" data-name="Group">
                      <div className="absolute inset-[-20%_-10%]">
                        <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[616px]" data-node-id="I545:43205;454:25809" data-name="Dynamic month / 88">
          <div className="content-stretch flex h-[32px] items-start overflow-clip relative shrink-0 w-[616px]" data-node-id="I545:43205;454:25810" data-name="Weekdays">
            <div className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[88px]" data-node-id="I545:43205;454:25811" data-name="AX / HF / Compact weekday">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I545:43205;454:25811;451:24400">
                월
              </p>
            </div>
            <div className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[88px]" data-node-id="I545:43205;454:25813" data-name="AX / HF / Compact weekday">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I545:43205;454:25813;451:24400">
                화
              </p>
            </div>
            <div className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[88px]" data-node-id="I545:43205;454:25815" data-name="AX / HF / Compact weekday">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I545:43205;454:25815;451:24400">
                수
              </p>
            </div>
            <div className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[88px]" data-node-id="I545:43205;454:25817" data-name="AX / HF / Compact weekday">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I545:43205;454:25817;451:24400">
                목
              </p>
            </div>
            <div className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[88px]" data-node-id="I545:43205;454:25819" data-name="AX / HF / Compact weekday">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I545:43205;454:25819;451:24400">
                금
              </p>
            </div>
            <div className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[88px]" data-node-id="I545:43205;454:25821" data-name="AX / HF / Compact weekday">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I545:43205;454:25821;451:24400">
                토
              </p>
            </div>
            <div className="content-stretch flex h-[32px] items-center justify-center relative shrink-0 w-[88px]" data-node-id="I545:43205;454:25823" data-name="AX / HF / Compact weekday">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I545:43205;454:25823;451:24400">
                일
              </p>
            </div>
          </div>
          <div className="content-stretch flex h-[88px] items-start overflow-clip relative shrink-0 w-[616px]" data-node-id="I545:43205;454:25825" data-name="Week / 0">
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25826" data-name="Square / 0" />
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25834" data-name="Square / 1">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25835" data-name="Date slot / 1">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25835;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25835;451:24395">
                    1
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25842" data-name="Square / 2">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25843" data-name="Date slot / 2">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25843;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25843;451:24395">
                    2
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25850" data-name="Square / 3">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25851" data-name="Date slot / 3">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25851;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25851;451:24395">
                    3
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25858" data-name="Square / 4">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25859" data-name="Date slot / 4">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25859;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25859;451:24395">
                    4
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25866" data-name="Square / 5">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25867" data-name="Date slot / 5">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25867;451:24393" data-name="Date number">
                  <div className="absolute left-0 size-[24px] top-0" data-node-id="I545:43205;454:25867;451:24394" data-name="Today ring">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTodayRing} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25867;451:24395">
                    5
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25874" data-name="Square / 6">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25875" data-name="Date slot / 6">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25875;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25875;451:24395">
                    6
                  </p>
                </div>
              </button>
            </div>
          </div>
          <div className="content-stretch flex h-[88px] items-start overflow-clip relative shrink-0 w-[616px]" data-node-id="I545:43205;454:25882" data-name="Week / 1">
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25883" data-name="Square / 7">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25884" data-name="Date slot / 7">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25884;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25884;451:24395">
                    7
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25891" data-name="Square / 8">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25892" data-name="Date slot / 8">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25892;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25892;451:24395">
                    8
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25899" data-name="Square / 9">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25900" data-name="Date slot / 9">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25900;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25900;451:24395">
                    9
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25907" data-name="Square / 10">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25908" data-name="Date slot / 10">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25908;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25908;451:24395">
                    10
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[64px]" data-node-id="I545:43205;454:25908;451:24396" data-name="Event chip">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[48px]" data-node-id="I545:43205;454:25908;451:24397">
                    할 일
                  </p>
                </div>
                <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-[-0.5px] size-[88px] top-[-0.5px]" data-node-id="I545:43205;454:25908;451:24398" data-name="Selected date" />
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25915" data-name="Square / 11">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25916" data-name="Date slot / 11">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25916;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25916;451:24395">
                    11
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25923" data-name="Square / 12">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25924" data-name="Date slot / 12">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25924;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25924;451:24395">
                    12
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[64px]" data-node-id="I545:43205;454:25924;451:24396" data-name="Event chip">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[48px]" data-node-id="I545:43205;454:25924;451:24397">
                    할 일
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25931" data-name="Square / 13">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25932" data-name="Date slot / 13">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25932;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25932;451:24395">
                    13
                  </p>
                </div>
              </button>
            </div>
          </div>
          <div className="content-stretch flex h-[88px] items-start overflow-clip relative shrink-0 w-[616px]" data-node-id="I545:43205;454:25939" data-name="Week / 2">
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25940" data-name="Square / 14">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25941" data-name="Date slot / 14">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25941;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25941;451:24395">
                    14
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25948" data-name="Square / 15">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25949" data-name="Date slot / 15">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25949;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25949;451:24395">
                    15
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-subtle,#fafafa)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col items-start overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-4,4px)] relative shrink-0 w-[64px]" data-node-id="I545:43205;454:25949;451:24396" data-name="Event chip">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] text-left w-[48px]" data-node-id="I545:43205;454:25949;451:24397">
                    할 일
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25956" data-name="Square / 16">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25957" data-name="Date slot / 16">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25957;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25957;451:24395">
                    16
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25964" data-name="Square / 17">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25965" data-name="Date slot / 17">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25965;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25965;451:24395">
                    17
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25972" data-name="Square / 18">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25973" data-name="Date slot / 18">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25973;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25973;451:24395">
                    18
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25980" data-name="Square / 19">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25981" data-name="Date slot / 19">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25981;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25981;451:24395">
                    19
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25988" data-name="Square / 20">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25989" data-name="Date slot / 20">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25989;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25989;451:24395">
                    20
                  </p>
                </div>
              </button>
            </div>
          </div>
          <div className="content-stretch flex h-[88px] items-start overflow-clip relative shrink-0 w-[616px]" data-node-id="I545:43205;454:25996" data-name="Week / 3">
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25997" data-name="Square / 21">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:25998" data-name="Date slot / 21">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:25998;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:25998;451:24395">
                    21
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26005" data-name="Square / 22">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26006" data-name="Date slot / 22">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:26006;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:26006;451:24395">
                    22
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26013" data-name="Square / 23">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26014" data-name="Date slot / 23">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:26014;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:26014;451:24395">
                    23
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26021" data-name="Square / 24">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26022" data-name="Date slot / 24">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:26022;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:26022;451:24395">
                    24
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26029" data-name="Square / 25">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26030" data-name="Date slot / 25">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:26030;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:26030;451:24395">
                    25
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26037" data-name="Square / 26">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26038" data-name="Date slot / 26">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:26038;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:26038;451:24395">
                    26
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26045" data-name="Square / 27">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26046" data-name="Date slot / 27">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:26046;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:26046;451:24395">
                    27
                  </p>
                </div>
              </button>
            </div>
          </div>
          <div className="content-stretch flex h-[88px] items-start overflow-clip relative shrink-0 w-[616px]" data-node-id="I545:43205;454:26053" data-name="Week / 4">
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26054" data-name="Square / 28">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26055" data-name="Date slot / 28">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:26055;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:26055;451:24395">
                    28
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26062" data-name="Square / 29">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26063" data-name="Date slot / 29">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:26063;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:26063;451:24395">
                    29
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26070" data-name="Square / 30">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26071" data-name="Date slot / 30">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:26071;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:26071;451:24395">
                    30
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26078" data-name="Square / 31">
              <button className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-12,12px)] relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26079" data-name="Date slot / 31">
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-node-id="I545:43205;454:26079;451:24393" data-name="Date number">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I545:43205;454:26079;451:24395">
                    31
                  </p>
                </div>
              </button>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26086" data-name="Square / 32" />
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26094" data-name="Square / 33" />
            <div className="bg-[var(--ax-bg-surface,white)] border-[0.5px] border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-start overflow-clip relative shrink-0 size-[88px]" data-node-id="I545:43205;454:26102" data-name="Square / 34" />
          </div>
        </div>
      </div>
    </div>
  );
}