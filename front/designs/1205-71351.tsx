const imgAxIconHome = "/assets/9cc827a2-bdaa-480c-8fe5-27c19975e244.svg";
const imgAxIconFolderPlus = "/assets/121dba10-8a1e-44f1-8982-95e24c2ae79a.svg";
const imgAxAvatarImageDefault = "/assets/33ca0520-b229-4974-8e72-a75cd67e630a.svg";
const imgIcon = "/assets/9249b862-b9e1-49a2-aa3c-b767f208313f.svg";
const imgIcon1 = "/assets/bb7c9520-a861-4d85-9681-eb686b23b0bd.svg";
const imgIcon2 = "/assets/602f1708-4bab-42c4-a5d8-97c5ce55d066.svg";
const imgIcon3 = "/assets/af98ed46-5895-4e4f-a7e3-d5284a882691.svg";
const imgIcon4 = "/assets/360914ee-8508-4f12-b34a-bdc82519b0cb.svg";
const imgGroup = "/assets/463920b7-550c-48aa-a48d-a1edc98a51f8.svg";
const imgGroup1 = "/assets/6fc9f397-f11d-494d-9662-1b447c84e911.svg";
const imgIcon5 = "/assets/ad8c365d-566e-422f-9abc-9c5b9dffe494.svg";
const imgIcon6 = "/assets/5a9e47f6-c5b6-46db-91af-1fcaa5a9db34.svg";

type AxHfField980SingleLinePlaceholderProps = {
  className?: string;
  hint?: string;
  label?: string;
  showHint?: boolean;
  value?: string;
};

function AxHfField980SingleLinePlaceholder({ className, hint = "입력 안내", label = "항목 이름", showHint = true, value = "내용을 입력하세요." }: AxHfField980SingleLinePlaceholderProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[980px]"} data-node-id="399:24565" data-name="AX / HF / Field / 980 / Single line / Placeholder">
      <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[980px]" data-node-id="399:24566">
        {label}
      </p>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col items-start justify-center min-h-[56px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-[980px]" data-node-id="399:24567" data-name="Input">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[948px]" data-node-id="399:24568">
          {value}
        </p>
      </div>
      {showHint && (
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[980px]" data-node-id="399:24569">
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

export default function Prd04C() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="1205:71351" data-name="PRD-04C / 초안 정리 확인">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1205:71352" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1205:71352;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1205:71352;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1205:71352;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1205:71352;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1205:71352;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1205:71352;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1205:71352;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1205:71352;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I1205:71352;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71352;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I1205:71352;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I1205:71352;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1205:71353" data-name="Navigation / products">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1205:71353;182:14965" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1205:71353;182:14966">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1205:71353;182:14967">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1205:71353;182:14968">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1205:71353;182:14969" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71353;182:14970" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71353;182:14970;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71353;1372:30" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71353;1372:30;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71353;1372:30;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71353;182:14975" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71353;182:14975;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71353;182:14975;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71353;182:14980" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71353;182:14980;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71353;182:14980;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71353;182:14985" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71353;182:14985;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71353;182:14985;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71353;182:14990" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71353;182:14990;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71353;182:14990;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71353;182:14995" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1205:71353;182:14995;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I1205:71353;182:14995;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1205:71353;182:14995;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71353;182:14995;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1205:71353;182:15000" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71353;182:15001" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71353;182:15001;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71353;182:15001;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1205:71353;182:15006" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1205:71353;182:15006;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71353;182:15006;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="1205:71354" data-name="Workspace">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[1.5] not-italic overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[1080px]" data-node-id="1205:71355" data-name="Local screen heading">
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="1205:71356">
            제품 목록
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="1205:71357">
            칠보 팔찌 컬렉션 · 제품 정보와 판매·재고를 관리하세요.
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="1205:71358" data-name="Content viewport">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="1205:71359" data-name="Scrollable content">
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1205:71360" data-name="Search and create">
              <AxHfField980SingleLinePlaceholder className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" hint="" label="제품 검색" showHint={false} value="제품명이나 소재를 입력하세요." />
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1205:71362" data-name="Action / 제품 등록">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1205:71362;213:1242">
                  제품 등록
                </p>
              </div>
            </div>
            <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1205:71363" data-name="Product filters">
              <button className="border-[var(--ax-button-bg-default,#461c18)] border-b-2 border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1205:71364" data-name="Choice / 전체 3">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1205:71364;215:1695">
                  전체 3
                </p>
              </button>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1205:71365" data-name="Choice / 작성 중 1">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1205:71365;215:1655">
                  작성 중 1
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1205:71366" data-name="Choice / 등록 완료 2">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1205:71366;215:1655">
                  등록 완료 2
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-right" data-node-id="1205:71367">
                최근 등록순
              </p>
            </div>
            <div className="bg-[var(--ax-bg-brand-subtle,#f7ecec)] border-[var(--ax-color-brand-700,#6e0000)] border-l-3 border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="1205:71368" data-name="Inventory alert">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-color-brand-700,#6e0000)] whitespace-nowrap" data-node-id="1205:71369">
                재고 보충이 필요해요 · 칠보 미니 참 3개 / 보충 기준 5개
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1205:71370" data-name="Product table">
              <div className="[word-break:break-word] bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch flex font-['Pretendard:Bold'] gap-[var(--ax-space-16,16px)] h-[44px] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-16,16px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1205:71371" data-name="Product table header">
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="1205:71372">
                  제품
                </p>
                <p className="relative shrink-0 w-[104px]" data-node-id="1205:71373">
                  오늘 판매량
                </p>
                <p className="relative shrink-0 w-[120px]" data-node-id="1205:71374">
                  누적 판매량
                </p>
                <p className="relative shrink-0 w-[104px]" data-node-id="1205:71375">
                  현재 재고
                </p>
                <p className="relative shrink-0 text-center w-[120px]" data-node-id="1205:71376">
                  상태
                </p>
                <p className="relative shrink-0 w-[96px]" data-node-id="1205:71377">
                  ​
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[88px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1205:71379" data-name="Product / 칠보 컬러 팔찌">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1205:71379;330:24808" data-name="Product identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1205:71379;330:24809">
                    칠보 컬러 팔찌
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1205:71379;330:24810">
                    컬러·크기별 옵션 · 기본 판매가 30,000원
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[104px]" data-node-id="I1205:71379;330:24811">
                  0개
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[120px]" data-node-id="I1205:71379;330:24812">
                  20개
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[104px]" data-node-id="I1205:71379;330:24813">
                  80개
                </p>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[120px]" data-node-id="I1205:71379;948:47435" data-name="Product status column">
                  <div className="bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch flex items-start justify-center overflow-clip px-[var(--ax-space-8,8px)] py-[4px] relative rounded-[var(--ax-radius-4,4px)] shrink-0" data-node-id="I1205:71379;928:47485" data-name="Product status badge">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-center whitespace-nowrap" data-node-id="I1205:71379;330:24814">
                      등록 완료
                    </p>
                  </div>
                </div>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[36px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[96px]" data-node-id="I1205:71379;330:24815" data-name="Open product information">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71379;330:24815;215:1232">
                    제품 정보
                  </p>
                </a>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[88px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1205:71380" data-name="Product / 칠보 미니 참">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1205:71380;330:24808" data-name="Product identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1205:71380;330:24809">
                    칠보 미니 참
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1205:71380;330:24810">
                    단일 옵션 · 보충 기준 5개
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[104px]" data-node-id="I1205:71380;330:24811">
                  0개
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[120px]" data-node-id="I1205:71380;330:24812">
                  7개
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-color-brand-700,#6e0000)] w-[104px]" data-node-id="I1205:71380;330:24813">
                  3개
                </p>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[120px]" data-node-id="I1205:71380;948:47435" data-name="Product status column">
                  <div className="bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex items-start justify-center overflow-clip px-[var(--ax-space-8,8px)] py-[4px] relative rounded-[var(--ax-radius-4,4px)] shrink-0" data-node-id="I1205:71380;928:47485" data-name="Product status badge">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-color-brand-700,#6e0000)] text-center whitespace-nowrap" data-node-id="I1205:71380;330:24814">
                      보충 필요
                    </p>
                  </div>
                </div>
                <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[36px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[96px]" data-node-id="I1205:71380;330:24815" data-name="Open product information">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1205:71380;330:24815;215:1232">
                    제품 정보
                  </p>
                </a>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[88px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1205:71381" data-name="Product / 새 컬러 팔찌">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1205:71381;330:24808" data-name="Product identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1205:71381;330:24809">
                    새 컬러 팔찌
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1205:71381;330:24810">
                    옵션과 가격 입력을 마치면 등록할 수 있어요.
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[104px]" data-node-id="I1205:71381;330:24811">
                  —
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[120px]" data-node-id="I1205:71381;330:24812">
                  —
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[104px]" data-node-id="I1205:71381;330:24813">
                  —
                </p>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[120px]" data-node-id="I1205:71381;948:47435" data-name="Product status column">
                  <div className="bg-[var(--ax-bg-muted,#f5f5f5)] content-stretch flex items-start justify-center overflow-clip px-[var(--ax-space-8,8px)] py-[4px] relative rounded-[var(--ax-radius-4,4px)] shrink-0" data-node-id="I1205:71381;928:47485" data-name="Product status badge">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-center whitespace-nowrap" data-node-id="I1205:71381;330:24814">
                      입력 필요
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[36px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[96px]" data-node-id="I1205:71381;330:24815" data-name="Action / 이어서 입력">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1205:71381;330:24815;215:1232">
                    이어서 입력
                  </p>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1205:71382">
              판매를 기록하면 판매량과 재고가 함께 갱신돼요.
            </p>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1205:71383">
              입력 중인 제품은 판매·재고 집계에서 제외돼요.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-inverse,rgba(0,0,0,0.4))] h-[1080px] left-0 top-0 w-[1920px]" data-node-id="1209:72528" data-name="Modal dim / 초안 정리" />
      <div className="absolute bg-[var(--surface\/paper,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[600px] overflow-clip p-[var(--ax-space-32,32px)] rounded-[var(--ax-radius-12,12px)] top-[420px] w-[720px]" data-node-id="1209:72529" data-name="Dialog / 작성 중 제품 휴지통">
        <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--text\/primary,#141414)] w-full" data-node-id="1209:72530">
          작성 중인 제품을 정리할까요?
        </p>
        <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--text\/secondary,#666)] w-full" data-node-id="1209:72531">
          <p className="leading-[1.5] mb-0">새 컬러 팔찌 초안을 휴지통으로 옮겨요.</p>
          <p className="leading-[1.5]">옮긴 뒤에도 휴지통에서 복원할 수 있어요.</p>
        </div>
        <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="1209:72532" data-name="Actions">
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1209:72533" data-name="Action / 계속 작성">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1209:72533;215:1232">
              계속 작성
            </p>
          </div>
          <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1209:72539" data-name="Action / 휴지통으로">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1209:72539;213:1242">
              휴지통으로
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}