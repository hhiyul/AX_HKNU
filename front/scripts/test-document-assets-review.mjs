import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(10000);
await p.goto("http://127.0.0.1:5173/#179:28124");
await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  const doc = s.entries.find(
      (e) =>
        e.brandId === "ut-brand-2" &&
        e.kind === "document" &&
        e.fields.양식 === "펀딩 상세페이지",
    ),
    products = s.entries
      .filter((e) => e.brandId === doc.brandId && e.kind === "product")
      .slice(0, 2);
  products.forEach((e, i) => {
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = 240;
    const c = canvas.getContext("2d");
    c.fillStyle = i ? "#6c91b4" : "#bf6e81";
    c.fillRect(0, 0, 320, 240);
    c.fillStyle = "#fff";
    c.fillRect(60, 50, 120, 80);
    e.fields.image = canvas.toDataURL();
  });
  doc.fields.productIds = products.map((e) => e.id).join(",");
  s.activeBrandId = doc.brandId;
  s.selected = { document: doc.id, product: products[0].id };
  s.drafts[`${doc.brandId}:document:${doc.id}`] = { ...doc.fields };
  localStorage.setItem("ax-hf-workspace-v1", JSON.stringify(s));
});
await p.reload();
fs.mkdirSync("/tmp/ax-document-assets", { recursive: true });
await expect(p.locator(".document-image-grid img")).toHaveCount(2);
const originals = await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  return s.entries
    .filter((e) => e.kind === "product" && e.brandId === s.activeBrandId)
    .slice(0, 2)
    .map((e) => e.fields.image);
});
await p.getByText("구성·제품 변경", { exact: true }).click();
const picker = p.getByRole("dialog", { name: "문서에 사용할 제품 선택" });
await expect(picker).toBeVisible();
await expect(picker).not.toContainText("칠보 미니 목걸이");
await expect(picker.getByRole("checkbox")).toHaveCount(10);
await picker
  .getByRole("button", { name: "선택한 제품 적용", exact: true })
  .click();
await expect(p).toHaveURL(/#179:28124$/);
await p.getByRole("button", { name: "선택 이미지 편집", exact: true }).click();
await expect(p.getByAltText("편집 중인 이미지")).toHaveAttribute(
  "src",
  originals[0],
);
await p
  .getByRole("button", { name: "오른쪽으로 90° 회전", exact: true })
  .click();
await p.getByRole("button", { name: "문서에 적용", exact: true }).click();
await expect(p).toHaveURL(/#179:28124$/);
await p.reload();
const edited = await p
  .locator(".document-image-grid img")
  .first()
  .getAttribute("src");
expect(edited).not.toBe(originals[0]);
const productOriginal = await p.evaluate(() => {
  const s = JSON.parse(localStorage.getItem("ax-hf-workspace-v1"));
  return s.entries.filter(
    (e) => e.kind === "product" && e.brandId === s.activeBrandId,
  )[0].fields.image;
});
expect(productOriginal).toBe(originals[0]);
await p.screenshot({ path: "/tmp/ax-document-assets/gallery.png" });
await p.getByText("검토하기", { exact: true }).click();
const review = p.getByRole("dialog", { name: "문서 검토", exact: true });
await expect(review.locator(".document-review-checks > div")).toHaveCount(8);
await expect(review).not.toContainText("칠보 팔찌");
await expect(review).not.toContainText("판매가가 변경되었어요");
await p.screenshot({ path: "/tmp/ax-document-assets/review.png" });
await review
  .getByRole("button", { name: "문서로 돌아가기", exact: true })
  .click();
await expect(p).toHaveURL(/#179:28124$/);
await b.close();
console.log(
  "PASS actual brand product picker, selected image → edit → apply → original document, image persistence and product-original protection, data-based review",
);
