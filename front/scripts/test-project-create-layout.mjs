import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
await p.goto("http://127.0.0.1:5173/");
await p.getByRole("button", { name: "모란 실버 작업 공간 열기" }).click();
await p
  .locator(".overview-new-work")
  .getByRole("button", { name: "새 프로젝트", exact: true })
  .click();
await expect(p.locator(".project-create")).toBeVisible();
await expect(p.getByText("필요한 결과물", { exact: true })).toHaveCount(0);
await expect(p.getByText("이번에 하려는 작업", { exact: true })).toHaveCount(0);
fs.mkdirSync("/tmp/ax-project-create", { recursive: true });
for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
  [1280, 720],
]) {
  await p.setViewportSize({ width, height });
  const bounds = await p.locator(".project-create-footer").boundingBox();
  expect(bounds.y + bounds.height).toBeLessThanOrEqual(height + 1);
  await expect(
    p.getByRole("button", { name: "프로젝트 만들기", exact: true }),
  ).toBeInViewport();
  await expect(p.getByLabel("목표일", { exact: true })).toBeInViewport();
  expect(
    await p
      .locator(".workspace")
      .evaluate((e) => e.scrollWidth > e.clientWidth + 1),
  ).toBe(false);
  await p.screenshot({ path: `/tmp/ax-project-create/${width}.png` });
}
await p.getByRole("button", { name: "프로젝트 만들기", exact: true }).click();
await expect(
  p.getByText("프로젝트명을 입력해 주세요.", { exact: true }),
).toBeVisible();
await p.getByLabel("프로젝트명(필수)", { exact: true }).fill("겨울 선물 출시");
await p
  .getByLabel("목표(필수)", { exact: true })
  .fill("선물 세트 3종을 준비하고 판매를 시작해요.");
await p.getByRole("button", { name: "프로젝트 만들기", exact: true }).click();
await expect(p).toHaveURL(/#179:21576$/);
const project = await p.evaluate(
  () => JSON.parse(localStorage.getItem("ax-hf-workspace-v1")).selected.project,
);
const home = () => p.goto("http://127.0.0.1:5173/#179:21576");
await expect(
  p.getByRole("heading", { name: "어떤 작업부터 시작할까요?", exact: true }),
).toBeVisible();
await expect(p.locator(".project-home-list")).toHaveCount(0);
await expect(p.locator(".project-home-meta")).toContainText("날짜 미정");
await p.screenshot({ path: "/tmp/ax-project-create/empty-home.png" });
await p
  .locator(".project-home-starts")
  .getByRole("button", { name: "제품 연결", exact: true })
  .click();
const dialog = p.getByRole("dialog", { name: "연결 제품 선택" });
await dialog.getByRole("checkbox").nth(0).check();
await dialog.getByRole("checkbox").nth(1).check();
await dialog.getByRole("button", { name: "취소", exact: true }).click();
await expect(p.locator(".project-home-list")).toHaveCount(0);
await p
  .locator(".project-home-starts")
  .getByRole("button", { name: "제품 연결", exact: true })
  .click();
await dialog.getByRole("checkbox").nth(0).check();
await dialog.getByRole("checkbox").nth(1).check();
await dialog.getByRole("button", { name: "선택 적용", exact: true }).click();
await p.reload();
await expect(
  p.locator(".project-home-main .project-home-list > button"),
).toHaveCount(2);
await p
  .locator(".project-home-new")
  .getByRole("button", { name: "SNS 글 작성", exact: true })
  .click();
await p.getByRole("button", { name: "직접 작성", exact: true }).click();
await p
  .getByLabel("SNS 본문", { exact: true })
  .fill("겨울 선물 컬렉션을 곧 소개합니다.");
await p.getByRole("button", { name: "문서에 저장", exact: true }).click();
expect(
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
    return s.entries.find((e) => e.id === s.selected.document).projectId;
  }),
).toBe(project);
await home();
await expect(p.locator(".project-home-main")).toContainText("SNS 글");
await p
  .locator(".project-home-new")
  .getByRole("button", { name: "문서 작성", exact: true })
  .click();
await p.getByRole("button", { name: /펀딩 상세페이지 리워드/ }).click();
await p.getByRole("button", { name: "다음: 제품 선택", exact: true }).click();
await p.getByLabel("문서 제목", { exact: true }).fill("겨울 선물 펀딩");
await p.getByRole("button", { name: "작성 시작", exact: true }).click();
await p
  .getByRole("textbox", { name: "이미지 설명(필수)", exact: true })
  .fill("선물 세트의 구성 사진입니다.");
await p.getByRole("button", { name: "항목 저장", exact: true }).click();
expect(
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
    return s.entries.find((e) => e.id === s.selected.document).projectId;
  }),
).toBe(project);
await home();
await p
  .locator(".project-home-new")
  .getByRole("button", { name: "할 일 추가", exact: true })
  .click();
await p.getByRole("textbox", { name: "할 일", exact: true }).fill("선물 포장 샘플 확인");
await p.getByRole("button", { name: "할 일 저장", exact: true }).click();
await expect(p.locator(".project-home-aside")).toContainText(
  "선물 포장 샘플 확인",
);
await p.reload();
await expect(p.locator(".project-home-main")).toContainText("겨울 선물 펀딩");
await p.screenshot({ path: "/tmp/ax-project-create/populated-home.png" });
const data = await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  return {
    project: s.entries.find((e) => e.id === s.selected.project),
    task: s.entries.find((e) => e.name === "선물 포장 샘플 확인"),
  };
});
expect(data.task.projectId).toBe(project);
expect(data.project.fields.productIds.split(",")).toHaveLength(2);
await p
  .getByRole("button", { name: "온결 도자 브랜드 선택", exact: true })
  .click();
await expect(p.locator(".workspace")).not.toContainText("겨울 선물 출시");
expect(errors).toEqual([]);
await b.close();
console.log(
  "PASS minimal project creation, empty state, persistent product links/cancel, project-scoped document/SNS/task creation, reload and brand isolation, desktop footer visibility",
);
