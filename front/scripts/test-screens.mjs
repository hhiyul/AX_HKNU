import { chromium } from "@playwright/test";
import fs from "node:fs";
const catalog = JSON.parse(fs.readFileSync("public/screens/catalog.json"));
const browser = await chromium.launch({ channel: "chrome", headless: true });
fs.mkdirSync("/tmp/ax-hf-screens", { recursive: true });
const errors = [],
  results = [];
let index = 0;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    const page = await browser.newPage({
      viewport: { width: 1920, height: 1080 },
    });
    page.on("pageerror", (e) =>
      errors.push({ url: page.url(), error: e.message }),
    );
    while (index < catalog.length) {
      const screen = catalog[index++];
      await page.goto(`http://127.0.0.1:5173/?preview=1#${screen.id}`);
      await page.waitForSelector(".design-root");
      await page.waitForTimeout(120);
      await page
        .locator(".loading")
        .waitFor({ state: "hidden", timeout: 10000 })
        .catch(() => {});
      const result = await page.evaluate(() => ({
        width: document.querySelector(".workspace").scrollWidth,
        text: document.querySelector(".workspace").textContent.length,
        missing: [...document.images]
          .filter((i) => i.complete && !i.naturalWidth)
          .map((i) => i.src),
        inputs: document.querySelectorAll("input,textarea").length,
      }));
      results.push({ id: screen.id, ...result });
      if (
        [
          "184:15300",
          "179:21352",
          "179:28124",
          "184:15681",
          "184:17134",
          "179:22069",
          "184:17233",
          "179:28746",
          "179:21720",
          "1036:48712",
          "184:15512",
        ].includes(screen.id)
      )
        await page.screenshot({
          path: `/tmp/ax-hf-screens/${screen.id.replace(":", "-")}.png`,
        });
      if (results.length % 50 === 0) console.log("checked", results.length);
    }
    await page.close();
  }),
);
await browser.close();
fs.writeFileSync(
  "/tmp/ax-hf-screen-check.json",
  JSON.stringify({ errors, results }, null, 2),
);
console.log({
  checked: results.length,
  errors,
  empty: results.filter((r) => r.text < 10),
  missing: results
    .filter((r) => r.missing.length)
    .map((r) => ({ id: r.id, missing: r.missing.length })),
  overflow: results
    .filter((r) => r.width > 1920)
    .map((r) => ({ id: r.id, width: r.width })),
});
