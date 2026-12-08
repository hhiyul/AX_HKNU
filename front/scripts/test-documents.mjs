import { chromium, expect } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on("pageerror", (e) => console.log("ERROR", e.message));
await page.goto("http://127.0.0.1:5173");
await page.evaluate(() =>
  localStorage.setItem(
    "ax-hf-workspace-v1",
    JSON.stringify({
      version: 1,
      brands: [{ id: "doc-brand", name: "문서 공방", author: "", fields: {} }],
      activeBrandId: "doc-brand",
      entries: [],
      drafts: {},
      account: {},
      selected: {},
    }),
  ),
);
await page.reload();
await page.goto("http://127.0.0.1:5173/#brand-home");
await page.getByRole("button", { name: "문서 관리", exact: true }).click();
await page.getByRole("button", { name: "문서 작성", exact: true }).click();
await page
  .getByRole("button", { name: "펀딩 상세페이지", exact: false })
  .click();
await page.getByRole("button", { name: "다음: 제품 선택" }).click();
await page.getByLabel("문서 제목").fill("첫 문서");
await page.getByRole("button", { name: "작성 시작" }).click();
await page
  .getByRole("textbox", { name: "이미지 설명(필수)" })
  .fill("직접 촬영한 제품 사진입니다.");
await page.getByText("항목 저장", { exact: true }).click();
await page.getByText("다음 단계", { exact: true }).click();
await page.waitForTimeout(300);
console.log("next", page.url());
await page.getByText("이전", { exact: true }).click();
await expect(
  page.getByRole("textbox", { name: "이미지 설명(필수)" }),
).toHaveValue("직접 촬영한 제품 사진입니다.");
await page
  .getByRole("button", { name: "문서 관리", exact: true })
  .first()
  .click();
await expect(page.getByText("첫 문서", { exact: true })).toBeVisible();
console.log("PASS document create, section save, back navigation and list");
await browser.close();
