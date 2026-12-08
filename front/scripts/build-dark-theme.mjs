// 어두운 화면 모드 CSS를 만든다: src/*.css 의 고정 색 규칙마다
// `:root[data-theme="dark"]` 아래 같은 규칙을 어두운 색으로 다시 적는다.
// 색 토큰(--ax-*)은 src/theme-tokens-dark.css 에서 직접 정한다.
// 실행: node scripts/build-dark-theme.mjs  (design:compile 뒤에 자동 실행)
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "..", "src");
const OUT = "theme-dark.css";
const SKIP = new Set([OUT, "theme-tokens-dark.css"]);
const DARK = ':root[data-theme="dark"]';
const COLOR =
  /#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3,4}\b|rgba?\([^)]*\)|\b(?:white|black)\b/g;
const VAR = /var\([^()]*(\([^()]*\))?[^()]*\)/g;
const COMMENT = /\/\*[\s\S]*?\*\//g;

const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

function parseColor(text) {
  if (text === "white") return [255, 255, 255, 1];
  if (text === "black") return [0, 0, 0, 1];
  if (text.startsWith("#")) {
    let h = text.slice(1);
    if (h.length <= 4) h = [...h].map((c) => c + c).join("");
    const n = (i) => parseInt(h.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
  }
  const parts = text
    .replace(/rgba?\(|\)/g, "")
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map(Number);
  if (parts.length < 3 || parts.some(Number.isNaN)) return null;
  return [parts[0], parts[1], parts[2], parts[3] ?? 1];
}

function toHsl([r, g, b]) {
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const max = Math.max(R, G, B),
    min = Math.min(R, G, B),
    l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min,
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h =
    max === R ? (G - B) / d + (G < B ? 6 : 0) : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  return [h * 60, s, l];
}

function fromHsl(h, s, l, a) {
  const k = (n) => (n + h / 30) % 12,
    q = s * Math.min(l, 1 - l),
    f = (n) => Math.round(255 * (l - q * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))));
  const hex = [f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, "0")).join("");
  return a < 1 ? `rgba(${f(0)},${f(8)},${f(4)},${+a.toFixed(3)})` : `#${hex}`;
}

// 밝은 바탕 → 어두운 바탕, 어두운 글자 → 밝은 글자. 브랜드 색은 색조를 지킨다.
function darken(text, role) {
  const rgba = parseColor(text);
  if (!rgba) return text;
  const [h, s, l] = toHsl(rgba),
    a = rgba[3],
    neutral = s < 0.25 || l > 0.9;
  let L = l,
    S = neutral && l > 0.5 ? Math.min(s, 0.08) : s;
  if (role === "bg") {
    if (neutral && l >= 0.5) L = 0.11 + (1 - l) * 0.8;
    else if (neutral) L = Math.max(l, 0.3);
    else if (l > 0.75) (L = 0.2), (S = s * 0.4);
    else L = Math.max(l, 0.36);
  } else if (role === "text") {
    if (l >= 0.6) return text;
    L = neutral ? 0.93 - l * 0.6 : 0.76;
  } else {
    L = neutral ? 0.2 + (1 - l) * 0.6 : Math.max(l, 0.7);
  }
  return fromHsl(h, clamp(S), clamp(L), a);
}

function roleOf(prop) {
  if (/^(background|fill)/.test(prop)) return "bg";
  if (/^(color|caret-color|-webkit-text-fill-color|stroke)$/.test(prop)) return "text";
  if (/^(border|outline|text-decoration-color|column-rule)/.test(prop)) return "border";
  return null;
}

function scopeSelector(selector) {
  return selector
    .split(",")
    .map((part) => {
      const sel = part.trim();
      if (/^:root\b/.test(sel)) return sel.replace(/^:root/, DARK);
      if (/^html\b/.test(sel)) return sel.replace(/^html/, `html[data-theme="dark"]`);
      return `${DARK} ${sel}`;
    })
    .join(", ");
}

function readDecls(body) {
  const out = [];
  for (const decl of body.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim().toLowerCase(),
      value = decl.slice(i + 1).trim();
    if (prop && !prop.startsWith("--")) out.push([prop, value]);
  }
  return out;
}

// 고정 색이 있으면 어두운 값을, 토큰(var)뿐이면 null.
function darkValue(prop, value) {
  const role = roleOf(prop);
  if (!role) return null;
  const plain = value.replace(VAR, "");
  if (!plain.match(COLOR)) return null;
  const next = value.replace(/var\([^()]*(\([^()]*\))?[^()]*\)|[^v]+|v/g, (chunk) =>
    chunk.startsWith("var(") ? chunk : chunk.replace(COLOR, (c) => darken(c, role)),
  );
  return next === value ? null : next;
}

// 같은 선택자·속성은 마지막 값만 본다(뒤 파일이 이김). 마지막 값이 토큰이면 어두운 규칙을 만들지 않는다.
const group = (prop) =>
  prop.startsWith("background")
    ? "background"
    : prop.startsWith("border")
      ? prop.replace(/-color$/, "")
      : prop;

// 중괄호를 따라가며 규칙을 읽는다(@media 안쪽도). @keyframes 등은 건너뛴다.
function walk(css, wrappers, file, seen) {
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf("{", i);
    if (open < 0) break;
    const head = css.slice(i, open).replace(COMMENT, "").trim();
    let depth = 1,
      j = open + 1;
    while (j < css.length && depth) {
      depth += css[j] === "{" ? 1 : css[j] === "}" ? -1 : 0;
      j++;
    }
    const body = css.slice(open + 1, j - 1);
    if (head.startsWith("@media") || head.startsWith("@supports"))
      walk(body, [...wrappers, head], file, seen);
    else if (!head.startsWith("@") && head)
      for (const [prop, value] of readDecls(body)) {
        const key = `${wrappers.join("|")}|${head}|${group(prop)}`;
        seen.delete(key);
        seen.set(key, { file, wrappers, head, prop, value });
      }
    i = j;
  }
}

// main.tsx 가 불러오는 순서대로 읽는다.
const main = readFileSync(join(SRC, "main.tsx"), "utf8");
const order = [...main.matchAll(/import "\.\/([\w-]+\.css)"/g)]
  .map((m) => m[1])
  .filter((f) => !SKIP.has(f));
const others = readdirSync(SRC)
  .filter((f) => f.endsWith(".css") && !SKIP.has(f) && !order.includes(f))
  .sort();
const seen = new Map();
for (const file of [...order, ...others])
  walk(readFileSync(join(SRC, file), "utf8").replace(COMMENT, ""), [], file, seen);

const grouped = new Map();
for (const d of seen.values()) {
  const value = darkValue(d.prop, d.value);
  if (!value) continue;
  const key = `${d.file}|${d.wrappers.join("|")}|${d.head}`;
  if (!grouped.has(key)) grouped.set(key, { ...d, decls: [] });
  grouped.get(key).decls.push(`${d.prop}: ${value}`);
}
const rules = [];
let lastFile = "";
for (const g of grouped.values()) {
  if (g.file !== lastFile) rules.push(`/* ${(lastFile = g.file)} */`);
  const rule = `${scopeSelector(g.head)} {\n  ${g.decls.join(";\n  ")};\n}`;
  rules.push(g.wrappers.reduceRight((inner, w) => `${w} {\n${inner}\n}`, rule));
}
writeFileSync(
  join(SRC, OUT),
  `/* 자동 생성: node scripts/build-dark-theme.mjs — 직접 고치지 말 것 */\n${rules.join("\n")}\n`,
);
console.log(`${OUT}: ${rules.length} rules`);
