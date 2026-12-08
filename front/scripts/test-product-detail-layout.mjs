import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://127.0.0.1:5173/");
await page.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  const e = s.entries.find(
    (e) => e.kind === "product" && e.name === "긴 타원 접시",
  );
  s.activeBrandId = e.brandId;
  s.selected.product = e.id;
  localStorage.setItem("ax-hf-workspace-v1", JSON.stringify(s));
});
await page.goto("http://127.0.0.1:5173/#179:21890");
await page.reload();
await expect(page.locator(".product-detail h1")).toHaveText("긴 타원 접시");
await expect(page.locator(".product-facts-grid")).toContainText("42,000원");
await expect(page.locator(".product-facts-grid")).toContainText("16,000원");
await expect(page.locator(".product-prose")).toHaveCount(2);
await expect(page.locator(".product-info-sections")).not.toContainText(
  "initialStock",
);
fs.mkdirSync("/tmp/ax-product-layout", { recursive: true });
for (const width of [1920, 1440, 1280]) {
  await page.setViewportSize({ width, height: 1080 });
  await page.screenshot({
    path: `/tmp/ax-product-layout/${width}.png`,
    fullPage: true,
  });
  const dim = await page
    .locator(".product-facts-grid")
    .evaluate((e) => ({
      columns: getComputedStyle(e).gridTemplateColumns.split(" ").length,
      overflow:
        document.querySelector(".workspace").scrollWidth >
        document.querySelector(".workspace").clientWidth + 1,
    }));
  expect(dim.columns).toBe(2);
  expect(dim.overflow).toBe(false);
}
const stockBefore = await page.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  const e = s.entries.find((e) => e.id === s.selected.product);
  return Number(e.fields.sold || 0);
});
await page.getByRole("button", { name: "판매 기록", exact: true }).click();
await page.getByLabel("수량", { exact: true }).fill("1");
await page.getByRole("button", { name: "기록 저장", exact: true }).click();
await expect(page.locator(".product-history tbody")).toContainText("판매");
expect(
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
    return Number(
      s.entries.find((e) => e.id === s.selected.product).fields.sold,
    );
  }),
).toBe(stockBefore + 1);
await page.reload();
await expect(page.locator(".product-history tbody")).toContainText("판매");
await page.getByRole("button", { name: "제품 정보 수정", exact: true }).click();
await expect(page.locator(".product-wizard")).toBeVisible();
expect(errors).toEqual([]);
await browser.close();
console.log(
  "PASS grouped readable product facts, formatted prices, duplicate prose removed, desktop widths, sales persistence and edit navigation",
);
