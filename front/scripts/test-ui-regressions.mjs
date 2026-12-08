import { chromium, expect } from "@playwright/test";
const b = await chromium.launch({ channel: "chrome", headless: true });
const p = await b.newPage({ viewport: { width: 1440, height: 1080 } });
p.setDefaultTimeout(10000);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
await p.goto("http://127.0.0.1:5173/?audit=1");
async function reset(screen) {
  await p.evaluate(
    (screen) =>
      window.dispatchEvent(
        new CustomEvent("ax:reset-service", { detail: { screen } }),
      ),
    screen,
  );
  await p.evaluate(
    () =>
      new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
  );
  await p
    .locator(".loading")
    .waitFor({ state: "hidden" })
    .catch(() => {});
}
await reset("299:23645");
const dialog = p.getByRole("dialog", { name: "브랜드 설정" });
await expect(dialog).toBeVisible();
for (let i = 0; i < 35; i++) {
  await p.keyboard.press(i % 4 === 0 ? "Shift+Tab" : "Tab");
  if (!(await dialog.evaluate((e) => e.contains(document.activeElement))))
    throw Error("Settings focus escaped");
}
await dialog.locator('[data-name="Close"]').click();
await expect(p).toHaveURL(/#184:15300$/);
await reset("184:15650");
await p.getByLabel("새 비밀번호(필수)", { exact: true }).fill("test-pass-123");
await p.getByLabel("비밀번호 확인(필수)", { exact: true }).fill("different");
await p.getByRole("button", { name: "비밀번호 변경", exact: true }).click();
await expect(
  p.getByText("비밀번호가 일치하지 않아요.", { exact: true }),
).toBeVisible();
await p.getByLabel("비밀번호 확인(필수)", { exact: true }).fill("test-pass-123");
await p.getByRole("button", { name: "비밀번호 변경", exact: true }).click();
await expect(
  p.getByText("비밀번호를 변경했어요.", { exact: true }),
).toBeVisible();
await p.getByRole("button", { name: "로그인하기", exact: true }).click();
await p.getByLabel("이메일", { exact: true }).fill("ut@example.com");
await p.getByLabel("비밀번호", { exact: true }).fill("wrong-pass-123");
await p.getByRole("button", { name: "로그인", exact: true }).click();
await expect(
  p.getByText("이메일 또는 비밀번호를 확인해주세요.", { exact: true }),
).toBeVisible();
await p.getByLabel("비밀번호", { exact: true }).fill("test-pass-123");
await p.getByRole("button", { name: "다시 로그인", exact: true }).click();
await expect(p).toHaveURL(/#184:15300$/);
await reset("184:15681");
await p.getByRole("button", { name: "주간", exact: true }).click();
await p.getByRole("button", { name: "다음 주", exact: true }).click();
await expect(
  p.locator(".schedule-detail h2").filter({ hasText: "12월 15일" }),
).toBeVisible();
await p.reload();
await expect(
  p.locator(".schedule-detail h2").filter({ hasText: "12월 15일" }),
).toBeVisible();
await reset("179:28124");
await expect(p.locator('[data-name="Document column"]')).toBeVisible();
await expect(p.locator('[data-name="Right AI panel"]')).toBeVisible();
await p.setViewportSize({ width: 390, height: 844 });
await reset("179:28588");
await expect(p.locator(".overlay-design")).toBeVisible();
await expect(p.locator('[data-name^="Origin screen"]')).toHaveCount(0);
await p.screenshot({ path: "/tmp/ax-compare-mobile.png" });
await p.locator('[data-name="Action / 취소"]').click();
if (errors.length) throw Error(errors.join("\n"));
await b.close();
console.log(
  "PASS focus trap, close return, new password validation/save, document panel and mobile overlay",
);
