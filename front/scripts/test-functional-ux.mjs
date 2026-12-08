import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(12000);
await p.clock.setFixedTime(new Date("2026-12-09T03:00:00Z"));
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
fs.mkdirSync("/tmp/ax-functional", { recursive: true });
await p.goto("http://127.0.0.1:5173");
await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  s.activeBrandId = "ut-brand-1";
  s.selected = {};
  s.account = {
    ...s.account,
    notifications: "on",
    scheduleNotifications: "on",
    overdueNotifications: "on",
    documentNotifications: "on",
  };
  s.notificationRead = {};
  s.drafts = {};
  const product = s.entries.find(
    (e) => e.brandId === s.activeBrandId && e.kind === "product",
  );
  product.fields = {
    ...product.fields,
    sold: "5",
    history: JSON.stringify([
      { mode: "sold", amount: 3, date: "2026-12-08T16:00:00Z" },
      { mode: "sold", amount: 2, date: "2026-12-07T01:00:00Z" },
    ]),
  };
  const project = s.entries.find(
    (e) => e.brandId === s.activeBrandId && e.kind === "project",
  );
  project.created = "2026-12-01T00:00:00Z";
  delete project.updated;
  s.entries = s.entries.filter(
    (e) => e.brandId !== s.activeBrandId || e.kind !== "schedule",
  );
  for (const [id, name, date, status] of [
    ["ux-today", "오늘 포장 확인", "2026-12-09", "예정"],
    ["ux-late", "지난 제작 확인", "2026-12-08", "예정"],
    ["ux-dec", "12월말 작업", "2026-12-31", "예정"],
    ["ux-jan", "1월초 작업", "2027-01-02", "예정"],
    ["ux-done", "완료 일정", "2026-12-08", "완료"],
  ])
    s.entries.push({
      id,
      name,
      kind: "schedule",
      brandId: s.activeBrandId,
      projectId: project.id,
      fields: { 날짜: date, 내용: "테스트 일정" },
      status,
      created: "2026-12-01T00:00:00Z",
    });
  s.entries = s.entries.filter(
    (e) =>
      e.kind !== "document" ||
      e.brandId !== s.activeBrandId ||
      e.id === "ut-brand-1-document",
  );
  const doc = s.entries.find(
    (e) => e.brandId === s.activeBrandId && e.kind === "document",
  );
  doc.status = "검토 필요";
  const payment = s.entries.find((e) => e.id === "ut-brand-1-accounting");
  payment.fields = {
    ...payment.fields,
    유형: "수입",
    금액: "96000",
    입금액: "64000",
  };
  payment.status = "부분 입금";
  localStorage.setItem("ax-hf-workspace-v1", JSON.stringify(s));
});
await p.goto("http://127.0.0.1:5173/#184:15681");
await p.reload();
await p.getByRole("button", { name: "오늘", exact: true }).click();
await expect(p.locator(".schedule-day .today")).toHaveText("9");
await expect(p.locator(".schedule-detail h2")).toContainText("12월 9일");
await p.getByLabel("연도·월 이동").fill("2027-01");
await p.getByRole("button", { name: "주간", exact: true }).click();
for (const d of ["2026-12-28", "2026-12-31", "2027-01-01", "2027-01-03"])
  await expect(p.getByRole("button", { name: d, exact: true })).toBeVisible();
await expect(p.locator(".schedule-day")).toHaveCount(7);
await p.screenshot({ path: "/tmp/ax-functional/week-boundary.png" });
await p.getByRole("button", { name: "목록", exact: true }).click();
await expect(p.locator(".schedule-list")).toContainText("1월초 작업");
await expect(p.locator(".schedule-list")).not.toContainText("12월말 작업");
await p.getByRole("button", { name: "이전 달", exact: true }).click();
await expect(p.locator(".schedule-list")).toContainText("12월말 작업");
await expect(p.locator(".schedule-list")).not.toContainText("1월초 작업");
await p
  .locator(".schedule-list-item")
  .filter({ hasText: "12월말 작업" })
  .locator("button")
  .click();
await expect(
  p.getByRole("dialog").getByLabel("날짜", { exact: true }),
).toHaveValue("2026-12-31");
await p.keyboard.press("Escape");
await expect(p.locator(".schedule-detail h2")).toContainText("12월 31일");
await p.goto("http://127.0.0.1:5173/#179:40006");
await expect(p.locator(".notification-item")).toHaveCount(3);
await expect(p.locator(".notification-list")).toContainText(
  "오늘 할 일: 오늘 포장 확인",
);
await p.screenshot({ path: "/tmp/ax-functional/notifications.png" });
await p
  .locator(".notification-item")
  .filter({ hasText: "오늘 할 일: 오늘 포장 확인" })
  .click();
await expect(
  p.getByRole("dialog").getByLabel("할 일", { exact: true }),
).toHaveValue("오늘 포장 확인");
await p.keyboard.press("Escape");
await p.goto("http://127.0.0.1:5173/#179:40006");
await expect(p.locator(".notification-item.read")).toHaveCount(1);
await p.reload();
await expect(p.locator(".notification-item.read")).toHaveCount(1);
await p
  .locator(".notifications-page .tabs")
  .getByRole("button", { name: /읽지 않음/ })
  .click();
await expect(p.locator(".notification-item")).toHaveCount(2);
await p.getByRole("button", { name: "모두 읽음", exact: true }).click();
await expect(p.locator(".notification-item")).toHaveCount(0);
// Brand and settings isolation.
await p
  .getByRole("button", { name: "모란 실버 브랜드 선택", exact: true })
  .click();
await p.goto("http://127.0.0.1:5173/#179:40006");
await expect(p.locator(".notification-list")).not.toContainText(
  "오늘 포장 확인",
);
await expect(p.locator(".notification-item").first()).toBeVisible();
await p
  .getByRole("button", { name: "온결 도자 브랜드 선택", exact: true })
  .click();
await p.goto("http://127.0.0.1:5173/#299:23560");
const settings = p.getByRole("dialog", { name: "설정", exact: true });
await expect(settings).toBeVisible();
await expect(settings.locator(".settings-scroll-hint")).toBeVisible();
await settings
  .locator(".setting-row")
  .filter({ hasText: "기한 지난 할 일 알림" })
  .getByRole("button")
  .click();
await expect(
  settings.locator(".setting-row").filter({ hasText: "기한 지난 할 일 알림" }),
).toContainText("꺼짐");
await p.getByRole("button", { name: "설정 닫기", exact: true }).click();
await p.goto("http://127.0.0.1:5173/#179:40006");
await expect(p.locator(".notification-list")).not.toContainText(
  "지난 제작 확인",
);
// Recorded sales update daily and cumulative totals and remain after reload.
await p.goto("http://127.0.0.1:5173/#179:21632");
let row = p.locator(".data-table tbody tr").first();
await expect(row.locator("td").nth(1)).toHaveText("3개");
await expect(row.locator("td").nth(2)).toHaveText("5개");
await row.getByRole("button", { name: "제품 정보", exact: true }).click();
await p.getByRole("button", { name: "판매 기록", exact: true }).click();
await p.getByRole("dialog").getByLabel("수량", { exact: true }).fill("2");
await p
  .getByRole("dialog")
  .getByRole("button", { name: "기록 저장", exact: true })
  .click();
await p.goto("http://127.0.0.1:5173/#179:21632");
await expect(row.locator("td").nth(1)).toHaveText("5개");
await expect(row.locator("td").nth(2)).toHaveText("7개");
await p.reload();
await expect(row.locator("td").nth(1)).toHaveText("5개");
await p.screenshot({ path: "/tmp/ax-functional/sales.png" });
// Creation timestamp remains old while the displayed modification date changes.
await p.goto("http://127.0.0.1:5173/#184:15416");
await expect(
  p
    .locator(".data-table tbody tr")
    .filter({ hasText: "아침의 그릇 컬렉션" })
    .locator("td")
    .nth(1),
).toHaveText("2026-12-01");
await p
  .locator(".data-table tbody tr")
  .filter({ hasText: "아침의 그릇 컬렉션" })
  .getByRole("button")
  .click();
await p
  .getByRole("button", { name: "프로젝트 정보 수정", exact: true })
  .click();
await p
  .getByRole("textbox", { name: "프로젝트명(필수)", exact: true })
  .fill("수정일 확인 프로젝트");
await p.getByText("변경 사항 저장", { exact: true }).click();
await p.goto("http://127.0.0.1:5173/#184:15416");
await expect(
  p
    .locator(".data-table tbody tr")
    .filter({ hasText: "수정일 확인 프로젝트" })
    .locator("td")
    .nth(1),
).toHaveText("2026-12-09");
const originalDate = await p.evaluate(
  () =>
    JSON.parse(localStorage.getItem("ax-hf-workspace-v1")).entries.find(
      (e) => e.id === "ut-brand-1-project",
    ).created,
);
expect(originalDate).toBe("2026-12-01T00:00:00Z");
// Additional product title, inline required feedback and distinct document choices.
await p.goto("http://127.0.0.1:5173/#179:21632");
await p
  .locator(".collection-heading")
  .getByRole("button", { name: /제품 등록/ })
  .click();
await expect(
  p.getByRole("heading", { name: "제품 등록", exact: true }),
).toBeVisible();
await p.getByRole("button", { name: "다음", exact: true }).click();
await expect(p.locator(".field-error")).toHaveCount(4);
await expect(
  p.locator(".product-wizard [aria-invalid=true]").first(),
).toBeFocused();
await p.screenshot({ path: "/tmp/ax-functional/product-feedback.png" });
await p.goto("http://127.0.0.1:5173/#179:27912");
const descriptions = await p.locator(".native-choice>p").allTextContents();
expect(new Set(descriptions).size).toBe(4);
await p.goto("http://127.0.0.1:5173/#184:17134");
await expect(p.locator(".data-table")).toContainText("부분 입금");
await expect(p.locator(".data-table")).toContainText("남은 금액 32,000원");
await p.screenshot({ path: "/tmp/ax-functional/partial-payment.png" });
await p.goto("http://127.0.0.1:5173/#179:22044");
await expect(p.locator(".assistant-guide")).not.toHaveAttribute("open");
await p.locator(".assistant-guide summary").click();
await expect(p.locator(".assistant-guide")).toHaveAttribute("open", "");
await p.screenshot({ path: "/tmp/ax-functional/assistant-guide.png" });
if (errors.length) throw Error(errors.join("\n"));
await browser.close();
console.log(
  "PASS desktop real dates, cross-month weeks, month-filtered list, notifications/read/settings/brand isolation, sales, modification dates, form feedback, template differences, partial payments, AI disclosure",
);
