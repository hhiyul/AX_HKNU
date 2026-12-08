import test from "node:test";
import assert from "node:assert/strict";
import { withUtBrands, SAMPLE_DATA_VERSION } from "../src/utData.ts";
import { fresh, stock } from "../src/model.ts";
import { brandOverview, overviewMessage } from "../src/homeData.ts";
test("four brands have rich, coherent projects, records and winter schedules", () => {
  const s = withUtBrands(fresh());
  assert.equal(s.sampleDataVersion, SAMPLE_DATA_VERSION);
  assert.equal(s.brands.length, 4);
  const projectCounts = [4, 6, 5, 8];
  s.brands.forEach((b, i) => {
    const own = s.entries.filter((e) => e.brandId === b.id);
    const projects = own.filter((e) => e.kind === "project");
    assert.equal(projects.length, projectCounts[i]);
    assert(own.filter((e) => e.kind === "product").length >= 8);
    assert(own.filter((e) => e.kind === "document").length >= 18);
    assert(own.filter((e) => e.kind === "schedule").length >= 42);
    assert(
      own.some(
        (e) =>
          e.kind === "schedule" &&
          e.fields.날짜 === "2026-12-09" &&
          e.status !== "완료",
      ),
    );
    for (const e of own) {
      assert(e.name.trim());
      if (e.projectId) assert(projects.some((p) => p.id === e.projectId));
      if (e.kind === "product") assert(stock(e) >= 0);
      if (e.kind === "document") assert(e.fields.본문.length > 70);
      if (e.kind === "schedule")
        assert(/^\d{4}-\d{2}-\d{2}$/.test(e.fields.날짜));
    }
    const data = brandOverview(s, b.id, "2026-12-09");
    assert(data.groups.today.length >= 2);
    assert(data.groups.review.length >= 2);
    assert.match(overviewMessage(data).title, /할 일|일정/);
  });
  assert.equal(new Set(s.entries.map((e) => e.id)).size, s.entries.length);
  assert.strictEqual(withUtBrands(s), s);
});
test("sample migration refreshes old examples once while preserving edits, deletion and user data", () => {
  const s = fresh();
  s.brands = [
    { id: "ut-brand-1", name: "온결 도자", author: "박서연", fields: {} },
  ];
  const entry = (id, extra = {}) => ({
    id,
    brandId: "ut-brand-1",
    kind: "project",
    name: "이전 예시",
    status: "등록 완료",
    fields: {},
    created: "2026-12-08T10:00:00Z",
    ...extra,
  });
  s.entries = [
    entry("ut-brand-1-project", {
      name: "사용자가 수정한 프로젝트",
      updated: "2026-12-09T01:00:00Z",
    }),
    entry("ut-brand-1-product", { kind: "product", deleted: true }),
    entry("my-project", { name: "내 프로젝트" }),
  ];
  const result = withUtBrands(s);
  assert.equal(
    result.entries.find((e) => e.id === "ut-brand-1-project").name,
    "사용자가 수정한 프로젝트",
  );
  assert(result.entries.find((e) => e.id === "ut-brand-1-product").deleted);
  assert.equal(
    result.entries.find((e) => e.id === "my-project").name,
    "내 프로젝트",
  );
  const removed = {
    ...result,
    entries: result.entries.filter((e) => e.id !== "ut-brand-2-project"),
  };
  assert(
    !withUtBrands(removed).entries.some((e) => e.id === "ut-brand-2-project"),
  );
});

test("schedule examples show varied colors and all three statuses on the selected demo day", () => {
  const s = withUtBrands(fresh());
  for (const b of s.brands) {
    const tasks = s.entries.filter(
      (e) => e.brandId === b.id && e.kind === "schedule",
    );
    assert(new Set(tasks.map((e) => e.fields.color)).size >= 6);
    const today = tasks.filter((e) => e.fields.날짜 === "2026-12-09");
    assert.deepEqual(
      new Set(today.map((e) => e.status)),
      new Set(["예정", "진행 중", "완료"]),
    );
    assert(tasks.every((e) => e.fields.status === e.status));
  }
});
test("version 3 schedules receive appearance updates once, retaining user changes and deleted tasks", () => {
  const s = withUtBrands(fresh());
  s.sampleDataVersion = 3;
  for (const e of s.entries.filter((e) => e.kind === "schedule")) {
    const n = e.id.endsWith("-schedule")
      ? 0
      : Number(e.id.split("-").at(-1)) - 1;
    const projects = s.entries.filter(
      (p) => p.brandId === e.brandId && p.kind === "project",
    ).length;
    delete e.fields.color;
    delete e.fields.status;
    if (!e.projectId) {
      if (n - projects * 8 === 2) e.fields.날짜 = "2026-12-11";
      e.status = "예정";
    } else e.status = e.fields.날짜 < "2026-12-09" && n !== 2 ? "완료" : "예정";
  }
  const edited = s.entries.find((e) => e.id === "ut-brand-1-schedule");
  edited.name = "사용자가 바꾼 일정";
  edited.fields.color = "blue";
  edited.status = "진행 중";
  edited.updated = "2026-12-09T01:00:00Z";
  const removed = s.entries.find((e) => e.id === "ut-brand-1-schedule-2");
  removed.deleted = true;
  const before = JSON.stringify(edited),
    deleted = JSON.stringify(removed),
    next = withUtBrands(s);
  assert.equal(
    JSON.stringify(next.entries.find((e) => e.id === edited.id)),
    before,
  );
  assert.equal(
    JSON.stringify(next.entries.find((e) => e.id === removed.id)),
    deleted,
  );
  assert(
    next.entries.some(
      (e) => e.kind === "schedule" && e.fields.color === "lavender",
    ),
  );
  assert.strictEqual(withUtBrands(next), next);
});
