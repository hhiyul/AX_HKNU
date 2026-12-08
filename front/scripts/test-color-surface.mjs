import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(12000);
await p.goto("http://127.0.0.1:5173/#1036:49144");
const section = p.locator(".brand-colors");
await expect(section).toBeVisible();
await section.scrollIntoViewIfNeeded();
const choices = section.locator("> .row").first().getByRole("button");
await expect(choices).toHaveCount(4);
while (await section.getByRole("button", { name: /컬러 해제$/ }).count())
  await section
    .getByRole("button", { name: /컬러 해제$/ })
    .first()
    .click();
for (let i = 0; i < 4; i++)
  if ((await choices.nth(i).getAttribute("aria-pressed")) === "true")
    await choices.nth(i).click();
await expect(section).toContainText("(0/2)");
await choices.nth(0).click();
await choices.nth(1).click();
await choices.nth(2).click();
await expect(section).toContainText("(2/2)");
await expect(choices.nth(2)).toHaveAttribute("aria-pressed", "false");
await choices.nth(1).click();
await section.getByRole("textbox", { name: "컬러 코드" }).fill("#7a5144");
await section.getByRole("button", { name: "컬러 적용", exact: true }).click();
await expect(
  section.getByRole("button", { name: "#7a5144 컬러 해제" }),
).toBeVisible();
const styles = await choices.evaluateAll((es) =>
  es.map((e) => ({
    bg: getComputedStyle(e).backgroundColor,
    selected: e.getAttribute("aria-pressed"),
  })),
);
if (styles.some((s) => s.bg !== "rgba(0, 0, 0, 0)"))
  throw Error(JSON.stringify(styles));
await choices.nth(3).hover();
if (
  (await choices
    .nth(3)
    .evaluate((e) => getComputedStyle(e).backgroundColor)) ===
  "rgba(0, 0, 0, 0)"
)
  throw Error("Missing hover");
await p.mouse.move(500, 20);
fs.mkdirSync("/tmp/ax-overview", { recursive: true });
await section.screenshot({ path: "/tmp/ax-overview/colors.png" });
await b.close();
console.log(
  "PASS transparent color choices, hover, two-color limit and custom hex selection",
);
