import { PRICING, PRODUCT } from "@/lib/product";

export const MAX_QTY = 20;

/* Server-side totals in paise. The client's numbers are display only. */
export function quote(qtyInput) {
  const qty = Math.trunc(Number(qtyInput));
  if (!Number.isFinite(qty) || qty < 1 || qty > MAX_QTY) return null;
  const unit = PRICING.price * 100;
  const subtotal = unit * qty;
  const shipping = subtotal >= PRICING.shippingThreshold * 100 ? 0 : PRICING.shippingCost * 100;
  return { productId: PRODUCT.id, qty, unit, subtotal, shipping, total: subtotal + shipping };
}

export const rupees = (paise) =>
  "₹" + (paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 });
