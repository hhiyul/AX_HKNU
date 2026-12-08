const imgAxAvatarImageDefault = "/assets/41cfab82-5a74-4164-91ea-e47387cd8077.svg";
const imgAxIconSettings = "/assets/abead181-0002-4bfc-8a88-3704e760b09f.svg";
const imgIcon = "/assets/b2c28ae1-4dcb-4b04-b904-74aa5fc3b782.svg";
const imgIcon1 = "/assets/e702f382-f502-4627-a251-b5dc288cfffe.svg";
const imgIcon2 = "/assets/7b69d7a2-afd7-4db7-a87b-a5fedb2f0c8f.svg";
const imgIcon3 = "/assets/4bc6d3a8-69ff-469d-9c52-e05225556a0a.svg";
const imgAxIconX = "/assets/7acb34e2-16ba-486b-84aa-92a10c693bb2.svg";
const imgAxAvatarImageDefault1 = "/assets/d4337af2-6511-4bf3-ab9a-9fd9a0059e1e.svg";
const imgAxIconHome = "/assets/3e3bb65f-f977-4d8e-a3f5-1e8362061a13.svg";
const imgAxIconFolderPlus = "/assets/193cf5b6-bff4-4a6f-bc21-389243656e89.svg";
const imgUploadedBrandImage = "/assets/76af7fd5-f75d-4fdd-9550-a5da6e12b160.png";
const imgAxAvatarImageDefault2 = "/assets/6cc71b30-b6ab-4867-a949-383df1ea2b6c.svg";
const imgIcon4 = "/assets/1016ab53-0b73-40c5-99ac-68ae8e101c27.svg";
const imgIcon5 = "/assets/d3673256-d599-498a-92d4-bc7146af886d.svg";
const imgIcon6 = "/assets/3aa8582c-475a-4348-b2bb-706178ae22df.svg";
const imgIcon7 = "/assets/24c02546-9bf3-4184-9a05-7833796a771a.svg";
const imgIcon8 = "/assets/9185d7b8-8ba7-4788-9b52-10a0ab9db8e0.svg";
const imgGroup = "/assets/b5445eb0-57c6-47d4-bee1-e9a8ab6a2faf.svg";
const imgGroup1 = "/assets/2961963e-9e5e-4888-89fe-e8b169e59ab9.svg";
const imgIcon9 = "/assets/bc2ac60e-81ba-4891-94df-744194879c93.svg";
const imgIcon10 = "/assets/71719cf4-99fc-4e93-8991-71b5650b69d0.svg";
const imgImage = "/assets/7ad032b1-3972-4aa0-bca6-34e119bde518.png";
const imgImage1 = "/assets/e4f35a89-10e9-4d9b-910f-8813efb8e180.png";
const imgImage2 = "/assets/31a83068-eb56-4660-9cb5-df729fdb658e.png";
const imgImage3 = "/assets/e9d7a8cd-1aec-42ac-acbb-a83c91fa14f5.png";
const imgImage4 = "/assets/76f5266e-0890-4e8b-821c-8655f8972cec.png";
const imgImage5 = "/assets/479894d3-f91e-4ef9-82e7-11cb03b2ad10.png";
const imgImage6 = "/assets/3079d731-3d28-4c3d-bdcc-d3b830289eda.png";
const imgImage7 = "/assets/9d9eb72c-2b81-4abc-acb2-3d6656127445.png";
const imgImage8 = "/assets/fc57091a-f6de-445a-9ee6-c409d5f7eebf.png";
const imgImage9 = "/assets/a1ac61a1-781b-45f7-b3ac-44689a755e5d.png";
const imgIcon11 = "/assets/7f153df9-f5cf-42c3-aed6-aa4115ad1865.svg";

function AxAvatarImageDefault({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[256px]"} data-node-id="288:13" data-name="AX / AVATAR / IMAGE / DEFAULT">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault} />
    </div>
  );
}

type AxHfProfileInformationFieldProps = {
  className?: string;
  label?: string;
  value?: string;
};

function AxHfProfileInformationField({ className, label = "이름", value = "김은서" }: AxHfProfileInformationFieldProps) {
  return (
    <div className={className || '[word-break:break-word] content-stretch flex flex-col font-["Pretendard:Regular"] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative text-[17px] w-[276px]'} data-node-id="428:24013" data-name="AX / HF / Profile information field">
      <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="428:24014">
        {label}
      </p>
      <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="428:24015">
        {value}
      </p>
    </div>
  );
}

function AxIconSettings({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="44:50" data-name="AX / Icon / settings">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconSettings} />
    </div>
  );
}

function HfOverlayContextProfileHost({ className }: { className?: string }) {
  return (
    <div className={className || "h-[1080px] overflow-clip relative w-[1920px]"} data-node-id="1130:52905" data-name="HF / Overlay context / Profile host">
      <button className="absolute bg-[rgba(0,0,0,0.4)] block cursor-pointer h-[1080px] left-0 top-0 w-[1920px]" data-node-id="1130:52906" data-name="Dismiss backdrop" />
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex h-[652px] items-start left-[480px] overflow-clip rounded-[var(--ax-radius-12,12px)] top-[214px] w-[960px]" data-node-id="1130:52907" data-name="Settings dialog">
        <div className="bg-[var(--ax-bg-subtle,#fafafa)] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] h-full items-start overflow-clip px-[var(--ax-space-12,12px)] py-[32px] relative shrink-0 w-[208px]" data-node-id="1130:52908" data-name="Settings navigation">
          <div className="content-stretch flex h-[44px] items-center overflow-clip px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1130:52909" data-name="Settings heading inset">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1130:52910">
              설정
            </p>
          </div>
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="1130:52911" data-name="Tab / general">
            <AxIconSettings className="relative shrink-0 size-[20px]" />
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52911;298:23527">
              일반
            </p>
          </button>
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="1130:52912" data-name="Tab / brand">
            <div className="relative shrink-0 size-[20px]" data-node-id="I1130:52912;298:23524" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52912;298:23527">
              브랜드
            </p>
          </button>
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="1130:52913" data-name="Tab / data">
            <div className="relative shrink-0 size-[20px]" data-node-id="I1130:52913;298:23524" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52913;298:23527">
              데이터 관리
            </p>
          </button>
          <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-12,12px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="1130:52914" data-name="Tab / security">
            <div className="relative shrink-0 size-[20px]" data-node-id="I1130:52914;298:23524" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52914;298:23527">
              보안
            </p>
          </button>
          <div className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-12,12px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 w-full" data-node-id="1130:52915" data-name="Tab / profile">
            <div className="relative shrink-0 size-[20px]" data-node-id="I1130:52915;298:23534" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-button-fg-accent,#461c18)] whitespace-nowrap" data-node-id="I1130:52915;298:23537">
              계정
            </p>
          </div>
        </div>
        <div className="bg-[var(--ax-bg-surface,white)] content-stretch flex flex-[1_0_0] flex-col gap-[24px] h-full items-start min-w-px overflow-clip p-[var(--ax-space-32,32px)] relative" data-node-id="1130:52916" data-name="Settings content">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="1130:52917" data-name="Header">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="1130:52918">
              계정
            </p>
            <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[44px]" data-node-id="1130:52919" data-name="Close">
              <div className="relative shrink-0 size-[20px]" data-node-id="I1130:52919;215:1588" data-name="AX / Icon / x">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxIconX} />
              </div>
            </button>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-24,24px)] items-start min-h-px overflow-x-clip overflow-y-auto relative w-full" data-node-id="1240:128842" data-name="Settings scroll body">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-start min-h-px overflow-clip relative w-full" data-node-id="1130:52921" data-name="Settings body">
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-20,20px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="1130:52922" data-name="Profile summary">
                <div className="content-stretch flex items-start relative shrink-0 size-[64px]" data-node-id="1130:52923" data-name="Account avatar">
                  <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.667px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,6666px)]" data-node-id="I1130:52923;298:23457" data-name="Avatar">
                    <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I1130:52923;298:23457;288:69" data-name="AX / AVATAR / IMAGE / DEFAULT">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault1} />
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip relative" data-node-id="1130:52924" data-name="Profile identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1130:52925">
                    김은서
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] text-[color:var(--ax-text-tertiary,#666)] w-full" data-node-id="1130:52926">
                    작업실과 계정에서 함께 사용해요.
                  </p>
                </div>
                <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1130:52927" data-name="프로필 이미지 변경">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52927;215:1232">
                    이미지 변경
                  </p>
                </button>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start p-[var(--ax-space-20,20px)] relative rounded-[var(--ax-radius-12,12px)] shrink-0 w-full" data-node-id="1130:52938" data-name="Personal information card">
                <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I1130:52938;428:24017" data-name="Card heading">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[19px] text-[color:var(--ax-text-primary,#222)]" data-node-id="I1130:52938;428:24018">
                    개인정보
                  </p>
                  <button className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[32px] items-center justify-center px-[var(--ax-space-12,12px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1130:52938;428:24019" data-name="Edit personal information">
                    <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52938;428:24019;215:1172">
                      수정
                    </p>
                  </button>
                </div>
                <div className="content-stretch flex gap-[var(--ax-space-24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1130:52938;428:24025" data-name="Information grid">
                  <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 text-[17px] w-[276px]" data-node-id="I1130:52938;428:24026" data-name="Name information">
                    <p className="relative shrink-0 text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I1130:52938;428:24026;428:24014">
                      이름
                    </p>
                    <p className="relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="I1130:52938;428:24026;428:24015">
                      김은서
                    </p>
                  </div>
                  <AxHfProfileInformationField className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic relative shrink-0 text-[17px] w-[276px]" label="이메일" value="maker@example.com" />
                </div>
                <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-secondary,#484848)] w-full" data-node-id="I1130:52938;428:24032">
                  이메일은 로그인에 사용하는 정보예요.
                </p>
              </div>
            </div>
          </div>
        </div>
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

function AxHfBrandRail({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] relative w-[var(--ax-layout-rail-width,64px)]"} data-node-id="182:15293" data-name="AX / HF / Brand rail">
      <p className="[word-break:break-word] font-['Raleway:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="182:15294">
        AX
      </p>
      <a className="absolute block cursor-pointer left-[10px] size-[44px] top-[59px]" data-node-id="1123:1449" data-name="Workspace home / 44px hit area">
        <AxIconHome className="absolute left-[10px] size-[24px] top-[10px]" />
      </a>
      <button className="-translate-x-1/2 absolute block bottom-[20.5px] cursor-pointer left-1/2 size-[44px]" data-node-id="1123:1453" data-name="Profile / hover and click / 44px hit area">
        <div className="-translate-x-1/2 absolute bottom-[10px] content-stretch flex items-start left-1/2" data-node-id="300:24232" data-name="Profile / hover and click">
          <div className="content-stretch flex items-start relative shrink-0 size-[24px]" data-node-id="300:24233" data-name="Current account avatar">
            <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border-[0.6px] border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--ax-radius-full,5999.399px)]" data-node-id="I300:24233;298:23388" data-name="Avatar">
              <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I300:24233;298:23388;288:29" data-name="AX / AVATAR / IMAGE / DEFAULT">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAxAvatarImageDefault2} />
              </div>
            </div>
          </div>
        </div>
      </button>
      <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[10px] overflow-clip top-[116px] w-[44px]" data-node-id="1391:76324" data-name="Brand list">
        <AxHfBrandItemImageOrInitial className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" />
        <a className="block cursor-pointer relative shrink-0 size-[44px]" data-node-id="1391:76329" data-name="Add brand / 44px hit area">
          <AxIconFolderPlus className="absolute left-[10px] size-[24px] top-[10px]" />
        </a>
      </div>
    </div>
  );
}

function HfOverlayContextDocumentLibraryHost({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--ax-bg-canvas,#f7f6f4)] h-[1080px] overflow-clip relative w-[1920px]"} data-node-id="1130:52941" data-name="HF / Overlay context / Document library host">
      <AxHfBrandRail className="absolute bg-[var(--ax-bg-sidebar,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-24,24px)] h-[1080px] items-center left-0 px-[var(--ax-space-8,8px)] py-[var(--ax-space-24,24px)] top-0 w-[var(--ax-layout-rail-width,64px)]" />
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-32,32px)] h-[1080px] items-start left-[64px] pb-[var(--ax-space-16,16px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-16,16px)] top-0 w-[var(--ax-layout-navigation-width,240px)]" data-node-id="1130:52961" data-name="Navigation / docs">
        <a className="[word-break:break-word] content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip relative shrink-0 text-[color:var(--ax-text-primary,#222)] text-left w-full whitespace-nowrap" data-node-id="I1130:52961;182:15012" data-name="Context">
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[13px]" data-node-id="I1130:52961;182:15013">
            브랜드 선택·변경
          </p>
          <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px]" data-node-id="I1130:52961;182:15014">
            온결 공방
          </p>
          <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px]" data-node-id="I1130:52961;182:15015">
            브랜드 전체
          </p>
        </a>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start min-h-px overflow-clip relative w-full" data-node-id="I1130:52961;182:15016" data-name="Work menus">
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15017" data-name="NAV / home">
            <AxIconHome className="relative shrink-0 size-[24px]" />
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15017;182:14910">
              홈
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;1372:35" data-name="NAV / projects">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;1372:35;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;1372:35;182:14910">
              프로젝트
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15022" data-name="NAV / products">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15022;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15022;182:14910">
              제품 관리
            </p>
          </a>
          <a className="bg-[var(--ax-button-bg-selected,#f3f3f3)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15027" data-name="NAV / docs">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15027;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15027;182:14910">
              문서 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15032" data-name="NAV / schedule">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15032;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15032;182:14910">
              일정 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15037" data-name="NAV / accounting">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15037;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15037;182:14910">
              정산 관리
            </p>
          </a>
          <a className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15042" data-name="NAV / chat">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15042;182:14907" data-name="Icon">
              <div className="absolute contents inset-0" data-node-id="I1130:52961;182:15042;182:14907;44:12" data-name="Clip path group">
                <div className="absolute inset-[8.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-2px] mask-size-[24px_24px]" data-node-id="I1130:52961;182:15042;182:14907;44:8" style={{ maskImage: `url("${imgGroup}")` }} data-name="Group">
                  <div className="absolute inset-[-5%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15042;182:14910">
              AI 어시
            </p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I1130:52961;182:15047" data-name="Common services">
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15048" data-name="NAV / notifications">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15048;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon9} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15048;182:14910">
              알림함
            </p>
          </button>
          <button className="bg-[var(--ax-bg-surface,white)] content-stretch flex gap-[var(--ax-space-8,8px)] h-[44px] items-center px-[var(--ax-space-12,12px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 w-full" data-node-id="I1130:52961;182:15053" data-name="NAV / settings">
            <div className="relative shrink-0 size-[24px]" data-node-id="I1130:52961;182:15053;182:14907" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon10} />
            </div>
            <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] text-left whitespace-nowrap" data-node-id="I1130:52961;182:15053;182:14910">
              설정
            </p>
          </button>
        </div>
      </div>
      <div className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] content-stretch flex flex-col gap-[var(--ax-space-0,0px)] h-[1080px] items-center left-[304px] overflow-clip px-[88px] py-[var(--ax-space-0,0px)] top-0 w-[1616px]" data-node-id="1130:53024" data-name="Workspace">
        <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip pb-[var(--ax-space-24,24px)] pt-[var(--ax-space-32,32px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="1130:53025" data-name="Local screen heading">
          <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[32px] text-[color:var(--ax-text-primary,#222)] w-full" data-node-id="1130:53026">
            문서를 한곳에서 관리하세요
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-16,16px)] items-center min-h-px overflow-x-clip overflow-y-auto p-[var(--ax-space-0,0px)] relative w-full" data-node-id="1130:53028" data-name="Content viewport">
          <div className="content-stretch flex flex-col gap-[var(--ax-space-32,32px)] items-start overflow-clip pb-[var(--ax-space-48,48px)] pt-[var(--ax-space-0,0px)] px-[var(--ax-space-0,0px)] relative shrink-0 w-[1080px]" data-node-id="1130:53029" data-name="Scrollable content">
            <div className="content-stretch flex flex-col gap-[var(--ax-space-16,16px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1130:53030" data-name="Document tools">
              <div className="border-[var(--ax-border-default,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1130:53031" data-name="Document tabs">
                <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53032" data-name="Choice / 전체 문서 4">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1130:53032;215:1695">
                    전체 문서 4
                  </p>
                </button>
                <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53033" data-name="Choice / 참고 자료 3">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53033;215:1655">
                    참고 자료 3
                  </p>
                </div>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="1130:53034">
                  <div className="content-stretch flex flex-[1_0_0] gap-[var(--ax-space-16,16px)] h-full items-center justify-end min-w-px overflow-clip p-[var(--ax-space-0,0px)] relative" data-name="Document scope">
                    <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53035" data-name="Choice / 현재 프로젝트 + 브랜드 공통">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1130:53035;215:1695">
                        현재 프로젝트 + 브랜드 공통
                      </p>
                    </button>
                    <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53036" data-name="Action / 브랜드 전체 보기">
                      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53036;215:1232">
                        브랜드 전체 보기
                      </p>
                    </div>
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[15px] text-[color:var(--ax-text-primary,#222)] text-right" data-node-id="1130:53037">
                      온결 공방
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1130:53038" data-name="Document search and create">
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-[56px] min-w-px overflow-clip p-[var(--ax-space-16,16px)] relative rounded-[var(--ax-radius-12,12px)]" data-node-id="1130:53039" data-name="Search input">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-secondary,#484848)] w-[960px]" data-node-id="1130:53040">
                    제목이나 내용을 입력하세요.
                  </p>
                </div>
                <div className="bg-[var(--ax-button-bg-default,#461c18)] content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="1130:53041" data-name="Action / 새 문서">
                  <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-inverse,white)] whitespace-nowrap" data-node-id="I1130:53041;213:1242">
                    새 문서
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-center overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1130:53042" data-name="Document filters">
              <button className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53043" data-name="Choice / 전체 4">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-button-fg-accent,#461c18)] text-left whitespace-nowrap" data-node-id="I1130:53043;215:1695">
                  전체 4
                </p>
              </button>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53044" data-name="Choice / 펀딩 1">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53044;215:1655">
                  펀딩 1
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53045" data-name="Choice / 사업계획서 2">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53045;215:1655">
                  사업계획서 2
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53046" data-name="Choice / SNS 글 1">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[15px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53046;215:1655">
                  SNS 글 1
                </p>
              </div>
              <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[40px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative shrink-0" data-node-id="1130:53047" data-name="Action / 전체 상태">
                <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53047;215:1232">
                  전체 상태
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Regular'] leading-[1.5] min-w-px not-italic relative text-[17px] text-[color:var(--ax-text-primary,#222)] text-right" data-node-id="1130:53048">
                최근 수정순
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-start overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 w-full" data-node-id="1130:53049" data-name="All documents">
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1130:53050" data-name="Document / 칠보 팔찌 펀딩 상세페이지">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1130:53050;127:734" data-name="Document identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1130:53050;127:735">
                    칠보 팔찌 펀딩 상세페이지
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1130:53050;127:736">
                    펀딩 상세페이지 · 칠보 팔찌 컬렉션 · 펀딩
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1130:53050;127:737">
                    최근 수정 · 오늘
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1130:53050;127:738" data-name="Document state">
                  <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1130:53050;127:739">
                    작성 중
                  </p>
                  <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1130:53050;127:740">
                    검토 2/8
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1130:53050;127:741" data-name="Linked tasks">
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53050;127:742">
                    남은 할 일 3개
                  </p>
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53050;127:743">
                    공방 제작 수량 확인
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1130:53050;127:744" data-name="Manage document">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53050;127:744;215:1232">
                    관리하기
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1130:53051" data-name="Document / 칠보 팔찌 제품 사업계획서">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1130:53051;127:734" data-name="Document identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1130:53051;127:735">
                    칠보 팔찌 제품 사업계획서
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1130:53051;127:736">
                    사업계획서 · 칠보 팔찌 컬렉션 · 펀딩
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1130:53051;127:737">
                    최근 수정 · 오늘
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1130:53051;127:738" data-name="Document state">
                  <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1130:53051;127:739">
                    검토 필요
                  </p>
                  <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1130:53051;127:740">
                    검토 7/8
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1130:53051;127:741" data-name="Linked tasks">
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53051;127:742">
                    남은 할 일 1개
                  </p>
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53051;127:743">
                    제작원가 근거 확인
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1130:53051;127:744" data-name="Manage document">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53051;127:744;215:1232">
                    관리하기
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1130:53052" data-name="Document / 온결 공방 사업계획서">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1130:53052;127:734" data-name="Document identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1130:53052;127:735">
                    온결 공방 사업계획서
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1130:53052;127:736">
                    사업계획서 · 브랜드 전체 · 공통 문서
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1130:53052;127:737">
                    최근 수정 · 어제
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1130:53052;127:738" data-name="Document state">
                  <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1130:53052;127:739">
                    작성 완료
                  </p>
                  <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1130:53052;127:740">
                    검토 8/8
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1130:53052;127:741" data-name="Linked tasks">
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53052;127:742">
                    남은 할 일 2개
                  </p>
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53052;127:743">
                    제안서 전달 준비
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1130:53052;127:744" data-name="Manage document">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53052;127:744;215:1232">
                    관리하기
                  </p>
                </div>
              </div>
              <div className="bg-[var(--ax-bg-surface,white)] border-[var(--ax-border-subtle,#e4e1de)] border-b border-solid content-stretch flex gap-[var(--ax-space-24,24px)] h-[128px] items-center p-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="1130:53053" data-name="Document / 칠보 컬러 팔찌 첫 소개글">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--ax-space-8,8px)] items-start leading-[1.5] min-w-px not-italic overflow-clip p-[var(--ax-space-0,0px)] relative text-[color:var(--ax-text-primary,#222)]" data-node-id="I1130:53053;127:734" data-name="Document identity">
                  <p className="font-['Pretendard:Bold'] relative shrink-0 text-[19px] w-full" data-node-id="I1130:53053;127:735">
                    칠보 컬러 팔찌 첫 소개글
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[15px] w-full" data-node-id="I1130:53053;127:736">
                    SNS 글 · 칠보 팔찌 컬렉션 · SNS 홍보
                  </p>
                  <p className="font-['Pretendard:Regular'] relative shrink-0 text-[17px] w-full" data-node-id="I1130:53053;127:737">
                    최근 수정 · 오늘
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[color:var(--ax-text-primary,#222)] w-[152px]" data-node-id="I1130:53053;127:738" data-name="Document state">
                  <p className="relative shrink-0 text-[15px] w-full" data-node-id="I1130:53053;127:739">
                    작성 완료
                  </p>
                  <p className="relative shrink-0 text-[17px] w-full" data-node-id="I1130:53053;127:740">
                    본문·이미지 확인 완료
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col font-['Pretendard:Regular'] gap-[var(--ax-space-8,8px)] items-start leading-[1.5] not-italic overflow-clip p-[var(--ax-space-0,0px)] relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] w-[228px]" data-node-id="I1130:53053;127:741" data-name="Linked tasks">
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53053;127:742">
                    게시할 일 1개
                  </p>
                  <p className="relative shrink-0 w-full" data-node-id="I1130:53053;127:743">
                    11월 28일 · 직접 게시
                  </p>
                </div>
                <div className="bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-default,#e4e1de)] border-solid content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] h-[44px] items-center justify-center px-[var(--ax-space-16,16px)] py-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0" data-node-id="I1130:53053;127:744" data-name="Manage document">
                  <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-primary,#222)] whitespace-nowrap" data-node-id="I1130:53053;127:744;215:1232">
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

export default function OverlayGlProfileImage() {
  return (
    <div
      className="relative size-full"
      data-node-id="299:23864"
      data-annotations="AX Studio 운영 검수 · 2026.12.07
----------------------------

  

### AX-43 · P1 · 구현 수정 기준

프로필 이미지가 정해진 선택 메뉴와 다름

  

기준: Figma의 프로필 이미지 메뉴는 기본 이미지와 01~10 선택지를 보여주고 선택 즉시 적용하는 구조다.

  

수정: 정해진 프로필 선택 메뉴와 선택/적용 상태를 구현한다. 업로드 추가가 필요하면 별도 기능으로 확정한다.

  

완료 확인: 기본 및 10개 프로필을 선택하고 레일·계정·프로필 메뉴에 같은 이미지가 표시된다.

  

재현 경로
-----

  

****AX-43 재현**** · /account

계정 프로필 이미지 영역과 Figma 이미지 선택 오버레이 대조."
      data-name="OVERLAY / GL / PROFILE IMAGE · 프로필 메뉴"
    >
      <HfOverlayContextDocumentLibraryHost className="absolute bg-[var(--ax-bg-canvas,#f7f6f4)] h-[1080px] left-0 overflow-clip top-0 w-[1920px]" />
      <HfOverlayContextProfileHost className="absolute h-[1080px] left-0 overflow-clip top-0 w-[1920px]" />
      <button className="absolute bg-[rgba(0,0,0,0.4)] block cursor-pointer h-[1080px] left-0 top-0 w-[1920px]" data-node-id="299:23865" data-name="Dismiss backdrop" />
      <div className="absolute bg-[var(--ax-bg-surface,white)] border border-[var(--ax-border-subtle,#e4e1de)] border-solid content-stretch flex flex-col gap-[var(--ax-space-24,24px)] items-start left-[640px] overflow-clip p-[var(--ax-space-32,32px)] rounded-[var(--ax-radius-12,12px)] top-[383.5px] w-[640px]" data-node-id="299:23866" data-name="Profile image dialog">
        <div className="content-stretch flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="302:24806" data-name="Profile image introduction">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="299:23867" data-name="Header">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Pretendard:Bold'] leading-[1.5] min-w-px not-italic relative text-[24px] text-[color:var(--ax-text-primary,#222)]" data-node-id="299:23868">
              프로필 이미지
            </p>
            <div className="content-stretch cursor-pointer flex gap-[var(--ax-space-8,8px)] items-center justify-center p-[var(--ax-space-0,0px)] relative rounded-[var(--ax-radius-6,6px)] shrink-0 size-[32px]" data-node-id="299:23869" data-name="Close">
              <div className="relative shrink-0 size-[16px]" data-node-id="I299:23869;215:1573" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon11} />
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[17px] text-[color:var(--ax-text-tertiary,#666)] w-full" data-node-id="299:23872">
            사용할 이미지를 선택하면 프로필에 바로 적용돼요.
          </p>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--ax-space-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="299:23873" data-name="Avatar choices">
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip px-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="299:23874" data-name="Image row 1">
            <button className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center overflow-clip p-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[80px]" data-node-id="299:23875" data-name="Select avatar / Default">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-full,9999px)] shrink-0 size-[64px]" data-node-id="299:23876" data-name="Choice / Default">
                <AxAvatarImageDefault className="flex-[1_0_0] h-full min-w-px relative" />
              </div>
            </button>
            <button className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center overflow-clip p-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[80px]" data-node-id="299:23885" data-name="Select avatar / 01">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-full,9999px)] shrink-0 size-[64px]" data-node-id="299:23886" data-name="Choice / 01">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:23886;288:59" data-name="Image">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
                </div>
              </div>
            </button>
            <button className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center overflow-clip p-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[80px]" data-node-id="299:23892" data-name="Select avatar / 02">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-full,9999px)] shrink-0 size-[64px]" data-node-id="299:23893" data-name="Choice / 02">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:23893;288:59" data-name="Image">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
                </div>
              </div>
            </button>
            <button className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center overflow-clip p-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[80px]" data-node-id="299:23899" data-name="Select avatar / 03">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-full,9999px)] shrink-0 size-[64px]" data-node-id="299:23900" data-name="Choice / 03">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:23900;288:59" data-name="Image">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
                </div>
              </div>
            </button>
            <button className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center overflow-clip p-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[80px]" data-node-id="299:23906" data-name="Select avatar / 04">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-full,9999px)] shrink-0 size-[64px]" data-node-id="299:23907" data-name="Choice / 04">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:23907;288:59" data-name="Image">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
                </div>
              </div>
            </button>
            <button className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center overflow-clip p-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[80px]" data-node-id="299:23913" data-name="Select avatar / 05">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-full,9999px)] shrink-0 size-[64px]" data-node-id="299:23914" data-name="Choice / 05">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:23914;288:59" data-name="Image">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
                </div>
              </div>
            </button>
          </div>
          <div className="content-stretch flex gap-[var(--ax-space-16,16px)] items-start overflow-clip px-[var(--ax-space-16,16px)] relative shrink-0 w-full" data-node-id="299:23920" data-name="Image row 2">
            <button className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center overflow-clip p-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[80px]" data-node-id="299:23921" data-name="Select avatar / 06">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-full,9999px)] shrink-0 size-[64px]" data-node-id="299:23922" data-name="Choice / 06">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:23922;288:59" data-name="Image">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage5} />
                </div>
              </div>
            </button>
            <button className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center overflow-clip p-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[80px]" data-node-id="299:23928" data-name="Select avatar / 07">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-full,9999px)] shrink-0 size-[64px]" data-node-id="299:23929" data-name="Choice / 07">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:23929;288:59" data-name="Image">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6} />
                </div>
              </div>
            </button>
            <button className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center overflow-clip p-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[80px]" data-node-id="299:23935" data-name="Select avatar / 08">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-full,9999px)] shrink-0 size-[64px]" data-node-id="299:23936" data-name="Choice / 08">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:23936;288:59" data-name="Image">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage7} />
                </div>
              </div>
            </button>
            <button className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center overflow-clip p-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[80px]" data-node-id="299:23942" data-name="Select avatar / 09">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-full,9999px)] shrink-0 size-[64px]" data-node-id="299:23943" data-name="Choice / 09">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:23943;288:59" data-name="Image">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage8} />
                </div>
              </div>
            </button>
            <button className="content-stretch flex flex-col gap-[var(--ax-space-0,0px)] items-center overflow-clip p-[var(--ax-space-8,8px)] relative rounded-[var(--ax-radius-8,8px)] shrink-0 size-[80px]" data-node-id="299:23949" data-name="Select avatar / 10">
              <div className="bg-[var(--ax-avatar-bg-default,#f3f3f3)] border border-[var(--ax-avatar-border-default,#461c18)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--ax-radius-full,9999px)] shrink-0 size-[64px]" data-node-id="299:23950" data-name="Choice / 10">
                <div className="flex-[1_0_0] h-full min-w-px relative" data-node-id="I299:23950;288:59" data-name="Image">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage9} />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}