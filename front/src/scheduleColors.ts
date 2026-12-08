import type { CSSProperties } from "react";
/** Event-only accents. Brand colors and the rest of the workspace stay unchanged. */
export const scheduleColors = [
  { id: "default", name: "기본", accent: "#461c18", background: "#f0eae5" },
  { id: "rose", name: "로즈", accent: "#cf6c87", background: "#fbf0f4" },
  { id: "lavender", name: "라벤더", accent: "#9a85cd", background: "#f4f0fc" },
  { id: "sand", name: "샌드", accent: "#b58a39", background: "#fbf5e7" },
  { id: "sage", name: "세이지", accent: "#698c71", background: "#eef5ef" },
  { id: "blue", name: "블루", accent: "#5b87b4", background: "#edf4fb" },
  { id: "gray", name: "그레이", accent: "#7a818a", background: "#f0f2f4" },
] as const;
export function scheduleColor(id?: string) {
  return scheduleColors.find((c) => c.id === id) || scheduleColors[0];
}
export function scheduleColorStyle(id?: string): CSSProperties {
  const c = scheduleColor(id);
  return {
    "--event-accent": c.accent,
    "--event-background": c.background,
  } as CSSProperties;
}
export function scheduleStatus(status: string) {
  return status === "완료"
    ? { label: "완료", tone: "done" }
    : status === "진행 중"
      ? { label: "진행 중", tone: "active" }
      : { label: "진행 전", tone: "planned" };
}
