import crypto from "node:crypto";
import { query } from "@/lib/db";

export const PAYMENT_STATUSES = ["created", "paid", "failed", "refunded"];
export const FULFILMENT_STATUSES = ["new", "packed", "shipped", "delivered", "cancelled"];

export const PAYMENT_LABEL = {
  created: "Awaiting payment",
  paid: "Paid",
  failed: "Payment failed",
  refunded: "Refunded",
};
export const FULFILMENT_LABEL = {
  new: "To pack",
  packed: "Packed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

/* Which fulfilment moves are allowed from each state. */
const NEXT = {
  new: ["packed", "shipped", "cancelled"],
  packed: ["new", "shipped", "cancelled"],
  shipped: ["packed", "delivered", "cancelled"],
  delivered: ["shipped"],
  cancelled: ["new"],
};
const NEEDS_PAYMENT = new Set(["packed", "shipped", "delivered"]);

export function allowedNext(order) {
  return (NEXT[order.fulfilment_status] || []).filter(
    (s) => !NEEDS_PAYMENT.has(s) || order.payment_status === "paid"
  );
}

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export function newOrderId() {
  const bytes = crypto.randomBytes(6);
  let s = "";
  for (const b of bytes) s += ALPHABET[b % ALPHABET.length];
  return "DL-" + s;
}

const ev = (type, detail = {}) =>
  JSON.stringify([{ at: new Date().toISOString(), type, ...detail }]);

export async function createOrder(c, q) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const id = newOrderId();
    try {
      const { rows } = await query(
        `INSERT INTO orders (id, name, email, phone, address, city, state, pincode,
           product_id, qty, unit_price, subtotal, shipping, total, events)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15::jsonb)
         RETURNING *`,
        [id, c.name, c.email, c.phone, c.address, c.city, c.state || null, c.pincode,
         q.productId, q.qty, q.unit, q.subtotal, q.shipping, q.total,
         ev("created", { by: "customer" })]
      );
      return rows[0];
    } catch (e) {
      if (e.code !== "23505") throw e; // retry only on id collision
    }
  }
  throw new Error("Could not allocate order id");
}

export async function attachRzOrder(id, rzOrderId) {
  await query(
    `UPDATE orders SET rz_order_id=$2, updated_at=now(), events = events || $3::jsonb WHERE id=$1`,
    [id, rzOrderId, ev("razorpay_order", { rzOrderId })]
  );
}

export async function getOrder(id) {
  const { rows } = await query(`SELECT * FROM orders WHERE id=$1`, [id]);
  return rows[0] || null;
}

export async function getOrderByRz(rzOrderId) {
  const { rows } = await query(`SELECT * FROM orders WHERE rz_order_id=$1`, [rzOrderId]);
  return rows[0] || null;
}

/* Payment transitions. Never downgrade a paid or refunded order. */
export async function markPaid(rzOrderId, paymentId, source) {
  const { rows } = await query(
    `UPDATE orders SET payment_status='paid', rz_payment_id=$2, updated_at=now(),
       events = events || $3::jsonb
     WHERE rz_order_id=$1 AND payment_status IN ('created','failed')
     RETURNING *`,
    [rzOrderId, paymentId, ev("paid", { paymentId, source })]
  );
  return rows[0] || (await getOrderByRz(rzOrderId));
}

export async function markFailed(rzOrderId, paymentId, reason, source) {
  const { rows } = await query(
    `UPDATE orders SET payment_status='failed', updated_at=now(),
       events = events || $2::jsonb
     WHERE rz_order_id=$1 AND payment_status IN ('created','failed')
     RETURNING *`,
    [rzOrderId, ev("payment_failed", { paymentId, reason, source })]
  );
  return rows[0] || null;
}

export async function markRefunded(paymentId, amount, source) {
  const { rows } = await query(
    `UPDATE orders SET payment_status='refunded', updated_at=now(),
       events = events || $2::jsonb
     WHERE rz_payment_id=$1 AND payment_status='paid'
     RETURNING *`,
    [paymentId, ev("refunded", { paymentId, amount, source })]
  );
  return rows[0] || null;
}

/* Webhook idempotency: true the first time an event id is seen. */
export async function claimWebhookEvent(id, event) {
  const { rows } = await query(
    `INSERT INTO webhook_events (id, event) VALUES ($1,$2) ON CONFLICT (id) DO NOTHING RETURNING id`,
    [id, event]
  );
  return rows.length === 1;
}

export async function updateFulfilment(id, { status, courier, trackingNo, note }) {
  const order = await getOrder(id);
  if (!order) return { error: "Order not found." };

  const changes = [];
  let nextStatus = order.fulfilment_status;
  if (status && status !== order.fulfilment_status) {
    if (!FULFILMENT_STATUSES.includes(status)) return { error: "Unknown status." };
    if (NEEDS_PAYMENT.has(status) && order.payment_status !== "paid")
      return { error: `Can't mark as ${FULFILMENT_LABEL[status].toLowerCase()}: payment is ${PAYMENT_LABEL[order.payment_status].toLowerCase()}.` };
    if (!(NEXT[order.fulfilment_status] || []).includes(status))
      return { error: `Can't move from ${FULFILMENT_LABEL[order.fulfilment_status]} to ${FULFILMENT_LABEL[status]}.` };
    nextStatus = status;
    changes.push({ type: "status", from: order.fulfilment_status, to: status });
  }
  const clean = (v) => (typeof v === "string" ? v.trim().slice(0, 500) || null : null);
  const c = courier === undefined ? order.courier : clean(courier);
  const t = trackingNo === undefined ? order.tracking_no : clean(trackingNo);
  const n = note === undefined ? order.admin_note : clean(note);
  if (c !== order.courier || t !== order.tracking_no) changes.push({ type: "shipping_details", courier: c, trackingNo: t });
  if (n !== order.admin_note) changes.push({ type: "note" });
  if (!changes.length) return { order };

  const events = JSON.stringify(changes.map((x) => ({ at: new Date().toISOString(), by: "admin", ...x })));
  const { rows } = await query(
    `UPDATE orders SET fulfilment_status=$2, courier=$3, tracking_no=$4, admin_note=$5,
       updated_at=now(), events = events || $6::jsonb
     WHERE id=$1 RETURNING *`,
    [id, nextStatus, c, t, n, events]
  );
  return { order: rows[0] };
}

export async function appendEvent(id, type, detail) {
  await query(`UPDATE orders SET events = events || $2::jsonb, updated_at=now() WHERE id=$1`, [id, ev(type, detail)]);
}

function whereFor({ fulfilment, payment, q }) {
  const conds = [];
  const params = [];
  if (fulfilment && FULFILMENT_STATUSES.includes(fulfilment)) {
    params.push(fulfilment);
    conds.push(`fulfilment_status=$${params.length}`);
  }
  if (payment && PAYMENT_STATUSES.includes(payment)) {
    params.push(payment);
    conds.push(`payment_status=$${params.length}`);
  }
  if (q && q.trim()) {
    const term = q.trim().toLowerCase().replace(/[\\%_]/g, (m) => "\\" + m);
    params.push(`%${term}%`);
    const p = `$${params.length}`;
    const ors = [`lower(id) LIKE ${p}`, `lower(name) LIKE ${p}`, `lower(email) LIKE ${p}`,
      `lower(coalesce(tracking_no,'')) LIKE ${p}`];
    const digits = q.replace(/\D/g, "");
    if (digits.length >= 4) {
      params.push(`%${digits.slice(-10)}%`);
      ors.push(`regexp_replace(phone,'\\D','','g') LIKE $${params.length}`);
    }
    conds.push(`(${ors.join(" OR ")})`);
  }
  return { sql: conds.length ? "WHERE " + conds.join(" AND ") : "", params };
}

export async function listOrders({ fulfilment, payment, q, page = 1, pageSize = 25 } = {}) {
  const { sql, params } = whereFor({ fulfilment, payment, q });
  const offset = (Math.max(1, page) - 1) * pageSize;
  const [{ rows }, count] = await Promise.all([
    query(`SELECT id, created_at, name, phone, city, pincode, qty, total, payment_status,
             fulfilment_status, tracking_no
           FROM orders ${sql} ORDER BY created_at DESC LIMIT ${pageSize} OFFSET ${offset}`, params),
    query(`SELECT count(*)::int AS n FROM orders ${sql}`, params),
  ]);
  return { rows, total: count.rows[0].n, page: Math.max(1, page), pageSize };
}

export async function exportOrders(filters) {
  const { sql, params } = whereFor(filters || {});
  const { rows } = await query(`SELECT * FROM orders ${sql} ORDER BY created_at DESC`, params);
  return rows;
}

/* Counts that drive the queue tabs. "To pack" = paid and new. */
export async function queueCounts() {
  const { rows } = await query(`
    SELECT
      count(*) FILTER (WHERE payment_status='paid' AND fulfilment_status='new')::int     AS to_pack,
      count(*) FILTER (WHERE payment_status='paid' AND fulfilment_status='packed')::int  AS packed,
      count(*) FILTER (WHERE fulfilment_status='shipped')::int                           AS shipped,
      count(*) FILTER (WHERE fulfilment_status='delivered')::int                         AS delivered,
      count(*) FILTER (WHERE payment_status='created')::int                              AS awaiting,
      count(*) FILTER (WHERE payment_status='failed')::int                               AS failed,
      count(*) FILTER (WHERE fulfilment_status='cancelled' OR payment_status='refunded')::int AS closed,
      count(*)::int AS all,
      coalesce(sum(total) FILTER (WHERE payment_status='paid' AND created_at >= date_trunc('day', now() AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata'),0)::bigint AS paid_today,
      count(*) FILTER (WHERE payment_status='paid' AND created_at >= date_trunc('day', now() AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata')::int AS paid_today_n
    FROM orders`);
  return rows[0];
}
