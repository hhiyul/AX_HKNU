import fs from "node:fs";
import { chromium } from "@playwright/test";
const groups = JSON.parse(fs.readFileSync("/tmp/ax-asset-groups.json"));
const browser = await chromium.launch({ channel: "chrome", headless: true }),
  page = await browser.newPage();
await page.goto("http://127.0.0.1:5173");
let reused = 0;
const hashes = new Map();
const unknown = [];
for (const group of groups) {
  if (fs.existsSync(group.file) && fs.statSync(group.file).size) continue;
  const results = [];
  for (const path of group.candidates) {
    if (!hashes.has(path))
      hashes.set(
        path,
        await page.evaluate(
          async (src) => {
            const im = new Image();
            im.src = src;
            await im.decode();
            const c = document.createElement("canvas");
            c.width = im.naturalWidth;
            c.height = im.naturalHeight;
            const x = c.getContext("2d");
            x.drawImage(im, 0, 0);
            return c.toDataURL();
          },
          "/" + path.replace("public/", ""),
        ),
      );
    results.push(hashes.get(path));
  }
  if (new Set(results).size === 1 && results.length) {
    fs.copyFileSync(group.candidates[0], group.file);
    reused++;
  } else
    unknown.push({
      file: group.file,
      candidates: group.candidates.length,
      visuals: new Set(results).size,
      key: group.key,
    });
}
await browser.close();
console.log({ reused, unknown });
