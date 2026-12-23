// Run: node --test lib/pricing.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { quote, rupees } from "./pricing.js";
import { PRODUCTS, productById } from "./catalogue.js";

const H = "natural-golden-henna-50g", U = "bridal-ubtan-100g", C = "combo-henna-hair-oil";

test("totals and delivery", () => {
  assert.equal(quote([{ id: H, qty: 1 }]).total, 12900);
  assert.equal(quote([{ id: H, qty: 1 }, { id: U, qty: 1 }]).total, 51800); // 469 + 49
  assert.equal(quote([{ id: H, qty: 2 }, { id: U, qty: 1 }]).total, 54900); // 549, free
  assert.equal(quote([{ id: C, qty: 3 }]).total, 118404); // no rounding drift
});
test("bad bags are refused", () => {
  for (const b of [null, [], [null], [{ id: "x", qty: 1 }], [{ id: H, qty: 0 }], [{ id: H, qty: 21 }], [{ id: H, qty: 1.5 }], [{ id: H, qty: "2" }], [{ id: H, qty: 1 }, { id: H, qty: 1 }]])
    assert.equal(quote(b), null);
});
test("money", () => {
  assert.equal(rupees(8000), "₹80");
  assert.equal(rupees(57760), "₹577.60");
  assert.equal(rupees(118404), "₹1,184.04");
});
test("catalogue is complete and sets cost less than their parts", () => {
  assert.equal(PRODUCTS.length, 10);
  assert.equal(new Set(PRODUCTS.map((p) => p.id)).size, 10);
  for (const p of PRODUCTS) assert.ok(p.photos.length && p.price > 0 && (!p.mrp || p.mrp > p.price), p.id);
  const price = (id) => productById(id).price;
  assert.ok(price(C) < price(H) + price("herbal-hair-oil-100ml"));
  assert.ok(price("combo-face-pack-henna") < price("herbal-face-pack-100g") + price(H));
  assert.ok(price("combo-ubtan-henna") < price(U) + price(H));
  assert.ok(price("combo-face-pack-hair-oil") < price("herbal-face-pack-100g") + price("herbal-hair-oil-100ml"));
});
