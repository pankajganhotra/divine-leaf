// Run: node --test lib/pricing.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { SHIPPING, quote, rupees } from "./pricing.js";
import { PRODUCTS, productById } from "./catalogue.js";

const H = "natural-golden-henna-50g", U = "bridal-ubtan-100g", C = "combo-henna-hair-oil";

// Prices belong to the CMS, so these work from whatever it holds now.
const paise = (id) => Math.round(productById(id).price * 100);
test("totals and delivery", () => {
  const q = quote([{ id: H, qty: 2 }, { id: U, qty: 1 }]);
  assert.equal(q.subtotal, 2 * paise(H) + paise(U));
  const free = SHIPPING.freeFrom !== null && q.subtotal >= SHIPPING.freeFrom * 100;
  assert.equal(q.shipping, free ? 0 : SHIPPING.cost * 100);
  assert.equal(q.total, q.subtotal + q.shipping);
  assert.equal(quote([{ id: C, qty: 3 }]).subtotal, 3 * paise(C)); // no rounding drift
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
test("catalogue is complete", () => {
  assert.ok(PRODUCTS.length);
  assert.equal(new Set(PRODUCTS.map((p) => p.id)).size, PRODUCTS.length);
  for (const p of PRODUCTS) assert.ok(p.photos.length && p.price > 0 && (!p.mrp || p.mrp >= p.price), p.id);
});
