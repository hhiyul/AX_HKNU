import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(10000);
await p.clock.setFixedTime(new Date("2026-12-09T03:00:00Z"));
await p.goto("http://127.0.0.1:5173/#184:15681");
fs.mkdirSync("/tmp/ax-calendar-filters", { recursive: true });
await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  s.activeBrandId = "ut-brand-1";
  s.drafts["ut-brand-1:calendar"] = {
    month: "2026-12",
    day: "2026-12-09",
    scope: "all",
    project: "",
    trash: "false",
  };
  s.entries.push(
    {
      id: "filter-undated",
      brandId: s.activeBrandId,
      kind: "schedule",
      name: "날짜가 없는 확인 작업",
      status: "예정",
      fields: { 내용: "날짜를 정하기 전의 작업입니다." },
      created: "2026-12-01T00:00:00Z",
    },
    {
      id: "filter-deleted",
      brandId: s.activeBrandId,
      kind: "schedule",
      name: "삭제된 확인 작업",
      status: "예정",
      deleted: true,
      fields: { 날짜: "2026-12-09" },
      created: "2026-12-01T00:00:00Z",
    },
  );
  localStorage.setItem("ax-hf-workspace-v1", JSON.stringify(s));
});
await p.reload();
const group = p.getByRole("group", { name: "일정 필터" });
await expect(group.locator("button")).toHaveCount(3);
await expect(group.locator('[aria-pressed="true"]')).toHaveCount(0);
await group.screenshot({ path: "/tmp/ax-calendar-filters/unselected.png" });
for (const name of ["날짜 미정", "브랜드 공통", "삭제한 일정"]) {
  const toggle = group.getByRole("button", { name, exact: true });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(toggle.locator("svg")).toHaveCount(1);
  await expect(group.locator('[aria-pressed="true"]')).toHaveCount(1);
  if (name === "날짜 미정")
    await expect(p.locator(".schedule-list")).toContainText(
      "날짜가 없는 확인 작업",
    );
  if (name === "브랜드 공통")
    await expect(p.locator(".schedule-detail")).toContainText("브랜드 공통");
  if (name === "삭제한 일정")
    await expect(p.locator(".schedule-list")).toContainText("삭제된 확인 작업");
  await group.screenshot({ path: `/tmp/ax-calendar-filters/${name}.png` });
  await p.reload();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await toggle.focus();
  await p.keyboard.press("Space");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(p.locator(".schedule-calendar")).toBeVisible();
}
for (const [route, name] of [
  ["184:16753", "날짜 미정"],
  ["184:16846", "브랜드 공통"],
  ["184:16572", "삭제한 일정"],
]) {
  await p.goto("http://127.0.0.1:5173/#" + route);
  const toggle = group.getByRole("button", { name, exact: true });
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(p).toHaveURL(/#184:15862$/);
}
await p.goto("http://127.0.0.1:5173/#184:15681");
for (const width of [1920, 1280]) {
  await p.setViewportSize({ width, height: 900 });
  await p.screenshot({ path: `/tmp/ax-calendar-filters/page-${width}.png` });
  if (
    await p
      .locator(".workspace")
      .evaluate(
        (e) =>
          e.scrollWidth > e.clientWidth + 1 ||
          e.scrollHeight > e.clientHeight + 1,
      )
  )
    throw Error("Overflow " + width);
}
await b.close();
console.log(
  "PASS visible toggle states, checked icons, repeated selection/deselection, keyboard, reload, legacy routes and desktop fit",
);
