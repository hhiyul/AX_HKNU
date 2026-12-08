import { chromium, expect } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto("http://127.0.0.1:5173");
await page.getByText("브랜드 등록하기", { exact: true }).click();
await page
  .getByRole("textbox", { name: "브랜드명(필수)" })
  .fill("테두리 테스트");
const custom = page.locator('[data-name="Choice / 직접 입력"]');
const jewelry = page.locator('[data-name="Choice / 장신구"]');
const goods = page.locator('[data-name="Choice / 생활 소품"]');
await jewelry.click();
await goods.click();
await expect(jewelry).toHaveAttribute("aria-pressed", "true");
await expect(goods).toHaveAttribute("aria-pressed", "true");
await custom.click();
await page.getByRole("dialog").getByRole("textbox").fill("도자기");
await page
  .getByRole("dialog")
  .getByRole("button", { name: "저장", exact: true })
  .click();
await expect(custom).toHaveText("도자기");
await expect(custom).toHaveAttribute("aria-pressed", "true");
await expect(jewelry).toHaveAttribute("aria-pressed", "true");
await page.reload();
await expect(custom).toHaveText("도자기");
await custom.click();
await expect(page.getByRole("dialog").getByRole("textbox")).toHaveValue(
  "도자기",
);
await page.getByRole("dialog").getByRole("textbox").fill("가죽 공예");
await page
  .getByRole("dialog")
  .getByRole("button", { name: "저장", exact: true })
  .click();
await expect(custom).toHaveText("가죽 공예");
await custom.focus();
const style = await custom.evaluate((e) => ({
  outline: getComputedStyle(e).outlineStyle,
  shadow: getComputedStyle(e).boxShadow,
  parentOverflow: getComputedStyle(e.parentElement).overflow,
}));
if (
  style.outline !== "none" ||
  !style.shadow.includes("inset") ||
  style.parentOverflow !== "visible"
)
  throw Error(JSON.stringify(style));
await page.screenshot({ path: "/tmp/ax-hf-category-fixed.png" });
for (let i = 0; i < 3; i++)
  await page.getByText("다음", { exact: true }).click();
await page.getByText("입력 내용 확인", { exact: true }).click();
await expect(
  page.getByText("테두리 테스트 · 장신구, 생활 소품, 가죽 공예", {
    exact: true,
  }),
).toBeVisible();
await browser.close();
console.log(
  "PASS: unclipped selection/focus, custom label, edit, persistence and combined summary",
);
