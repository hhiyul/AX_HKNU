import { chromium } from "@playwright/test";
import fs from "node:fs";
const catalog = JSON.parse(
  fs.readFileSync("public/screens/catalog.json"),
).filter(
  (s) =>
    !process.env.UT_SCREENS || process.env.UT_SCREENS.split(",").includes(s.id),
);
const browser = await chromium.launch({ channel: "chrome", headless: true });
fs.mkdirSync("/tmp/ax-service-ui", { recursive: true });
const results = [],
  errors = [];
const shots = new Set([
  "184:15300",
  "179:21430",
  "1036:49144",
  "179:21389",
  "179:21680",
  "179:21720",
  "179:27912",
  "179:28124",
  "179:28343",
  "179:28746",
  "299:23402",
  "299:23645",
  "184:17134",
  "184:17233",
  "179:22044",
  "179:22592",
]);
await Promise.all(
  (process.env.UT_WIDTHS
    ? process.env.UT_WIDTHS.split(",").map(Number)
    : [1920, 390]
  ).map(async (width) => {
    const page = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 1080 },
    });
    page.setDefaultTimeout(7000);
    page.on("pageerror", (e) =>
      errors.push({ width, url: page.url(), error: e.message }),
    );
    await page.goto("http://127.0.0.1:5173/?audit=1");
    for (const [i, s] of catalog.entries()) {
      await page.evaluate(
        (screen) =>
          window.dispatchEvent(
            new CustomEvent("ax:reset-service", { detail: { screen } }),
          ),
        s.id,
      );
      await page.evaluate(
        () =>
          new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          ),
      );
      await page
        .locator(".loading")
        .waitFor({ state: "hidden" })
        .catch(() => {});
      await page.waitForTimeout(60);
      const check = await page.evaluate(() => {
        const w = document.querySelector(".workspace");
        const bad = [
          ...w.querySelectorAll("input:not([type=hidden]),textarea,button"),
        ]
          .filter((e) => {
            const r = e.getBoundingClientRect();
            return (
              r.width > 0 &&
              r.height > 0 &&
              r.left >= 0 &&
              r.right > innerWidth + 2 &&
              getComputedStyle(e).position !== "absolute"
            );
          })
          .map((e) => ({
            name:
              e.getAttribute("aria-label") ||
              e.dataset.name ||
              e.textContent?.trim().slice(0, 40),
            right: Math.round(e.getBoundingClientRect().right),
          }));
        return {
          overflow: w.scrollWidth > w.clientWidth + 1,
          text: w.textContent.trim().length,
          bad: bad.slice(0, 12),
        };
      });
      results.push({ width, id: s.id, name: s.name, ...check });
      if (shots.has(s.id))
        await page.screenshot({
          path: `/tmp/ax-service-ui/${width}-${s.id.replace(":", "-")}.png`,
        });
      if ((i + 1) % 50 === 0) console.log(width, i + 1);
    }
    await page.close();
  }),
);
await browser.close();
fs.writeFileSync(
  "/tmp/ax-service-ui/results.json",
  JSON.stringify({ results, errors }, null, 2),
);
console.log(
  JSON.stringify(
    {
      checked: results.length,
      errors,
      overflow: results.filter((r) => r.overflow),
      offscreen: results.filter((r) => r.bad.length),
    },
    null,
    2,
  ),
);
