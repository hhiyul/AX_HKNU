const imgImageArea = "/assets/53f6db01-b75e-4c56-9b8c-51954dda2d03.png";
const imgAxIconHome = "/assets/ae0afda2-9b55-4b0c-8905-9281567d8fb0.svg";
const imgAxIconFolderPlus = "/assets/2989cf97-0147-4369-8470-37bbaf411503.svg";
const imgAxAvatarImageDefault = "/assets/4a48eaf9-6dc3-4402-a622-61d65343f255.svg";
const imgIcon = "/assets/b41f76af-9697-4390-86ce-855e3101095f.svg";
const imgIcon1 = "/assets/b01efa35-b503-41a4-b80c-a919ae2949f3.svg";
const imgIcon2 = "/assets/77a57dfb-23ce-429a-839e-40ca0ce15da6.svg";
const imgIcon3 = "/assets/01eb0490-b62b-46f1-a9ce-7415037bae5d.svg";
const imgIcon4 = "/assets/7860b64a-e32d-4f5f-8c97-3ca805609e51.svg";
const imgGroup = "/assets/fe9d70ff-7927-46f5-b841-0de527030012.svg";
const imgGroup1 = "/assets/231cb5ec-0bfc-461e-9a7d-3651ccae4d74.svg";
const imgIcon5 = "/assets/45e708f0-4c08-44b4-822d-ae4214591462.svg";
const imgIcon6 = "/assets/0c0aace5-998a-40ac-b3b7-d73acbe0971d.svg";

type AxHfProductPhotoTileProps = {
  className?: string;
  caption?: string;
};

function AxHfProductPhotoTile({ className, caption = "대표 이미지" }: AxHfProductPhotoTileProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative w-[442px]"} data-node-id="372:24711" data-name="AX / HF / Product photo tile">
      <div className="h-[248px] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="372:24712" data-name="Image area">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--ax-radius-12,12px)] size-full" src={imgImageArea} />
      </div>
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[13px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="372:24713">
        {caption}
      </p>
    </div>
  );
}

function HfCompactProjectContext({ className }: { className?: string }) {
  return (
    <div className={className || '[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex flex-col font-["Pretendard:Regular"] gap-[var(--ax-space-12,12px)] h-[116px] items-start leading-[1.5] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] text-[17px] text-[color:var(--ax-text-primary,#222)] w-[1080px]'} data-node-id="1122:1203" data-name="HF / Compact project context">
      <p className="relative shrink-0 whitespace-nowrap" data-node-id="1122:1204">
        온결 공방 · 칠보 팔찌 컬렉션
      </p>
      <p className="relative shrink-0 whitespace-pre" data-node-id="1122:1205">{`목표 · 첫 펀딩 공개와 SNS 홍보   /   목표일 미정`}</p>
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

export default function Br02S() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="1240:128023" data-name="BR-02S / 프로젝트 정보 저장 완료">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="1240:128024" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128024;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I1240:128024;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I1240:128024;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I1240:128024;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I1240:128024;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I1240:128024;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1240:128024;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I1240:128024;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I1240:128024;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128024;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I1240:128024;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I1240:128024;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="1240:128025" data-name="Navigation / home">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1240:128025;182:14918" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1240:128025;182:14919">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1240:128025;182:14920">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1240:128025;182:14921">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1240:128025;182:14922" data-name="Work menus">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128025;182:14923" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128025;182:14923;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128025;1372:23" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128025;1372:23;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128025;1372:23;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128025;182:14928" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128025;182:14928;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128025;182:14928;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128025;182:14933" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128025;182:14933;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128025;182:14933;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128025;182:14938" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128025;182:14938;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128025;182:14938;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128025;182:14943" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128025;182:14943;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128025;182:14943;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128025;182:14948" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1240:128025;182:14948;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I1240:128025;182:14948;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1240:128025;182:14948;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128025;182:14948;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1240:128025;182:14953" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128025;182:14954" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128025;182:14954;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128025;182:14954;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1240:128025;182:14959" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1240:128025;182:14959;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1240:128025;182:14959;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="1240:128026" data-name="Workspace">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[1.5] not-italic overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[1080px]" data-node-id="1240:128027" data-name="Local screen heading">
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[32px] w-full" data-node-id="1240:128028">
            칠보 팔찌 컬렉션
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full whitespace-pre-wrap" data-node-id="1240:128029">{`목표 · 첫 펀딩 공개와 SNS 홍보 준비  /  목표일 · 미정`}</p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="1240:128030" data-name="Content viewport">
          <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="1240:128031" data-name="Scrollable content">
            <a className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-16,16px)] h-[72px] items-center px-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1240:128032" data-name="Next action / 상세페이지 초안 작성">
              <div className="content-stretch flex flex-[1_0_0] flex-col h-[29px] items-start min-w-px overflow-clip relative" data-node-id="I1240:128032;402:23951" data-name="Record title">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] h-[29px] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left w-full" data-node-id="I1240:128032;183:15301">
                  상세페이지 초안 작성
                </p>
              </div>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[200px]" data-node-id="I1240:128032;183:15302">
                연결한 제품의 사진·소개를 활용해요.
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[160px]" data-node-id="I1240:128032;183:15303">
                첫 문서 준비
              </p>
              <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] text-right w-[80px]" data-node-id="I1240:128032;183:15304">
                시작하기
              </p>
            </a>
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128033" data-name="Today cumulative stock metrics">
              <AxHfSummary34933 body="오늘 날짜로 기록한 판매량" className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] min-w-px not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] text-[color:var(--ax-text-primary,#222)]" title="오늘 판매량 0개" />
              <AxHfSummary34933 body="현재까지 판매한 수량" className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] min-w-px not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] text-[color:var(--ax-text-primary,#222)]" title="누적 판매량 20개" />
              <AxHfSummary34933 body="현재 보유한 수량" className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] min-w-px not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] text-[color:var(--ax-text-primary,#222)]" title="현재 재고 80개" />
            </div>
            <HfCompactProjectContext className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-12,12px)] h-[116px] items-start leading-[1.5] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left w-[1080px]" />
            <div className="content-stretch flex gap-[var(--ax-space-32,32px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128038" data-name="Tasks and preparation">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-start min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="1240:128039" data-name="Section / 오늘과 기한 지난 할 일">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1240:128040">
                  오늘과 기한 지난 할 일
                </p>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] h-[232px] items-start justify-center overflow-clip p-[var(--ax-space-24,24px)] relative shrink-0 w-full" data-node-id="1240:128041" data-name="Task empty">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="1240:128042">
                    제작 단계와 순서 정리
                  </p>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="1240:128043">
                    오늘 · 진행 전 · 펀딩 상세페이지
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1240:128044" data-name="Action / AI에서 할 일 정리">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128044;215:1232">
                      할 일 보기
                    </p>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-start leading-[1.5] min-w-px not-italic p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="1240:128045" data-name="Section / 목적별 준비 상태">
                <p className="font-['Pretendard:Bold'] relative shrink-0 text-[24px] w-full" data-node-id="1240:128046">
                  목적별 준비 상태
                </p>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="1240:128047" data-name="Funding">
                  <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128048" data-name="State">
                    <p className="flex-[1_0_0] font-['Pretendard:Bold'] min-w-px relative text-[19px]" data-node-id="1240:128049">
                      펀딩
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[80px]" data-node-id="1240:128050">
                      진행 중
                    </p>
                  </div>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="1240:128051">
                    문서 1개 · 할 일 1개
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="1240:128052" data-name="SNS">
                  <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128053" data-name="State">
                    <p className="flex-[1_0_0] font-['Pretendard:Bold'] min-w-px relative text-[19px]" data-node-id="1240:128054">
                      SNS 홍보
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-[80px]" data-node-id="1240:128055">
                      시작 전
                    </p>
                  </div>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="1240:128056">
                    연결된 문서·할 일 없음
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128057" data-name="Section / 작품별 판매·재고 현황">
              <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1240:128058">
                제품별 판매·재고 현황
              </p>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="1240:128059" data-name="First registered product">
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128060" data-name="Work row">
                  <AxHfProductPhotoTile caption="칠보 컬러 팔찌" className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-w-px relative" />
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="1240:128062" data-name="Work summary">
                    <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="1240:128063">
                      칠보 컬러 팔찌
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="1240:128064">
                      레드·블루 / S·M · 옵션 4개
                    </p>
                    <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="1240:128065">
                      오늘 판매량 0개 · 누적 판매량 20개 · 현재 재고 80개 · 제작 수량 100개
                    </p>
                  </div>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1240:128066" data-name="Action / 작품 보기">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128066;215:1232">
                      제품 정보
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--ax-space-32,32px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1240:128067" data-name="Recent and memo">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-start min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="1240:128068" data-name="Section / 최근 작업">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1240:128069">
                  최근 작업
                </p>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="1240:128070" data-name="Recent product">
                  <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="1240:128071">
                    칠보 컬러 팔찌
                  </p>
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="1240:128072">
                    제품 정보 확인 · 오늘
                  </p>
                  <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1240:128073" data-name="Action / AI 제안 이어보기">
                    <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128073;215:1232">
                      제품 정보 열기
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-start min-w-px p-[var(--ax-space-0,0px)] relative" data-node-id="1240:128074" data-name="Section / 메모 보드">
                <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[24px] text-[color:var(--ax-text-primary,#222)] w-[min-content]" data-node-id="1240:128075">
                  메모 보드
                </p>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="1240:128076" data-name="Memo states">
                  <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start relative shrink-0 w-full" data-node-id="1240:128077" data-name="Memo / memoEmpty">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[52px]" data-node-id="I1240:128077;183:15297">
                      메모
                    </p>
                    <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch flex h-[48px] items-center overflow-clip px-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="I1240:128077;183:15298" data-name="Input">
                      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128077;183:15299">
                        메모를 남겨보세요.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1240:128079" data-name="Action / 메모 추가">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128079;215:1232">
                    메모 추가
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[var(--ax-button-height-medium,44px)] items-center justify-center left-[1660px] px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] rounded-[var(--ax-radius-6,6px)] top-[24px]" data-node-id="1240:128080" data-annotations="BR-02E / 프로젝트 정보 수정(1205:71258)으로 이동합니다. 모든 기존 값을 불러와 수정하고, 취소 시 기존 값을 유지합니다." data-name="Action / 프로젝트 정보 수정">
        <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1240:128080;215:1232">
          프로젝트 정보 수정
        </p>
      </div>
      <div className="absolute bg-[var(--text\/primary,#141414)] content-stretch flex items-start left-[1170px] overflow-clip px-[var(--ax-space-24,24px)] py-[var(--ax-space-16,16px)] rounded-[var(--ax-radius-8,8px)] top-[980px]" data-node-id="1244:75730" data-name="Feedback / 프로젝트 저장 완료">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--surface\/paper,white)] whitespace-nowrap" data-node-id="1244:75731">
          프로젝트 정보를 저장했어요.
        </p>
      </div>
    </div>
  );
}