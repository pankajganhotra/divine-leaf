import { NextResponse } from "next/server";
import cms from "@/lib/cms";
import { toCms } from "@/lib/cms-api";

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Bad request." }, { status: 400 }); }
  const { items, name, email, phone, address, city, pincode } = b || {};
  const { status, data } = await toCms("/orders", { items, customer: { name, email, phone, address, city, pincode }, channel: cms.payOnline ? "razorpay" : "whatsapp" });
  // anything but a normal answer: the page then offers WhatsApp
  if (status >= 500 || status === 404) return NextResponse.json({ error: "We couldn't start your order. Please order on WhatsApp." }, { status: 503 });
  return NextResponse.json(status < 300 ? { ...data, prefill: { name, email, contact: phone } } : data, { status });
}
