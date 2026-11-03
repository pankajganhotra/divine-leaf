import { NextResponse } from "next/server";
import { hasDatabase } from "@/lib/db";
import { quote } from "@/lib/pricing";
import { createOrder, attachRzOrder, appendEvent } from "@/lib/orders";
import { razorpayConfigured, createRzOrder } from "@/lib/razorpay";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const str = (v, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function validate(body) {
  const c = {
    name: str(body.name, 120),
    email: str(body.email, 200).toLowerCase(),
    phone: str(body.phone, 20),
    address: str(body.address, 400),
    city: str(body.city, 80),
    state: str(body.state, 80),
    pincode: str(body.pincode, 6),
  };
  const fields = {};
  if (c.name.length < 2) fields.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) fields.email = "Enter a valid email.";
  const digits = c.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) fields.phone = "Enter a 10-digit Indian mobile number.";
  else c.phone = "+91" + digits;
  if (c.address.length < 6) fields.address = "Enter house number, street and area.";
  if (c.city.length < 2) fields.city = "Enter your city.";
  if (!/^[1-9]\d{5}$/.test(c.pincode)) fields.pincode = "Enter a 6-digit PIN code.";
  return { c, fields };
}

export async function POST(req) {
  if (!razorpayConfigured() || !hasDatabase()) {
    return NextResponse.json(
      { error: "Online payment is not available right now. Please order on WhatsApp and we'll confirm by phone.", code: "UNAVAILABLE" },
      { status: 503 }
    );
  }

  let body;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Bad request." }, { status: 400 }); }

  const q = quote(body?.qty);
  if (!q) return NextResponse.json({ error: "Quantity must be between 1 and 20." }, { status: 400 });

  const { c, fields } = validate(body || {});
  if (Object.keys(fields).length) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fields }, { status: 422 });
  }

  let order;
  try {
    order = await createOrder(c, q);
  } catch (e) {
    console.error("checkout: db", e);
    return NextResponse.json({ error: "We couldn't start your order. Please try again." }, { status: 500 });
  }

  try {
    const rz = await createRzOrder({
      amount: q.total,
      receipt: order.id,
      notes: { order_id: order.id, name: c.name, phone: c.phone, pincode: c.pincode },
    });
    await attachRzOrder(order.id, rz.id);
    return NextResponse.json({
      id: order.id,
      rzOrderId: rz.id,
      amount: q.total,
      currency: "INR",
      keyId: process.env.RAZORPAY_KEY_ID,
      totals: { subtotal: q.subtotal, shipping: q.shipping, total: q.total },
      prefill: { name: c.name, email: c.email, contact: c.phone },
    });
  } catch (e) {
    console.error("checkout: razorpay", e.status, e.message);
    await appendEvent(order.id, "razorpay_error", { status: e.status || null, message: e.message }).catch(() => {});
    return NextResponse.json(
      { error: "The payment gateway didn't respond. Please try again in a minute, or order on WhatsApp.", code: "GATEWAY" },
      { status: 502 }
    );
  }
}
