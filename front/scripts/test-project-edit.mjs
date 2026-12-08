import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
await p.goto("http://127.0.0.1:5173/");
await p.getByRole("button", { name: "모란 실버 작업 공간 열기" }).click();
await p
  .getByRole("button", { name: "봄의 조각 출시 프로젝트 열기", exact: true })
  .click();
const before = await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  return {
    entry: s.entries.find((e) => e.id === s.selected.project),
    count: s.entries.filter((e) => e.kind === "project").length,
    other: s.entries.filter((e) => e.id !== s.selected.project),
  };
});
await p
  .getByRole("button", { name: "프로젝트 정보 수정", exact: true })
  .click();
await expect(p).toHaveURL(/#1205:71258$/);
await expect(p.locator(".project-create h1")).toHaveText("프로젝트 정보 수정");
await expect(p.getByLabel("프로젝트명(필수)", { exact: true })).toHaveValue(
  before.entry.name,
);
await expect(p.getByLabel("목표(필수)", { exact: true })).toHaveValue(
  before.entry.fields.목표,
);
await expect(p.getByLabel("목표일", { exact: true })).toHaveValue(
  before.entry.fields.목표일,
);
await p.getByText("제품 연결하기", { exact: false }).click();
expect(await p.getByRole("checkbox", { checked: true }).count()).toBe(
  before.entry.fields.productIds.split(",").filter(Boolean).length,
);
await p.getByLabel("프로젝트명(필수)", { exact: true }).fill("취소할 이름");
await p.getByRole("checkbox").nth(0).uncheck();
await p.getByRole("button", { name: "취소", exact: true }).click();
await expect(p).toHaveURL(/#179:21576$/);
await expect(p.locator(".project-home h1")).toHaveText(before.entry.name);
expect(
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
    return s.entries.find((e) => e.id === s.selected.project);
  }),
).toEqual(before.entry);
await p
  .getByRole("button", { name: "프로젝트 정보 수정", exact: true })
  .click();
await expect(p.getByLabel("프로젝트명(필수)", { exact: true })).toHaveValue(
  before.entry.name,
);
await p
  .getByLabel("프로젝트명(필수)", { exact: true })
  .fill("봄의 조각 출시 · 2차 준비");
await p
  .getByLabel("목표(필수)", { exact: true })
  .fill("신제품과 포장 구성을 확정하고 봄 판매를 준비해요.");
await p.getByLabel("목표일", { exact: true }).fill("2027-03-12");
await p.getByText("제품 연결하기", { exact: false }).click();
await p.getByRole("checkbox").nth(2).check();
fs.mkdirSync("/tmp/ax-project-edit", { recursive: true });
for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
  [1280, 720],
]) {
  await p.setViewportSize({ width, height });
  await expect(
    p.getByRole("button", { name: "변경 내용 저장", exact: true }),
  ).toBeInViewport();
  await p.getByRole("checkbox").last().scrollIntoViewIfNeeded();
  await expect(p.getByRole("checkbox").last()).toBeInViewport();
  expect(
    await p
      .locator(".workspace")
      .evaluate((e) => e.scrollWidth > e.clientWidth + 1),
  ).toBe(false);
  await p.screenshot({ path: `/tmp/ax-project-edit/${width}.png` });
}
await p.getByRole("button", { name: "변경 내용 저장", exact: true }).click();
await expect(p).toHaveURL(/#179:21576$/);
await expect(p.locator(".project-home h1")).toHaveText(
  "봄의 조각 출시 · 2차 준비",
);
await expect(p.locator(".project-home")).toContainText("2027-03-12");
await expect(p.locator(".project-home")).toContainText(
  "신제품과 포장 구성을 확정하고 봄 판매를 준비해요.",
);
const after = await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  return {
    entry: s.entries.find((e) => e.id === s.selected.project),
    count: s.entries.filter((e) => e.kind === "project").length,
    other: s.entries.filter((e) => e.id !== s.selected.project),
  };
});
expect(after.entry.id).toBe(before.entry.id);
expect(after.count).toBe(before.count);
expect(after.other).toEqual(before.other);
expect(after.entry.created).toBe(before.entry.created);
for (const [key, value] of Object.entries(before.entry.fields))
  if (!["프로젝트명", "목표", "목표일", "productIds"].includes(key))
    expect(after.entry.fields[key]).toBe(value);
await p.reload();
await p
  .getByRole("button", { name: "프로젝트 정보 수정", exact: true })
  .click();
await expect(p.getByLabel("프로젝트명(필수)", { exact: true })).toHaveValue(
  after.entry.name,
);
await expect(p.getByLabel("목표일", { exact: true })).toHaveValue("2027-03-12");
await p.getByLabel("목표일", { exact: true }).fill("");
await p.getByRole("button", { name: "변경 내용 저장", exact: true }).click();
await expect(p.locator(".project-home-meta")).toContainText("날짜 미정");
expect(errors).toEqual([]);
await b.close();
console.log(
  "PASS shared edit form, existing fields/product links, cancel rollback, same project save/home return, hidden-field and other-record preservation, reload, optional date clearing, desktop fit",
);
