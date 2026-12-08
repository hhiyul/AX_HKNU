const imgAxIconHome = "/assets/94d4671c-6121-43af-9282-d9bb9043bdb5.svg";
const imgAxIconFolderPlus = "/assets/41a4642a-1937-4534-8b40-3076c4527a7d.svg";
const imgUploadedBrandImage = "/assets/653adb94-d5e5-4f5a-bd77-fe7e11064212.png";
const imgAxAvatarImageDefault = "/assets/2e1ff38f-8601-4fab-8d5f-fd075a96fdf4.svg";
const imgIcon = "/assets/ef9e789f-b2d9-4947-9868-67d668824dc8.svg";
const imgIcon1 = "/assets/d988c223-436d-424e-b065-f309f39dc13c.svg";
const imgIcon2 = "/assets/f6b8e6ae-b365-4163-8d1c-552c8706d7f9.svg";
const imgIcon3 = "/assets/121b813e-9fdc-4743-80f2-de4afa08a505.svg";
const imgIcon4 = "/assets/6bb8031d-b8c7-45ef-9be8-52e244160c39.svg";
const imgGroup = "/assets/a44be7a9-13d6-4c14-a7e7-925f2c6f17e9.svg";
const imgGroup1 = "/assets/363d6047-86d6-4704-b75e-1a9a44b8775d.svg";
const imgIcon5 = "/assets/57d2e06d-0439-4217-8f98-c1c5d6d310be.svg";
const imgIcon6 = "/assets/6047aa9c-9b40-4b96-bf02-f31edfa63b1e.svg";
const imgLeadingIcon = "/assets/638588e3-04cd-4e95-b566-9b7d8a6442cd.svg";
const imgLeadingIcon1 = "/assets/2bee2f36-c9f7-4e97-b040-c8491686129e.svg";
const imgLeadingIcon2 = "/assets/7c53543f-8834-448c-9141-1eeb841ceac3.svg";
const imgLeadingIcon3 = "/assets/3eb85ecf-2bc9-46ad-8141-b7f87a2477f6.svg";
const imgLeadingIcon4 = "/assets/2d54ef6a-fede-4783-8e08-2a2369c07c6f.svg";
const imgLeadingIcon5 = "/assets/5a166e06-8b56-46fb-8953-1abdff107786.svg";
const imgLeadingIcon6 = "/assets/bcf62b46-a4bf-40c9-a588-ee51399f706a.svg";
const imgAxIconX = "/assets/c2a52a03-d3e7-4f11-bd57-29eef66d9226.svg";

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

export default function Ai23() {
  return (
    <div
      className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col items-center justify-center relative size-full"
      data-node-id="179:22910"
      data-annotations="AX Studio 운영 검수 · 2026.12.07
----------------------------

  

### AX-31 · P1 · 구현 수정 기준

근거 자료 이름에 내부 키가 그대로 표시됨

  

기준: 사용자가 이해할 수 있는 실제 브랜드명·제품명·할 일 이름이 필요하다.

  

수정: 자료 유형과 실제 엔티티 이름을 사용자 표시 이름으로 매핑한다. 그룹과 실제 자료 행을 구분한다.

  

완료 확인: 자료 제목에 내부 키나 ID가 나오지 않고 원본을 식별할 수 있다.

  

\---

  

### AX-32 · P1 · 구현 수정 기준

참고 자료 카드가 줄어들며 원본 보기 버튼이 가려짐

  

기준: 각 자료의 제목·유형·원본 보기 행동이 모두 보여야 한다.

  

수정: 목록에 스크롤 영역을 만들고 카드의 flex-shrink를 막거나 내용 높이에 맞춘다. 팝업 전체가 카드 내부를 잘라 버리지 않도록 한다.

  

완료 확인: 자료 수가 늘어나도 각 행의 원본 보기 버튼을 마우스로 볼 수 있고 누를 수 있다.

  

재현 경로
-----

  

****AX-31 재현**** · /chat/c/{id} → 답변 참고 자료

기존 대화의 AI 답변 → 참고 자료.

  

****AX-32 재현**** · /chat/c/{id} → 답변 참고 자료

자료 6개가 있는 기존 답변 → 참고 자료 → 카드 하단 확인."
      data-name="AI-23 / 답변 참고 자료"
    >
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] inset-0 items-start overflow-clip p-[var(--ax-space-0,0px)]" data-node-id="179:22911" data-name="Origin screen / sourceDetails">
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="179:22912" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22912;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I179:22912;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I179:22912;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I179:22912;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I179:22912;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I179:22912;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I179:22912;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I179:22912;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I179:22912;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="371:26453" data-name="Navigation / chat">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I371:26453;182:15153" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I371:26453;182:15154">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I371:26453;182:15155">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I371:26453;182:15156">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I371:26453;182:15157" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26453;182:15158" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26453;182:15158;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26453;1372:50" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26453;1372:50;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26453;1372:50;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26453;182:15163" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26453;182:15163;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26453;182:15163;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26453;182:15168" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26453;182:15168;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26453;182:15168;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26453;182:15173" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26453;182:15173;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26453;182:15173;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26453;182:15178" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26453;182:15178;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26453;182:15178;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26453;182:15183" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I371:26453;182:15183;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I371:26453;182:15183;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I371:26453;182:15183;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26453;182:15183;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I371:26453;182:15188" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26453;182:15189" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26453;182:15189;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26453;182:15189;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I371:26453;182:15194" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I371:26453;182:15194;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I371:26453;182:15194;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-start overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="179:22914" data-name="Workspace">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] h-[100px] items-start overflow-clip pb-[24px] pt-[32px] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1440px]" data-node-id="179:22915" data-name="Conversation header">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-node-id="179:22916" data-name="Conversation identity">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:22917">
                칠보 팔찌 활용 시작하기
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22919" data-name="Action / 참고 정보">
              <div className="relative shrink-0 size-[20px]" data-node-id="I179:22919;215:1228" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22919;215:1232">
                참고 정보
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22920" data-name="Action / 지난 대화">
              <div className="relative shrink-0 size-[20px]" data-node-id="I179:22920;215:1228" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22920;215:1232">
                지난 대화
              </p>
            </div>
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22921" data-name="Action / 새 대화">
              <div className="relative shrink-0 size-[20px]" data-node-id="I179:22921;215:1228" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22921;215:1232">
                새 대화
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-[1008px]" data-node-id="179:22922" data-name="Conversation viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip px-[32px] py-[var(--ax-space-32,32px)] relative shrink-0 w-full" data-node-id="179:22923" data-name="Conversation stream">
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22924" data-name="User message aligned right">
                <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="179:22925" data-name="Reading margin" />
                <div className="bg-[var(--ax-bg-brand-subtle,#f7ecec)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-14,14px)] shrink-0 w-[408px]" data-node-id="179:22926" data-name="User message">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I179:22926;200:348">
                    포장 메모를 보고, 공방에 확인할 내용과 다음 할 일을 정리해줘.
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col items-start p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="340:25187" data-name="Assistant message">
                <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full whitespace-pre-wrap" data-node-id="I340:25187;330:25000">
                  <p className="leading-[1.5] mb-0">기록에서 확인한 내용</p>
                  <p className="leading-[1.5] mb-0">‘포장재 납기 확인’ 기록에는 발주·도착 시점 확인이 필요한 것으로 남아 있어요.</p>
                  <p className="leading-[1.5] mb-0">​</p>
                  <p className="leading-[1.5] mb-0">AI 제안</p>
                  <p className="leading-[1.5] mb-0">• 제작 가능 수량과 추가 제작 기간</p>
                  <p className="leading-[1.5] mb-0">• 제품 검수·포장 기간</p>
                  <p className="leading-[1.5] mb-0">• 포장재 발주일과 도착 예정일을 공방에 확인해보세요.</p>
                  <p className="leading-[1.5] mb-0">​</p>
                  <p className="leading-[1.5] mb-0">구체적인 수량·기간·날짜는 아직 자료에서 확인하지 못했어요.</p>
                  <p className="leading-[1.5]">확인한 내용과 날짜를 검토한 뒤 필요한 항목만 할 일로 등록할 수 있어요.</p>
                </div>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22928" data-name="Action / 참고 자료 2개">
                <div className="relative shrink-0 size-[20px]" data-node-id="I179:22928;215:1228" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I179:22928;215:1232">
                  참고 자료 2개 보기
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22932" data-name="Answer actions">
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22933" data-name="Action / 답변 복사">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I179:22933;215:1228" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22933;215:1232">
                    복사
                  </p>
                </div>
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22934" data-name="Action / 할 일로 정리">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I179:22934;213:1238" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon4} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:22934;213:1242">
                    할 일로 정리
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:22937" data-name="Action / 더보기">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22937;215:1232">
                    더보기
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-[210px] items-start overflow-clip pt-[24px] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1008px]" data-node-id="179:22938" data-name="Composer dock">
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-14,14px)] shrink-0 w-full" data-node-id="179:22939" data-name="Pinned chat composer">
              <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I179:22939;200:360" data-name="Field / 메시지">
                <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[56px] items-start min-h-[56px] overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-8,8px)] relative shrink-0 w-full" data-node-id="I179:22939;200:360;225:332" data-name="Input">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I179:22939;200:360;225:333">
                    이어서 질문하거나 다음 작업을 요청하세요.
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I179:22939;200:365" data-name="Composer actions">
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:22939;200:366" data-name="Action / 참고 자료">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I179:22939;200:366;215:1228" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon5} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22939;200:366;215:1232">
                    참고 범위
                  </p>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:22939;200:368">
                  선택한 자료만 참고
                </p>
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:22939;200:369" data-name="Action / 보내기">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I179:22939;200:369;213:1238" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon6} />
                  </div>
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:22939;200:369;213:1242">
                    보내기
                  </p>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="179:22940">
              AI 답변은 틀릴 수 있어요. 문서나 일정에 반영하기 전에 확인해주세요.
            </p>
            <button className="absolute bg-[var(--ax-bg-surface,white)] block cursor-pointer h-[44px] left-[25px] opacity-0 top-[105px] w-[114px]" data-node-id="645:43860" data-name="HIT / Open reference scope / 179:22910" />
            <div className="absolute h-[20px] left-0 top-0 w-[1008px]" data-node-id="757:46423" data-name="AI / Persistent input label">
              <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[1.5] left-0 not-italic text-[17px] text-[color:var(--ax-text-primary,#222)] top-0 w-[1008px]" data-node-id="I757:46423;757:46392">
                AI에게 질문하기
              </p>
            </div>
          </div>
          <div className="absolute bg-[var(--ax-bg-subtle,#fafafa)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col gap-[24px] h-[671px] items-start left-[1120px] p-[24px] top-[120px] w-[408px]" data-node-id="711:1159" data-name="AI history / Persistent conversation list">
            <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[8px] h-[46px] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[17px] w-full" data-node-id="I711:1159;728:3" data-name="AI history / Current project">
              <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="I711:1159;728:4">
                현재 프로젝트
              </p>
              <p className="min-w-full relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="I711:1159;728:5">
                칠보 팔찌 컬렉션
              </p>
            </div>
            <div className="bg-[var(--ax-border-subtle,#e4e1de)] h-px relative shrink-0 w-full" data-node-id="I711:1159;728:6" data-name="Divider" />
            <div className="content-stretch flex gap-[16px] h-[44px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I711:1159;728:7" data-name="AI history / Heading">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I711:1159;728:8">
                지난 대화
              </p>
              <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[86px]" data-node-id="I711:1159;728:14" data-name="AI history source / Open all conversations">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I711:1159;728:14;215:1172">
                  전체 대화 보기
                </p>
              </a>
            </div>
            <div className="content-stretch cursor-pointer flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px overflow-clip relative w-full" data-node-id="I711:1159;728:20" data-name="AI history / Recent conversation list">
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:1159;728:21" data-name="AI history source / c1">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:1159;728:22" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:1159;728:23">
                    칠보 팔찌 활용 시작하기
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:1159;728:26" data-name="AI history source / c2">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:1159;728:27" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:1159;728:28">
                    제품 촬영 준비
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:1159;728:31" data-name="AI history source / c3">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:1159;728:32" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:1159;728:33">
                    펀딩 리워드 구성
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:1159;728:36" data-name="AI history source / c4">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:1159;728:37" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:1159;728:38">
                    SNS 소개글 다듬기
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:1159;728:41" data-name="AI history source / c5">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:1159;728:42" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:1159;728:43">
                    공방 제작 일정 확인
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:1159;728:46" data-name="AI history source / c6">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:1159;728:47" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:1159;728:48">
                    포장재 발주 확인
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:1159;728:51" data-name="AI history source / c7">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:1159;728:52" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:1159;728:53">
                    사업계획서 구성
                  </p>
                </div>
              </a>
              <a className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="I711:1159;728:56" data-name="AI history source / c8">
                <div className="content-stretch flex gap-[var(--ax-space-12,12px)] h-[26px] items-center justify-between overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="I711:1159;728:57" data-name="제목과 날짜">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic overflow-hidden relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-ellipsis text-left whitespace-nowrap" data-node-id="I711:1159;728:58">
                    브랜드 소개 정리
                  </p>
                </div>
              </a>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I711:1159;728:61">
              제목을 누르면 이전 대화를 이어갈 수 있어요.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-inverse,rgba(0,0,0,0.4))] inset-0" data-node-id="179:22942" data-name="Dialog dim / shared" />
      <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-32,32px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-[720px]" data-node-id="179:22943" data-name="Dialog panel / sourceDetails">
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid inset-0 rounded-[var(--ax-radius-8,8px)]" data-node-id="179:22944" data-name="Dialog surface / shared" />
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="956:164" data-name="Modal introduction">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:22945" data-name="Dialog heading">
            <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-0 not-italic text-[24px] text-[color:var(--ax-text-primary,#222)] top-[12px] w-[596px]" data-node-id="179:22946">
              답변 참고 자료
            </p>
            <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] items-center min-h-[48px] min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="802:46504" data-name="Dialog header / shared">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic opacity-0 relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="802:46505">
                답변 참고 자료
              </p>
              <div className="content-stretch cursor-pointer flex items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[6px] shrink-0 size-[44px]" data-node-id="802:46506" data-name="Close control">
                <div className="relative shrink-0 size-[20px]" data-node-id="I802:46506;215:1588" data-name="AX / Icon / x">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] font-['Pretendard:Regular'] leading-[0] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:22949">
            <p className="leading-[1.5] mb-0">답변에 사용한 자료와 확인한 내용을 함께 보세요.</p>
            <p className="leading-[1.5]">답변 작성 당시의 참고 자료이며, 현재 기록과 다를 수 있어요.</p>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="179:22950" data-name="Source / 포장재 납기 확인">
          <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[590px]" data-node-id="I179:22950;200:354">
            포장재 납기 확인
          </p>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[590px]" data-node-id="I179:22950;200:355">
            발주·도착 시점 확인이 필요한 참고 기록이에요.
          </p>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[590px]" data-node-id="I179:22950;200:356">
            현재 프로젝트 · 참고 기록
          </p>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:22950;200:357" data-name="Source open">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22950;200:357;215:1232">
              원본 보기
            </p>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="179:22951" data-name="Source / 칠보 컬러 팔찌">
          <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[590px]" data-node-id="I179:22951;200:354">
            칠보 컬러 팔찌
          </p>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[590px]" data-node-id="I179:22951;200:355">
            소재·제작 의도가 기록된 제품 정보예요. 원본에서 내용을 확인하세요.
          </p>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[590px]" data-node-id="I179:22951;200:356">
            현재 프로젝트 · 제품 정보
          </p>
          <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:22951;200:357" data-name="Source open">
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:22951;200:357;215:1232">
              원본 보기
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}