import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(10000);
await p.clock.setFixedTime(new Date("2026-12-09T03:00:00Z"));
await p.goto("http://127.0.0.1:5173/#184:15681");
await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  s.activeBrandId = "ut-brand-1";
  s.entries = s.entries.filter(
    (e) =>
      !(
        e.kind === "schedule" &&
        e.brandId === s.activeBrandId &&
        e.fields.날짜 === "2026-12-09" &&
        e.status === "완료"
      ),
  );
  s.drafts["ut-brand-1:calendar"] = {
    month: "2026-12",
    day: "2026-12-09",
    scope: "all",
    project: "",
    trash: "false",
  };
  localStorage.setItem("ax-hf-workspace-v1", JSON.stringify(s));
});
await p.reload();
fs.mkdirSync("/tmp/ax-task-colors", { recursive: true });
await p.getByRole("button", { name: /이 날짜에 할 일 추가/ }).click();
let dialog = p.getByRole("dialog");
await dialog
  .getByLabel("할 일", { exact: true })
  .fill("봄 컬렉션 촬영 시안 확인");
await dialog
  .getByLabel("내용", { exact: true })
  .fill("대표 컷과 착용 사진의 톤을 비교하고 작가에게 최종 시안을 전달합니다.");
await dialog
  .getByRole("combobox", { name: "진행 상태" })
  .selectOption("진행 중");
await dialog.getByText("라벤더", { exact: true }).click();
await expect(dialog.getByRole("radio", { name: "라벤더 색상" })).toBeChecked();
await p.screenshot({ path: "/tmp/ax-task-colors/create.png" });
await dialog.getByRole("button", { name: "할 일 저장", exact: true }).click();
const title = "봄 컬렉션 촬영 시안 확인";
let card = p.locator(".schedule-detail-card").filter({ hasText: title });
await expect(card.locator(".schedule-common-chip")).toHaveText("브랜드 공통");
await expect(card.locator(".schedule-status-active")).toHaveText("진행 중");
await expect(card).toHaveCSS("border-left-color", "rgb(154, 133, 205)");
const label = p
  .getByRole("button", { name: "2026-12-09", exact: true })
  .locator("small")
  .filter({ hasText: title });
await expect(label).toHaveCSS("background-color", "rgb(244, 240, 252)");
if ((await card.boundingBox()).height > 150) throw Error("Card still too tall");
if (
  Math.abs(
    (await p.locator(".schedule-detail").boundingBox()).height -
      (await p.locator(".schedule-board").boundingBox()).height,
  ) > 1
)
  throw Error("Panel should fill the calendar height");
await card.click();
dialog = p.getByRole("dialog");
await expect(dialog.getByRole("radio", { name: "라벤더 색상" })).toBeChecked();
await expect(dialog.getByRole("combobox", { name: "진행 상태" })).toHaveValue(
  "진행 중",
);
await dialog.getByText("로즈", { exact: true }).click();
await dialog.getByRole("combobox", { name: "진행 상태" }).selectOption("완료");
await dialog
  .getByLabel("프로젝트", { exact: true })
  .selectOption("ut-brand-1-project");
await dialog.getByRole("button", { name: "할 일 저장", exact: true }).click();
await p.reload();
card = p.locator(".schedule-detail-card").filter({ hasText: title });
await expect(card.locator(".schedule-common-chip")).toHaveCount(0);
await expect(card.locator(".schedule-status-done")).toHaveText("완료");
await expect(card).toHaveCSS("background-color", "rgb(251, 240, 244)");
await card.click();
dialog = p.getByRole("dialog");
await expect(dialog.getByLabel("프로젝트", { exact: true })).toHaveValue(
  "ut-brand-1-project",
);
await expect(dialog.getByRole("radio", { name: "로즈 색상" })).toBeChecked();
await dialog.getByLabel("프로젝트", { exact: true }).selectOption("");
await dialog.getByRole("combobox", { name: "진행 상태" }).selectOption("예정");
await dialog.getByRole("button", { name: "할 일 저장", exact: true }).click();
await expect(card.locator(".schedule-common-chip")).toHaveText("브랜드 공통");
await expect(card.locator(".schedule-status-planned")).toHaveText("진행 전");
for (const width of [1920, 1280]) {
  await p.setViewportSize({ width, height: 900 });
  await p.screenshot({ path: `/tmp/ax-task-colors/sidebar-${width}.png` });
  if (
    await p
      .locator(".workspace")
      .evaluate(
        (e) =>
          e.scrollHeight > e.clientHeight + 1 ||
          e.scrollWidth > e.clientWidth + 1,
      )
  )
    throw Error("Overflow");
}
await p.getByRole("button", { name: "목록", exact: true }).click();
await expect(
  p.locator(".schedule-list-item").filter({ hasText: title }),
).toHaveCSS("--event-accent", "#cf6c87");
await p
  .getByRole("button", { name: "모란 실버 브랜드 선택", exact: true })
  .click();
await expect(p.locator(".workspace")).not.toContainText(title);
await p
  .getByRole("button", { name: "온결 도자 브랜드 선택", exact: true })
  .click();
await p.getByRole("button", { name: "일정 관리", exact: true }).click();
await expect(p.locator(".schedule-detail")).toContainText(title);
await b.close();
console.log(
  "PASS task create/edit colors and status, calendar/list/sidebar consistency, compact cards, common/project chips, reload and brand isolation",
);
