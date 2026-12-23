import { productById } from "./catalogue.js";
import cms from "./cms.js";

export const MAX_QTY = 20; // of each product
/* Rupees. freeFrom is null when delivery is never free. */
export const SHIPPING = { freeFrom: cms.shipping.freeFrom === null ? null : cms.shipping.freeFrom / 100, cost: cms.shipping.cost / 100 };
export const DELIVERY_OFFER = SHIPPING.freeFrom === null ? `Delivery ₹${SHIPPING.cost}` : `Free delivery from ₹${SHIPPING.freeFrom}`;

const paise = (r) => Math.round(r * 100);

/* Totals in paise for a bag of [{ id, qty }]. The page and the server both use this;
   the server only trusts its own result. Returns null if anything in the bag is not valid. */
export function quote(bag) {
  if (!Array.isArray(bag) || !bag.length || new Set(bag.map((i) => i?.id)).size !== bag.length) return null;
  const items = [];
  for (const i of bag) {
    const p = productById(i?.id);
    if (!p || !p.inStock || !Number.isInteger(i.qty) || i.qty < 1 || i.qty > MAX_QTY) return null;
    items.push({ id: p.id, name: p.name, size: p.size, qty: i.qty, unit: paise(p.price) });
  }
  const subtotal = items.reduce((s, i) => s + i.unit * i.qty, 0);
  const shipping = SHIPPING.freeFrom !== null && subtotal >= paise(SHIPPING.freeFrom) ? 0 : paise(SHIPPING.cost);
  return { items, qty: items.reduce((s, i) => s + i.qty, 0), subtotal, shipping, total: subtotal + shipping };
}

/* 8000 -> ₹80, 39468 -> ₹394.68, 57760 -> ₹577.60 */
export const rupees = (p) =>
  "₹" + (p / 100).toLocaleString("en-IN", { minimumFractionDigits: p % 100 ? 2 : 0, maximumFractionDigits: 2 });
