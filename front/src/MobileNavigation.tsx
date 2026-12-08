import { useEffect, useState } from "react";
import { Modal } from "./components";
import type { Brand } from "./model";
const links = [
  ["home", "홈"],
  ["projects", "프로젝트"],
  ["products", "제품 관리"],
  ["docs", "문서 관리"],
  ["schedule", "일정 관리"],
  ["accounting", "정산 관리"],
  ["chat", "AI 어시"],
];
export default function MobileNavigation({
  brands,
  active,
  menu,
  icons,
  navigate,
  choose,
  add,
  platform,
  openPlatform,
  openAi,
}: {
  brands: Brand[];
  active?: Brand;
  menu: string;
  icons: Record<string, string>;
  navigate: (s: string) => void;
  choose: (s: string) => void;
  add: () => void;
  platform: boolean;
  openPlatform: () => void;
  openAi: () => void;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const resize = () => {
      if (innerWidth > 1100) setOpen(false);
    };
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  const go = (s: string) => {
    navigate(s);
    setOpen(false);
  };
  return (
    <div className="mobile-navigation">
      <header className="mobile-topbar">
        <button
          className="mobile-menu-button"
          aria-label="메뉴 열기"
          onClick={() => setOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
        <button
          className="mobile-wordmark"
          aria-label="AX 홈"
          onClick={openPlatform}
        >
          AX
        </button>
        {platform ? (
          <span className="mobile-platform-title">전체 워크스페이스</span>
        ) : (
          <select
            aria-label="현재 브랜드"
            value={active?.id || ""}
            onChange={(e) => choose(e.target.value)}
          >
            <option value="" disabled>
              브랜드 등록
            </option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        )}
        <button
          className="mobile-ai-button"
          onClick={() => (platform ? openAi() : go("chat"))}
          aria-label="AI 어시 열기"
        >
          AI
        </button>
      </header>
      {open && (
        <Modal title="작업 메뉴" onClose={() => setOpen(false)}>
          <div className="mobile-drawer-content">
            <p className="mobile-drawer-label">WORKSPACE</p>
            <nav>
              <button
                onClick={() => {
                  openPlatform();
                  setOpen(false);
                }}
              >
                AX 홈<span>›</span>
              </button>
              {platform
                ? brands.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => {
                        choose(b.id);
                        setOpen(false);
                      }}
                    >
                      {b.name}
                      <span>›</span>
                    </button>
                  ))
                : links.map(([key, label]) => (
                    <button
                      key={key}
                      className={menu === key ? "active" : ""}
                      onClick={() => go(key)}
                    >
                      {icons[key] && <img src={icons[key]} alt="" />}
                      {key === "home" ? "브랜드 홈" : label}
                      <span>›</span>
                    </button>
                  ))}
            </nav>
            <div className="mobile-drawer-footer">
              <button
                onClick={() => {
                  add();
                  setOpen(false);
                }}
              >
                ＋ 브랜드 추가
              </button>
              <button onClick={() => go("settings")}>설정</button>
              <button onClick={() => go("notifications")}>알림함</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
