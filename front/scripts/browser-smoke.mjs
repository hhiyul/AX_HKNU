import { chromium } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on("pageerror", (e) => console.log("ERROR", e.message));
await page.goto("http://127.0.0.1:5173");
await page.waitForTimeout(1500);
await page.screenshot({ path: "test-home.png" });
await page.getByText("브랜드 등록하기", { exact: true }).click();
await page.waitForTimeout(500);
console.log(
  "inputs",
  await page.locator("input").evaluateAll((es) =>
    es.map((e) => ({
      label: e.getAttribute("aria-label"),
      placeholder: e.placeholder,
    })),
  ),
);
await page.screenshot({ path: "test-brand.png" });
await browser.close();
