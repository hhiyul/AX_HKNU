import test from "node:test";
import assert from "node:assert/strict";
import {
  workspaceDate,
  weekDates,
  monthDates,
  salesOnDate,
  workspaceNotices,
  paymentState,
} from "../src/workspaceData.ts";
import { fresh, saveEntry, updateEntry, recordQuantity } from "../src/model.ts";
const entry = (id, kind, fields, status = "예정", brandId = "a") => ({
  id,
  kind,
  fields,
  status,
  brandId,
  name: id,
  created: "2026-12-01T00:00:00Z",
});
const fixture = () => ({
  ...fresh(),
  brands: [
    { id: "a", name: "A", author: "", fields: {} },
    { id: "b", name: "B", author: "", fields: {} },
  ],
  activeBrandId: "a",
});
test("workspace dates use Korean midnight and weeks include both months", () => {
  assert.equal(workspaceDate("2026-12-08T14:59:59Z"), "2026-12-08");
  assert.equal(workspaceDate("2026-12-08T15:00:00Z"), "2026-12-09");
  assert.deepEqual(weekDates("2027-01-01"), [
    "2026-12-28",
    "2026-12-29",
    "2026-12-30",
    "2026-12-31",
    "2027-01-01",
    "2027-01-02",
    "2027-01-03",
  ]);
  const cells = monthDates("2028-02");
  assert(cells.includes("2028-02-29"));
  assert.equal(cells.length % 7, 0);
});
test("daily sales count only recorded sales on the selected Korean day", () => {
  const p = entry("p", "product", {
    sold: "99",
    history: JSON.stringify([
      { mode: "sold", amount: 2, date: "2026-12-08T14:59:00Z" },
      { mode: "sold", amount: 3, date: "2026-12-08T15:01:00Z" },
      { mode: "produced", amount: 12, date: "2026-12-09" },
      { mode: "sold", amount: 9 },
    ]),
  });
  assert.equal(salesOnDate(p, "2026-12-09"), 3);
  assert.equal(salesOnDate(p, "2026-12-08"), 2);
  assert.equal(
    salesOnDate({ ...p, fields: { history: "bad" } }, "2026-12-09"),
    0,
  );
});
test("edits and inventory records update modification time without changing creation time or another brand", () => {
  let s = fixture();
  s.entries = [
    entry("p", "product", { initialStock: "10" }, "등록 완료"),
    entry("b", "product", {}, "등록 완료", "b"),
  ];
  s = updateEntry(s, "p", { name: "changed" });
  assert.equal(s.entries[0].created, "2026-12-01T00:00:00Z");
  assert(s.entries[0].updated);
  assert.equal(s.entries[1].updated, undefined);
  s = recordQuantity(s, "p", "sold", 2);
  assert.equal(s.entries[0].fields.sold, "2");
  s = saveEntry(s, "product", { 소재: "흙" }, "new title", "p");
  assert.equal(s.entries[0].created, "2026-12-01T00:00:00Z");
  assert(s.entries[0].updated);
});
test("notifications respect brand, due dates, completion, settings and persistent read markers", () => {
  let s = fixture();
  s.entries = [
    entry("today", "schedule", { 날짜: "2026-12-09" }),
    entry("late", "schedule", { 날짜: "2026-12-08" }),
    entry("end", "schedule", { 날짜: "2026-12-07", 마감일: "2026-12-09" }),
    entry("done", "schedule", { 날짜: "2026-12-08" }, "완료"),
    entry("foreign", "schedule", { 날짜: "2026-12-09" }, "예정", "b"),
    entry("review", "document", {}, "검토 필요"),
  ];
  let ns = workspaceNotices(s, "2026-12-09");
  assert.equal(ns.length, 4);
  assert(!ns.some((n) => ["done", "foreign"].includes(n.entryId)));
  s.notificationRead = { [ns[0].id]: "2026-12-09T00:00:00Z" };
  assert.equal(
    workspaceNotices(s, "2026-12-09").filter((n) => n.read).length,
    1,
  );
  s.account.overdueNotifications = "off";
  assert(!workspaceNotices(s, "2026-12-09").some((n) => n.entryId === "late"));
  s.account.scheduleNotifications = "off";
  assert.deepEqual(
    workspaceNotices(s, "2026-12-09").map((n) => n.entryId),
    ["review"],
  );
  s.account.documentNotifications = "off";
  assert.equal(workspaceNotices(s, "2026-12-09").length, 0);
});
test("payment status distinguishes unpaid, partial, complete and expense", () => {
  const e = entry("t", "accounting", {
    유형: "수입",
    금액: "10000",
    입금액: "3000",
  });
  assert.equal(paymentState(e), "부분 입금");
  assert.equal(
    paymentState({ ...e, fields: { ...e.fields, 입금액: "10000" } }),
    "입금 완료",
  );
  assert.equal(
    paymentState({ ...e, fields: { ...e.fields, 입금액: "0" } }),
    "미입금",
  );
  assert.equal(
    paymentState({ ...e, fields: { ...e.fields, 유형: "지출" } }),
    "지출",
  );
});

test("a saved task can move from a project to brand-common without retaining the old project", () => {
  let s = fixture();
  s.entries = [
    entry("project", "project", {}),
    {
      ...entry("task", "schedule", { projectId: "project" }),
      projectId: "project",
    },
  ];
  s = saveEntry(s, "schedule", { projectId: "" }, "task", "task");
  assert.equal(s.entries.find((e) => e.id === "task").projectId, undefined);
});
test("resolved document reviews and deleted schedules do not leave active notifications", () => {
  const s = fixture();
  s.entries = [
    { ...entry("deleted", "schedule", { 날짜: "2026-12-08" }), deleted: true },
    entry(
      "resolved",
      "document",
      {
        reviewStatus: "검토 완료",
        "AI 수정안": "반영된 문장",
        aiApplied: "true",
      },
      "검토 필요",
    ),
  ];
  assert.equal(workspaceNotices(s, "2026-12-09").length, 0);
});
