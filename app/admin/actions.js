"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  SESSION_COOKIE, SESSION_TTL_MS, adminConfigured, checkPassword, createSessionToken,
  verifySessionToken, throttled, noteFailure, clearFailures,
} from "@/lib/admin-auth";
import { getOrder, updateFulfilment, markPaid, markFailed, markRefunded, appendEvent } from "@/lib/orders";
import { fetchRzOrderPayments, razorpayConfigured } from "@/lib/razorpay";

function clientIp() {
  const h = headers();
  return (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "local";
}

function safeNext(n) {
  return typeof n === "string" && /^\/admin(\/|$|\?)/.test(n) && !n.startsWith("//") ? n : "/admin";
}

async function requireAdmin() {
  if (!(await verifySessionToken(cookies().get(SESSION_COOKIE)?.value))) redirect("/admin/login");
}

export async function loginAction(formData) {
  const next = safeNext(formData.get("next"));
  const back = (e) => redirect(`/admin/login?e=${e}${next !== "/admin" ? `&next=${encodeURIComponent(next)}` : ""}`);
  if (!adminConfigured()) back("setup");
  const ip = clientIp();
  if (throttled(ip)) back("wait");
  if (!(await checkPassword(String(formData.get("password") || "")))) {
    noteFailure(ip);
    back("bad");
  }
  clearFailures(ip);
  cookies().set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true,
    // https everywhere except plain-http localhost testing
    secure: process.env.VERCEL === "1" || headers().get("x-forwarded-proto") === "https",
    sameSite: "lax",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
  redirect(next);
}

export async function logoutAction() {
  cookies().delete(SESSION_COOKIE);
  redirect("/admin/login?e=out");
}

export async function updateOrderAction(formData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const res = await updateFulfilment(id, {
    status: String(formData.get("status") || "") || undefined,
    courier: String(formData.get("courier") ?? ""),
    trackingNo: String(formData.get("tracking_no") ?? ""),
    note: String(formData.get("admin_note") ?? ""),
  });
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath("/admin");
  const base = `/admin/orders/${encodeURIComponent(id)}`;
  if (res.error) redirect(`${base}?err=${encodeURIComponent(res.error)}`);
  redirect(`${base}?msg=saved`);
}

/* Ask Razorpay what really happened — for a missed or delayed webhook. */
export async function reconcileAction(formData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const base = `/admin/orders/${encodeURIComponent(id)}`;
  const order = await getOrder(id);
  if (!order) redirect(`/admin?err=${encodeURIComponent("Order not found.")}`);
  if (!order.rz_order_id) redirect(`${base}?err=${encodeURIComponent("This order never reached Razorpay, so there is nothing to check.")}`);
  if (!razorpayConfigured()) redirect(`${base}?err=${encodeURIComponent("Razorpay keys are not set on the server.")}`);

  let items;
  try {
    items = (await fetchRzOrderPayments(order.rz_order_id)).items || [];
  } catch (e) {
    redirect(`${base}?err=${encodeURIComponent("Razorpay: " + e.message)}`);
  }

  const captured = items.find((p) => p.status === "captured" || p.status === "refunded");
  let summary;
  if (captured) {
    await markPaid(order.rz_order_id, captured.id, "reconcile");
    if (captured.status === "refunded" || captured.amount_refunded >= captured.amount) {
      await markRefunded(captured.id, captured.amount_refunded, "reconcile");
      summary = "Razorpay shows this payment refunded.";
    } else summary = "Razorpay shows this payment captured.";
  } else if (items.some((p) => p.status === "authorized")) {
    summary = "Payment is authorised but not captured yet. Capture it in the Razorpay dashboard.";
  } else if (items.length && items.every((p) => p.status === "failed")) {
    const last = items[0];
    await markFailed(order.rz_order_id, last.id, last.error_description || null, "reconcile");
    summary = `All ${items.length} payment attempt(s) failed.`;
  } else {
    summary = "No payment attempt yet.";
  }
  await appendEvent(id, "reconciled", { result: summary });
  revalidatePath(base);
  revalidatePath("/admin");
  redirect(`${base}?msg=${encodeURIComponent(summary)}`);
}
