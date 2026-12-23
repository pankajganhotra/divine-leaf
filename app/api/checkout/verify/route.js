import { NextResponse } from "next/server";
import { toCms } from "@/lib/cms-api";

export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const { status, data } = await toCms("/verify", { id: b.id, paymentId: b.razorpay_payment_id, signature: b.razorpay_signature });
  return NextResponse.json(data, { status });
}
