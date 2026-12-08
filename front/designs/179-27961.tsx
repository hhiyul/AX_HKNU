const imgAxIconHome = "/assets/47b3bdf8-1d65-43a2-9b5f-54e63849fbee.svg";
const imgAxIconFolderPlus = "/assets/a8d1084e-01d5-40c2-873a-26e40e159974.svg";
const imgIcon = "/assets/3f2a9698-a7bb-4d7b-b1c3-40f85cfcb5ad.svg";
const imgIcon1 = "/assets/4fa62646-3852-44fd-b526-87394046bbd2.svg";
const imgIcon2 = "/assets/7450ae8a-00b4-4a98-a1f4-07aaba4900f4.svg";
const imgIcon3 = "/assets/7f1a4da8-aa31-4345-9005-2d13646f76b8.svg";
const imgIcon4 = "/assets/e545d5d8-c6b6-4286-85b1-2a1ef67239d3.svg";
const imgGroup = "/assets/8c344440-6246-4194-98da-c807536341d9.svg";
const imgGroup1 = "/assets/db2ca88e-70e8-4cbd-9f7e-4bf0709304cd.svg";
const imgIcon5 = "/assets/56c5a37e-50ee-45fd-b736-9a5a8b255345.svg";
const imgIcon6 = "/assets/0f7bc3fa-6b88-4a96-9740-59e91e2a4e76.svg";
const imgCheckIcon = "/assets/efed66d4-e272-42cb-8400-df9be5c27089.svg";
const imgAxAvatarImageDefault = "/assets/09153b1b-0140-4522-95df-bfe05e2348fe.svg";

type AxHfDetailApproachStoryProps = {
  className?: string;
  description?: string;
  flow?: string;
  title?: string;
};

function AxHfDetailApproachStory({ className, description = "사진과 특징부터 보여주고, 규격과 옵션을 명확하게 안내해요.", flow = "대표 사진 → 특징·사용 → 규격·옵션 → 제작자 이야기", title = "제품 중심" }: AxHfDetailApproachStoryProps) {
  return (
    <div className={className || "bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start p-[var(--ax-space-20,20px)] relative rounded-[var(--ax-radius-12,12px)] w-[528px]"} data-node-id="471:49339" data-name="AX / HF / Detail approach / Story">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="471:49340">
        {title}
      </p>
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="471:49341">
        {description}
      </p>
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="471:49342">
        {flow}
      </p>
      <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="471:49343" data-name="STORY START / 스토리 중심으로 시작">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I471:49343;213:1242">
          스토리 중심으로 시작
        </p>
      </div>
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

export default function Doc02() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="179:27961" data-name="DOC-02 / 제품 선택 · 펀딩 상세페이지">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="185:19651" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:19651;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I185:19651;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I185:19651;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I185:19651;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19651;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I185:19651;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I185:19651;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="185:19660" data-name="Navigation / docs">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I185:19660;182:15012" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I185:19660;182:15013">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I185:19660;182:15014">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I185:19660;182:15015">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I185:19660;182:15016" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19660;182:15017" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19660;182:15017;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19660;1372:35" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19660;1372:35;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19660;1372:35;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19660;182:15022" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19660;182:15022;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19660;182:15022;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19660;182:15027" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19660;182:15027;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19660;182:15027;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19660;182:15032" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19660;182:15032;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19660;182:15032;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19660;182:15037" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19660;182:15037;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19660;182:15037;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19660;182:15042" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I185:19660;182:15042;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I185:19660;182:15042;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I185:19660;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19660;182:15042;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I185:19660;182:15047" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19660;182:15048" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19660;182:15048;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19660;182:15048;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19660;182:15053" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19660;182:15053;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19660;182:15053;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="179:27964" data-name="Workspace">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[1.5] not-italic overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[1080px]" data-node-id="179:27965" data-name="Local screen heading">
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="179:27966">
            제품과 소개 흐름을 선택하세요
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="179:27967">
            펀딩 상세페이지 · 제품 2개 선택됨
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="179:27968" data-name="Content viewport">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="179:27969" data-name="Scrollable content">
            <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27970" data-name="Scope">
              <button className="bg-[var(--ax-button-bg-selected,#f3f3f3)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:27971" data-name="Choice / 현재 프로젝트">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I179:27971;215:1695">
                  현재 프로젝트
                </p>
              </button>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:27972" data-name="Action / 선택 범위 변경">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27972;215:1232">
                  선택 범위 변경
                </p>
              </div>
            </div>
            <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-24,24px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27974" data-name="Completed products">
              <button className="bg-[var(--ax-button-bg-selected,#f3f3f3)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[134px] items-start min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="179:27975" data-name="Selectable product / 칠보 컬러 팔찌">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left w-[334px]" data-node-id="I179:27975;236:23200">
                  칠보 컬러 팔찌
                </p>
                <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[388px]" data-node-id="I179:27975;236:23201">
                  <p className="leading-[1.5] mb-0">등록 완료 · 레드·블루 / S·M</p>
                  <p className="leading-[1.5]">기본 판매가 30,000원</p>
                </div>
                <div className="absolute content-stretch flex items-center justify-center p-[var(--ax-space-12,12px)] right-[11px] size-[44px] top-[11px]" data-node-id="I179:27975;236:23203" data-name="Selection control">
                  <div className="bg-[var(--ax-button-bg-default,#461c18)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-4,4px)] shrink-0 size-[20px]" data-node-id="I179:27975;236:23203;236:23182" data-name="Checkbox box">
                    <div className="relative shrink-0 size-[16px]" data-node-id="I179:27975;236:23203;236:23183" data-name="Check icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckIcon} />
                    </div>
                  </div>
                </div>
              </button>
              <button className="bg-[var(--ax-button-bg-selected,#f3f3f3)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-[134px] items-start min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)]" data-node-id="179:27976" data-name="Selectable product / 칠보 미니 목걸이">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left w-[334px]" data-node-id="I179:27976;236:23200">
                  칠보 미니 목걸이
                </p>
                <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[388px]" data-node-id="I179:27976;236:23201">
                  <p className="leading-[1.5] mb-0">등록 완료 · 체인 45cm</p>
                  <p className="leading-[1.5]">기본 판매가 50,000원</p>
                </div>
                <div className="absolute content-stretch flex items-center justify-center p-[var(--ax-space-12,12px)] right-[11px] size-[44px] top-[11px]" data-node-id="I179:27976;236:23203" data-name="Selection control">
                  <div className="bg-[var(--ax-button-bg-default,#461c18)] border border-[var(--ax-button-border-accent,#461c18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-4,4px)] shrink-0 size-[20px]" data-node-id="I179:27976;236:23203;236:23182" data-name="Checkbox box">
                    <div className="relative shrink-0 size-[16px]" data-node-id="I179:27976;236:23203;236:23183" data-name="Check icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckIcon} />
                    </div>
                  </div>
                </div>
              </button>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip relative shrink-0 w-[1080px]" data-node-id="471:46579" data-name="Detail approach question">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="471:46580">
                어떤 흐름으로 소개할까요?
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="471:46581">
                같은 제품 정보를 가져와 글과 사진의 순서를 다르게 구성해요. 작성한 내용은 유지하고 나중에 바꿀 수 있어요.
              </p>
              <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-start overflow-clip relative shrink-0 w-[1080px]" data-node-id="471:46582" data-name="Detail approach choices">
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start p-[var(--ax-space-20,20px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[528px]" data-node-id="471:46583" data-name="Approach / Product">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I471:46583;471:46570">
                    제품 중심
                  </p>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I471:46583;471:46571">
                    사진과 특징부터 보여주고, 규격과 옵션을 명확하게 안내해요.
                  </p>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="I471:46583;471:46572">
                    대표 사진 → 특징·사용 → 규격·옵션 → 제작자 이야기
                  </p>
                  <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I471:46583;471:46573" data-name="Start this approach">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I471:46583;471:46573;213:1242">
                      제품 중심으로 시작
                    </p>
                  </div>
                </div>
                <AxHfDetailApproachStory className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-12,12px)] items-start p-[var(--ax-space-20,20px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[528px]" description="만들게 된 배경과 작가의 과정으로 시작해, 제품의 가치를 전해요." flow="만든 배경 → 작가·과정 → 제품 가치 → 옵션·배송" title="스토리 중심" />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27977" data-name="Section / 작성 중인 제품">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:27978">
                작성 중인 제품
              </p>
              <div className="bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[184px] items-start p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="179:27979" data-name="Selectable product / 칠보 브로치">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[334px]" data-node-id="I179:27979;236:23208">
                  칠보 브로치
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[388px]" data-node-id="I179:27979;236:23209">
                  가격·소재 정보 입력 중
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-disabled,#a3a3a3)] w-[388px]" data-node-id="I179:27979;236:23210">
                  입력 완료 후 선택 가능
                </p>
                <div className="absolute content-stretch flex items-center justify-center p-[var(--ax-space-12,12px)] right-[11px] size-[44px] top-[11px]" data-node-id="I179:27979;236:23211" data-name="Selection control">
                  <div className="bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-4,4px)] shrink-0 size-[20px]" data-node-id="I179:27979;236:23211;236:23186" data-name="Checkbox box" />
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:27980" data-name="Import behavior">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="179:27981">
                기록된 사실부터 가져와요.
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="179:27982">
                제품명·소재·규격·가격·사진을 해당 항목에 채워요. 설명 글은 직접 쓰거나 오른쪽 AI 도움으로 작성할 수 있어요.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-solid border-t content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27983" data-name="Pinned footer">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center min-h-[88px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-16,16px)] relative shrink-0 w-[1080px]" data-node-id="179:27984" data-name="Sticky action bar">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="179:27985">
              두 흐름 모두 같은 제품 정보와 검토 기준을 사용해요.
            </p>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:27986" data-name="Action / 양식 다시 선택">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27986;215:1232">
                양식 다시 선택
              </p>
            </div>
          </div>
        </div>
      </div>
      <button className="absolute block cursor-pointer left-[10px] size-[44px] top-[1015.5px]" data-node-id="1156:72077" data-name="Profile / full-page bottom">
        <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="1156:72078" data-name="Profile / hover and click">
          <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="1156:72079" data-name="Current account avatar">
            <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1156:72079;298:23388" data-name="Avatar">
              <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1156:72079;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
              </div>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}