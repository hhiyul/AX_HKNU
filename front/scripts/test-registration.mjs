import { chromium, expect } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on("pageerror", (e) => console.log("ERROR", e.message));
await page.goto("http://127.0.0.1:5173");
await page.getByText("브랜드 등록하기", { exact: true }).click();
await page.getByRole("textbox", { name: "브랜드명(필수)" }).fill("테스트 공방");
await page.getByRole("textbox", { name: "작가명", exact: true }).fill("도경");
await page.getByText("장신구", { exact: true }).click();
await page
  .getByRole("textbox", { name: "한 줄 소개" })
  .fill("손으로 만드는 소품");
for (let i = 0; i < 3; i++)
  await page.getByText("다음", { exact: true }).click();
await page.getByText("입력 내용 확인", { exact: true }).click();
await page.screenshot({ path: "test-brand-confirm.png" });
await page.getByText("브랜드 등록 완료", { exact: true }).click();
await expect(
  page.getByRole("button", { name: "테스트 공방 브랜드 선택" }),
).toBeVisible();
await page.reload();
await expect(
  page.getByRole("button", { name: "테스트 공방 브랜드 선택" }),
).toBeVisible();
await page.getByRole("button", { name: "프로젝트", exact: true }).click();
await page.getByRole("button", { name: "프로젝트 생성", exact: true }).click();
await page.waitForTimeout(400);
console.log(
  "project inputs",
  await page.locator("input,textarea").evaluateAll((es) =>
    es.map((e) => ({
      label: e.getAttribute("aria-label"),
      placeholder: e.placeholder,
    })),
  ),
);
await page.screenshot({ path: "test-project.png" });
console.log(
  "store",
  await page.evaluate(() => localStorage.getItem("ax-hf-workspace-v1")),
);
await browser.close();
