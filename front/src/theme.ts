// 화면 모드(밝게·어둡게·기기 설정). 로그인 뒤에는 계정 설정(users.theme)이 기준이고,
// 로그인 전 화면·불러오는 화면은 이 브라우저에 마지막으로 고른 값을 쓴다(처음은 밝게).
export type Theme = "light" | "dark" | "system";

const KEY = "ax-theme";
const THEMES: Theme[] = ["light", "dark", "system"];

export const isTheme = (v: unknown): v is Theme => THEMES.includes(v as Theme);

export function readLocalTheme(): Theme {
  try {
    const saved = localStorage.getItem(KEY);
    return isTheme(saved) ? saved : "light";
  } catch {
    return "light";
  }
}

export function saveLocalTheme(theme: Theme) {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // 저장 공간을 못 쓰면 이번 화면에서만 적용한다.
  }
}

const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)");

export const resolveTheme = (theme: Theme): "light" | "dark" =>
  theme === "dark" || (theme === "system" && systemDark().matches) ? "dark" : "light";

/** <html data-theme>을 맞추고, '기기 설정'이면 기기 모드가 바뀔 때도 따라간다. 해제 함수를 돌려준다. */
export function applyTheme(theme: Theme) {
  const media = systemDark();
  const apply = () => {
    document.documentElement.dataset.theme = resolveTheme(theme);
  };
  apply();
  media.addEventListener("change", apply);
  return () => media.removeEventListener("change", apply);
}
