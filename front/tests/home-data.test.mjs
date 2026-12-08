import test from "node:test";
import assert from "node:assert/strict";
import { brandOverview, savedLabel } from "../src/homeData.ts";
import { fresh } from "../src/model.ts";
const e = (id, kind, fields = {}, extra = {}) => ({
  id,
  name: id,
  kind,
  brandId: "a",
  fields,
  status: "예정",
  created: "2026-12-01T00:00:00Z",
  ...extra,
});
test("brand overview isolates records, ignores deleted/completed tasks and counts project links", () => {
  const s = {
    ...fresh(),
    account: { notifications: "off" },
    entries: [
      e("p", "project"),
      e("product", "product", {}, { projectId: "p" }),
      e("doc", "document", {}, { projectId: "p", status: "검토 필요" }),
      e("today", "schedule", { 날짜: "2026-12-09" }),
      e("late", "schedule", { 날짜: "2026-12-08" }),
      e("next", "schedule", { 날짜: "2026-12-10" }),
      e("done", "schedule", { 날짜: "2026-12-08" }, { status: "완료" }),
      e("deleted", "document", {}, { deleted: true }),
      e("other", "schedule", { 날짜: "2026-12-08" }, { brandId: "b" }),
    ],
  };
  const result = brandOverview(s, "a", "2026-12-09");
  assert.deepEqual(
    result.groups.today.map((x) => x.id),
    ["today"],
  );
  assert.deepEqual(
    result.groups.overdue.map((x) => x.id),
    ["late"],
  );
  assert.deepEqual(
    result.groups.review.map((x) => x.id),
    ["doc"],
  );
  assert.deepEqual(
    result.groups.upcoming.map((x) => x.id),
    ["next"],
  );
  assert.equal(result.defaultGroup, "overdue");
  assert.deepEqual(result.projectCounts(result.projects[0]), {
    products: 1,
    documents: 1,
  });
});
test("recent work uses actual latest save time and falls back to upcoming or empty", () => {
  const old = e("old", "document");
  const updated = e(
    "updated",
    "product",
    {},
    { updated: "2026-12-09T03:15:00Z" },
  );
  const result = brandOverview(
    { ...fresh(), entries: [old, updated] },
    "a",
    "2026-12-09",
  );
  assert.equal(result.recent[0].id, "updated");
  assert.equal(result.defaultGroup, "upcoming");
  assert.match(savedLabel(updated, "2026-12-09"), /저장 · 오늘 12:15/);
  assert.equal(
    brandOverview({ ...fresh(), entries: [old] }, "b").recent.length,
    0,
  );
});
