import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(10000);
await p.goto("http://127.0.0.1:5173/#179:28343");
const original = "온결 도자의 겨울 그릇 제작과 주문 안내를 준비합니다.",
  proposal =
    "온결 도자는 매일 쓰기 편한 그릇을 만듭니다. 이번 겨울에는 머그와 볼의 규격을 확인하고 예약 주문과 발송 일정을 차례로 안내합니다.";
await p.evaluate(
  ({ original, proposal }) => {
    const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
    const doc = s.entries.find(
      (e) =>
        e.brandId === "ut-brand-1" &&
        e.kind === "document" &&
        e.fields.양식 === "프로젝트 사업계획서",
    );
    s.activeBrandId = doc.brandId;
    s.selected = { document: doc.id };
    s.drafts[`${doc.brandId}:document:${doc.id}`] = {
      ...doc.fields,
      사업개요: original,
      "AI 수정안": proposal,
    };
    localStorage.setItem("ax-hf-workspace-v1", JSON.stringify(s));
  },
  { original, proposal },
);
await p.reload();
const input = p.getByRole("textbox", { name: "AI 수정 요청", exact: true });
await expect(input).toBeVisible();
await input.fill("첫 문장을 간결하게 정리해줘.");
await expect(input).toHaveValue("첫 문장을 간결하게 정리해줘.");
fs.mkdirSync("/tmp/ax-document-comparison", { recursive: true });
await p.screenshot({ path: "/tmp/ax-document-comparison/editor.png" });
const compare = p.getByText("수정안 비교", { exact: true });
await compare.click();
await expect(p).toHaveURL(/#179:28588$/);
const dialog = p.getByRole("dialog", {
  name: "기존 글과 수정안을 비교하세요.",
});
await expect(dialog).toContainText(original);
await expect(dialog).toContainText(proposal);
await expect(
  dialog.getByRole("heading", { name: "AI 수정안", exact: true }),
).toHaveCSS("white-space", "nowrap");
for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
  [1280, 900],
]) {
  await p.setViewportSize({ width, height });
  const r = await dialog.boundingBox();
  if (
    r.x < 0 ||
    r.y < 0 ||
    r.x + r.width > width ||
    r.y + r.height > height ||
    Math.abs(r.y + r.height / 2 - height / 2) > 2
  )
    throw Error("Bad modal geometry " + JSON.stringify(r));
  await p.screenshot({
    path: `/tmp/ax-document-comparison/compare-${width}.png`,
  });
}
await dialog.getByRole("button", { name: "취소", exact: true }).click();
await expect(p).toHaveURL(/#179:28343$/);
await expect(
  p.getByRole("textbox", { name: "사업 개요(필수)", exact: true }),
).toHaveValue(original);
await compare.click();
await dialog
  .getByRole("button", { name: "확인하고 반영", exact: true })
  .click();
await expect(dialog).toHaveCount(0);
await expect(p).toHaveURL(/#179:28343$/);
await expect(
  p.getByRole("textbox", { name: "사업 개요(필수)", exact: true }),
).toHaveValue(proposal);
await p.reload();
await expect(
  p.getByRole("textbox", { name: "사업 개요(필수)", exact: true }),
).toHaveValue(proposal);
const saved = await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  return s.entries.find((e) => e.id === s.selected.document);
});
expect(saved.fields.사업개요).toBe(proposal);
expect(saved.fields.aiApplied).toBe("true");
expect(saved.fields.reviewStatus).toBe("검토 완료");
await b.close();
console.log(
  "PASS actual before/after content, centered comparison layout, functional composer, cancel, apply → original editor, persistence",
);
