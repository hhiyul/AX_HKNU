import { chromium, expect } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.setDefaultTimeout(10000);
await page.goto("http://127.0.0.1:5173");
await page.evaluate(() =>
  localStorage.setItem(
    "ax-hf-workspace-v1",
    JSON.stringify({
      version: 1,
      brands: [],
      activeBrandId: null,
      entries: [],
      drafts: {
        "new-brand": {
          브랜드명: "우사기공방",
          작가명: "우사기두두두",
          image:
            "data:image/svg+xml;base64," +
            btoa(
              '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="red"/></svg>',
            ),
        },
      },
      account: {},
      selected: {},
    }),
  ),
);
await page.reload();
await page.goto("http://127.0.0.1:5173/#179:21352");
await expect(page.getByText("1 / 4", { exact: true })).toBeVisible();
await expect(page.getByRole("textbox", { name: "브랜드명(필수)" })).toHaveValue(
  "우사기공방",
);
await expect(
  page.getByRole("textbox", { name: "작가명", exact: true }),
).toHaveValue("우사기두두두");
await expect(page.getByAltText("브랜드 이미지", { exact: true })).toBeVisible();
await page.screenshot({ path: "/tmp/ax-four-step-registration.png" });
await page
  .getByRole("textbox", { name: "주요 고객", exact: true })
  .fill("작품을 좋아하는 사람");
await page.getByText("다음", { exact: true }).click();
await expect(page.getByText("2 / 4", { exact: true })).toBeVisible();
await page.reload();
await expect(page.getByText("2 / 4", { exact: true })).toBeVisible();
await page.getByText("따뜻한", { exact: true }).click();
await page.getByText("다음", { exact: true }).click();
await expect(page.getByText("3 / 4", { exact: true })).toBeVisible();
await page.getByText("이 단계 건너뛰기", { exact: true }).click();
await expect(page.getByText("4 / 4", { exact: true })).toBeVisible();
await page.getByText("입력 내용 확인", { exact: true }).click();
await page.getByText("브랜드 등록 완료", { exact: true }).click();
await expect(
  page.getByRole("button", { name: "우사기공방 브랜드 선택", exact: true }),
).toBeVisible();
await page.getByRole("button", { name: "브랜드 추가", exact: true }).click();
await expect(page.getByText("1 / 4", { exact: true })).toBeVisible();
await page
  .getByRole("textbox", { name: "브랜드명(필수)" })
  .fill("두 번째 공방");
for (let i = 0; i < 3; i++)
  await page.getByText("다음", { exact: true }).click();
await page.getByText("입력 내용 확인", { exact: true }).click();
await page.getByText("브랜드 등록 완료", { exact: true }).click();
const s = await page.evaluate(() =>
  JSON.parse(localStorage.getItem("ax-hf-workspace-v1")),
);
if (
  s.brands.filter((b) => b.name === "우사기공방").length !== 1 ||
  s.brands.find((b) => b.name === "우사기공방")?.fields["주요고객"] !==
    "작품을 좋아하는 사람" ||
  s.brands.filter((b) => b.name === "두 번째 공방").length !== 1
)
  throw Error("Registration data corrupted");
await browser.close();
console.log(
  "PASS: current 2-step URL migrates to 4 steps, input/image preserved, new and additional brand registration work",
);
