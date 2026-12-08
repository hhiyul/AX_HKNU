import test from "node:test";
import assert from "node:assert/strict";
import {
  fresh,
  valueOf,
  saveEntry,
  brandEntries,
  switchBrand,
  recordQuantity,
  stock,
  updateEntry,
} from "../src/model.ts";
const fixture = () => ({
  ...fresh(),
  brands: [
    { id: "a", name: "A", author: "", fields: {} },
    { id: "b", name: "B", author: "", fields: {} },
  ],
  activeBrandId: "a",
});
test("brand records remain isolated when switching repeatedly", () => {
  let s = saveEntry(fixture(), "product", { initialStock: "10" }, "A product");
  const id = s.selected.product;
  s = switchBrand(s, "b");
  assert.equal(brandEntries(s, "product").length, 0);
  assert.equal(s.selected.product, undefined);
  s = saveEntry(s, "product", { initialStock: "7" }, "B product");
  s = switchBrand(s, "a");
  assert.equal(brandEntries(s, "product")[0].id, id);
  assert.equal(s.entries.length, 2);
});
test("inventory quantities reject overselling and invalid adjustments", () => {
  let s = saveEntry(fixture(), "product", { initialStock: "10" }, "Product");
  const id = s.selected.product;
  s = recordQuantity(s, id, "sold", 3);
  assert.equal(stock(brandEntries(s, "product")[0]), 7);
  assert.throws(() => recordQuantity(s, id, "sold", 8));
  assert.throws(() => recordQuantity(s, id, "adjustment", -8));
  s = recordQuantity(s, id, "produced", 5);
  assert.equal(stock(brandEntries(s, "product")[0]), 12);
});
test("foreign brand mutation and project links cannot change owner data", () => {
  let s = saveEntry(fixture(), "project", {}, "A project");
  const projectId = s.selected.project;
  s = switchBrand(s, "b");
  assert.throws(() => saveEntry(s, "document", { projectId }, "B doc"));
  const unchanged = updateEntry(s, projectId, { name: "hacked" });
  assert.equal(unchanged.entries[0].name, "A project");
});
test("deletion is reversible without losing fields", () => {
  let s = saveEntry(fixture(), "document", { 본문: "draft" }, "Doc");
  const id = s.selected.document;
  s = updateEntry(s, id, { deleted: true });
  assert.equal(brandEntries(s, "document").length, 0);
  s = updateEntry(s, id, { deleted: false });
  assert.equal(brandEntries(s, "document")[0].fields.본문, "draft");
});

test("canonical fields override legacy aliases, including clearing", () => {
 assert.equal(valueOf({"제품 명":"old",제품명:"new"}, "제품 명"), "new");
 assert.equal(valueOf({"목표 일":"old",목표일:""}, "목표 일"), "");
});
