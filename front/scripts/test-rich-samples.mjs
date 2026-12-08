import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(12000);
await p.clock.setFixedTime(new Date("2026-12-09T03:00:00Z"));
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
fs.mkdirSync("/tmp/ax-rich-samples", { recursive: true });
await p.goto("http://127.0.0.1:5173/#brand-home");
for (const [name, count] of [
  ["온결 도자", 4],
  ["모란 실버", 6],
  ["소담 패브릭", 5],
  ["산책 가죽", 8],
]) {
  await p
    .getByRole("button", { name: `${name} 브랜드 선택`, exact: true })
    .click();
  await expect(p.locator(".overview-project-name")).toHaveCount(count);
  await expect
    .poll(() => p.locator(".workspace").evaluate((e) => e.scrollTop))
    .toBe(0);
  await expect(p.locator(".overview-status h1")).not.toHaveText(name);
  await expect(p.locator(".overview-breadcrumb")).toHaveCount(0);
  const state = await p.evaluate(() =>
      JSON.parse(localStorage.getItem("ax-hf-workspace-v1")),
    ),
    own = state.entries.filter((e) => e.brandId === state.activeBrandId);
  await expect(
    p.locator(".overview-attention-counts button").nth(1).locator("strong"),
  ).toHaveText(
    String(
      own.filter(
        (e) =>
          e.kind === "schedule" &&
          e.fields.날짜 === "2026-12-09" &&
          e.status !== "완료",
      ).length,
    ),
  );
  await p.screenshot({
    path: `/tmp/ax-rich-samples/${state.activeBrandId}-home.png`,
  });
  await p.getByRole("button", { name: "문서 관리", exact: true }).click();
  await expect(p.locator(".data-table tbody tr")).toHaveCount(
    own.filter((e) => e.kind === "document").length,
  );
  const plan = own.find(
    (e) => e.kind === "document" && e.fields.양식 === "프로젝트 사업계획서",
  );
  await p
    .locator(".data-table tbody tr")
    .filter({ hasText: plan.name })
    .getByRole("button", { name: "문서 정보", exact: true })
    .click();
  await expect(p).toHaveURL(/#179:28343$/);
  await expect(
    p.getByRole("textbox", { name: "사업 개요(필수)", exact: true }),
  ).toHaveValue(plan.fields.사업개요);
  await p.getByRole("button", { name: "일정 관리", exact: true }).click();
  await p.getByLabel("연도·월 이동").fill("2026-12");
  await p.getByRole("button", { name: "오늘", exact: true }).click();
  await expect(p.locator(".schedule-detail")).toContainText(
    "이번 주 주문·배송 문의 확인",
  );
  await p.screenshot({
    path: `/tmp/ax-rich-samples/${state.activeBrandId}-calendar.png`,
  });
  await p.getByRole("button", { name: "목록", exact: true }).click();
  const monthCount = own.filter(
    (e) => e.kind === "schedule" && e.fields.날짜.startsWith("2026-12"),
  ).length;
  await expect(p.locator(".schedule-list-item")).toHaveCount(monthCount);
  await p.reload();
  await expect(p.locator(".schedule-list-item")).toHaveCount(monthCount);
  console.log(
    name,
    Object.fromEntries(
      ["project", "product", "document", "schedule"].map((kind) => [
        kind,
        own.filter((e) => e.kind === kind).length,
      ]),
    ),
  );
}
await p.setViewportSize({ width: 1280, height: 900 });
await p.getByRole("button", { name: "브랜드 홈", exact: true }).click();
await p.screenshot({ path: "/tmp/ax-rich-samples/dense-home-1280.png" });
if (
  await p
    .locator(".workspace")
    .evaluate((e) => e.scrollWidth > e.clientWidth + 1)
)
  throw Error("Overflow");
if (errors.length) throw Error(errors.join("\n"));
await b.close();
console.log(
  "PASS four brands, live headline/counts, populated documents and correct editors, dense calendars/lists, reload persistence",
);
