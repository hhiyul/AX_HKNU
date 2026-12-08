const imgAxIconHome = "/assets/f6429027-55d3-4f2b-8157-9669362926bd.svg";
const imgAxIconFolderPlus = "/assets/b9e42db6-39cd-48b4-a89a-e604ee2102d3.svg";
const imgAxAvatarImageDefault = "/assets/00be1069-9406-4e31-a7ea-41b91ea674db.svg";
const imgIcon = "/assets/3e653e59-57e1-40e2-bafc-74af33ac44ba.svg";
const imgIcon1 = "/assets/5cac6823-9450-40e2-a2e9-76e6b79540f0.svg";
const imgIcon2 = "/assets/f57bedf6-794e-4d33-8225-5601bd3ea810.svg";
const imgIcon3 = "/assets/297f3514-73d3-4ee4-8d2f-65f836ff599c.svg";
const imgIcon4 = "/assets/78614c18-21a7-45d0-9978-4a386104454e.svg";
const imgGroup = "/assets/08ec5ad6-96be-4534-b886-fad72715b855.svg";
const imgGroup1 = "/assets/eb1517ee-987a-41d1-8608-e94ec663b1be.svg";
const imgIcon5 = "/assets/8d8465ec-6daf-4149-9057-23adea5419d2.svg";
const imgIcon6 = "/assets/fc0ed194-7d0b-47e5-b2f8-531fe0a79cc3.svg";

type AxHfSummary1080Props = {
  className?: string;
  body?: string;
  title?: string;
};

function AxHfSummary1080({ className, body = "안내 내용", title = "안내" }: AxHfSummary1080Props) {
  return (
    <div className={className || "[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] text-[color:var(--ax-text-primary,#222)] w-[1080px]"} data-node-id="405:23981" data-name="AX / HF / Summary / 1080">
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-[1030px]" data-node-id="405:23982">
        {title}
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-[1030px]" data-node-id="405:23983">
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

export default function Global() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] relative size-full" data-node-id="179:40006" data-name="GLOBAL / 공통 / 알림함">
      <div className="absolute bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center left-0 px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] top-0 w-[var(--ax-layout-rail-width,64px)]" data-node-id="185:21532" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:21532;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I185:21532;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I185:21532;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I185:21532;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I185:21532;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I185:21532;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I185:21532;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I185:21532;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I185:21532;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21532;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I185:21532;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I185:21532;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start left-[64px] pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] top-0 w-[var(--ax-layout-navigation-width,240px)]" data-node-id="185:21541" data-name="Navigation / home">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I185:21541;182:14918" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I185:21541;182:14919">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I185:21541;182:14920">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I185:21541;182:14921">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I185:21541;182:14922" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21541;182:14923" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21541;182:14923;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21541;1372:23" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21541;1372:23;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21541;1372:23;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21541;182:14928" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21541;182:14928;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21541;182:14928;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21541;182:14933" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21541;182:14933;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21541;182:14933;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21541;182:14938" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21541;182:14938;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21541;182:14938;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21541;182:14943" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21541;182:14943;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21541;182:14943;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21541;182:14948" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I185:21541;182:14948;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I185:21541;182:14948;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I185:21541;182:14948;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21541;182:14948;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I185:21541;182:14953" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21541;182:14954" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21541;182:14954;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21541;182:14954;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:21541;182:14959" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:21541;182:14959;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:21541;182:14959;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] h-[1080px] left-[304px] overflow-clip top-0 w-[1616px]" data-node-id="179:40009" data-name="Workspace">
        <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[268px] not-italic text-[32px] text-[color:var(--ax-text-primary,#222)] top-[32px] w-[1080px]" data-node-id="179:40010">
          알림함
        </p>
        <div className="absolute h-[959px] left-0 overflow-x-clip overflow-y-auto top-[121px] w-[1616px]" data-node-id="179:40012" data-name="Content viewport">
          <div className="absolute content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[268px] overflow-clip p-[var(--ax-space-0,0px)] top-0 w-[1080px]" data-node-id="179:40013" data-name="Content">
            <AxHfSummary1080 body="칠보 팔찌 컬렉션 · 11월 26일" className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" title="오늘 할 일 · 공방에 제작 기간 확인" />
            <AxHfSummary1080 body="11월 27일 · 펀딩 / SNS 홍보" className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" title="다가오는 할 일 · 제품 사진 촬영" />
            <AxHfSummary1080 body="남은 수량 3개 · 보충 기준 5개" className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" title="재고 보충 필요 · 칠보 미니 참" />
            <AxHfSummary1080 body="기본 판매가 30,000원 → 35,000원 · 반영 여부를 확인해주세요." className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" title="문서에 가져온 제품 정보가 변경됐어요" />
            <AxHfSummary1080 body="마지막 저장 후 3일이 지났어요." className="[word-break:break-word] bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-h-[100px] not-italic p-[var(--ax-space-24,24px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" title="작성하던 사업계획서를 이어가세요" />
          </div>
        </div>
      </div>
    </div>
  );
}