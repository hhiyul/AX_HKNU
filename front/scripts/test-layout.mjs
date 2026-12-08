import { chromium, expect } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto("http://127.0.0.1:5173");
await page.getByText("브랜드 등록하기", { exact: true }).click();
await page.getByRole("textbox", { name: "브랜드명(필수)" }).fill("우사기공방");
await page
  .getByRole("textbox", { name: "작가명", exact: true })
  .fill("우사기두두두");
const choices = page.locator('[data-name="Categories"] .native-choice');
await expect(choices).toHaveCount(4);
for (let i = 0; i < 4; i++) {
  await page.mouse.move(0, 0);
  await page.waitForTimeout(180);
  const before = await choices.evaluateAll((es) =>
    es.map((e) => getComputedStyle(e).backgroundColor),
  );
  await choices.nth(i).hover();
  await page.waitForTimeout(180);
  const after = await choices.evaluateAll((es) =>
    es.map((e) => getComputedStyle(e).backgroundColor),
  );
  if (
    before[i] === after[i] ||
    after.some((v, j) => j !== i && v !== before[j])
  )
    throw Error("Hover must change exactly one choice");
}
await page.getByText("장신구", { exact: true }).click();
for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
  [1280, 720],
]) {
  await page.setViewportSize({ width, height });
  await page.waitForTimeout(100);
  const footer = page.locator('[data-name="Pinned footer"]');
  const first = await footer.boundingBox();
  await page
    .locator('[data-name="Step content"]')
    .evaluate((e) => (e.scrollTop = e.scrollHeight));
  const last = await footer.boundingBox();
  if (
    Math.abs(last.y + last.height - height) > 1 ||
    Math.abs(first.y - last.y) > 1 ||
    last.x + last.width > width + 1
  )
    throw Error("Footer not pinned within viewport");
  const overflow = await page.evaluate(() =>
    [
      document.documentElement,
      ...document.querySelectorAll(
        '.workspace,[data-name="Step content"], [data-name="Pinned footer"]',
      ),
    ]
      .map((e) => ({
        name: e.className,
        scroll: e.scrollWidth,
        client: e.clientWidth,
      }))
      .filter((e) => e.scroll > e.client + 1),
  );
  if (overflow.length) throw Error(JSON.stringify(overflow));
}
await page.setViewportSize({ width: 1920, height: 1080 });
for (let i = 0; i < 3; i++)
  await page.getByText("다음", { exact: true }).click();
await page.getByText("입력 내용 확인", { exact: true }).click();
const edits = page.locator('[data-name="Edit button"]');
await expect(edits).toHaveCount(6);
for (const edit of await edits.all()) await expect(edit).toHaveText("수정");
await expect(
  page.getByText("우사기공방 · 장신구", { exact: true }),
).toBeVisible();
await page.screenshot({ path: "/tmp/ax-hf-layout-fixed.png" });
await browser.close();
console.log(
  "PASS: fixed footer, no horizontal scroll at 1920/1440/1280, individual hover, six edit labels",
);
