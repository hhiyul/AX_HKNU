import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(10000);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
fs.mkdirSync("/tmp/ax-reference", { recursive: true });
await p.goto("http://127.0.0.1:5173/#179:22044");
await expect(
  p.getByText("제품으로 무엇을 준비할까요?", { exact: true }),
).toBeVisible();
await expect(p.locator(".assistant-start-cards>button")).toHaveCount(3);
await expect(p.locator(".assistant-context")).toBeVisible();
await p.screenshot({ path: "/tmp/ax-reference/ai-start.png" });
const initial = await p.evaluate(() =>
  JSON.parse(localStorage.getItem("ax-hf-workspace-v1")),
);
const before = initial.entries.filter((e) => e.kind === "schedule").length;
await p
  .getByRole("textbox", { name: "AI 메시지", exact: true })
  .fill("확인할 내용을 두 가지 할 일로 정리해줘.");
await p.getByRole("button", { name: "보내기", exact: true }).click();
await expect(
  p.getByText("AI가 제안한 할 일·날짜", { exact: true }),
).toBeVisible();
const afterSuggest = await p.evaluate(
  () =>
    JSON.parse(localStorage.getItem("ax-hf-workspace-v1")).entries.filter(
      (e) => e.kind === "schedule",
    ).length,
);
if (afterSuggest !== before) throw Error("Suggestions auto-registered");
await p.screenshot({ path: "/tmp/ax-reference/ai-proposals.png" });
await p
  .getByRole("button", { name: "내용·날짜 확인하기", exact: true })
  .click();
const dialog = p.getByRole("dialog", { name: "AI가 제안한 할 일 확인" });
await dialog
  .getByLabel("할 일 내용", { exact: true })
  .nth(0)
  .fill("공방 제작 수량 확인");
await dialog.getByLabel("날짜", { exact: true }).nth(0).fill("2026-12-18");
await dialog.getByRole("checkbox").nth(1).uncheck();
await dialog
  .getByRole("button", { name: "선택한 할 일 등록", exact: true })
  .click();
const saved = await p.evaluate(() =>
  JSON.parse(localStorage.getItem("ax-hf-workspace-v1")),
);
const tasks = saved.entries.filter((e) => e.kind === "schedule");
if (
  tasks.length !== before + 1 ||
  !tasks.some(
    (e) => e.name === "공방 제작 수량 확인" && e.fields.날짜 === "2026-12-18",
  )
)
  throw Error("Selected task not saved");
await p.reload();
await expect(
  p.getByRole("button", { name: "등록된 할 일 보기", exact: true }),
).toBeVisible();
await p.getByRole("button", { name: "등록된 할 일 보기", exact: true }).click();
await expect(
  p
    .locator(".schedule-detail-card")
    .getByText("공방 제작 수량 확인", { exact: true }),
).toBeVisible();
await expect(
  p.getByRole("heading", { name: "2026년 12월 18일 금요일", exact: true }),
).toBeVisible();
await p.screenshot({ path: "/tmp/ax-reference/calendar.png" });
await p
  .getByRole("button", { name: "이 날짜에 할 일 추가", exact: false })
  .click();
await expect(
  p.getByRole("dialog").getByLabel("날짜", { exact: true }),
).toHaveValue("2026-12-18");
await p
  .getByRole("dialog")
  .getByRole("button", { name: "닫기", exact: true })
  .click();
await p.setViewportSize({ width: 390, height: 844 });
await p.goto("http://127.0.0.1:5173/#179:22044");
await p.getByRole("button", { name: "참고 정보", exact: true }).click();
await expect(
  p.getByRole("dialog", { name: "참고 정보", exact: true }),
).toBeVisible();
await p
  .getByRole("dialog")
  .getByRole("button", { name: "닫기", exact: true })
  .click();
await p.screenshot({ path: "/tmp/ax-reference/mobile-ai.png" });
if (errors.length) throw Error(errors.join("\n"));
await b.close();
console.log(
  "PASS reference AI layout, suggestions → edit/select → register → calendar, reload persistence, mobile context",
);
