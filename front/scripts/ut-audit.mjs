import { chromium, expect } from "@playwright/test";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.setDefaultTimeout(10000);
const errors = [],
  checks = [],
  layout = [];
page.on("pageerror", (e) => errors.push(e.message));
const url = "http://127.0.0.1:5173/";
await page.goto(url);
const brands = ["온결 도자", "모란 실버", "소담 패브릭", "산책 가죽"];
const menus = [
  "홈",
  "프로젝트",
  "제품 관리",
  "문서 관리",
  "일정 관리",
  "정산 관리",
  "AI 어시",
];
const routes = [];
for (const brand of brands) {
  await page
    .getByRole("button", { name: brand + " 브랜드 선택", exact: true })
    .click();
  for (const name of menus) {
    await page.getByRole("button", { name, exact: true }).click();
    await page.waitForTimeout(180);
    checks.push({
      brand,
      menu: name,
      hash: new URL(page.url()).hash,
      text: await page.locator(".workspace").innerText(),
    });
    if (brand === brands[0])
      routes.push({ name, hash: new URL(page.url()).hash });
  }
  await page.getByRole("button", { name: "제품 관리", exact: true }).click();
  const text = await page.locator(".workspace").innerText();
  if (
    !text.includes(
      ["무광 머그", "꽃잎 은반지", "리넨 쿠션 커버", "카드 지갑"][
        brands.indexOf(brand)
      ],
    )
  )
    throw Error("Brand isolation failed " + brand);
}
for (const width of [1920, 1024, 768, 390]) {
  await page.setViewportSize({ width, height: width < 600 ? 844 : 1080 });
  for (const route of [
    ...routes,
    { name: "브랜드 정보", hash: "#179:21430" },
    { name: "브랜드 컬러", hash: "#1036:49144" },
    { name: "브랜드 설정", hash: "#299:23645" },
  ]) {
    await page.goto(url + route.hash);
    await page.waitForTimeout(280);
    const metrics = await page.evaluate(() => {
      const w = document.querySelector(".workspace");
      const outside = [
        ...document.querySelectorAll(
          ".workspace button,.workspace input,.workspace textarea",
        ),
      ]
        .filter((e) => {
          const r = e.getBoundingClientRect();
          return (
            r.width && r.height && (r.right > innerWidth + 2 || r.left < 0)
          );
        })
        .slice(0, 8)
        .map((e) => ({
          text: (
            e.textContent ||
            e.getAttribute("aria-label") ||
            e.tagName
          ).slice(0, 55),
          right: Math.round(e.getBoundingClientRect().right),
        }));
      return {
        scroll: w.scrollWidth,
        client: w.clientWidth,
        outside,
        missing: [...document.images]
          .filter((i) => i.complete && !i.naturalWidth)
          .map((i) => i.src),
      };
    });
    const file = `${width}-${route.name}.png`;
    await page.screenshot({ path: "public/ut/screens/" + file });
    layout.push({ width, route: route.name, ...metrics, file });
  }
}
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(url + "#1036:49144");
await page.getByLabel("컬러 코드", { exact: true }).fill("#12ab89");
await page.getByRole("button", { name: "컬러 적용", exact: true }).click();
await page.getByRole("button", { name: "블랙", exact: true }).click();
await page.getByRole("button", { name: "화이트", exact: true }).click();
await expect(
  page.getByText("대표 컬러는 최대 2개까지 선택할 수 있어요. (2/2)", {
    exact: true,
  }),
).toBeVisible();
await expect(
  page.getByText(
    "대표 컬러는 최대 2개까지 선택할 수 있어요. 기존 컬러를 해제해 주세요.",
    { exact: true },
  ),
).toBeVisible();
await page.reload();
await expect(
  page.getByRole("button", { name: "#12ab89 컬러 해제", exact: true }),
).toBeVisible();
fs.writeFileSync(
  "public/ut/results.json",
  JSON.stringify(
    {
      date: "2026-12-08",
      checks,
      layout,
      errors,
      color: "직접 적용·2개 제한·새로고침 유지 통과",
    },
    null,
    2,
  ),
);
console.log(
  JSON.stringify(
    {
      checks: checks.length,
      errors,
      issues: layout.filter(
        (x) => x.outside.length || x.missing.length || x.scroll > x.client + 1,
      ),
    },
    null,
    2,
  ),
);
await browser.close();
