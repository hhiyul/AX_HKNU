import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";
const dir = "design-context";
fs.mkdirSync("designs", { recursive: true });
const screens = JSON.parse(fs.readFileSync(`${dir}/screens.json`, "utf8"));
const assets = new Map(
    fs.existsSync("design-context/assets.json")
      ? Object.entries(
          JSON.parse(fs.readFileSync("design-context/assets.json")),
        )
      : [],
  ),
  classes = new Set(),
  failures = [];
fs.mkdirSync("public/screens", { recursive: true });
const treeElement = (tag, props, ...children) => {
  const p = {
    ...props,
    children: children
      .flat(Infinity)
      .filter(
        (v) => v !== null && v !== undefined && v !== false && v !== true,
      ),
  };
  if (typeof tag === "function") return tag(p);
  if (p.className)
    for (const c of p.className.split(/\s+(?![^\[]*\])/)) classes.add(c);
  delete p["data-annotations"];
  const out = { tag, props: p };
  return out;
};
for (const screen of screens) {
  const f = `${dir}/${screen.id.replace(":", "-")}.json`;
  if (!fs.existsSync(f)) continue;
  const contents = JSON.parse(fs.readFileSync(f));
  const editable = `designs/${screen.id.replace(":", "-")}.tsx`;
  let code = fs.existsSync(editable)
    ? fs.readFileSync(editable, "utf8")
    : contents.map((x) => x.text).find((x) => x.includes("export default"));
  if (!code) {
    const child = { "454:26177": "454-26179", "545:43199": "1156-74202" }[
      screen.id
    ];
    if (child && fs.existsSync(`${dir}/${child}.json`))
      code = JSON.parse(fs.readFileSync(`${dir}/${child}.json`))
        .map((x) => x.text)
        .find((x) => x.includes("export default"));
    if (!code) {
      failures.push(screen.id);
      continue;
    }
  }
  code = code.replace(
    /https:\/\/www\.figma\.com\/api\/mcp\/asset\/[\w.-]+/g,
    (url) => {
      const name = url.split("/").pop();
      assets.set(name, url);
      return `/assets/${name}`;
    },
  );
  if (!fs.existsSync(editable)) fs.writeFileSync(editable, code);
  try {
    const js = ts.transpileModule(code, {
      compilerOptions: {
        jsx: ts.JsxEmit.React,
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText;
    const context = {
      exports: {},
      React: { createElement: treeElement, Fragment: "fragment" },
    };
    vm.runInNewContext(js, context, { timeout: 5000 });
    let tree = context.exports.default();
    if (screen.id === "454:26177" || screen.id === "545:43199") {
      const host = JSON.parse(
        fs.readFileSync(
          "public/screens/" +
            (screen.id === "454:26177" ? "184-15681" : "468-33800") +
            ".json",
        ),
      );
      tree = {
        tag: "div",
        props: {
          className: "relative size-full",
          children: [
            host,
            {
              tag: "div",
              props: {
                style: {
                  position: "absolute",
                  inset: 0,
                  background: "#0005",
                  display: "grid",
                  placeItems: "center",
                },
                children: [tree],
              },
            },
          ],
        },
      };
    }
    fs.writeFileSync(
      `public/screens/${screen.id.replace(":", "-")}.json`,
      JSON.stringify(tree),
    );
  } catch (e) {
    failures.push({ id: screen.id, error: e.message });
  }
}
const size = (v) =>
  ({
    0: "0px",
    px: "1px",
    full: "100%",
    screen: "100vh",
    "1/2": "50%",
    none: "none",
    auto: "auto",
    min: "min-content",
    max: "max-content",
    fit: "fit-content",
  })[v] ?? (/^\d+(\.\d+)?$/.test(v) ? `${Number(v) * 4}px` : v);
function css(c) {
  const fixed = {
    relative: "position:relative",
    absolute: "position:absolute",
    fixed: "position:fixed",
    sticky: "position:sticky",
    flex: "display:flex",
    block: "display:block",
    inline: "display:inline",
    "inline-block": "display:inline-block",
    grid: "display:grid",
    "bg-white": "background:white",
    "whitespace-pre": "white-space:pre",
    "text-ellipsis": "text-overflow:ellipsis",
    "border-l-3": "border-left-width:3px",
    "bg-gradient-to-b":
      "background:linear-gradient(to bottom,white 80.847%,#ffdddc 120.98%)",
    "from-white": "--gradient-from:white",
    "content-start": "align-content:flex-start",
    "content-center": "align-content:center",
    isolate: "isolation:isolate",
    contents: "display:contents",
    hidden: "display:none",
    "flex-col": "flex-direction:column",
    "flex-row": "flex-direction:row",
    "flex-wrap": "flex-wrap:wrap",
    "shrink-0": "flex-shrink:0",
    grow: "flex-grow:1",
    "grow-0": "flex-grow:0",
    "items-start": "align-items:flex-start",
    "items-end": "align-items:flex-end",
    "items-center": "align-items:center",
    "items-stretch": "align-items:stretch",
    "justify-center": "justify-content:center",
    "justify-start": "justify-content:flex-start",
    "justify-end": "justify-content:flex-end",
    "justify-between": "justify-content:space-between",
    "content-stretch": "align-content:stretch",
    "self-stretch": "align-self:stretch",
    "self-center": "align-self:center",
    "overflow-clip": "overflow:clip",
    "overflow-hidden": "overflow:hidden",
    "overflow-auto": "overflow:auto",
    "overflow-y-auto": "overflow-y:auto",
    "overflow-x-auto": "overflow-x:auto",
    "overflow-x-clip": "overflow-x:clip",
    "overflow-y-clip": "overflow-y:clip",
    "whitespace-nowrap": "white-space:nowrap",
    "whitespace-pre-wrap": "white-space:pre-wrap",
    "text-left": "text-align:left",
    "text-right": "text-align:right",
    "text-center": "text-align:center",
    "not-italic": "font-style:normal",
    italic: "font-style:italic",
    "cursor-pointer": "cursor:pointer",
    "border-solid": "border-style:solid",
    "border-dashed": "border-style:dashed",
    border: "border-width:1px",
    "border-t": "border-top-width:1px",
    "border-b": "border-bottom-width:1px",
    "border-r": "border-right-width:1px",
    "border-l": "border-left-width:1px",
    "border-b-2": "border-bottom-width:2px",
    "border-t-2": "border-top-width:2px",
    "border-2": "border-width:2px",
    "rounded-full": "border-radius:9999px",
    "object-cover": "object-fit:cover",
    "object-contain": "object-fit:contain",
    "max-w-none": "max-width:none",
    "pointer-events-none": "pointer-events:none",
    "mask-alpha": "mask-mode:alpha",
    "mask-intersect": "mask-composite:intersect",
    "mask-no-repeat": "mask-repeat:no-repeat",
    "mask-no-clip": "mask-clip:no-clip",
    underline: "text-decoration:underline",
    "decoration-solid": "text-decoration-style:solid",
    "box-border": "box-sizing:border-box",
  };
  if (fixed[c]) return fixed[c];
  if (c.startsWith("[")) return c.slice(1, -1).replaceAll("_", " ");
  let neg = c.startsWith("-");
  if (neg) c = c.slice(1);
  const m =
    c.match(/^(.+)-(\[.*\])$/) ||
    c.match(/^(.+)-(full|none|auto|px|screen|[0-9./]+)$/);
  if (!m) return "";
  let [, k, v] = m;
  const arbitrary = v.startsWith("[");
  v = arbitrary ? v.slice(1, -1).replaceAll("_", " ") : size(v);
  if (v.startsWith("calc(")) v = v.replace(/%([+-])/g, "% $1 ");
  if (k === "font") {
    if (v.startsWith("'")) {
      const [family, weight] = v.replaceAll("'", "").split(":");
      return `font-family:var(--ax-font-ui);font-weight:${{ Regular: 400, Medium: 500, SemiBold: 600, "Semi Bold": 600, Bold: 700, Light: 300 }[weight] || 400}`;
    }
    return `font-weight:${{ normal: 400, medium: 500, semibold: 600, bold: 700 }[v] || v}`;
  }
  if (k === "text")
    return v.startsWith("color:")
      ? `color:${v.slice(6)}`
      : /^(#|var\(|white|black)/.test(v)
        ? `color:${v}`
        : `font-size:${v}`;
  if (k === "border")
    return /^([\d.]+px|0)$/.test(v) ? `border-width:${v}` : `border-color:${v}`;
  if (k === "shadow") return `box-shadow:${v}`;
  if (k === "drop-shadow") return `filter:drop-shadow(${v})`;
  if (k === "from" || k === "to") return `--gradient-${k}:${v}`;
  if (k === "bg") return `background:${v}`;
  if (k === "opacity")
    return `opacity:${arbitrary ? v : Number(v.replace("px", "")) / 400}`;
  if (k === "translate-x" || k === "translate-y")
    return `${k === "translate-x" ? "translate" : "transform"}:${k === "translate-x" ? `${neg ? "-" : ""}${v} 0` : `translateY(${neg ? "-" : ""}${v})`}`;
  if (k === "flex") return `flex:${v}`;
  const map = {
    w: ["width"],
    h: ["height"],
    size: ["width", "height"],
    "min-w": ["min-width"],
    "min-h": ["min-height"],
    "max-w": ["max-width"],
    "max-h": ["max-height"],
    p: ["padding"],
    px: ["padding-left", "padding-right"],
    py: ["padding-top", "padding-bottom"],
    pt: ["padding-top"],
    pb: ["padding-bottom"],
    pl: ["padding-left"],
    pr: ["padding-right"],
    m: ["margin"],
    mx: ["margin-left", "margin-right"],
    my: ["margin-top", "margin-bottom"],
    mt: ["margin-top"],
    mb: ["margin-bottom"],
    ml: ["margin-left"],
    mr: ["margin-right"],
    gap: ["gap"],
    "gap-x": ["column-gap"],
    "gap-y": ["row-gap"],
    left: ["left"],
    right: ["right"],
    top: ["top"],
    bottom: ["bottom"],
    inset: ["inset"],
    rounded: ["border-radius"],
    leading: ["line-height"],
    tracking: ["letter-spacing"],
    z: ["z-index"],
    "mask-position": ["mask-position"],
    "mask-size": ["mask-size"],
    rotate: ["rotate"],
    "grid-cols": ["grid-template-columns"],
  };
  if (k === "leading" && !arbitrary && /^\d/.test(v))
    v = String(parseFloat(v) / 4);
  return map[k]?.map((p) => `${p}:${neg ? "-" : ""}${v}`).join(";") || "";
}
const missing = [];
const rules = [];
for (const c of classes) {
  const rule = css(c);
  if (!rule) missing.push(c);
  else rules.push(`[class~=${JSON.stringify(c)}]{${rule}}`);
}
fs.writeFileSync("src/design.css", rules.join("\n"));
fs.writeFileSync(
  "public/screens/catalog.json",
  JSON.stringify(
    screens.filter((s) =>
      fs.existsSync(`public/screens/${s.id.replace(":", "-")}.json`),
    ),
  ),
);
fs.writeFileSync(
  "design-context/assets.json",
  JSON.stringify(Object.fromEntries(assets)),
);
fs.writeFileSync(
  "design-context/compile-result.json",
  JSON.stringify({ failures, missing }, null, 2),
);
console.log({
  screens: screens.length,
  compiled: screens.length - failures.length,
  assets: assets.size,
  classes: classes.size,
  failures,
  missing,
});
