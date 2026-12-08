import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
fs.mkdirSync("/tmp/ax-workspace", { recursive: true });
await page.goto("http://127.0.0.1:5173/#184:15416");
await expect(page.locator(".collection-heading h1")).toHaveText(
  "프로젝트 목록",
);
await expect(page.locator(".data-table tbody tr")).toHaveCount(1);
await page
  .getByRole("searchbox", { name: "프로젝트 검색" })
  .fill("없는 검색어");
await expect(
  page.getByText("일치하는 결과가 없어요.", { exact: true }),
).toBeVisible();
await page.getByRole("button", { name: "검색 지우기", exact: true }).click();
await expect(page.locator(".data-table tbody tr")).toHaveCount(1);
await page.locator(".collection-heading .btn").click();
await expect(page).toHaveURL(/#179:21389$/);
for (const width of [1920, 1440, 1024, 768, 390]) {
  await page.setViewportSize({ width, height: width < 600 ? 844 : 1080 });
  for (const [label, route] of [
    ["projects", "184:15416"],
    ["calendar", "184:15681"],
  ]) {
    await page.goto("http://127.0.0.1:5173/#" + route);
    await expect(
      page.locator(
        label === "projects" ? ".collection-heading" : ".schedule-calendar",
      ),
    ).toBeVisible();
    await page.screenshot({ path: `/tmp/ax-workspace/${label}-${width}.png` });
    const overflow = await page
      .locator(".workspace")
      .evaluate((e) => e.scrollWidth > e.clientWidth + 1);
    if (overflow) throw Error(`Overflow ${label} ${width}`);
  }
}
await page.setViewportSize({ width: 1920, height: 1080 });
await page.getByRole("button", { name: "다음 달", exact: true }).click();
await expect(page.getByLabel("연도·월 이동")).toHaveValue("2027-01");
await page.getByRole("button", { name: "이전 달", exact: true }).click();
await page.getByRole("button", { name: "2026-12-10", exact: true }).click();
await expect(page.locator(".schedule-detail h2")).toContainText("12월 10일");
await page.getByRole("button", { name: "주간", exact: true }).click();
await expect(page.locator(".schedule-day")).toHaveCount(7);
await page.getByRole("button", { name: "목록", exact: true }).click();
await expect(page.locator(".schedule-list")).toBeVisible();
if (errors.length) throw Error(errors.join("\n"));
await browser.close();
console.log(
  "PASS search/create separation, list and calendar at 5 widths, month/day/week/list navigation",
);
