import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(10000);
await p.clock.setFixedTime(new Date("2026-12-09T03:00:00Z"));
await p.goto("http://127.0.0.1:5173/#184:15681");
const title =
  "연말 선물 세트 예약 주문의 재료 발주 수량과 거래처 납기, 포장 구성 및 배송 일정 최종 확인";
await p.evaluate((title) => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  s.activeBrandId = "ut-brand-1";
  s.drafts["ut-brand-1:calendar"] = {
    month: "2026-12",
    day: "2026-12-09",
    scope: "all",
    trash: "false",
    project: "",
  };
  s.entries.push({
    id: "hover-full-title",
    brandId: s.activeBrandId,
    kind: "schedule",
    name: title,
    status: "예정",
    fields: { 날짜: "2026-12-01" },
    created: "2026-12-01T00:00:00Z",
  });
  localStorage.setItem("ax-hf-workspace-v1", JSON.stringify(s));
}, title);
await p.reload();
fs.mkdirSync("/tmp/ax-calendar-tooltips", { recursive: true });
for (const width of [1920, 1440, 1280]) {
  await p.setViewportSize({ width, height: 900 });
  const label = p
    .getByRole("button", { name: "2026-12-01", exact: true })
    .locator("small")
    .filter({ hasText: title });
  await expect(label).toHaveCSS("white-space", "nowrap");
  await label.hover();
  const tooltip = p.getByRole("tooltip");
  await expect(tooltip).toBeVisible();
  await expect(tooltip).toHaveText(title);
  const box = await tooltip.boundingBox();
  if (
    box.x < 0 ||
    box.y < 0 ||
    box.x + box.width > width ||
    box.y + box.height > 900
  )
    throw Error("Clipped " + JSON.stringify(box));
  if (
    await p
      .locator(".workspace")
      .evaluate(
        (e) =>
          e.scrollWidth > e.clientWidth + 1 ||
          e.scrollHeight > e.clientHeight + 1,
      )
  )
    throw Error("Tooltip caused scroll");
  await p.screenshot({ path: `/tmp/ax-calendar-tooltips/${width}.png` });
  await p.mouse.move(30, 30);
  await expect(tooltip).toHaveCount(0);
  await label.hover();
  await p.keyboard.press("Escape");
  await expect(tooltip).toHaveCount(0);
  await p.mouse.move(30, 30);
  await label.hover();
  await label.click();
  await expect(p.locator(".schedule-detail")).toContainText(title);
}
await b.close();
console.log(
  "PASS immediate full-title hover, unclipped viewport placement, single-line labels, no extra scrolling, leave/Escape dismissal and day selection",
);
