const imgAxIconHome = "/assets/97de2481-0c96-480b-87a3-887205c78689.svg";
const imgAxIconFolderPlus = "/assets/4c0f48b9-2fc3-4bde-850f-e28d35abf370.svg";
const imgAxAvatarImageDefault = "/assets/bd68d24d-6af7-44aa-8d7e-e69e40907f94.svg";
const imgIcon = "/assets/189cb739-bf51-4a23-9729-742f5f436363.svg";
const imgIcon1 = "/assets/27e2c927-a4e0-4dc6-af32-5bdd5270d15b.svg";
const imgIcon2 = "/assets/8ca72dfd-a3b9-4fbc-9a1f-3bd6858cd9e7.svg";
const imgIcon3 = "/assets/4769e5b7-8d79-4554-a3c5-30c7e7c01bdc.svg";
const imgIcon4 = "/assets/efef76ab-699b-4eaf-8aba-f5cc80b86ff2.svg";
const imgGroup = "/assets/5aa2f3ea-bc0d-4839-b349-5145a8d705e5.svg";
const imgGroup1 = "/assets/ff057b08-75ff-4365-9635-69718bf9e2c0.svg";
const imgIcon5 = "/assets/7a82aeb6-a183-434b-9866-a55f4cfe56ca.svg";
const imgIcon6 = "/assets/f9f97ea4-8f21-4345-8c2b-1e980f298bf6.svg";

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

export default function DocStory58() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="1113:50396" data-name="DOC / story / 5·8 / 리워드 구성">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1113:50397" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50397;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1113:50397;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1113:50397;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1113:50397;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1113:50397;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1113:50397;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1113:50397;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1113:50397;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I1113:50397;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50397;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I1113:50397;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I1113:50397;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1113:50398" data-name="Navigation / docs">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1113:50398;182:15012" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1113:50398;182:15013">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1113:50398;182:15014">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1113:50398;182:15015">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1113:50398;182:15016" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1113:50398;182:15017" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50398;182:15017;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1113:50398;1372:35" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1113:50398;1372:35;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50398;1372:35;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1113:50398;182:15022" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1113:50398;182:15022;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50398;182:15022;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1113:50398;182:15027" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1113:50398;182:15027;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50398;182:15027;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1113:50398;182:15032" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1113:50398;182:15032;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50398;182:15032;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1113:50398;182:15037" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1113:50398;182:15037;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50398;182:15037;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1113:50398;182:15042" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1113:50398;182:15042;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I1113:50398;182:15042;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1113:50398;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50398;182:15042;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1113:50398;182:15047" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1113:50398;182:15048" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1113:50398;182:15048;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50398;182:15048;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1113:50398;182:15053" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1113:50398;182:15053;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50398;182:15053;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1216px]" data-node-id="1113:50399" data-name="Document column">
        <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip pb-[var(--ax-space-16,16px)] pl-[88px] pr-[var(--ax-space-32,32px)] pt-[var(--ax-space-32,32px)] relative shrink-0 w-full" data-node-id="1113:50400" data-name="Fixed document header">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1113:50401" data-name="Title and actions">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="1113:50402" data-name="Document identity">
              <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="1113:50403">
                칠보 팔찌 펀딩 상세페이지
              </p>
              <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="1113:50404">
                칠보 팔찌 컬렉션 · 펀딩용 · 스토리 중심
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1113:50405" data-name="Action / 문서 관리">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50405;215:1232">
                문서 관리
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1113:50406" data-name="CONFIG / STORY">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50406;215:1232">
                구성·제품 변경
              </p>
            </div>
            <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1113:50407" data-name="Action / 검토하기">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1113:50407;213:1242">
                검토하기
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1113:50408" data-name="Save state">
            <p className="flex-[1_0_0] min-w-px relative" data-node-id="1113:50409">
              변경 내용 저장됨
            </p>
            <p className="relative shrink-0 text-right w-[120px]" data-node-id="1113:50410">
              작성 완료 2/8
            </p>
          </div>
          <div className="bg-[var(--line\/divider,#ddd)] h-[4px] overflow-clip relative shrink-0 w-[1216px]" data-node-id="1116:5287" data-name="작성 완료 프로그레스">
            <div className="absolute bg-[var(--ax-button-bg-default,#461c18)] h-[4px] left-0 top-0 w-[274px]" data-node-id="I1116:5287;1116:963" data-name="Verified completion" />
          </div>
          <div className="border-[var(--line\/divider,#ddd)] border-b border-solid content-stretch flex h-[44px] items-center p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1113:50411" data-name="Fixed document outline">
            <a className="border-[var(--ax-border-default,#e4e1de)] border-b-2 border-solid content-stretch cursor-pointer flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1113:50412" data-name="STORY TOC / 배경">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50412;215:1695">
                1. 만든 배경
              </p>
            </a>
            <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1113:50413" data-name="STORY TOC / 작품">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50413;215:1655">
                2. 제품 소개
              </p>
            </a>
            <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1113:50414" data-name="STORY TOC / 사진">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50414;215:1655">
                3. 사진
              </p>
            </a>
            <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1113:50415" data-name="STORY TOC / 특징">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50415;215:1655">
                4. 특징·규격
              </p>
            </a>
            <div className="border-[var(--ax-button-bg-default,#461c18)] border-b-2 border-solid content-stretch flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1113:50416" data-name="STORY TOC / 옵션">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50416;215:1655">
                5. 리워드 구성
              </p>
            </div>
            <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1113:50417" data-name="STORY TOC / 예산">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50417;215:1655">
                6. 예산
              </p>
            </a>
            <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1113:50418" data-name="STORY TOC / 배송">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50418;215:1655">
                7. 제작·배송
              </p>
            </a>
            <a className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center min-w-px p-[8px] relative" data-node-id="1113:50419" data-name="STORY TOC / 안내">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1113:50419;215:1655">
                8. 안내
              </p>
            </a>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-h-px overflow-x-clip overflow-y-auto px-[88px] py-[var(--ax-space-0,0px)] relative w-full" data-node-id="1113:50420" data-name="Document scroll viewport">
          <div className="content-stretch flex flex-col gap-[24px] items-start px-[var(--ax-space-0,0px)] py-[24px] relative shrink-0 w-[1000px]" data-node-id="1113:50421" data-name="Document step content">
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-32,32px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="1113:50426" data-name="STORY / 옵션">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-[850px]" data-node-id="I1113:50426;138:1394">
                04 · 리워드 구성
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[850px]" data-node-id="I1113:50426;138:1395">
                제품·옵션과 포함 개수를 조합하고 할인 후 펀딩 가격을 정하세요.
              </p>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1113:50426;138:1396" data-name="Field / 리워드명 · 필수">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[950px]" data-node-id="I1113:50426;138:1396;400:24297">
                  리워드명(필수)
                </p>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start justify-center min-h-[56px] overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[950px]" data-node-id="I1113:50426;138:1396;400:24298" data-name="Input">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[918px]" data-node-id="I1113:50426;138:1396;400:24299">
                    팔찌 2개 + 목걸이 1개 세트
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1113:50426;138:1401" data-name="Structured table">
                <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] content-stretch flex font-['Pretendard:Bold'] gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-16,16px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1113:50426;138:1402" data-name="Table header">
                  <p className="flex-[1_0_0] min-w-px relative" data-node-id="I1113:50426;138:1403">
                    제품·옵션
                  </p>
                  <p className="relative shrink-0 w-[144px]" data-node-id="I1113:50426;138:1404">
                    기본 판매가
                  </p>
                  <p className="relative shrink-0 w-[96px]" data-node-id="I1113:50426;138:1405">
                    포함 수량
                  </p>
                  <p className="relative shrink-0 w-[144px]" data-node-id="I1113:50426;138:1406">
                    기본가 합계
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="I1113:50426;138:1407" data-name="Table row / 팔찌 · 레드/S">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1113:50426;138:1407;138:1310">
                    팔찌 · 레드/S
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[144px]" data-node-id="I1113:50426;138:1407;138:1311" data-name="B">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50426;138:1407;138:1311;138:1308">
                      30,000원
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[96px]" data-node-id="I1113:50426;138:1407;138:1313" data-name="C">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50426;138:1407;138:1313;138:1308">
                      2개
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[144px]" data-node-id="I1113:50426;138:1407;138:1315" data-name="D">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50426;138:1407;138:1315;138:1308">
                      60,000원
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] h-[80px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="I1113:50426;138:1415" data-name="Table row / 미니 목걸이 · 기본">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1113:50426;138:1415;138:1310">
                    미니 목걸이 · 기본
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[144px]" data-node-id="I1113:50426;138:1415;138:1311" data-name="B">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50426;138:1415;138:1311;138:1308">
                      50,000원
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[96px]" data-node-id="I1113:50426;138:1415;138:1313" data-name="C">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50426;138:1415;138:1313;138:1308">
                      1개
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[48px] items-start justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[144px]" data-node-id="I1113:50426;138:1415;138:1315" data-name="D">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50426;138:1415;138:1315;138:1308">
                      50,000원
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1113:50426;138:1423" data-name="Action / 구성 제품 추가">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50426;138:1423;215:1232">
                  구성 제품 추가
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1113:50426;138:1425" data-name="Reward price">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="I1113:50426;138:1426" data-name="Field / 할인 방식">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[306px]" data-node-id="I1113:50426;138:1426;400:24302">
                    할인 방식
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start min-h-[56px] overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[306px]" data-node-id="I1113:50426;138:1426;400:24303" data-name="Input">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[274px]" data-node-id="I1113:50426;138:1426;400:24304">
                      할인율
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="I1113:50426;138:1431" data-name="Field / 할인율">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[306px]" data-node-id="I1113:50426;138:1431;400:24302">
                    할인율
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start min-h-[56px] overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[306px]" data-node-id="I1113:50426;138:1431;400:24303" data-name="Input">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[274px]" data-node-id="I1113:50426;138:1431;400:24304">
                      10%
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="I1113:50426;138:1436" data-name="Field / 제공 수량 · 필수">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[306px]" data-node-id="I1113:50426;138:1436;400:24302">
                    제공 수량(필수)
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start min-h-[56px] overflow-clip px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[306px]" data-node-id="I1113:50426;138:1436;400:24303" data-name="Input">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[274px]" data-node-id="I1113:50426;138:1436;400:24304">
                      30세트
                    </p>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[8px] items-start leading-[1.5] not-italic overflow-clip px-[var(--ax-space-24,24px)] py-[16px] relative rounded-[var(--ax-radius-8,8px)] shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1113:50426;138:1441" data-name="Discount calculation">
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-[800px]" data-node-id="I1113:50426;138:1442">
                  기본가 합계 110,000원 − 할인 11,000원
                </p>
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-[800px]" data-node-id="I1113:50426;138:1443">
                  최종 펀딩 가격 99,000원
                </p>
                <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[800px]" data-node-id="I1113:50426;138:1444">
                  제품의 기본 판매가는 유지하고 이 리워드에만 적용해요.
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1113:50426;138:1445" data-name="Action / 리워드 추가">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50426;138:1445;215:1232">
                  리워드 추가
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I1113:50426;138:1448" data-name="Section actions">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1113:50426;138:1449">
                  직접 검토 필요
                </p>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="I1113:50426;138:1450" data-name="Action / 항목 저장">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50426;138:1450;215:1232">
                    항목 저장
                  </p>
                </div>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="I1113:50426;138:1452" data-name="Action / AI 도움">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50426;138:1452;215:1232">
                    AI 도움
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute left-0 opacity-0 size-px top-[32px]" data-node-id="1113:50431" data-name="STORY ANCHOR / 배경" />
          <div className="absolute left-0 opacity-0 size-px top-[535px]" data-node-id="1113:50432" data-name="STORY ANCHOR / 작품" />
          <div className="absolute left-0 opacity-0 size-px top-[1044px]" data-node-id="1113:50433" data-name="STORY ANCHOR / 사진" />
          <div className="absolute left-0 opacity-0 size-px top-[1738px]" data-node-id="1113:50434" data-name="STORY ANCHOR / 특징" />
          <div className="absolute left-0 opacity-0 size-px top-[2351px]" data-node-id="1113:50435" data-name="STORY ANCHOR / 옵션" />
          <div className="absolute left-0 opacity-0 size-px top-[3345px]" data-node-id="1113:50436" data-name="STORY ANCHOR / 예산" />
          <div className="absolute left-0 opacity-0 size-px top-[4228px]" data-node-id="1113:50437" data-name="STORY ANCHOR / 배송" />
          <div className="absolute left-0 opacity-0 size-px top-[5069px]" data-node-id="1113:50438" data-name="STORY ANCHOR / 안내" />
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-24,24px)] items-center justify-between pb-[var(--ax-space-20,20px)] pt-[var(--ax-space-24,24px)] px-[88px] relative shrink-0 w-[1216px]" data-node-id="1116:5273" data-name="Document step footer">
          <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[112px]" data-node-id="I1116:5273;1114:125" data-name="Step previous">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1116:5273;1114:125;215:1232">
              이전
            </p>
          </a>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-[640px] whitespace-pre-wrap" data-node-id="I1116:5273;1114:131">{`현재 리워드 구성 · 5/8   /   작성 완료 2/8`}</p>
          <a className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[160px]" data-node-id="I1116:5273;1114:132" data-name="Step next">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] text-left whitespace-nowrap" data-node-id="I1116:5273;1114:132;213:1242">
              다음 단계
            </p>
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,black)] border-l border-solid content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[400px]" data-node-id="1113:50439" data-name="Right AI panel">
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-24,24px)] relative shrink-0 w-full" data-node-id="1113:50440" data-name="AI fixed context">
          <div className="content-stretch flex gap-[var(--ax-space-8,8px)] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1113:50441" data-name="AI panel title and sources">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1113:50442">
              AI 어시
            </p>
            <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1113:50443" data-name="Action / 참고 자료">
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I1113:50443;215:1232">
                참고 자료
              </p>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="1113:50444">
            선택 항목 · 리워드 구성
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="1113:50447" data-name="AI message viewport">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-end overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-16,16px)] px-[var(--ax-space-24,24px)] relative shrink-0 w-full" data-node-id="1113:50448" data-name="AI independent scroll content">
            <div className="bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip p-[12px] relative rounded-[var(--ax-radius-8,8px)] shrink-0" data-node-id="1113:50449" data-name="User request">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[172px]" data-node-id="1113:50451">
                리워드 구성 내용을 다듬어줘.
              </p>
            </div>
            <div className="[word-break:break-word] bg-[var(--ax-bg-subtle,#fafafa)] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="1113:50452" data-name="AI response">
              <p className="relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1113:50454">
                리워드 구성 내용을 정리했어요. 수정안을 비교한 뒤 반영해 주세요.
              </p>
              <p className="relative shrink-0 text-[13px] text-[color:var(--ax-text-secondary,black)] w-full" data-node-id="1113:50455">
                참고 · 제품 정보·브랜드 소개
              </p>
            </div>
            <div className="content-center cursor-pointer flex flex-wrap gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1113:50456" data-name="AI answer actions">
              <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1113:50457" data-name="Action / 수정안 비교">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1113:50457;213:1242">
                  수정안 비교
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1113:50458" data-name="Action / 할 일로 정리">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1113:50458;215:1232">
                  할 일로 정리
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-solid border-t content-stretch flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1113:50459" data-name="AI composer">
          <div className="flex flex-row items-center self-stretch" data-node-id="1113:50460">
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-full items-start justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[279px]" data-name="AI 요청 입력">
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ink,#22252d)] w-full" data-node-id="I1113:50460;138:1308">
                바꿀 내용을 입력하세요.
              </p>
            </div>
          </div>
          <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[48px] items-center justify-center px-[var(--ax-space-24,24px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[80px]" data-node-id="1113:50461" data-name="Action / 보내기">
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1113:50461;213:1302">
              보내기
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}