import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(10000);
await p.clock.setFixedTime(new Date("2026-12-09T03:00:00Z"));
await p.goto("http://127.0.0.1:5173/#184:15862");
await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  s.activeBrandId = "ut-brand-4";
  s.drafts["ut-brand-4:calendar"] = {
    month: "2026-12",
    day: "2026-12-09",
    scope: "all",
    project: "",
    trash: "false",
  };
  localStorage.setItem("ax-hf-workspace-v1", JSON.stringify(s));
});
await p.reload();
fs.mkdirSync("/tmp/ax-calendar-sidebar", { recursive: true });
for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
  [1280, 900],
]) {
  await p.setViewportSize({ width, height });
  await p.locator(".workspace").evaluate((e) => (e.scrollTop = 0));
  const sidebar = p.locator(".schedule-sidebar"),
    filters = sidebar.getByRole("group", { name: "일정 필터" }),
    panel = sidebar.locator(".schedule-detail");
  const bounds = await filters.boundingBox(),
    card = await panel.boundingBox(),
    board = await p.locator(".schedule-board").boundingBox();
  if (
    Math.abs(bounds.x - card.x) > 1 ||
    Math.abs(bounds.width - card.width) > 1 ||
    Math.abs(card.y - board.y) > 1
  )
    throw Error("Alignment " + JSON.stringify({ width, bounds, card, board }));
  for (const button of await filters.getByRole("button").all()) {
    const r = await button.boundingBox();
    if (
      r.x < card.x - 1 ||
      r.x + r.width > card.x + card.width + 1 ||
      (await button.evaluate((e) => e.scrollWidth > e.clientWidth + 1))
    )
      throw Error("Filter overflow");
  }
  await p.screenshot({ path: `/tmp/ax-calendar-sidebar/${width}-before.png` });
  await p.locator(".workspace").evaluate((e) => (e.scrollTop = 800));
  await expect
    .poll(async () => Math.round((await sidebar.boundingBox()).y))
    .toBe(24);
  await expect(panel.locator("h2")).toBeInViewport();
  const add = panel.getByRole("button", { name: /이 날짜에 할 일 추가/ });
  await expect(add).toBeInViewport();
  await p.screenshot({
    path: `/tmp/ax-calendar-sidebar/${width}-scrolled.png`,
  });
  await add.click();
  await expect(
    p.getByRole("dialog").getByLabel("날짜", { exact: true }),
  ).toHaveValue("2026-12-09");
  await p.keyboard.press("Escape");
  if (
    await p
      .locator(".workspace")
      .evaluate((e) => e.scrollWidth > e.clientWidth + 1)
  )
    throw Error("Horizontal overflow");
}
await b.close();
console.log(
  "PASS aligned filters/panel, sticky rail during list scrolling, visible date/add action and desktop widths",
);
