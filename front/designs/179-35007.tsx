const imgAxIconHome = "/assets/46b81c8e-7f71-49cb-9449-d63068b0ef72.svg";
const imgAxIconFolderPlus = "/assets/50014595-ef20-432f-9e73-adddce898da0.svg";
const imgUploadedBrandImage = "/assets/ad1b0a61-f9c2-4c5a-a75f-21cc7996d9b8.png";
const imgAxAvatarImageDefault = "/assets/3c1031e3-1064-4294-8b99-cb061cc5932b.svg";
const imgIcon = "/assets/4b363536-23b6-4115-ac39-d4b2a6d0fe0c.svg";
const imgIcon1 = "/assets/f61ff2ad-4415-4359-9cc3-7554a1fb74f0.svg";
const imgIcon2 = "/assets/e954b710-bb34-4b2d-920d-aaaa99a24dd1.svg";
const imgIcon3 = "/assets/4d85ee76-644c-407e-950f-c6b58a1c0d09.svg";
const imgIcon4 = "/assets/69fa40fb-eea4-4132-a7c3-e39d89c7eb2d.svg";
const imgGroup = "/assets/3c99f5f7-656a-4c5f-be36-b59d4103c52b.svg";
const imgGroup1 = "/assets/3dc845ce-9cac-4a06-9c16-585159cf4573.svg";
const imgIcon5 = "/assets/5f182f88-0780-4e53-9ef2-a983d64d107f.svg";
const imgIcon6 = "/assets/311aa6d8-5499-4838-98e4-453dc1c1d6dd.svg";
const imgAxIconX = "/assets/16f389be-5d3d-4aa7-bb7d-14a9ad006187.svg";

type HfContextualHelpProps = {
  className?: string;
  state?: "Default";
};

function HfContextualHelp({ className, state = "Default" }: HfContextualHelpProps) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1150:71534">
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex items-center justify-center left-[2px] overflow-clip rounded-[10px] size-[20px] top-[2px]" data-node-id="1150:71535" data-name="Question control">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] whitespace-nowrap" data-node-id="1150:71536">
          ?
        </p>
      </div>
    </div>
  );
}

type AxHfSummary34933Props = {
  className?: string;
  body?: string;
  title?: string;
};

function AxHfSummary34933({ className, body = "안내 내용", title = "안내" }: AxHfSummary34933Props) {
  return (
    <div className={className || "[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] text-[color:var(--ax-text-primary,#222)] w-[349.33px]"} data-node-id="405:23974" data-name="AX / HF / Summary / 349.33">
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-[299.33px]" data-node-id="405:23975">
        {title}
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-[299.33px]" data-node-id="405:23976">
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

export default function Doc29() {
  return (
    <div
      className="bg-[var(--ax-bg-canvas,#f7f6f4)] relative size-full"
      data-node-id="179:35007"
      data-annotations="AX Studio 운영 검수 · 2026.12.07
----------------------------

  

### AX-24 · P1 · 구현 수정 기준

미완성 문서의 내보내기 제한이 미리보기에서 우회됨

  

기준: 완료·검토 제한을 화면마다 동일하게 적용하고 다운로드 처리 결과를 알려야 한다.

  

수정: 공통 다운로드 가능 조건을 사용하고 서버에서도 동일하게 검증한다. 초안 내보내기를 허용한다면 별도 행동과 초안 표시를 제공한다.

  

완료 확인: 미완성 내보내기를 막는 정책이면 모든 진입점과 서버에서 차단한다. 초안 내보내기를 허용하면 초안임을 표시하고 관리 화면과 정책을 일치시킨다.

  

\---

  

### AX-25 · P2 · 구현 수정 기준

본문이 없는 작성 중 문서를 완성한 문서라고 안내함

  

기준: 현재 문서 상태에 맞는 제목과 다음 행동이 필요하다.

  

수정: 완성/초안 상태에 따라 제목과 안내를 분기하고 비어 있는 경우 작성 화면 복귀를 주 행동으로 제공한다.

  

완료 확인: 미작성 상태가 완성으로 오인되지 않고 바로 해당 문서 작성으로 돌아갈 수 있다.

  

\---

  

### Q-08 · P1 · 추가 검증

실제 파일 내용·이미지 편집·원본 변경 반영은 추가 검증 필요

  

기준: 완료 fixture로 검토 취소/재검토·원본 유지·내보내기 결과를 확인해야 한다.

  

수정: 완료본의 다운로드 실행은 확인한 항목으로 분리하고, 실제 파일 열림·본문/이미지/서식·사진 원본 보존을 추가 점검한다.

  

완료 확인: 완료 문서의 사진·텍스트·페이지 구성·폰트·파일 열림과 원본 보존을 확인한다.

  

재현 경로
-----

  

****AX-24 재현**** · /docs/manage/{id} → /docs/preview/{id}

검토 0/8·본문이 없는 문서 관리 → 미리보기 → Word 또는 텍스트 내려받기 → 브라우저 다운로드 기록 확인.

  

****AX-25 재현**** · /docs/preview/{id}

작성 중이며 본문이 없는 문서 → 미리보기.

  

****Q-08 재현**** · 문서 완료·다운로드 및 이미지 편집 상태

완성된 문서와 사진이 있는 테스트 fixture를 준비해 편집·검토·다운로드를 연결해서 확인."
      data-name="DOC-29 / 문서 미리보기·다운로드"
    >
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex gap-[var(--ax-space-0,0px)] h-[1080px] isolate items-start left-0 overflow-clip p-[var(--ax-space-0,0px)] top-0 w-[1920px]" data-node-id="179:35008" data-name="Origin screen / download">
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px] z-[3]" data-node-id="179:35009" data-name="Brand rail">
          <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35009;182:15294">
            AX
          </p>
          <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I179:35009;1123:1449" data-name="Workspace home / 44px hit area">
            <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
          <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I179:35009;1123:1453" data-name="Profile / hover and click / 44px hit area">
            <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I179:35009;300:24232" data-name="Profile / hover and click">
              <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I179:35009;300:24233" data-name="Current account avatar">
                <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I179:35009;300:24233;298:23388" data-name="Avatar">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I179:35009;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I179:35009;1391:76324" data-name="Brand list">
            <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
            <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="I179:35009;1391:76329" data-name="Add brand / 44px hit area">
              <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
            </a>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-16,16px)] h-[1080px] items-start pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px] z-[2]" data-node-id="179:35010" data-name="Navigation / docs">
          <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I179:35010;182:15012" data-name="Context">
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I179:35010;182:15013">
              브랜드 선택·변경
            </p>
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I179:35010;182:15014">
              온결 공방
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I179:35010;182:15015">
              브랜드 전체
            </p>
          </a>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I179:35010;182:15016" data-name="Work menus">
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35010;182:15017" data-name="NAV / home">
              <AxIconHome className="relative shrink-0 size-[24px]" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35010;182:15017;182:14910">
                홈
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35010;1372:35" data-name="NAV / projects">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35010;1372:35;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35010;1372:35;182:14910">
                프로젝트
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35010;182:15022" data-name="NAV / products">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35010;182:15022;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35010;182:15022;182:14910">
                제품 관리
              </p>
            </a>
            <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35010;182:15027" data-name="NAV / docs">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35010;182:15027;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35010;182:15027;182:14910">
                문서 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35010;182:15032" data-name="NAV / schedule">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35010;182:15032;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35010;182:15032;182:14910">
                일정 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35010;182:15037" data-name="NAV / accounting">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35010;182:15037;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35010;182:15037;182:14910">
                정산 관리
              </p>
            </a>
            <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35010;182:15042" data-name="NAV / chat">
              <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I179:35010;182:15042;182:14907" data-name="Icon">
                <div className="absolute contents inset-0" data-node-id="I179:35010;182:15042;182:14907;44:12" data-name="Clip path group">
                  <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I179:35010;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                    <div className="absolute inset-[-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35010;182:15042;182:14910">
                AI 어시
              </p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I179:35010;182:15047" data-name="Common services">
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35010;182:15048" data-name="NAV / notifications">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35010;182:15048;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35010;182:15048;182:14910">
                알림함
              </p>
            </button>
            <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I179:35010;182:15053" data-name="NAV / settings">
              <div className="relative shrink-0 size-[24px]" data-node-id="I179:35010;182:15053;182:14907" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:35010;182:15053;182:14910">
                설정
              </p>
            </button>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] isolate items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px] z-[1]" data-node-id="179:35011" data-name="Workspace">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[1.5] not-italic overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[1080px] z-[2]" data-node-id="179:35012" data-name="Local screen heading">
            <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="179:35013">
              문서 작성을 마쳤어요.
            </p>
            <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="179:35014">
              사업계획서의 작성·검토가 완료됐어요.
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] isolate items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full z-[1]" data-node-id="179:35015" data-name="Content viewport">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] isolate items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px] z-[1]" data-node-id="179:35016" data-name="Scrollable content">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full z-[4]" data-node-id="179:35017">
                칠보 팔찌 제품 사업계획서
              </p>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full z-[3]" data-node-id="179:35018" data-name="Separate completion states">
                <AxHfSummary34933 body="모든 항목 작성·직접 검토 완료" className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] min-w-px not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] text-[color:var(--ax-text-primary,#222)]" title="문서 작성 완료" />
                <AxHfSummary34933 body="기존 할 일과 새로 등록한 일을 확인하세요." className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] min-w-px not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] text-[color:var(--ax-text-primary,#222)]" title="남은 실행할 일" />
                <AxHfSummary34933 body="문서 완료와 실행 상태는 별도로 관리해요." className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] min-w-px not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] text-[color:var(--ax-text-primary,#222)]" title="프로젝트 준비 진행 중" />
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full z-[2]" data-node-id="179:35022" data-name="Completion result">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35023">
                  정리된 문서를 확인하고 활용하세요.
                </p>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35024">
                  제공 양식에 맞춘 문서로 미리보고, 수정 가능한 Word 또는 PDF로 내려받을 수 있어요.
                </p>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35025" data-name="Export actions">
                  <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35026" data-name="Action / 미리보기·다운로드">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:35026;213:1242">
                      미리보기·다운로드
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:35027" data-name="Action / 문서 목록">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35027;215:1232">
                      문서 목록
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] isolate items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full z-[1]" data-node-id="179:35028" data-name="Section / 연결된 실행할 일">
                <div className="content-stretch flex gap-[8px] isolate items-center relative shrink-0 w-[1080px] z-[2]" data-node-id="1150:71572" data-name="연결된 실행할 일 / contextual help">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] h-full leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-[102px] z-[2]">연결된 실행할 일</p>
                  <HfContextualHelp className="relative shrink-0 size-[24px] z-[1]" />
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 z-[1]" data-node-id="179:35031" data-name="Action / 연결된 할 일 확인">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35031;215:1232">
                    연결된 할 일 확인
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-inverse,rgba(0,0,0,0.4))] h-[var(--wf-canvas-height,1080px)] left-0 top-0 w-[var(--wf-canvas-width,1920px)]" data-node-id="179:35056" data-name="Dialog dim / shared" />
      <div className="absolute content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[480px] p-[var(--ax-space-32,32px)] rounded-[var(--ax-radius-8,8px)] top-[178px] w-[960px]" data-node-id="179:35057" data-name="Dialog panel / download">
        <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid inset-0 rounded-[var(--ax-radius-8,8px)]" data-node-id="179:35058" data-name="Dialog surface / shared" />
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="956:180" data-name="Modal introduction">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35059" data-name="Dialog heading">
            <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] items-center min-h-[48px] min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="179:35062" data-name="Dialog header / shared">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:35062;273:414">
                미리보기·다운로드
              </p>
              <div className="content-stretch cursor-pointer flex items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[6px] shrink-0 size-[44px]" data-node-id="I179:35062;273:415" data-name="Close control">
                <div className="relative shrink-0 size-[20px]" data-node-id="I179:35062;273:415;215:1588" data-name="AX / Icon / x">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
                </div>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35063">
            온결 공방 사업계획서 · 브랜드 전체
          </p>
        </div>
        <div className="content-stretch flex gap-[var(--ax-space-24,24px)] isolate items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:35064" data-name="Preview and formats">
          <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-center overflow-clip px-[var(--ax-space-0,0px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[520px] z-[2]" data-node-id="179:35065" data-name="Preview viewport">
            <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[510px] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-24,24px)] relative shrink-0 w-[360px]" data-node-id="179:35066" data-name="Formatted page preview">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35067">
                사업계획서
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35068">
                온결 공방
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35069">
                브랜드 전체 · 작성 완료
              </p>
              <div className="bg-[var(--ax-bg-subtle,#fafafa)] h-px relative shrink-0 w-full" data-node-id="179:35070" data-name="Divider" />
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full whitespace-pre-wrap" data-node-id="179:35071">{`01  브랜드와 사업 개요`}</p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35072">
                직접 만든 칠보 장신구로 일상에 작은 색을 더하는 공방입니다.
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full whitespace-pre-wrap" data-node-id="179:35073">{`02  제품 라인업`}</p>
              <div className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] content-stretch flex font-['Pretendard:Bold'] gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip p-[var(--ax-space-8,8px)] relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35074" data-name="Table header">
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="179:35075">
                  제품
                </p>
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="179:35076">
                  주요 특징
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex font-['Pretendard:Regular'] gap-[var(--ax-space-16,16px)] items-center leading-[1.5] not-italic overflow-clip px-[var(--ax-space-8,8px)] py-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:35077" data-name="Table body">
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="179:35078">
                  칠보 컬러 팔찌
                </p>
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="179:35079">
                  컬러·크기 4개 옵션
                </p>
              </div>
              <div className="bg-[var(--ax-bg-subtle,#fafafa)] h-px relative shrink-0 w-full" data-node-id="179:35080" data-name="Divider" />
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-center w-full" data-node-id="179:35081">
                1
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] isolate items-start min-w-px p-[var(--ax-space-0,0px)] relative z-[1]" data-node-id="179:35082" data-name="Download controls">
            <div className="content-stretch flex gap-[8px] isolate items-center relative shrink-0 w-[352px] z-[3]" data-node-id="1150:71552" data-name="파일 형식 선택 / contextual help">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap z-[2]" data-node-id="179:35083">
                파일 형식 선택
              </p>
              <HfContextualHelp className="relative shrink-0 size-[24px] z-[1]" />
            </div>
            <div className="content-stretch cursor-pointer flex flex-col gap-[8px] h-[44px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full z-[2]" data-node-id="179:35084" data-name="Download format actions">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="179:35085" data-name="Action / Word 내려받기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35085;215:1232">
                  Word 내려받기
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="179:35086" data-name="Action / PDF 내려받기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:35086;215:1232">
                  PDF 내려받기
                </p>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-[95px]" data-node-id="1248:138658" data-name="Action / 텍스트 md 내려받기">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1248:138658;215:1232">
                  텍스트(.md) 내려받기
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content] z-[1]" data-node-id="179:35088">
              작성·검토 완료
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}