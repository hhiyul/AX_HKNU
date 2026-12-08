import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(10000);
await p.goto("http://127.0.0.1:5173/#179:28343");
await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  const doc = s.entries.find(
    (e) =>
      e.brandId === "ut-brand-2" &&
      e.kind === "document" &&
      e.fields.양식 === "프로젝트 사업계획서",
  );
  s.activeBrandId = doc.brandId;
  s.selected = { document: doc.id };
  doc.status = "작성 중";
  Object.keys(doc.fields)
    .filter((k) => k.startsWith("section:"))
    .forEach((k) => delete doc.fields[k]);
  s.drafts[`${doc.brandId}:document:${doc.id}`] = { ...doc.fields };
  localStorage.setItem("ax-hf-workspace-v1", JSON.stringify(s));
});
await p.reload();
await expect(p.locator(".document-identity h1")).toHaveText(
  "봄의 조각 출시 실행 계획",
);
await expect(p.locator(".document-identity h1 svg")).toHaveCount(1);
await expect(p.locator(".document-save-state")).toContainText(
  "저장한 항목 0/8",
);
await expect(
  p.locator('[data-name="Title and actions"] .document-icon-action svg'),
).toHaveCount(3);
await p
  .getByRole("textbox", { name: "사업 개요(필수)", exact: true })
  .fill("모란 실버의 봄 컬렉션을 예약 주문으로 선보입니다.");
await expect(p.locator(".document-save-state")).toContainText(
  "저장 전 변경 있음",
);
await p.getByText("항목 저장", { exact: true }).click();
await expect(p.locator(".document-save-state")).toContainText(
  "저장한 항목 1/8",
);
await p
  .locator('[data-name="Fixed document outline"]')
  .getByText("2. 고객", { exact: true })
  .click();
await expect(
  p.locator('[data-name="Fixed document outline"] [aria-current="step"]'),
).toContainText("2. 고객");
await p
  .locator('[data-name="Fixed document outline"]')
  .getByText("1. 사업 요약", { exact: true })
  .click();
await expect(
  p.getByRole("textbox", { name: "사업 개요(필수)", exact: true }),
).toHaveValue("모란 실버의 봄 컬렉션을 예약 주문으로 선보입니다.");
const composer = p.getByRole("textbox", { name: "AI 수정 요청", exact: true });
await composer.fill("소개 문장을 간결하게 정리해줘.");
await p.getByRole("button", { name: "보내기", exact: true }).click();
const proposal = await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  return s.drafts[`${s.activeBrandId}:document:${s.selected.document}`][
    "AI 수정안"
  ];
});
expect(proposal.length).toBeGreaterThan(0);
fs.mkdirSync("/tmp/ax-document-polish", { recursive: true });
for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
  [1280, 900],
]) {
  await p.setViewportSize({ width, height });
  await p.screenshot({ path: `/tmp/ax-document-polish/${width}.png` });
  const box = await composer.boundingBox();
  if (box.width < 230 || box.y < 0 || box.y + box.height > height)
    throw Error("Composer clipped");
  if (
    await p
      .locator(".workspace")
      .evaluate((e) => e.scrollWidth > e.clientWidth + 1)
  )
    throw Error("Horizontal overflow");
  await expect(p.locator(".document-identity h1")).toHaveCSS(
    "font-size",
    "20px",
  );
}
await b.close();
console.log(
  "PASS real document title and saved progress, Lucide action icons, chapter navigation, preserved inputs and functional unclipped AI composer",
);
