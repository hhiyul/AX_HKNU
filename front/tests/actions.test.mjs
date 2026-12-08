import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const js = ts.transpileModule(fs.readFileSync("src/actionRoutes.ts", "utf8"), {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const { previewAction } = await import(
  "data:text/javascript;base64," + Buffer.from(js).toString("base64")
);
const catalog = JSON.parse(fs.readFileSync("public/screens/catalog.json"));
const target = (screen, name, text) =>
  previewAction(screen, name, text, catalog);
test("specific actions win over overlapping generic labels", () => {
  assert.equal(
    target("179:22417", "Action / 선택한 할 일 등록", "선택한 할 일 등록")
      .target,
    "179:22477",
  );
  assert.equal(
    target("1036:49470", "Action / Next", "저장하고 설정으로").target,
    "299:23645",
  );
  assert.equal(
    target(
      "179:21798",
      "Action / 등록하고 AI로 이어가기",
      "등록하고 AI로 이어가기",
    ).target,
    "179:21965",
  );
  assert.equal(
    target("179:34595", "Action / 작성 화면으로", "작성 화면으로").target,
    "179:28343",
  );
});
test("cancel closes its own context rather than advancing an unrelated sequence", () =>
  assert.equal(target("184:17233", "Action / 취소", "취소").type, "close"));
test("declared navigation destinations all exist", () => {
  function text(n) {
    return typeof n !== "object"
      ? String(n)
      : (n.props.children || []).map(text).join(" ");
  }
  function walk(n, screen) {
    if (typeof n !== "object") return;
    const r = target(
      screen,
      n.props["data-name"] || "",
      text(n).replace(/\s+/g, " ").trim(),
    );
    if (r?.type === "go")
      assert.ok(
        catalog.some((s) => s.id === r.target),
        `${screen} -> ${r.target}`,
      );
    for (const c of n.props.children || []) walk(c, screen);
  }
  for (const s of catalog)
    walk(
      JSON.parse(
        fs.readFileSync(`public/screens/${s.id.replace(":", "-")}.json`),
      ),
      s.id,
    );
});
