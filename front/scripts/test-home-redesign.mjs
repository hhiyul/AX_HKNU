import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(10000);
fs.mkdirSync("/tmp/ax-home", { recursive: true });
await p.goto("http://127.0.0.1:5173/#184:15300");
await expect(
  p.getByText("나의 크리에이티브 워크스페이스", { exact: true }),
).toBeVisible();
await expect(p.locator(".navigation")).toBeHidden();
await expect(p.locator(".brand-list")).toBeHidden();
await expect(p.locator(".home-brand-card")).toHaveCount(4);
await p.screenshot({ path: "/tmp/ax-home/desktop.png" });
await p.getByRole("button", { name: "브랜드 목록 펼치기" }).click();
await expect(p.locator(".brand-list")).toBeVisible();
await p.getByRole("button", { name: "브랜드 목록 펼치기" }).click();
await p.getByRole("button", { name: "모란 실버 작업 공간 열기" }).click();
await expect(p).toHaveURL(/#brand-home$/);
await expect(p.locator(".overview-status h1")).toBeVisible();
await expect(p.locator(".navigation")).toBeVisible();
await expect(
  p.getByRole("button", { name: "브랜드 홈", exact: true }),
).toBeVisible();
await expect(p.getByText("봄의 조각 출시", { exact: true })).toBeVisible();
await p.screenshot({ path: "/tmp/ax-home/brand.png" });
await p.getByRole("button", { name: "AX 홈", exact: true }).first().click();
await p.locator(".home-action-card").filter({ hasText: "제품 등록" }).click();
await expect(
  p.getByRole("dialog", { name: "작업할 브랜드를 선택해 주세요." }),
).toBeVisible();
await p
  .getByRole("dialog")
  .getByRole("button", { name: "소담 패브릭", exact: false })
  .click();
await expect(
  p.getByRole("textbox", { name: "제품명", exact: false }),
).toBeVisible();
await p.goto("http://127.0.0.1:5173/#184:15300");
for (const width of [768, 390]) {
  await p.setViewportSize({ width, height: width === 390 ? 844 : 1080 });
  await p.screenshot({ path: `/tmp/ax-home/${width}.png` });
  const overflow = await p.evaluate(
    () =>
      document.querySelector(".workspace").scrollWidth >
      document.querySelector(".workspace").clientWidth + 1,
  );
  if (overflow) throw Error("Horizontal overflow " + width);
}
await b.close();
console.log(
  "PASS platform/brand homes, collapsed menu, cross-brand picker and responsive cards",
);
