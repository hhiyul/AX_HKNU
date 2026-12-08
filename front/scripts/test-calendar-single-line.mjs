import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(10000);
await p.clock.setFixedTime(new Date("2026-12-09T03:00:00Z"));
await p.goto("http://127.0.0.1:5173/#184:15681");
fs.mkdirSync("/tmp/ax-calendar-one-line", { recursive: true });
await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  s.activeBrandId = "ut-brand-1";
  s.drafts["ut-brand-1:calendar"] = {
    month: "2026-12",
    day: "2026-12-09",
    scope: "all",
    trash: "false",
    project: "",
  };
  for (let i = 0; i < 9; i++)
    s.entries.push({
      id: "line-" + i,
      brandId: s.activeBrandId,
      kind: "schedule",
      name: `한 줄로 표시해야 하는 아주 긴 일정 제목 ${i + 1} — 연말 선물 세트 예약 재료 발주와 포장 검수`,
      fields: {
        날짜: "2026-12-06",
        내용: "전체 내용은 날짜 선택 후 오른쪽 상세 패널에서 확인합니다.",
      },
      status: "예정",
      created: "2026-12-01T00:00:00Z",
    });
  localStorage.setItem("ax-hf-workspace-v1", JSON.stringify(s));
});
await p.reload();
for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
  [1280, 900],
]) {
  await p.setViewportSize({ width, height });
  for (const month of ["2026-12", "2026-11"]) {
    await p.getByLabel("연도·월 이동").fill(month);
    await expect
      .poll(() =>
        p
          .locator(".workspace")
          .evaluate((e) => e.scrollHeight - e.clientHeight),
      )
      .toBeLessThanOrEqual(1);
    const result = await p
      .locator(".schedule-calendar")
      .evaluate((calendar) => ({
        overflow: calendar.scrollHeight > calendar.clientHeight + 1,
        labels: [...calendar.querySelectorAll(".schedule-day small")].map(
          (e) => ({
            whiteSpace: getComputedStyle(e).whiteSpace,
            height: e.getBoundingClientRect().height,
            overflow: getComputedStyle(e).textOverflow,
          }),
        ),
        days: [...calendar.querySelectorAll(".schedule-day")].map(
          (e) => e.scrollHeight > e.clientHeight + 1,
        ),
      }));
    if (
      result.overflow ||
      result.days.some(Boolean) ||
      result.labels.some(
        (l) =>
          l.whiteSpace !== "nowrap" ||
          l.overflow !== "ellipsis" ||
          l.height > 20,
      )
    )
      throw Error(JSON.stringify({ width, height, month, result }));
    await p.screenshot({
      path: `/tmp/ax-calendar-one-line/${width}-${month}.png`,
    });
  }
}
await p.getByLabel("연도·월 이동").fill("2026-12");
const day = p.getByRole("button", { name: "2026-12-06", exact: true });
await expect(day.locator(".schedule-day-more")).toBeVisible();
await day.click();
await expect(p.locator(".schedule-detail")).toContainText(
  "한 줄로 표시해야 하는 아주 긴 일정 제목 9",
);
await p.getByRole("button", { name: "주간", exact: true }).click();
await expect(p.locator(".schedule-day")).toHaveCount(7);
await expect(p.locator(".schedule-day small").first()).toHaveCSS(
  "white-space",
  "nowrap",
);
await b.close();
console.log(
  "PASS single-line ellipsis, 5/6-week months fit desktop without calendar/page scroll, overflow count and full day details, week labels",
);
