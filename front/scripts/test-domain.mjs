import { chromium, expect } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on("pageerror", (e) => console.log("ERROR", e.message));
const go = async (id) => {
  await page.goto("http://127.0.0.1:5173/#" + id);
  await page.waitForTimeout(200);
};
await go("184:15300");
async function brand(name) {
  const add = page.getByRole("button", { name: "브랜드 추가", exact: true });
  if (await add.isVisible()) await add.click();
  else await page.locator(".home-welcome .btn").click();
  await page.getByRole("textbox", { name: "브랜드명(필수)" }).fill(name);
  await page.getByText("장신구", { exact: true }).click();
  for (let i = 0; i < 3; i++)
    await page.getByText("다음", { exact: true }).click();
  await page.getByText("입력 내용 확인", { exact: true }).click();
  await page.getByText("브랜드 등록 완료", { exact: true }).click();
  await expect(
    page.getByRole("button", { name: name + " 브랜드 선택", exact: true }),
  ).toBeVisible();
}
await brand("첫 공방");
await page.getByRole("button", { name: "프로젝트", exact: true }).click();
await page.getByRole("button", { name: "프로젝트 생성", exact: true }).click();
await page.getByRole("textbox", { name: "프로젝트명(필수)" }).fill("첫 펀딩");
await page.getByRole("textbox", { name: "목표(필수)" }).fill("작품 소개");
await page.getByText("프로젝트 만들기", { exact: true }).click();
await expect(page.getByRole("heading", { name: "첫 펀딩" })).toBeVisible();
await page.getByRole("button", { name: "제품 관리", exact: true }).click();
await page
  .getByRole("button", { name: "제품 등록", exact: true })
  .first()
  .click();
for (const [k, v] of [
  ["제품명", "새 팔찌"],
  ["제작 의도", "일상의 색"],
  ["소재", "칠보"],
  ["제작 과정", "굽고 다듬기"],
])
  await page.getByLabel(k, { exact: false }).fill(v);
await page.getByRole("button", { name: "다음", exact: true }).click();
await page.getByLabel("기본 판매가", { exact: true }).fill("30000");
await page.getByLabel("컬러", { exact: true }).fill("레드, 블루");
await page.getByLabel("크기·규격", { exact: true }).fill("S, M");
await page.getByRole("button", { name: "다음", exact: true }).click();
await page.getByLabel("현재 재고", { exact: true }).fill("10");
await page
  .getByRole("button", { name: "제품 등록", exact: true })
  .first()
  .click();
await page.getByRole("button", { name: "제품 정보", exact: true }).click();
await page.getByRole("button", { name: "판매 기록", exact: true }).click();
await page.getByLabel("수량", { exact: true }).fill("3");
await page.getByRole("button", { name: "기록 저장" }).click();
await expect(page.getByText("7개", { exact: true })).toBeVisible();
await brand("둘째 브랜드");
await page.getByRole("button", { name: "제품 관리", exact: true }).click();
await expect(page.getByText("아직 등록한 제품이 없어요.")).toBeVisible();
await page
  .getByRole("button", { name: "첫 공방 브랜드 선택", exact: true })
  .click();
await page.getByRole("button", { name: "제품 관리", exact: true }).click();
await expect(page.getByText("새 팔찌", { exact: true })).toBeVisible();
await page.reload();
await expect(page.getByText("새 팔찌", { exact: true })).toBeVisible();
await page.getByRole("button", { name: "정산 관리", exact: true }).click();
await page.getByRole("button", { name: "수입·지출 추가" }).click();
await page.getByLabel("거래 내용").fill("첫 판매");
await page.getByLabel("거래 금액").fill("90000");
await page.getByLabel("입금액", { exact: true }).fill("30000");
await page.getByRole("button", { name: "저장", exact: true }).click();
await page.getByRole("button", { name: "첫 판매", exact: true }).click();
await page.getByRole("button", { name: "입금 추가", exact: true }).click();
await page.getByLabel("이번 입금액").fill("60000");
await page.getByRole("button", { name: "입금 저장" }).click();
await expect(page.getByText("입금 완료", { exact: true })).toBeVisible();
await page.getByRole("button", { name: "일정 관리", exact: true }).click();
await page
  .getByRole("button", { name: /이 날짜에 할 일 추가/ })
  .first()
  .click();
await page
  .getByRole("textbox", { name: "할 일", exact: true })
  .fill("제품 촬영");
await page.getByRole("button", { name: "할 일 저장" }).click();
await expect(
  page.locator(".schedule-day small").filter({ hasText: "제품 촬영" }),
).toBeVisible();
await page.getByRole("button", { name: "AI 어시", exact: true }).click();
await page.getByRole("textbox", { name: "AI 메시지" }).fill("홍보 글 준비");
await page.getByRole("button", { name: "보내기", exact: true }).click();
await expect(
  page.getByText("1. 제품의 특징과 제작 의도", {
    exact: false,
  }),
).toBeVisible();
console.log(
  "PASS brand isolation, persistence, project, product, inventory, transactions, deposits, schedule, chat",
);
await browser.close();
