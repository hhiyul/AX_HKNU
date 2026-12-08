import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(12000);
await p.clock.setFixedTime(new Date("2026-12-09T03:00:00Z"));
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
fs.mkdirSync("/tmp/ax-overview", { recursive: true });
await p.goto("http://127.0.0.1:5173/#184:15300");
await p.getByRole("button", { name: "모란 실버 작업 공간 열기" }).click();
await expect(p.locator(".overview-header h1")).toContainText("할 일");
await expect(p.locator(".overview-breadcrumb")).toHaveCount(0);
await expect(p.locator(".overview-work-row")).toHaveCount(4);
await expect(p.locator(".overview-project-name")).toHaveCount(6);
await expect(p.locator(".overview-project-name").first()).toHaveText(
  "봄의 조각 출시",
);
await expect(p.locator(".overview-project-list tbody")).toContainText(
  "제품 2 · 문서 4",
);
for (const width of [1920, 1440, 1280]) {
  await p.setViewportSize({ width, height: 1080 });
  await p.screenshot({ path: `/tmp/ax-overview/home-${width}.png` });
  const dimensions = await p.evaluate(() => {
    const w = document.querySelector(".workspace");
    return {
      overflow: w.scrollWidth > w.clientWidth + 1,
      title: getComputedStyle(document.querySelector(".overview-header h1"))
        .fontSize,
    };
  });
  if (dimensions.overflow || dimensions.title !== "24px")
    throw Error(JSON.stringify(dimensions));
}
await p.setViewportSize({ width: 1920, height: 1080 });
await expect(
  p
    .locator(".overview-header")
    .getByRole("button", { name: "새 작업", exact: true }),
).toHaveCount(0);
await expect(p.locator(".overview-new-work-grid button")).toHaveCount(4);
const attentionBox = await p.locator(".overview-attention-panel").boundingBox();
const actionsBox = await p.locator(".overview-new-work").boundingBox();
if (actionsBox.y < attentionBox.y + attentionBox.height)
  throw Error("Creation actions must follow daily work");
for (const [label, selector] of [
  ["새 프로젝트", '[data-ui="page-heading"]'],
  ["제품 등록", ".product-wizard"],
  ["문서 작성", ".page-header"],
  ["AI 대화", ".assistant-workspace"],
]) {
  await p.goto("http://127.0.0.1:5173/#brand-home");
  await p
    .locator(".overview-new-work")
    .getByRole("button", { name: label, exact: true })
    .click();
  await expect(p.locator(selector).first()).toBeVisible();
  if (label === "새 프로젝트") {
    await expect(p.getByText("새 프로젝트", { exact: true })).toBeVisible();
    await expect(p.locator(".project-create-options")).toHaveCount(0);
    await p.screenshot({ path: "/tmp/ax-overview/project.png" });
  }
}
await p
  .getByRole("textbox", { name: "AI 메시지", exact: true })
  .fill("확인할 내용을 두 가지 할 일로 정리해줘.");
await p.getByRole("button", { name: "보내기", exact: true }).click();
await p
  .getByRole("button", { name: "내용·날짜 확인하기", exact: true })
  .click();
const dialog = p.getByRole("dialog", { name: "AI가 제안한 할 일 확인" });
await expect(dialog.locator(".assistant-task-row")).toHaveCount(2);
const box = await dialog.boundingBox();
if (box.width !== 760 || box.height > 550)
  throw Error("Task dialog dimensions " + JSON.stringify(box));
await p.screenshot({ path: "/tmp/ax-overview/task-dialog.png" });
await dialog.getByRole("button", { name: "취소", exact: true }).click();
await p.goto("http://127.0.0.1:5173/#brand-home");
await p.locator(".overview-work-row").first().click();
await expect(p).not.toHaveURL(/#brand-home$/);
await p.goto("http://127.0.0.1:5173/#brand-home");
await p.getByRole("button", { name: "봄의 조각 출시 프로젝트 열기" }).click();
await expect(p).toHaveURL(/#179:21576$/);
if (errors.length) throw Error(errors.join("\n"));
await b.close();
console.log(
  "PASS brand overview, scoped records, visible creation actions and routes, compact project and task dialog, desktop widths",
);
