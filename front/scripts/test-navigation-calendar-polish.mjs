import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(10000);
fs.mkdirSync("/tmp/ax-polish", { recursive: true });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
await p.goto("http://127.0.0.1:5173/#brand-home");
await expect(
  p.locator(".navigation").getByRole("button", { name: "설정", exact: true }),
).toHaveCount(0);
await expect(
  p.locator(".navigation").getByRole("button", { name: "알림함", exact: true }),
).toHaveCount(0);
await expect(p.locator(".brand-home .home-breadcrumb")).not.toContainText(
  "온결 도자",
);
await expect(p.locator(".brand-home-heading .home-brand-mark")).toHaveCount(0);
await expect(
  p
    .locator(".brand-home")
    .getByText("흙의 결을 살려 매일 쓰는 그릇을 만듭니다.", { exact: true }),
).toHaveCount(1);
await p.screenshot({ path: "/tmp/ax-polish/brand-home.png" });
for (const btn of await p.locator(".brand-list .brand-letter").all()) {
  await btn.click();
  const style = await btn.evaluate((e) => ({
    outline: getComputedStyle(e).outlineStyle,
    shadow: getComputedStyle(e).boxShadow,
  }));
  if (style.outline !== "none" || !style.shadow.includes("inset"))
    throw Error("Brand border can clip");
}
await p.locator(".rail .profile").hover();
const profile = p.getByRole("dialog", { name: "프로필", exact: true });
await expect(profile).toBeVisible();
await profile.getByRole("button", { name: "설정", exact: true }).click();
await expect(
  p.getByRole("dialog", { name: "설정", exact: true }),
).toBeVisible();
await p.getByRole("button", { name: "설정 닫기", exact: true }).click();
await p.locator(".rail .profile").hover();
await profile.getByRole("button", { name: "알림함", exact: true }).click();
await expect(
  p.getByRole("heading", { name: "알림함", exact: true }),
).toBeVisible();
await p.goto("http://127.0.0.1:5173/#184:15681");
let baseline;
for (const [label, cls] of [
  ["월간", "month"],
  ["주간", "week"],
  ["목록", "list"],
]) {
  await p.getByRole("button", { name: label, exact: true }).click();
  await expect(p.locator(`.schedule-view-${cls}`)).toBeVisible();
  await p.screenshot({ path: `/tmp/ax-polish/${cls}.png` });
  const nav = await p.locator(".schedule-month-nav").boundingBox();
  if (
    baseline &&
    (Math.abs(nav.x - baseline.x) > 1 || Math.abs(nav.y - baseline.y) > 1)
  )
    throw Error("View toolbar shifts " + JSON.stringify(nav));
  baseline = nav;
  if (label === "주간") await expect(p.locator(".schedule-day")).toHaveCount(7);
}
const checkbox = p.locator(".schedule-list-item input[type=checkbox]").first();
await checkbox.check();
await expect(checkbox).toBeChecked();
await p.reload();
await expect(checkbox).toBeChecked();
await checkbox.uncheck();
await p.locator(".schedule-list-item>button").first().click();
await expect(p.getByRole("dialog")).toBeVisible();
await p.keyboard.press("Escape");
// Capture the actual service families for a desktop UX review.
for (const [label, id] of [
  ["platform", "184:15300"],
  ["products", "179:21632"],
  ["documents", "179:27446"],
  ["document-setup", "179:27912"],
  ["product-form", "179:21680"],
  ["accounting", "184:17134"],
  ["notifications", "179:40006"],
  ["assistant", "179:22044"],
]) {
  await p.goto("http://127.0.0.1:5173/#" + id);
  await p.locator(".loading").waitFor({ state: "hidden" });
  await p.screenshot({ path: `/tmp/ax-polish/${label}.png` });
}
if (errors.length) throw Error(errors.join("\n"));
await b.close();
console.log(
  "PASS month/week/list consistency, task completion/edit, inset brand selection, duplicate copy removal, profile hover and settings/notification entry",
);
