import { chromium } from "@playwright/test";
import fs from "node:fs";
const selectedIds = process.env.UT_SCREENS?.split(",");
const catalog = JSON.parse(
  fs.readFileSync("public/screens/catalog.json"),
).filter((s) => !selectedIds || selectedIds.includes(s.id));
const browser = await chromium.launch({ channel: "chrome", headless: true });
let index = 0;
const results = [],
  errors = [];
const started = Date.now();
await Promise.all(
  Array.from({ length: 4 }, async () => {
    const page = await browser.newPage({
      viewport: { width: 1920, height: 1080 },
      acceptDownloads: true,
    });
    page.setDefaultTimeout(1800);
    await page.addInitScript(() => {
      window.axEvents = [];
      for (const type of ["ax:action", "ax:unhandled", "ax:resolved"])
        window.addEventListener(type, (e) =>
          window.axEvents.push({ type, ...e.detail }),
        );
    });
    page.on("pageerror", (e) =>
      errors.push({ url: page.url(), error: e.message }),
    );
    page.on("filechooser", async (fc) => {
      await fc
        .setFiles({
          name: "ut-pixel.png",
          mimeType: "image/png",
          buffer: Buffer.from(
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=",
            "base64",
          ),
        })
        .catch(() => {});
    });
    await page.goto("http://127.0.0.1:5173/?preview=1");
    while (index < catalog.length) {
      const screen = catalog[index++];
      async function reset() {
        await page.evaluate((id) => {
          window.axEvents = [];
          window.dispatchEvent(
            new CustomEvent("ax:reset-preview", { detail: { screen: id } }),
          );
        }, screen.id);
        await page
          .locator(`.design-root[data-screen="${screen.id}"]`)
          .waitFor();
        await page
          .locator(".design-root .loading")
          .waitFor({ state: "hidden" })
          .catch(() => {});
      }
      await reset();
      await page.evaluate(() => new Promise(requestAnimationFrame));
      const actions = await page
        .locator(".design-root [data-action-path]")
        .evaluateAll((es) =>
          es
            .filter(
              (e) =>
                (e.matches(".native-action,.native-choice,.native-upload") ||
                  e.tagName === "BUTTON") &&
                !e.querySelector(
                  ".native-action,.native-choice,.native-upload,button",
                ) &&
                !e.closest(
                  '[data-name="Brand list"] [data-name="Selected brand outline"]',
                ),
            )
            .map((e) => ({
              path: e.dataset.actionPath,
              name: e.dataset.name || "",
              text: e.innerText?.trim() || "",
              disabled: e.disabled,
              id: e.dataset.nodeId,
            })),
        );
      for (const a of actions) {
        if (a.disabled) {
          results.push({ screen: screen.id, ...a, status: "disabled" });
          continue;
        }
        try {
          await reset();
          await page.evaluate(() => new Promise(requestAnimationFrame));
          const loc = page.locator(
            `.design-root [data-action-path="${a.path}"]`,
          );
          const visible = await loc.isVisible();
          if (!visible) {
            results.push({ screen: screen.id, ...a, status: "hidden" });
            continue;
          }
          await loc.scrollIntoViewIfNeeded({ timeout: 500 });
          const hit = await loc.evaluate((e) => {
            const r = e.getBoundingClientRect(),
              x = Math.max(1, Math.min(innerWidth - 1, r.left + r.width / 2)),
              y = Math.max(1, Math.min(innerHeight - 1, r.top + r.height / 2)),
              top = document.elementFromPoint(x, y);
            return e === top || e.contains(top);
          });
          if (!hit) {
            results.push({ screen: screen.id, ...a, status: "covered" });
            continue;
          }
          await loc.click({ timeout: 500 });
          await page.waitForTimeout(25);
          const result = await page.evaluate(() => ({
            events: window.axEvents,
            hash: location.hash,
            dialogs: [...document.querySelectorAll('[role="dialog"]')].map(
              (e) => e.getAttribute("aria-label") || e.innerText.slice(0, 120),
            ),
            toast: document.querySelector(".toast")?.textContent,
          }));
          results.push({
            screen: screen.id,
            ...a,
            status: "clicked",
            ...result,
          });
        } catch (e) {
          results.push({
            screen: screen.id,
            ...a,
            status: "blocked",
            error: e.message.split("\n").slice(0, 3).join(" "),
          });
        }
      }
      fs.writeFileSync(
        "/tmp/ax-all-actions-live.json",
        JSON.stringify({ screens: index, results, errors }),
      );
      if (index % 10 === 0)
        console.log(
          JSON.stringify({
            screens: index,
            clicks: results.filter((x) => x.status === "clicked").length,
            unhandled: results.filter((x) =>
              x.events?.some((e) => e.type === "ax:unhandled"),
            ).length,
            elapsed: Math.round((Date.now() - started) / 1000),
          }),
        );
    }
    await Promise.race([page.close(), new Promise((r) => setTimeout(r, 1500))]);
  }),
);
await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 2500))]);
fs.writeFileSync(
  process.env.UT_SCREENS
    ? "public/ut/all-actions-retest.json"
    : "public/ut/all-actions.json",
  JSON.stringify(
    {
      screens: catalog.length,
      results,
      errors,
      elapsed: Math.round((Date.now() - started) / 1000),
    },
    null,
    2,
  ),
);
console.log("DONE", results.length, "actions", errors.length, "errors");

process.exit(0);
