import { NextResponse } from "next/server";
import { verifyPaymentSignature } from "@/lib/razorpay";
import { getOrderByRz, markPaid } from "@/lib/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Bad request." }, { status: 400 }); }

  const orderId = b?.razorpay_order_id;
  const paymentId = b?.razorpay_payment_id;
  const signature = b?.razorpay_signature;

  if (!verifyPaymentSignature({ orderId, paymentId, signature })) {
    return NextResponse.json({ error: "Payment could not be verified." }, { status: 400 });
  }

  const existing = await getOrderByRz(orderId);
  if (!existing) return NextResponse.json({ error: "Order not found." }, { status: 404 });

  const order = await markPaid(orderId, paymentId, "checkout");
  return NextResponse.json({
    id: order.id,
    paymentStatus: order.payment_status,
    total: order.total,
    city: order.city,
    name: order.name,
  });
}
