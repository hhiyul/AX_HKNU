import { chromium } from "@playwright/test";
import fs from "node:fs";
const selectedIds = process.env.UT_SCREENS?.split(",");
const catalog = JSON.parse(
  fs.readFileSync("public/screens/catalog.json"),
).filter((s) => !selectedIds || selectedIds.includes(s.id));
const b = await chromium.launch({ channel: "chrome", headless: true });
const results = [],
  errors = [];
let index = 0;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    const page = await b.newPage({
      viewport: { width: 1440, height: 1080 },
      acceptDownloads: true,
    });
    page.setDefaultTimeout(1400);
    page.on("pageerror", (e) =>
      errors.push({ screen: page.url(), error: e.message }),
    );
    await page.goto("http://127.0.0.1:5173/?audit=1");
    async function reset(id) {
      await page.evaluate(
        (screen) =>
          window.dispatchEvent(
            new CustomEvent("ax:reset-service", { detail: { screen } }),
          ),
        id,
      );
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
      await page
        .locator(".loading")
        .waitFor({ state: "hidden" })
        .catch(() => {});
    }
    async function controls() {
      return page
        .locator('.app button,.app [role="button"],.app .native-upload')
        .evaluateAll((es) =>
          es
            .filter(
              (e) => !e.querySelector('button,[role="button"],.native-upload'),
            )
            .map((e, i) => {
              e.dataset.auditControl = String(i);
              return {
                index: i,
                name:
                  e.getAttribute("aria-label") ||
                  e.innerText?.trim() ||
                  e.dataset.name ||
                  "",
                disabled: e.disabled,
              };
            }),
        );
    }
    while (index < catalog.length) {
      const s = catalog[index++];
      await reset(s.id);
      const items = await controls();
      for (const a of items) {
        if (a.disabled) {
          results.push({ screen: s.id, ...a, status: "disabled" });
          continue;
        }
        await reset(s.id);
        await controls();
        const loc = page.locator(`[data-audit-control="${a.index}"]`);
        try {
          if (!(await loc.isVisible())) {
            results.push({ screen: s.id, ...a, status: "hidden" });
            continue;
          }
          await loc.scrollIntoViewIfNeeded({ timeout: 400 });
          const hit = await loc.evaluate((e) => {
            const r = e.getBoundingClientRect(),
              top = document.elementFromPoint(
                Math.min(innerWidth - 1, r.x + r.width / 2),
                Math.min(innerHeight - 1, r.y + r.height / 2),
              );
            return e === top || e.contains(top);
          });
          if (!hit) {
            results.push({ screen: s.id, ...a, status: "covered" });
            continue;
          }
          await loc.click({ timeout: 450 });
          await page.waitForTimeout(20);
          results.push({
            screen: s.id,
            ...a,
            status: "clicked",
            hash: new URL(page.url()).hash,
            dialogs: await page
              .locator('[role="dialog"]')
              .evaluateAll((es) =>
                es.map((e) => e.getAttribute("aria-label") || ""),
              ),
          });
        } catch (e) {
          results.push({
            screen: s.id,
            ...a,
            status: "blocked",
            error: e.message.slice(0, 180),
          });
        }
      }
      if (index % 10 === 0) {
        fs.writeFileSync(
          "/tmp/ax-service-actions-live.json",
          JSON.stringify({ screens: index, results, errors }),
        );
        console.log("service", index, results.length);
      }
    }
    await Promise.race([page.close(), new Promise((r) => setTimeout(r, 1500))]);
  }),
);
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 2500))]);
fs.writeFileSync(
  process.env.UT_SCREENS
    ? "public/ut/service-actions-retest.json"
    : "public/ut/service-actions.json",
  JSON.stringify({ screens: catalog.length, results, errors }, null, 2),
);
console.log("SERVICE DONE", results.length, errors.length);

process.exit(0);
