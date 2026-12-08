import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
fs.mkdirSync("/tmp/ax-settings", { recursive: true });
await p.goto("http://127.0.0.1:5173/#179:27446");
await p.locator(".rail .profile").hover();
await p
  .getByRole("dialog", { name: "프로필", exact: true })
  .getByRole("button", { name: "설정", exact: true })
  .click();
const dialog = p.getByRole("dialog", { name: "설정", exact: true });
await expect(dialog).toBeVisible();
await expect(p.locator(".service-view .collection-heading h1")).toHaveText(
  "문서 관리",
);
await expect(dialog.locator(".settings-nav button")).toHaveText([
  "일반",
  "브랜드",
  "데이터 관리",
  "보안",
  "계정",
]);
let box = await dialog.boundingBox();
if (box.width !== 960 || box.height !== 652)
  throw Error("Settings geometry " + JSON.stringify(box));
await p.screenshot({ path: "/tmp/ax-settings/account.png" });
await dialog.getByRole("button", { name: "수정", exact: true }).click();
await dialog.getByLabel("이름", { exact: true }).fill("설정 검증 작가");
await dialog.getByRole("button", { name: "취소", exact: true }).click();
await expect(dialog.getByText("설정 검증 작가", { exact: true })).toHaveCount(
  0,
);
await dialog.getByRole("button", { name: "수정", exact: true }).click();
await dialog.getByLabel("이름", { exact: true }).fill("설정 검증 작가");
await dialog.getByRole("button", { name: "프로필 저장", exact: true }).click();
await expect(dialog.locator(".settings-profile strong")).toHaveText(
  "설정 검증 작가",
);
await p.screenshot({ path: "/tmp/ax-settings/saved.png" });
await dialog.getByRole("button", { name: "이미지 변경", exact: true }).click();
const picker = p.getByRole("dialog", { name: "프로필 이미지", exact: true });
await expect(picker).toBeVisible();
await expect(picker.locator(".settings-avatar-grid button")).toHaveCount(11);
await p.screenshot({ path: "/tmp/ax-settings/avatars.png" });
await picker
  .getByRole("button", { name: "프로필 이미지 3", exact: true })
  .click();
const src = await dialog.locator(".account-avatar").getAttribute("src");
await expect(p.locator(".rail .profile img")).toHaveAttribute("src", src);
for (const [name, id] of [
  ["일반", "general"],
  ["브랜드", "brand"],
  ["데이터 관리", "data"],
  ["보안", "security"],
]) {
  await dialog
    .getByRole("navigation", { name: "설정 메뉴" })
    .getByRole("button", { name, exact: true })
    .click();
  await expect(dialog.locator(".settings-main>header h2")).toHaveText(name);
  expect((await dialog.boundingBox()).height).toBe(652);
  const scroll = dialog.locator(".settings-scroll");
  await scroll.evaluate((e) => {
    e.scrollTop = e.scrollHeight;
  });
  expect((await dialog.boundingBox()).height).toBe(652);

  await p.screenshot({ path: `/tmp/ax-settings/${id}.png` });
}
await dialog.getByRole("button", { name: "재설정", exact: true }).click();
await dialog
  .getByLabel("새 비밀번호", { exact: true })
  .fill("settings-test-123");
await dialog.getByLabel("새 비밀번호 확인", { exact: true }).fill("wrong");
await dialog
  .getByRole("button", { name: "비밀번호 변경", exact: true })
  .click();
await expect(dialog.getByRole("alert")).toHaveText(
  "비밀번호가 일치하지 않아요.",
);
await dialog
  .getByLabel("새 비밀번호 확인", { exact: true })
  .fill("settings-test-123");
await dialog
  .getByRole("button", { name: "비밀번호 변경", exact: true })
  .click();
await expect(dialog.locator(".settings-password")).toHaveCount(0);
await dialog.getByRole("button", { name: "설정 닫기", exact: true }).click();
await expect(p).toHaveURL(/#179:27446$/);
await p.goto("http://127.0.0.1:5173/#184:15416");
await p.locator(".rail .profile").hover();
await p
  .getByRole("dialog", { name: "프로필", exact: true })
  .getByRole("button", { name: "설정", exact: true })
  .click();
await dialog
  .getByRole("navigation")
  .getByRole("button", { name: "일반", exact: true })
  .click();
const toggle = dialog
  .getByRole("button", { name: "켜짐", exact: true })
  .first();
await toggle.click();
await expect(
  dialog.getByRole("button", { name: "꺼짐", exact: true }),
).toHaveCount(1);
await p.reload();
await expect(
  dialog.getByRole("button", { name: "꺼짐", exact: true }),
).toHaveCount(1);
await p.keyboard.press("Escape");
await expect(p).toHaveURL(/#184:15416$/);

// Search state and nested-dialog Escape must survive the settings flow.
await p.goto("http://127.0.0.1:5173/#184:15416");
await p.getByRole("searchbox", { name: "프로젝트 검색" }).fill("검증 검색");
await p.locator(".rail .profile").hover();
await p
  .getByRole("dialog", { name: "프로필", exact: true })
  .getByRole("button", { name: "설정", exact: true })
  .click();
await dialog.getByRole("button", { name: "이미지 변경", exact: true }).click();
await p.keyboard.press("Escape");
await expect(picker).toHaveCount(0);
await expect(dialog).toBeVisible();
await dialog.getByRole("button", { name: "설정 닫기", exact: true }).click();
await expect(p.getByRole("searchbox", { name: "프로젝트 검색" })).toHaveValue(
  "검증 검색",
);
await p
  .locator(".rail")
  .getByRole("button", { name: "프로필", exact: true })
  .click();
await expect(
  p.getByRole("dialog", { name: "프로필", exact: true }),
).toBeVisible();
await p
  .getByRole("dialog", { name: "프로필", exact: true })
  .getByRole("button", { name: "설정", exact: true })
  .click();
await expect(dialog).toBeVisible();
await expect(dialog.locator(".settings-profile strong")).toHaveText(
  "설정 검증 작가",
);
await p.screenshot({ path: "/tmp/ax-settings/final.png" });
for (const img of await dialog.locator("img").all()) {
  if (!(await img.evaluate((e) => e.complete && e.naturalWidth > 0)))
    throw Error("Missing settings asset");
}
if (errors.length) throw Error(errors.join("\n"));
await browser.close();
console.log(
  "PASS desktop settings geometry, original menu order, contextual background, edit/cancel/save, avatars, all tabs, password validation, notification persistence, close return",
);
