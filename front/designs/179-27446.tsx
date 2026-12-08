const imgAxIconHome = "/assets/8ef4ac25-607b-4cd4-9dec-c256cb465d06.svg";
const imgAxIconFolderPlus = "/assets/94ff4a02-d9c5-42ed-a00f-893fa310c697.svg";
const imgAxAvatarImageDefault = "/assets/951f6d46-2cfc-4944-96fe-3b5ddad1530c.svg";
const imgIcon = "/assets/8153f2c2-064c-4481-add7-ebdf219ab07b.svg";
const imgIcon1 = "/assets/0001d1e4-91cd-47f3-94c9-b5d57b05c396.svg";
const imgIcon2 = "/assets/a6db92be-89ea-48f5-8ecc-8e850dd9bb7b.svg";
const imgIcon3 = "/assets/6c66e7fb-f234-4dfd-b528-4a3308a8ca95.svg";
const imgIcon4 = "/assets/2b70dd90-f736-4a3c-a635-43882b76f6b9.svg";
const imgGroup = "/assets/082fbfd6-3e1f-47c1-946b-fbb332026276.svg";
const imgGroup1 = "/assets/85f2ae3f-6f3e-441c-bf80-c82246d6a0ef.svg";
const imgIcon5 = "/assets/37f9a1fb-8571-4103-865a-b690409d9fd0.svg";
const imgIcon6 = "/assets/6f9e9cd2-72db-4bc9-83f4-d958a219c4ef.svg";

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

export default function Lib02() {
  return (
    <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex items-start relative size-full" data-node-id="179:27446" data-name="LIB-02 / 문서 · 전체 문서 관리">
      <div className="bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative shrink-0 w-[64px]" data-node-id="185:19219" data-name="Brand rail">
        <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:19219;182:15294">
          AX
        </p>
        <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="I185:19219;1123:1449" data-name="Workspace home / 44px hit area">
          <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
        <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="I185:19219;1123:1453" data-name="Profile / hover and click / 44px hit area">
          <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="I185:19219;300:24232" data-name="Profile / hover and click">
            <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="I185:19219;300:24233" data-name="Current account avatar">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I185:19219;300:24233;298:23388" data-name="Avatar">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I185:19219;300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="absolute content-stretch cursor-pointer flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="I185:19219;1391:76324" data-name="Brand list">
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="I185:19219;1391:76325" data-name="Brand / 온결 공방">
            <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19219;1391:76325;1391:76321">
              온
            </p>
            <div className="absolute border-2 border-[var(--ax-button-fg-accent,#461c18)] border-solid left-0 rounded-[12px] size-[44px] top-0" data-node-id="I185:19219;1391:76325;1391:76323" data-name="Selected brand outline" />
          </a>
          <a className="block relative shrink-0 size-[44px]" data-node-id="I185:19219;1391:76329" data-name="Add brand / 44px hit area">
            <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
          </a>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] relative shrink-0 w-[240px]" data-node-id="185:19228" data-name="Navigation / docs">
        <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I185:19228;182:15012" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I185:19228;182:15013">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I185:19228;182:15014">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I185:19228;182:15015">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I185:19228;182:15016" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19228;182:15017" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19228;182:15017;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19228;1372:35" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19228;1372:35;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19228;1372:35;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19228;182:15022" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19228;182:15022;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19228;182:15022;182:14910">
              제품 관리
            </p>
          </a>
          <div className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19228;182:15027" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19228;182:15027;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I185:19228;182:15027;182:14910">
              문서 관리
            </p>
          </div>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19228;182:15032" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19228;182:15032;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19228;182:15032;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19228;182:15037" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19228;182:15037;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19228;182:15037;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19228;182:15042" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I185:19228;182:15042;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I185:19228;182:15042;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I185:19228;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19228;182:15042;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I185:19228;182:15047" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19228;182:15048" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19228;182:15048;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19228;182:15048;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I185:19228;182:15053" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I185:19228;182:15053;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I185:19228;182:15053;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center overflow-clip px-[88px] py-[var(--ax-space-0,0px)] relative shrink-0 w-[1616px]" data-node-id="179:27449" data-name="Workspace">
        <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="179:27450" data-name="Local screen heading">
          <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="179:27451">
            문서를 한곳에서 관리하세요
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="179:27453" data-name="Content viewport">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="179:27454" data-name="Scrollable content">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27455" data-name="Document tools">
              <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex gap-[24px] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27456" data-name="Document tabs">
                <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27457" data-name="Choice / 전체 문서 4">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I179:27457;215:1695">
                    전체 문서 4
                  </p>
                </button>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27458" data-name="Choice / 참고 자료 3">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27458;215:1655">
                    참고 자료 3
                  </p>
                </div>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="179:27459">
                  <div className="content-stretch cursor-pointer flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] h-full items-center justify-end min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-name="Document scope">
                    <button className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27460" data-name="Choice / 현재 프로젝트 + 브랜드 공통">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I179:27460;215:1695">
                        온결 공방 · 전체 프로젝트
                      </p>
                    </button>
                    <a className="content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27461" data-name="Action / 브랜드 전체 보기">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I179:27461;215:1232">
                        프로젝트 관리
                      </p>
                    </a>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27463" data-name="Document search and create">
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[56px] min-w-px overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)]" data-node-id="1125:143" data-name="Search input">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[960px]" data-node-id="1125:144">
                    제목이나 내용을 입력하세요.
                  </p>
                </div>
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="179:27465" data-name="Action / 새 문서">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I179:27465;213:1242">
                    새 문서
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27466" data-name="Document filters">
              <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27467" data-name="Choice / 전체 4">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I179:27467;215:1695">
                  전체 4
                </p>
              </button>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27468" data-name="Choice / 펀딩 1">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27468;215:1655">
                  펀딩 1
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27469" data-name="Choice / 사업계획서 2">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27469;215:1655">
                  사업계획서 2
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="179:27470" data-name="Choice / SNS 글 1">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27470;215:1655">
                  SNS 글 1
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-right" data-node-id="179:27472">
                최근 수정순
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="179:27473" data-name="All documents">
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:27474" data-name="Document / 칠보 팔찌 펀딩 상세페이지">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:27474;127:734" data-name="Document identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:27474;127:735">
                    칠보 팔찌 펀딩 상세페이지
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I179:27474;127:736">
                    펀딩 상세페이지 · 칠보 팔찌 컬렉션 · 펀딩
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I179:27474;127:737">
                    최근 수정 · 오늘
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I179:27474;127:738" data-name="Document state">
                  <p className="relative shrink-0 text-[15px] w-full" data-node-id="I179:27474;127:739">
                    작성 중
                  </p>
                  <p className="relative shrink-0 text-[17px] w-full" data-node-id="I179:27474;127:740">
                    검토 2/8
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I179:27474;127:741" data-name="Linked tasks">
                  <p className="relative shrink-0 w-full" data-node-id="I179:27474;127:742">
                    남은 할 일 3개
                  </p>
                  <p className="relative shrink-0 w-full" data-node-id="I179:27474;127:743">
                    공방 제작 수량 확인
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:27474;127:744" data-name="Manage document">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27474;127:744;215:1232">
                    관리하기
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:27475" data-name="Document / 칠보 팔찌 제품 사업계획서">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:27475;127:734" data-name="Document identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:27475;127:735">
                    칠보 팔찌 제품 사업계획서
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I179:27475;127:736">
                    사업계획서 · 칠보 팔찌 컬렉션 · 펀딩
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I179:27475;127:737">
                    최근 수정 · 오늘
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I179:27475;127:738" data-name="Document state">
                  <p className="relative shrink-0 text-[15px] w-full" data-node-id="I179:27475;127:739">
                    검토 필요
                  </p>
                  <p className="relative shrink-0 text-[17px] w-full" data-node-id="I179:27475;127:740">
                    검토 7/8
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I179:27475;127:741" data-name="Linked tasks">
                  <p className="relative shrink-0 w-full" data-node-id="I179:27475;127:742">
                    남은 할 일 1개
                  </p>
                  <p className="relative shrink-0 w-full" data-node-id="I179:27475;127:743">
                    제작원가 근거 확인
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:27475;127:744" data-name="Manage document">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27475;127:744;215:1232">
                    관리하기
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:27476" data-name="Document / 온결 공방 사업계획서">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:27476;127:734" data-name="Document identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:27476;127:735">
                    온결 공방 사업계획서
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I179:27476;127:736">
                    사업계획서 · 브랜드 전체 · 공통 문서
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I179:27476;127:737">
                    최근 수정 · 어제
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I179:27476;127:738" data-name="Document state">
                  <p className="relative shrink-0 text-[15px] w-full" data-node-id="I179:27476;127:739">
                    작성 완료
                  </p>
                  <p className="relative shrink-0 text-[17px] w-full" data-node-id="I179:27476;127:740">
                    검토 8/8
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I179:27476;127:741" data-name="Linked tasks">
                  <p className="relative shrink-0 w-full" data-node-id="I179:27476;127:742">
                    남은 할 일 2개
                  </p>
                  <p className="relative shrink-0 w-full" data-node-id="I179:27476;127:743">
                    제안서 전달 준비
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:27476;127:744" data-name="Manage document">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27476;127:744;215:1232">
                    관리하기
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="179:27477" data-name="Document / 칠보 컬러 팔찌 첫 소개글">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I179:27477;127:734" data-name="Document identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I179:27477;127:735">
                    칠보 컬러 팔찌 첫 소개글
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I179:27477;127:736">
                    SNS 글 · 칠보 팔찌 컬렉션 · SNS 홍보
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I179:27477;127:737">
                    최근 수정 · 오늘
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I179:27477;127:738" data-name="Document state">
                  <p className="relative shrink-0 text-[15px] w-full" data-node-id="I179:27477;127:739">
                    작성 완료
                  </p>
                  <p className="relative shrink-0 text-[17px] w-full" data-node-id="I179:27477;127:740">
                    본문·이미지 확인 완료
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I179:27477;127:741" data-name="Linked tasks">
                  <p className="relative shrink-0 w-full" data-node-id="I179:27477;127:742">
                    게시할 일 1개
                  </p>
                  <p className="relative shrink-0 w-full" data-node-id="I179:27477;127:743">
                    11월 28일 · 직접 게시
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I179:27477;127:744" data-name="Manage document">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I179:27477;127:744;215:1232">
                    관리하기
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}