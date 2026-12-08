const imgAxIconHome = "/assets/396d4ac5-b2e5-4021-b5c2-5c64d6b45874.svg";
const imgAxIconFolderPlus = "/assets/83d1dc94-ba01-43ab-867f-a190f8ece211.svg";
const imgUploadedBrandImage = "/assets/e226f342-6b9b-4139-984b-ff7a38c7f36b.png";
const imgAxAvatarImageDefault = "/assets/cd107fee-27ea-499b-adae-be66bfecbe4f.svg";
const imgIcon = "/assets/014fc064-05ae-4525-a703-6b80903df30e.svg";
const imgIcon1 = "/assets/b58ba9c0-901b-4275-9eb0-a412455b1c7e.svg";
const imgIcon2 = "/assets/2a4eed60-be15-45fe-94db-a72278cc6305.svg";
const imgIcon3 = "/assets/94e6b39c-f2fe-4059-a833-917bed1ce7a7.svg";
const imgIcon4 = "/assets/16ed1814-8fb0-4354-983c-d26ccfd62136.svg";
const imgGroup = "/assets/9c291023-1c2f-4104-b0eb-56a65d1bf48f.svg";
const imgGroup1 = "/assets/ab1fcfd6-05f1-4927-9cdf-fb83ea9a35f7.svg";
const imgIcon5 = "/assets/6cd6e6c8-fb20-4851-8d38-4a13af4cc627.svg";
const imgIcon6 = "/assets/c77b892c-b61d-43dc-8cdf-2eccec213c83.svg";
const imgAxIconX = "/assets/8bceaa80-ae61-43e4-b150-dc5b01dd8364.svg";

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

export default function DocHover() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] relative size-full" data-node-id="1151:3" data-name="DOC / 수정안 비교 / 도움말 Hover">
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] h-[1080px] items-start left-0 overflow-clip p-[var(--ax-space-0,0px)] top-0 w-[1920px]" data-node-id="1151:4" data-name="Origin screen / aiCompare">
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1151:5" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:5;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1151:5;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1151:5;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1151:5;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1151:5;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1151:5;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1151:5;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1151:5;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I1151:5;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-16,16px)] h-[1080px] items-start pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1151:6" data-name="Navigation / docs">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1151:6;182:15012" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1151:6;182:15013">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1151:6;182:15014">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1151:6;182:15015">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1151:6;182:15016" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:6;182:15017" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:6;182:15017;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:6;1372:35" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:6;1372:35;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:6;1372:35;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:6;182:15022" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:6;182:15022;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:6;182:15022;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:6;182:15027" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:6;182:15027;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:6;182:15027;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:6;182:15032" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:6;182:15032;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:6;182:15032;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:6;182:15037" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:6;182:15037;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:6;182:15037;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:6;182:15042" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1151:6;182:15042;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I1151:6;182:15042;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1151:6;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:6;182:15042;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1151:6;182:15047" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:6;182:15048" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:6;182:15048;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:6;182:15048;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1151:6;182:15053" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I1151:6;182:15053;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:6;182:15053;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1216px]" data-node-id="1151:7" data-name="Document column">
          <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip pb-[var(--ax-space-16,16px)] pl-[88px] pr-[var(--ax-space-32,32px)] pt-[32px] relative shrink-0 w-full" data-node-id="1158:83640" data-name="Fixed document header">
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1096px]" data-node-id="1158:83641" data-name="Title and actions">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="1158:83642" data-name="Document identity">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="1158:83643">
                  칠보 팔찌 펀딩 상세페이지
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="1158:83644">
                  칠보 팔찌 컬렉션 · 펀딩 상세페이지
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:83645" data-name="Action / 문서 관리">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:83645;215:1232">
                  문서 관리
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:83646" data-name="Action / 참고 제품">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1158:83646;215:1232">
                  참고 제품
                </p>
              </div>
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1158:83647" data-name="Action / 검토하기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1158:83647;213:1242">
                  검토하기
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[1096px]" data-node-id="1158:83648" data-name="Save state">
              <p className="flex-[1_0_0] min-w-px relative" data-node-id="1158:83649">
                변경 내용 저장됨
              </p>
              <p className="relative shrink-0 text-right w-[120px]" data-node-id="1158:83650">
                작성 완료 2/8
              </p>
            </div>
            <div className="bg-[var(--line\/divider,#ddd)] h-[4px] overflow-clip relative shrink-0 w-[1216px]" data-node-id="1158:83660" data-name="작성 완료 프로그레스">
              <div className="absolute bg-[var(--ax-button-bg-default,#461c18)] h-[4px] left-0 top-0 w-[274px]" data-node-id="I1158:83660;1116:963" data-name="Verified completion" />
            </div>
            <div className="border-[var(--line\/divider,#ddd)] border-b border-solid content-stretch cursor-pointer flex h-[44px] items-center p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1158:83651" data-name="Fixed document outline">
              <a className="border-[var(--ax-border-default,#e4e1de)] border-b-2 border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83652" data-name="Choice / F01 소개">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1158:83652;215:1695">
                  1. 사진
                </p>
              </a>
              <a className="border-[var(--ax-button-bg-default,#461c18)] border-b-2 border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83653" data-name="Choice / F02 특징">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83653;215:1655">
                  2. 제품 소개
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83654" data-name="Choice / F03 배경">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83654;215:1655">
                  3. 특징·규격
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83655" data-name="Choice / F04 리워드">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83655;215:1655">
                  4. 리워드 구성
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83656" data-name="Choice / F05 예산">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83656;215:1655">
                  5. 만든 배경
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83657" data-name="Choice / F06 제작·배송">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83657;215:1655">
                  6. 예산
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83658" data-name="Choice / F07 이미지">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83658;215:1655">
                  7. 제작·배송
                </p>
              </a>
              <a className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1158:83659" data-name="Choice / F08 안내">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1158:83659;215:1655">
                  8. 안내
                </p>
              </a>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-h-px overflow-x-clip overflow-y-auto px-[88px] py-[var(--ax-space-0,0px)] relative w-full" data-node-id="1151:29" data-name="Document scroll viewport">
            <div className="content-stretch flex flex-col items-start px-[var(--ax-space-0,0px)] py-[24px] relative shrink-0 w-[1000px]" data-node-id="1151:30" data-name="Document step content">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-32,32px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="1151:31" data-name="Document section / F01">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-[850px]" data-node-id="I1151:31;138:1331">
                  01 · 프로젝트 소개
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[850px]" data-node-id="I1151:31;138:1332">
                  선택한 제품의 기본 정보는 가져왔어요. 소개글을 직접 쓰거나 AI 도움을 받아보세요.
                </p>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start leading-[1.5] not-italic overflow-clip pb-[8px] relative rounded-[var(--ax-radius-8,8px)] shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1151:31;138:1333" data-name="Imported facts">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-[800px]" data-node-id="I1151:31;138:1334">
                    칠보 컬러 팔찌 · 칠보 미니 목걸이
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-[800px]" data-node-id="I1151:31;138:1335">
                    소재: 칠보 장식·은 체인 / 팔찌: S 16cm·M 18cm / 목걸이: 체인 45cm
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1151:31;138:1336" data-name="Field / 프로젝트 소개 · 필수">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[950px]" data-node-id="I1151:31;138:1336;400:24292">
                    프로젝트 소개(필수)
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start min-h-[104px] overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[950px]" data-node-id="I1151:31;138:1336;400:24293" data-name="Input">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[918px]" data-node-id="I1151:31;138:1336;400:24294">
                      프로젝트를 시작한 배경과 소개를 작성해주세요.
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[950px]" data-node-id="I1151:31;138:1336;400:24295">
                    기록된 사실을 참고하되, 설명 글은 직접 확인해 작성해요.
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1151:31;138:1342" data-name="Section actions">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1151:31;138:1343">
                    직접 검토 필요
                  </p>
                  <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="I1151:31;138:1344" data-name="Action / 항목 저장">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:31;138:1344;215:1232">
                      항목 저장
                    </p>
                  </div>
                  <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="I1151:31;138:1346" data-name="Action / AI 도움">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:31;138:1346;215:1232">
                      AI 도움
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-24,24px)] items-center justify-between pb-[var(--ax-space-20,20px)] pt-[var(--ax-space-24,24px)] px-[88px] relative shrink-0 w-[1216px]" data-node-id="1151:32" data-name="Document step footer">
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[112px]" data-node-id="I1151:32;1114:125" data-name="Step previous">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1151:32;1114:125;215:1232">
                이전
              </p>
            </a>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[640px] whitespace-pre-wrap" data-node-id="I1151:32;1114:131">{`현재 제품 소개 · 2/8   /   작성 완료 2/8`}</p>
            <a className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[160px]" data-node-id="I1151:32;1114:132" data-name="Step next">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I1151:32;1114:132;213:1242">
                다음 단계
              </p>
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,black)] border-l border-solid content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[400px]" data-node-id="1151:33" data-name="Right AI panel">
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-24,24px)] relative shrink-0 w-full" data-node-id="1151:34" data-name="AI fixed context">
            <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1151:35" data-name="AI panel title and sources">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1151:36">
                AI 어시
              </p>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1151:37" data-name="Action / 참고 자료">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1151:37;215:1232">
                  참고 자료
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="1151:38">
              선택 항목 · 제품 소개
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start max-h-[906px] min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="1151:41" data-name="AI message viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-end overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-16,16px)] px-[var(--ax-space-24,24px)] relative shrink-0 w-full" data-node-id="1151:42" data-name="AI independent scroll content">
              <div className="bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip p-[12px] relative rounded-[var(--ax-radius-8,8px)] shrink-0" data-node-id="1151:43" data-name="User request">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[172px]" data-node-id="1151:45">
                  제품 소개 내용을 다듬어줘.
                </p>
              </div>
              <div className="[word-break:break-word] bg-[var(--ax-bg-subtle,#fafafa)] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="1151:46" data-name="AI response">
                <p className="relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1151:48">
                  제품 소개 내용을 정리했어요. 수정안을 비교한 뒤 반영해 주세요.
                </p>
                <p className="relative shrink-0 text-[13px] text-[color:var(--ax-text-secondary,black)] w-full" data-node-id="1151:49">
                  참고 · 제품 정보·브랜드 소개
                </p>
              </div>
              <div className="content-center cursor-pointer flex flex-wrap gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1151:50" data-name="AI answer actions">
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1151:51" data-name="Action / 수정안 비교">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1151:51;213:1242">
                    수정안 비교
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1151:52" data-name="Action / 할 일로 정리">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:52;215:1232">
                    할 일로 정리
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-solid border-t content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1151:53" data-name="AI composer">
            <div className="flex flex-row items-center self-stretch" data-node-id="1151:54">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-full items-start justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[279px]" data-name="AI 요청 입력">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ink,#22252d)] w-full" data-node-id="I1151:54;138:1308">
                  바꿀 내용을 입력하세요.
                </p>
              </div>
            </div>
            <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[48px] items-center justify-center px-[var(--ax-space-24,24px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[80px]" data-node-id="1151:55" data-name="Action / 보내기">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1151:55;213:1302">
                보내기
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute bg-[var(--ax-bg-inverse,rgba(0,0,0,0.4))] h-[var(--wf-canvas-height,1080px)] left-0 top-1/2 w-[var(--wf-canvas-width,1920px)]" data-node-id="1151:57" data-name="Dialog dim / shared" />
      <div className="absolute content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[480px] p-[var(--ax-space-32,32px)] rounded-[var(--ax-radius-8,8px)] top-[333px] w-[960px]" data-node-id="1151:58" data-name="Dialog panel / aiCompare">
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid inset-0 rounded-[var(--ax-radius-8,8px)]" data-node-id="1151:59" data-name="Dialog surface / shared" />
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="1151:60" data-name="Modal introduction">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1151:61" data-name="Heading">
            <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] items-center min-h-[48px] min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="1151:64" data-name="Dialog header / shared">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1151:64;273:414">
                기존 글과 수정안을 비교하세요.
              </p>
              <div className="content-stretch cursor-pointer flex items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[6px] shrink-0 size-[44px]" data-node-id="I1151:64;273:415" data-name="Close control">
                <div className="relative shrink-0 size-[20px]" data-node-id="I1151:64;273:415;215:1588" data-name="AX / Icon / x">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
                </div>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1151:65">
            01 프로젝트 소개
          </p>
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-24,24px)] h-[180px] isolate items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1151:66" data-name="Before and proposed">
          <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-full items-start min-w-px not-italic overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] text-[color:var(--ax-text-primary,#222)] z-[2]" data-node-id="1151:67" data-name="Before">
            <p className="font-['Pretendard:Bold'] leading-[1.5] relative shrink-0 text-[19px] w-full" data-node-id="1151:68">
              현재 작성 상태
            </p>
            <div className="font-['Pretendard:Regular'] leading-[0] relative shrink-0 text-[17px] w-full" data-node-id="1151:69">
              <p className="leading-[1.5] mb-0">아직 작성한 소개글이 없어요.</p>
              <p className="leading-[1.5]">AI 제안을 확인하고 첫 소개글로 반영할 수 있어요.</p>
            </div>
          </div>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] h-full isolate items-start min-w-px p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] z-[1]" data-node-id="1151:70" data-name="After">
            <div className="content-stretch flex gap-[8px] isolate items-center relative shrink-0 w-[386px] z-[2]" data-node-id="1151:71" data-name="AI 수정안 / contextual help">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] h-full leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[82.5px] z-[2]">AI 수정안</p>
              <div className="relative shrink-0 size-[24px] z-[1]" data-node-id="1151:73" data-name="수정안 반영 / 도움말">
                <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-button-bg-default,#461c18)] border-solid content-stretch flex items-center justify-center left-[2px] overflow-clip rounded-[10px] size-[20px] top-[2px]" data-node-id="I1151:73;1150:71541" data-name="Question control">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-button-bg-default,#461c18)] whitespace-nowrap" data-node-id="I1151:73;1150:71542">
                    ?
                  </p>
                </div>
                <div className="[word-break:break-word] absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col font-['Pretendard:Regular'] gap-[8px] items-start leading-[1.5] left-0 not-italic overflow-clip p-[16px] rounded-[8px] text-[17px] text-[color:var(--ax-text-primary,#222)] top-[32px] w-[300px]" data-node-id="I1151:73;1150:71543" data-name="Help popover">
                  <p className="relative shrink-0 w-[268px]" data-node-id="I1151:73;1150:71544">
                    수정안 반영
                  </p>
                  <p className="relative shrink-0 w-[268px]" data-node-id="I1151:73;1150:71545">
                    반영 후 직접 수정·저장·검토할 수 있어요.
                  </p>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content] z-[1]" data-node-id="1151:74">
              칠보의 색을 일상의 장신구로 전하는 팔찌와 목걸이를 소개합니다. 이번 펀딩에서는 제품 구성과 제작·판매 과정을 확인하고 고객 반응을 다음 작업에 활용하려 합니다.
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center justify-end overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1151:75" data-name="Apply actions">
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="1151:76" data-name="Footer flexible space" />
          <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1151:77" data-name="Action / 취소">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1151:77;215:1397">
              취소
            </p>
          </div>
          <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1151:78" data-name="Action / 확인하고 반영">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1151:78;213:1242">
              확인하고 반영
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}