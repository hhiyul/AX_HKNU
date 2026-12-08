import { chromium, expect } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.setDefaultTimeout(10000);
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://127.0.0.1:5173");
await page.evaluate(() =>
  localStorage.setItem(
    "ax-hf-workspace-v1",
    JSON.stringify({
      version: 1,
      brands: [
        {
          id: "a",
          name: "테스트 공방",
          author: "도경",
          fields: {
            브랜드명: "테스트 공방",
            작가명: "도경",
            "작업 분야": "도자기",
          },
        },
        { id: "b", name: "다른 브랜드", author: "", fields: {} },
      ],
      activeBrandId: "a",
      entries: [],
      drafts: {},
      account: { name: "도경" },
      selected: {},
    }),
  ),
);
await page.reload();
await page.getByRole("button", { name: "설정", exact: true }).click();
await page.getByRole("button", { name: "브랜드", exact: true }).click();
await page.getByText("보완하기", { exact: true }).click();
await expect(
  page.getByText("작업에 담긴 이야기를 들려주세요.", { exact: true }),
).toBeVisible();
await page
  .getByRole("textbox", { name: "주요 고객", exact: true })
  .fill("일상을 꾸미는 사람");
await page
  .getByRole("textbox", { name: "작업 이야기·제작 가치", exact: true })
  .fill("오래 쓰는 도자기를 만듭니다.");
await page.getByText("다음", { exact: true }).click();
await page.getByText("따뜻한", { exact: true }).click();
await page
  .getByRole("textbox", { name: "표현 예시", exact: true })
  .fill("일상에 온기를 더해요.");
await page.getByText("이전", { exact: true }).click();
await expect(
  page.getByRole("textbox", { name: "주요 고객", exact: true }),
).toHaveValue("일상을 꾸미는 사람");
await page.getByText("다음", { exact: true }).click();
await page.getByText("다음", { exact: true }).click();
const uploads = page.locator("input[type=file]");
await expect(uploads).toHaveCount(2);
await uploads.nth(0).setInputFiles({
  name: "logo.svg",
  mimeType: "image/svg+xml",
  buffer: Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="red"/></svg>',
  ),
});
await expect(page.locator(".brand-asset-preview")).toHaveCount(1);
await page.getByRole("button", { name: "블랙", exact: true }).click();
await page.getByText("다음", { exact: true }).click();
await page
  .getByRole("textbox", { name: "SNS 주소", exact: true })
  .fill("https://instagram.com/test");
await page.reload();
await expect(
  page.getByRole("textbox", { name: "SNS 주소", exact: true }),
).toHaveValue("https://instagram.com/test");
await page.getByText("입력 내용 확인", { exact: true }).click();
await expect(
  page.getByText("오래 쓰는 도자기를 만듭니다. · 일상을 꾸미는 사람", {
    exact: true,
  }),
).toBeVisible();
await expect(
  page.getByText("따뜻한 · 일상에 온기를 더해요.", { exact: true }),
).toBeVisible();
await page
  .locator('[data-name="Summary / 2"] [data-name="Edit button"]')
  .click();
await expect(
  page.getByRole("textbox", { name: "주요 고객", exact: true }),
).toHaveValue("일상을 꾸미는 사람");
await page.getByText("4. 채널과 문의", { exact: true }).click();
await page.getByText("입력 내용 확인", { exact: true }).click();
await page.getByText("저장하고 설정으로", { exact: true }).click();
await expect(page.getByRole("dialog", { name: "브랜드 설정" })).toBeVisible();
await page.screenshot({ path: "/tmp/ax-brand-settings.png" });
const s = await page.evaluate(() =>
  JSON.parse(localStorage.getItem("ax-hf-workspace-v1")),
);
if (
  s.brands.length !== 2 ||
  s.brands[1].fields["주요고객"] ||
  s.brands[0].fields["주요고객"] !== "일상을 꾸미는 사람"
)
  throw Error("Brand data isolation failed");
await page.getByText("보완하기", { exact: true }).click();
await expect(
  page.getByRole("textbox", { name: "주요 고객", exact: true }),
).toHaveValue("일상을 꾸미는 사람");
await page.screenshot({ path: "/tmp/ax-brand-optional.png" });
if (errors.length) throw Error(errors.join("\n"));
await browser.close();
console.log(
  "PASS: four steps, skip/navigation, asset upload, summary editing, save/settings, persistence and brand isolation",
);
