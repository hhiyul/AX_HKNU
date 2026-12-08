import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage();
const routes = [
  ["projects", "184:15416"],
  ["product", "179:21632"],
  ["brand", "179:21430"],
  ["colors", "1036:49144"],
  ["calendar", "184:15681"],
  ["chat", "179:22044"],
];
const results = [];
fs.mkdirSync("/tmp/ax-responsive", { recursive: true });
for (const width of [390, 768, 1024, 1440]) {
  await p.setViewportSize({ width, height: width < 600 ? 844 : 1080 });
  for (const [name, id] of routes) {
    await p.goto("http://127.0.0.1:5173/#" + id);
    await p.waitForTimeout(220);
    await p
      .locator(".loading")
      .waitFor({ state: "hidden" })
      .catch(() => {});
    await p.screenshot({ path: `/tmp/ax-responsive/${width}-${name}.png` });
    results.push(
      await p.evaluate(
        ({ width, name }) => ({
          width,
          name,
          overflow: document.documentElement.scrollWidth > innerWidth,
          workspace:
            document.querySelector(".workspace").scrollWidth >
            document.querySelector(".workspace").clientWidth + 1,
        }),
        { width, name },
      ),
    );
  }
}
await p.setViewportSize({ width: 390, height: 844 });
await p.goto("http://127.0.0.1:5173/#brand-home");
await p.getByRole("button", { name: "메뉴 열기" }).click();
await expect(p.getByRole("dialog", { name: "작업 메뉴" })).toBeVisible();
await p
  .getByRole("dialog")
  .getByRole("button", { name: "제품 관리", exact: false })
  .click();
await expect(p.getByRole("heading", { name: "제품 목록" })).toBeVisible();
await expect(p.getByRole("dialog")).toHaveCount(0);
await p.getByLabel("현재 브랜드").selectOption("ut-brand-2");
await expect(p.getByLabel("현재 브랜드")).toHaveValue("ut-brand-2");
console.log(JSON.stringify(results.filter((r) => r.overflow || r.workspace)));
await b.close();
