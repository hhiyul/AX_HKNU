import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(10000);
await p.clock.setFixedTime(new Date("2026-12-09T03:00:00Z"));
await p.goto("http://127.0.0.1:5173/#184:15681");
await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  s.sampleDataVersion = 3;
  s.activeBrandId = "ut-brand-1";
  s.drafts["ut-brand-1:calendar"] = {
    month: "2026-12",
    day: "2026-12-09",
    project: "",
    scope: "all",
    trash: "false",
  };
  for (const e of s.entries.filter((e) => e.kind === "schedule")) {
    const n = e.id.endsWith("-schedule")
        ? 0
        : Number(e.id.split("-").at(-1)) - 1,
      projects = s.entries.filter(
        (x) => x.kind === "project" && x.brandId === e.brandId,
      ).length;
    delete e.fields.color;
    delete e.fields.status;
    if (!e.projectId) {
      if (n - projects * 8 === 2) e.fields.날짜 = "2026-12-11";
      e.status = "예정";
    } else e.status = e.fields.날짜 < "2026-12-09" && n !== 2 ? "완료" : "예정";
  }
  localStorage.setItem("ax-hf-workspace-v1", JSON.stringify(s));
});
await p.reload();
for (const name of ["온결 도자", "모란 실버", "소담 패브릭", "산책 가죽"]) {
  await p
    .getByRole("button", { name: `${name} 브랜드 선택`, exact: true })
    .click();
  await p.getByRole("button", { name: "일정 관리", exact: true }).click();
  await p.getByRole("button", { name: "오늘", exact: true }).click();
  await expect(
    p.locator(".schedule-detail .schedule-status-planned"),
  ).toHaveCount(1);
  await expect(
    p.locator(".schedule-detail .schedule-status-active").first(),
  ).toBeVisible();
  await expect(p.locator(".schedule-detail .schedule-status-done")).toHaveCount(
    1,
  );
  const colors = await p
    .locator(".schedule-day small")
    .evaluateAll((es) => [
      ...new Set(es.map((e) => getComputedStyle(e).backgroundColor)),
    ]);
  if (colors.length < 5) throw Error("Insufficient colors " + name);
}
fs.mkdirSync("/tmp/ax-sample-appearance", { recursive: true });
await p.screenshot({ path: "/tmp/ax-sample-appearance/calendar.png" });
await p.reload();
await expect(
  p.locator(".schedule-detail .schedule-status-active").first(),
).toBeVisible();
await b.close();
console.log(
  "PASS migration of existing schedules, varied calendar colors and three side-by-side status examples for all four brands",
);
