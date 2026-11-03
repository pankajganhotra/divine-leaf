import { NextResponse } from "next/server";
import { verifyWebhookSignature } from "@/lib/razorpay";
import { claimWebhookEvent, markPaid, markFailed, markRefunded } from "@/lib/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* Razorpay → us. Configure in Dashboard → Settings → Webhooks.
   Events: payment.captured, payment.failed, order.paid, refund.processed */
export async function POST(req) {
  const raw = await req.text();
  const sig = req.headers.get("x-razorpay-signature");
  if (!verifyWebhookSignature(raw, sig)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  let evt;
  try { evt = JSON.parse(raw); } catch { return NextResponse.json({ error: "Bad JSON" }, { status: 400 }); }

  const eventId = req.headers.get("x-razorpay-event-id") || `${evt.event}:${evt.created_at}:${evt.payload?.payment?.entity?.id || evt.payload?.refund?.entity?.id || ""}`;

  try {
    if (!(await claimWebhookEvent(eventId, evt.event || "unknown"))) {
      return NextResponse.json({ ok: true, duplicate: true });
    }

    const payment = evt.payload?.payment?.entity;
    switch (evt.event) {
      case "payment.captured":
        if (payment?.order_id) await markPaid(payment.order_id, payment.id, "webhook");
        break;
      case "order.paid": {
        const orderId = evt.payload?.order?.entity?.id || payment?.order_id;
        if (orderId) await markPaid(orderId, payment?.id || null, "webhook");
        break;
      }
      case "payment.failed":
        if (payment?.order_id) await markFailed(payment.order_id, payment.id, payment.error_description || payment.error_reason || null, "webhook");
        break;
      case "refund.processed": {
        const refund = evt.payload?.refund?.entity;
        if (refund?.payment_id) await markRefunded(refund.payment_id, refund.amount, "webhook");
        break;
      }
      default:
        break;
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("webhook", e);
    // 500 makes Razorpay retry; the claimed id must be released so the retry is processed.
    try {
      const { query } = await import("@/lib/db");
      await query(`DELETE FROM webhook_events WHERE id=$1`, [eventId]);
    } catch {}
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
