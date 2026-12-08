import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage();
await p.clock.setFixedTime(new Date("2026-12-09T03:00:00Z"));
fs.mkdirSync("/tmp/ax-desktop-ux", { recursive: true });
const routes = [
  ["month", "184:15681"],
  ["week", "468:33800"],
  ["list", "184:15862"],
  ["notifications", "179:40006"],
  ["templates", "179:27912"],
  ["product", "179:21680"],
  ["assistant", "179:22044"],
  ["settings", "299:23560"],
];
for (const width of [1920, 1440, 1280]) {
  await p.setViewportSize({ width, height: width === 1280 ? 900 : 1080 });
  for (const [name, id] of routes) {
    await p.goto("http://127.0.0.1:5173/#" + id);
    await p.locator(".loading").waitFor({ state: "hidden" });
    await p.screenshot({ path: `/tmp/ax-desktop-ux/${width}-${name}.png` });
    if (
      await p
        .locator(".workspace")
        .evaluate((e) => e.scrollWidth > e.clientWidth + 1)
    )
      throw Error(`Horizontal overflow ${width} ${name}`);
    if (name === "settings") {
      const d = p.getByRole("dialog", { name: "설정", exact: true });
      expect((await d.boundingBox()).height).toBe(652);
      await expect(d.locator(".settings-scroll-hint")).toBeVisible();
      await d.locator(".settings-scroll-hint").click();
    }
  }
}
await b.close();
console.log(
  "PASS 24 desktop screen/width combinations, preserved 652px settings dialog and scroll affordance",
);
