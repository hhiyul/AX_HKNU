import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(10000);
await p.goto("http://127.0.0.1:5173/#184:15300");
fs.mkdirSync("/tmp/ax-sns-flow", { recursive: true });
await p.locator(".home-action-card").filter({ hasText: "SNS 글" }).click();
await p
  .getByRole("dialog")
  .getByRole("button", { name: /모란 실버/ })
  .click();
await expect(p).toHaveURL(/#179:22547$/);
await p.getByLabel("문서 제목", { exact: true }).fill("겨울 선물 반지 소개");
await p.getByRole("checkbox", { name: /꽃잎 은반지/ }).check();
await p
  .getByLabel("추가로 안내할 내용", { exact: true })
  .fill("12월 21일 주문 마감, 선물 포장을 선택할 수 있어요.");
await p.getByRole("button", { name: "초안 만들기", exact: true }).click();
await expect(p).toHaveURL(/#179:22592$/);
const body = p.getByRole("textbox", { name: "SNS 본문", exact: true });
expect(await body.inputValue()).toContain("모란 실버");
expect(await body.inputValue()).toContain("꽃잎 은반지");
expect(await body.inputValue()).not.toContain("칠보");
await body.fill(
  (await body.inputValue()) + "\n\n소중한 사람에게 전하는 작은 선물.",
);
await p.screenshot({ path: "/tmp/ax-sns-flow/editor.png" });
await p.getByRole("button", { name: "문서에 저장", exact: true }).click();
await expect(p).toHaveURL(/#179:22634$/);
await expect(
  p.getByRole("heading", { name: "SNS 글을 문서에 저장했어요." }),
).toBeVisible();
const snapshot = await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  return {
    id: s.selected.document,
    count: s.entries.filter(
      (e) => e.kind === "document" && e.brandId === s.activeBrandId,
    ).length,
  };
});
await p.getByRole("button", { name: "계속 수정", exact: true }).click();
await expect(body).toHaveValue(/소중한 사람에게 전하는 작은 선물/);
await p.getByRole("button", { name: "문서에 저장", exact: true }).click();
const after = await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  return {
    id: s.selected.document,
    count: s.entries.filter(
      (e) => e.kind === "document" && e.brandId === s.activeBrandId,
    ).length,
  };
});
expect(after).toEqual(snapshot);
await p.getByRole("button", { name: "문서 목록 보기", exact: true }).click();
await p
  .locator(".data-table tbody tr")
  .filter({ hasText: "겨울 선물 반지 소개" })
  .getByRole("button", { name: "문서 정보", exact: true })
  .click();
await expect(body).toHaveValue(/소중한 사람에게 전하는 작은 선물/);
await p.reload();
await expect(body).toHaveValue(/소중한 사람에게 전하는 작은 선물/);
const storedBody = await body.inputValue();
await body.fill("");
await expect(body).toHaveValue("");
await p.getByRole("button", { name: "문서에 저장", exact: true }).click();
await expect(p).toHaveURL(/#179:22592$/);
await expect(
  p.getByText("SNS 본문을 입력해 주세요.", { exact: true }),
).toBeVisible();
await body.fill(storedBody);
for (const width of [1440, 1280]) {
  await p.setViewportSize({ width, height: 900 });
  await p.screenshot({ path: `/tmp/ax-sns-flow/${width}.png` });
  if (
    await p
      .locator(".workspace")
      .evaluate((e) => e.scrollWidth > e.clientWidth + 1)
  )
    throw Error("Overflow");
}
await p
  .getByRole("button", { name: "온결 도자 브랜드 선택", exact: true })
  .click();
await p.getByRole("button", { name: "문서 관리", exact: true }).click();
await expect(p.locator(".data-table")).not.toContainText("겨울 선물 반지 소개");
await p.getByRole("button", { name: "문서 작성", exact: true }).click();
await p.getByRole("button", { name: /SNS 글 제품과 작업 소식/ }).click();
await p.getByRole("button", { name: "다음: 작성 설정", exact: true }).click();
await expect(p).toHaveURL(/#179:22547$/);
await p.getByRole("button", { name: "직접 작성", exact: true }).click();
await expect(body).toHaveValue("");
await body.fill("온결 도자의 작업실 소식입니다.");
await p.getByRole("button", { name: "문서에 저장", exact: true }).click();
await expect(p).toHaveURL(/#179:22634$/);
await b.close();
console.log(
  "PASS platform SNS → brand/products → actual local draft → edit → save → same document update → list reopen/reload, brand isolation",
);
