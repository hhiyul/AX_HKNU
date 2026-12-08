import fs from "node:fs";
import crypto from "node:crypto";
const maps = new Map(),
  uses = [];
function walk(n, anc = []) {
  if (typeof n !== "object" || !n) return;
  const p = n.props || {},
    trail = [
      ...anc,
      {
        name: p["data-name"] || "",
        id: (p["data-node-id"] || "").split(";").at(-1),
        className: p.className || "",
      },
    ];
  const source =
    n.tag === "img"
      ? p.src
      : String(p.style?.maskImage || "").match(/\/assets\/[^"')]+/)?.[0];
  if (String(source).startsWith("/assets/")) {
    const names = trail
      .filter((x) => x.name)
      .slice(-2)
      .map((x) =>
        x.name.replace(/Brand \/ .*/, "Brand").replace(/NAV \/ /, "NAV:"),
      );
    const ids = trail
      .filter((x) => x.id)
      .slice(-1)
      .map((x) => x.id);
    const key = JSON.stringify([names, ids, p.className]);
    const file = "public" + source;
    uses.push({ key, file });
    if (fs.existsSync(file) && fs.statSync(file).size) {
      const hash = crypto
        .createHash("sha256")
        .update(fs.readFileSync(file))
        .digest("hex");
      if (!maps.has(key)) maps.set(key, new Map());
      maps.get(key).set(hash, file);
    }
  }
  for (const c of p.children || []) walk(c, trail);
}
for (const f of fs
  .readdirSync("public/screens")
  .filter((x) => x !== "catalog.json"))
  walk(JSON.parse(fs.readFileSync("public/screens/" + f)));
let reused = 0;
for (const { key, file } of uses) {
  if (fs.existsSync(file) && fs.statSync(file).size) continue;
  const matches = maps.get(key);
  if (matches?.size === 1) {
    fs.copyFileSync([...matches.values()][0], file);
    reused++;
  }
}
const assets = JSON.parse(fs.readFileSync("design-context/assets.json"));
const missing = Object.keys(assets).filter(
  (n) =>
    !fs.existsSync("public/assets/" + n) ||
    !fs.statSync("public/assets/" + n).size,
);
fs.writeFileSync("/tmp/ax-asset-missing.json", JSON.stringify(missing));
fs.writeFileSync(
  "/tmp/ax-asset-groups.json",
  JSON.stringify(
    uses
      .filter((x) => missing.includes(x.file.split("/").pop()))
      .map((x) => ({
        ...x,
        candidates: [...(maps.get(x.key)?.values() || [])],
      })),
  ),
);
console.log({ reused, missing: missing.length });
