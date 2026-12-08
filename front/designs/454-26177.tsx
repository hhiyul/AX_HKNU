const imgAxIconX = "/assets/2945e128-6091-48e5-97cf-0151b632f72b.svg";

type AxHfCalendarMonthOptionProps = {
  className?: string;
  label?: string;
  selected?: boolean;
};

function AxHfCalendarMonthOption({ className, label = "12월", selected = true }: AxHfCalendarMonthOptionProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] w-[128px]"} data-node-id="451:24404" data-name="AX / HF / Calendar month option">
      {selected && <div className="absolute bg-[var(--ax-bg-subtle,#fafafa)] h-[40px] left-[-1px] rounded-[var(--ax-radius-8,8px)] top-[-1px] w-[128px]" data-node-id="451:24405" data-name="Selected background" />}
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="451:24406">
        {label}
      </p>
    </div>
  );
}

type AxHfCalendarYearOptionProps = {
  className?: string;
  label?: string;
  selected?: boolean;
};

function AxHfCalendarYearOption({ className, label = "2026", selected = true }: AxHfCalendarYearOptionProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] w-[64px]"} data-node-id="451:24401" data-name="AX / HF / Calendar year option">
      {selected && <div className="absolute bg-[var(--ax-bg-subtle,#fafafa)] h-[40px] left-[-1px] rounded-[var(--ax-radius-8,8px)] top-[-1px] w-[64px]" data-node-id="451:24402" data-name="Selected background" />}
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="451:24403">
        {label}
      </p>
    </div>
  );
}

export default function YearAndMonthPicker() {
  return (
    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] size-full" data-node-id="454:26179" data-name="Year and month picker">
      <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip relative shrink-0 w-[432px]" data-node-id="454:26180" data-name="Heading">
        <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="454:26181">
          날짜로 이동
        </p>
        <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[44px]" data-node-id="454:26182" data-name="Close month picker">
          <div className="relative shrink-0 size-[20px]" data-node-id="I454:26182;215:1588" data-name="AX / Icon / x">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
          </div>
        </button>
      </div>
      <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-start justify-between overflow-clip relative shrink-0 w-[432px]" data-node-id="454:26185" data-name="Year choices">
        <AxHfCalendarYearOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[64px]" label="2023" selected={false} />
        <AxHfCalendarYearOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[64px]" label="2024" selected={false} />
        <AxHfCalendarYearOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[64px]" label="2025" selected={false} />
        <AxHfCalendarYearOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[64px]" />
        <AxHfCalendarYearOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[64px]" label="2027" selected={false} />
      </div>
      <div className="content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start overflow-clip relative shrink-0 w-[432px]" data-node-id="454:26324" data-name="Month choices / 2026">
        <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-start overflow-clip relative shrink-0 w-[432px]" data-node-id="454:26325" data-name="Month row">
          <AxHfCalendarMonthOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[128px]" label="1월" selected={false} />
          <AxHfCalendarMonthOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[128px]" label="2월" selected={false} />
          <AxHfCalendarMonthOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[128px]" label="3월" selected={false} />
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-start overflow-clip relative shrink-0 w-[432px]" data-node-id="454:26335" data-name="Month row">
          <AxHfCalendarMonthOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[128px]" label="4월" selected={false} />
          <AxHfCalendarMonthOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[128px]" label="5월" selected={false} />
          <AxHfCalendarMonthOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[128px]" label="6월" selected={false} />
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-start overflow-clip relative shrink-0 w-[432px]" data-node-id="454:26345" data-name="Month row">
          <AxHfCalendarMonthOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[128px]" label="7월" selected={false} />
          <AxHfCalendarMonthOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[128px]" label="8월" selected={false} />
          <AxHfCalendarMonthOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[128px]" label="9월" selected={false} />
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-start overflow-clip relative shrink-0 w-[432px]" data-node-id="454:26355" data-name="Month row">
          <AxHfCalendarMonthOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[128px]" label="10월" selected={false} />
          <AxHfCalendarMonthOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[128px]" label="11월" selected={false} />
          <AxHfCalendarMonthOption className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[128px]" />
        </div>
      </div>
    </div>
  );
}