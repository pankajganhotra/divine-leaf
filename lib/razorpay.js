import crypto from "node:crypto";

/* Razorpay over REST with Basic auth — no SDK. */

const API = "https://api.razorpay.com/v1";

export function razorpayConfigured() {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

function authHeader() {
  const raw = `${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`;
  return "Basic " + Buffer.from(raw).toString("base64");
}

async function rz(path, init = {}) {
  const res = await fetch(API + path, {
    ...init,
    headers: { Authorization: authHeader(), "Content-Type": "application/json", ...(init.headers || {}) },
    cache: "no-store",
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const fallback =
      res.status === 401 ? "the API keys were rejected" :
      res.status === 404 ? "no record found (check the keys are for the same mode, test or live)" :
      `error ${res.status}`;
    const err = new Error(body?.error?.description || fallback);
    err.status = res.status;
    throw err;
  }
  return body;
}

export function createRzOrder({ amount, receipt, notes }) {
  return rz("/orders", {
    method: "POST",
    body: JSON.stringify({ amount, currency: "INR", receipt, notes, payment_capture: 1 }),
  });
}

export function fetchRzOrderPayments(rzOrderId) {
  return rz(`/orders/${encodeURIComponent(rzOrderId)}/payments`);
}

export function safeEqualHex(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const A = Buffer.from(a, "utf8");
  const B = Buffer.from(b, "utf8");
  return A.length === B.length && crypto.timingSafeEqual(A, B);
}

export function hmacHex(secret, data) {
  return crypto.createHmac("sha256", secret).update(data).digest("hex");
}

/* Checkout handler signature: HMAC(order_id|payment_id, key_secret) */
export function verifyPaymentSignature({ orderId, paymentId, signature }) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret || !orderId || !paymentId) return false;
  return safeEqualHex(hmacHex(secret, `${orderId}|${paymentId}`), signature);
}

/* Webhook signature: HMAC(raw body, webhook secret) */
export function verifyWebhookSignature(rawBody, signature) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return false;
  return safeEqualHex(hmacHex(secret, rawBody), signature);
}
