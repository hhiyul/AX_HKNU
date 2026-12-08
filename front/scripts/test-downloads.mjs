import { chromium } from "@playwright/test";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({
  viewport: { width: 1920, height: 1080 },
  acceptDownloads: true,
});
await page.goto("http://127.0.0.1:5173/?preview=1#179:35089");
for (const [label, ext] of [
  ["PDF 내려받기", "pdf"],
  ["Word 내려받기", "docx"],
  ["텍스트(.md) 내려받기", "md"],
]) {
  const wait = page.waitForEvent("download");
  await page.getByText(label, { exact: true }).click();
  const d = await wait;
  const path = "/tmp/ax-export-test." + ext;
  await d.saveAs(path);
  console.log(d.suggestedFilename(), fs.statSync(path).size);
  if (!d.suggestedFilename().endsWith("." + ext)) throw Error("Wrong format");
}
await browser.close();
