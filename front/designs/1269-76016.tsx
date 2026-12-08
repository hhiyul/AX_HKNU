const imgAxIconHome = "/assets/cbe84a1e-d0d4-4c89-85af-4bdce3a402c0.svg";
const imgAxIconFolderPlus = "/assets/ad31a221-a8ea-42b3-999a-3f890d799510.svg";
const imgWorkspaceHome = "/assets/f1a3084a-3b9a-4568-b463-080071e69383.svg";
const imgAxAvatarImageDefault = "/assets/b88fb63d-01b3-4a4f-9291-a335938e98b7.svg";
const imgIcon = "/assets/c3f103cf-fcc4-4060-a574-15615b1ff2d7.svg";
const imgIcon1 = "/assets/1c2ca57b-caa1-44d2-9e9f-605ae54a7634.svg";
const imgIcon2 = "/assets/1a4be933-61b5-4b19-905e-39c4175a8599.svg";
const imgIcon3 = "/assets/23c204d9-0f07-4a7a-ac9a-c4205f92b125.svg";
const imgIcon4 = "/assets/4b1d9c04-bed9-47ea-b510-245594ffbb63.svg";
const imgGroup = "/assets/e053fe49-77b4-4c5a-9dd4-1cf738ba684e.svg";
const imgGroup1 = "/assets/fc70d15c-bd9e-4ac1-8938-77154e311269.svg";
const imgIcon5 = "/assets/a1933c61-859d-4d3c-9cc1-eebb1e993de1.svg";
const imgIcon6 = "/assets/7bc1c28a-70b4-4d37-9421-397c9788bfc8.svg";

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

export default function Ws01R() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] items-start relative size-full" data-node-id="1269:76016" data-annotations="홈 / 선택한 브랜드의 최근 작업. 최근 문서·프로젝트·할 일은 activeBrandId 범위만 사용합니다. 브랜드 변경 시 표시 내용을 다시 조회합니다." data-name="WS-01R / 워크스페이스 홈 · 최근 작업 있음">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1269:76017" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1269:76017;182:15294">
          AX
        </p>
        <div className="absolute left-[10px] size-[44px] top-[59px]" data-node-id="I1269:76017;1123:1449" data-name="Workspace home / 44px hit area">
          <div className="absolute left-[10px] size-[24px] top-[10px]" data-node-id="I1269:76017;182:15295" data-name="Workspace home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWorkspaceHome} />
          </div>
        </div>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1269:76017;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1269:76017;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1269:76017;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1269:76017;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1269:76017;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1269:76017;1391:76324" data-name="Brand list">
          <div className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I1269:76017;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1269:76017;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I1269:76017;1391:76325;1391:76323" data-name="Selected brand outline" />
          </div>
          <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I1269:76017;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1269:76018" data-name="Navigation / workspace">
        <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1269:76018;182:15247" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1269:76018;182:15248">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1269:76018;182:15249">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1269:76018;182:15250">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1269:76018;182:15251" data-name="Work menus">
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1269:76018;182:15252" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1269:76018;182:15252;182:14910">
              홈
            </p>
          </div>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1269:76018;1372:60" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1269:76018;1372:60;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1269:76018;1372:60;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1269:76018;182:15257" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1269:76018;182:15257;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1269:76018;182:15257;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1269:76018;182:15262" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1269:76018;182:15262;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1269:76018;182:15262;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1269:76018;182:15267" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1269:76018;182:15267;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1269:76018;182:15267;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1269:76018;182:15272" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1269:76018;182:15272;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1269:76018;182:15272;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1269:76018;182:15277" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1269:76018;182:15277;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I1269:76018;182:15277;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1269:76018;182:15277;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1269:76018;182:15277;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1269:76018;182:15282" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1269:76018;182:15283" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1269:76018;182:15283;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1269:76018;182:15283;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1269:76018;182:15288" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1269:76018;182:15288;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1269:76018;182:15288;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-0,0px)] h-full items-center min-w-px overflow-clip relative" data-node-id="1269:76019" data-name="Workspace">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-center min-h-px overflow-x-clip overflow-y-auto px-[88px] py-[var(--ax-space-32,32px)] relative w-full" data-node-id="1269:76022" data-name="Content scroll">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start overflow-clip relative shrink-0 w-[1080px]" data-node-id="1269:76023" data-name="Reading column">
            <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="1269:76025" data-name="Workspace heading and brand creation">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] h-full leading-[1.5] min-w-px not-italic relative text-[32px] text-[color:var(--ax-text-primary,#222)]">작가님, 오늘은 어떤 작업을 할까요?</p>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1269:76027" data-name="Brand create / Entry from workspace">
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1269:76027;215:1232">
                  새 브랜드 등록
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[min-content]" data-node-id="1269:76028">
              브랜드 공통 작업을 살펴보거나, 프로젝트를 골라 이어가세요.
            </p>
            <AxHfNotice body="칠보 팔찌 컬렉션 · 펀딩 상세페이지를 작성하고 있어요." className="[word-break:break-word] bg-[var(--ax-bg-subtle,#fafafa)] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" title="최근 작업" />
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] h-[72px] items-center px-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1269:76030" data-name="ROW / 제품 정보 정리">
              <div className="content-stretch flex flex-[1_0_0] flex-col h-[29px] items-start min-w-px overflow-clip relative" data-node-id="I1269:76030;402:23951" data-name="Record title">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] h-[29px] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left w-full" data-node-id="I1269:76030;183:15301">
                  제품 정보 정리
                </p>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[200px]" data-node-id="I1269:76030;183:15302">
                프로젝트 작업
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[160px]" data-node-id="I1269:76030;183:15303">
                제품 등록·재고
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-right w-[80px]" data-node-id="I1269:76030;183:15304">
                열기
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] h-[72px] items-center px-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1269:76031" data-name="ROW / 펀딩 페이지 작성">
              <div className="content-stretch flex flex-[1_0_0] flex-col h-[29px] items-start min-w-px overflow-clip relative" data-node-id="I1269:76031;402:23951" data-name="Record title">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] h-[29px] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left w-full" data-node-id="I1269:76031;183:15301">
                  펀딩 페이지 작성
                </p>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[200px]" data-node-id="I1269:76031;183:15302">
                프로젝트 문서
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[160px]" data-node-id="I1269:76031;183:15303">
                제품·리워드·예산
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-right w-[80px]" data-node-id="I1269:76031;183:15304">
                열기
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] h-[72px] items-center px-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1269:76032" data-name="ROW / 프로젝트 사업계획서">
              <div className="content-stretch flex flex-[1_0_0] flex-col h-[29px] items-start min-w-px overflow-clip relative" data-node-id="I1269:76032;402:23951" data-name="Record title">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] h-[29px] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left w-full" data-node-id="I1269:76032;183:15301">
                  프로젝트 사업계획서
                </p>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[200px]" data-node-id="I1269:76032;183:15302">
                프로젝트 문서
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[160px]" data-node-id="I1269:76032;183:15303">
                고객·시장·재무
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-right w-[80px]" data-node-id="I1269:76032;183:15304">
                열기
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] h-[72px] items-center px-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1269:76033" data-name="ROW / 브랜드 사업계획서">
              <div className="content-stretch flex flex-[1_0_0] flex-col h-[29px] items-start min-w-px overflow-clip relative" data-node-id="I1269:76033;402:23951" data-name="Record title">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] h-[29px] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left w-full" data-node-id="I1269:76033;183:15301">
                  브랜드 사업계획서
                </p>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[200px]" data-node-id="I1269:76033;183:15302">
                브랜드 공통
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[160px]" data-node-id="I1269:76033;183:15303">
                브랜드 전체
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-right w-[80px]" data-node-id="I1269:76033;183:15304">
                열기
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] h-[72px] items-center px-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1269:76034" data-name="ROW / SNS 글 작성">
              <div className="content-stretch flex flex-[1_0_0] flex-col h-[29px] items-start min-w-px overflow-clip relative" data-node-id="I1269:76034;402:23951" data-name="Record title">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] h-[29px] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left w-full" data-node-id="I1269:76034;183:15301">
                  SNS 글 작성
                </p>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[200px]" data-node-id="I1269:76034;183:15302">
                프로젝트 문서
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[160px]" data-node-id="I1269:76034;183:15303">
                본문·이미지
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-right w-[80px]" data-node-id="I1269:76034;183:15304">
                열기
              </p>
            </a>
            <div className="content-start cursor-pointer flex flex-wrap gap-[var(--ax-space-12,12px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="1269:76035" data-name="Actions">
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1269:76036" data-name="ACTION / 최근 문서 이어가기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1269:76036;213:1242">
                  최근 문서 이어가기
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1269:76037" data-name="ACTION / 프로젝트 선택">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1269:76037;215:1232">
                  프로젝트 선택
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1269:76038" data-name="ACTION / 브랜드 정보 정리">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1269:76038;215:1232">
                  브랜드 정보 정리
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}