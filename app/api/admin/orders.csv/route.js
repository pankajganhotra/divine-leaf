import { exportOrders, PAYMENT_LABEL, FULFILMENT_LABEL } from "@/lib/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const cell = (v) => {
  if (v === null || v === undefined) return "";
  let s = String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // spreadsheet formula injection
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const ist = (d) =>
  new Date(d).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "short", timeStyle: "short" });

export async function GET(req) {
  // Middleware guards /api/admin/*.
  const sp = req.nextUrl.searchParams;
  const rows = await exportOrders({ fulfilment: sp.get("f"), payment: sp.get("p"), q: sp.get("q") });
  const head = ["Order", "Placed (IST)", "Name", "Phone", "Email", "Address", "City", "State", "PIN",
    "Items", "Qty", "Subtotal", "Shipping", "Total", "Payment", "Fulfilment", "Courier", "Tracking",
    "Razorpay order", "Razorpay payment", "Note"];
  const lines = [head.join(",")];
  for (const o of rows) {
    lines.push([o.id, ist(o.created_at), o.name, o.phone, o.email, o.address, o.city, o.state, o.pincode,
      o.items.map((i) => `${i.qty} x ${i.name} ${i.size}`).join("; "), o.qty, o.subtotal / 100, o.shipping / 100, o.total / 100, PAYMENT_LABEL[o.payment_status],
      FULFILMENT_LABEL[o.fulfilment_status], o.courier, o.tracking_no, o.rz_order_id, o.rz_payment_id,
      o.admin_note].map(cell).join(","));
  }
  const stamp = new Date().toISOString().slice(0, 10);
  return new Response("﻿" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="divine-leaf-orders-${stamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
