import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto("http://127.0.0.1:5173/");
const matches = [];
for (const name of [
  "프로젝트",
  "제품 관리",
  "문서 관리",
  "일정 관리",
  "정산 관리",
  "AI 어시",
]) {
  await page.getByRole("button", { name, exact: true }).click();
  await page.waitForTimeout(150);
  const a = await page.locator(".workspace").innerText(),
    url = page.url();
  await page.goto(url);
  await page.reload();
  await page.waitForTimeout(250);
  const b = await page.locator(".workspace").innerText();
  matches.push({ name, same: a === b });
}
await page.getByRole("button", { name: "참고 범위", exact: true }).click();
const box = page.getByRole("dialog").getByRole("checkbox").first();
await box.uncheck();
await page.getByRole("button", { name: "적용", exact: true }).click();
await page.getByRole("button", { name: "참고 범위", exact: true }).click();
await expect(box).not.toBeChecked();
await page.reload();
await page.getByRole("button", { name: "참고 범위", exact: true }).click();
await expect(box).not.toBeChecked();
fs.writeFileSync(
  "public/ut/paths.json",
  JSON.stringify(
    { matches, references: "체크 해제 → 적용 → 재열기 → 새로고침 후 유지" },
    null,
    2,
  ),
);
if (matches.some((x) => !x.same)) throw Error(JSON.stringify(matches));
console.log(
  "PASS menu/direct/reload consistency and reference selection persistence",
);
await browser.close();
