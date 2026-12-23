import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrder, allowedNext, FULFILMENT_LABEL, PAYMENT_LABEL } from "@/lib/orders";
import { updateOrderAction, reconcileAction } from "../../actions";
import { TopBar, PayBadge, FulBadge, inr, istDate } from "../../ui";
import CopyButton from "../../CopyButton";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function describe(e) {
  switch (e.type) {
    case "created": return "Order placed on the website";
    case "razorpay_order": return `Sent to Razorpay (${e.rzOrderId})`;
    case "razorpay_error": return `Razorpay refused the order: ${e.message}`;
    case "paid": return `Payment received${e.source === "webhook" ? " (Razorpay webhook)" : e.source === "reconcile" ? " (checked with Razorpay)" : ""}`;
    case "payment_failed": return `Payment attempt failed${e.reason ? `: ${e.reason}` : ""}`;
    case "refunded": return `Refunded${e.amount ? ` ${inr(e.amount)}` : ""}`;
    case "status": return `${FULFILMENT_LABEL[e.from]} → ${FULFILMENT_LABEL[e.to]}`;
    case "shipping_details": return `Shipping details: ${[e.courier, e.trackingNo].filter(Boolean).join(" · ") || "cleared"}`;
    case "note": return "Note updated";
    case "reconciled": return `Checked with Razorpay: ${e.result}`;
    default: return e.type;
  }
}

export default async function OrderPage({ params, searchParams }) {
  const order = await getOrder(decodeURIComponent(params.id));
  if (!order) notFound();
  const next = allowedNext(order);
  const waitingOnPayment = order.payment_status !== "paid" && order.fulfilment_status === "new";
  const msg = searchParams?.msg;
  const err = searchParams?.err;
  const address = [order.name, order.address, `${order.city}${order.state ? ", " + order.state : ""} ${order.pincode}`, order.phone].join("\n");
  const events = [...(order.events || [])].reverse();

  return (
    <>
      <TopBar />
      <main className="adm-col adm-main">
        <p className="adm-crumb"><Link href="/admin">← All orders</Link></p>
        <div className="adm-head">
          <div>
            <h1 className="adm-h1">Order {order.id}</h1>
            <p className="adm-sub">
              Placed {istDate(order.created_at)} · <PayBadge s={order.payment_status} /> <FulBadge s={order.fulfilment_status} />
            </p>
          </div>
        </div>

        {msg && <p className="adm-ok" role="status">{msg === "saved" ? "Saved." : msg}</p>}
        {err && <p className="adm-err" role="alert">{err}</p>}

        <div className="adm-detail">
          <div className="adm-stack">
            <section className="adm-panel" aria-labelledby="ship-h">
              <div className="adm-panel-head">
                <h2 id="ship-h">Ship to</h2>
                <CopyButton text={address} label="Copy address" />
              </div>
              <address className="adm-address">
                <strong>{order.name}</strong>
                {order.address}<br />
                {order.city}{order.state ? `, ${order.state}` : ""} <span className="num">{order.pincode}</span>
              </address>
              <dl className="adm-dl">
                <dt>Phone</dt>
                <dd><a href={`tel:${order.phone}`} className="num">{order.phone}</a> · <a href={`https://wa.me/${order.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp</a></dd>
                <dt>Email</dt>
                <dd><a href={`mailto:${order.email}?subject=${encodeURIComponent("Your Divine Leaf order " + order.id)}`}>{order.email}</a></dd>
              </dl>
            </section>

            <section className="adm-panel" aria-labelledby="items-h">
              <h2 id="items-h">In the box</h2>
              <table className="adm-lines">
                <tbody>
                  {order.items.map((i) => (
                    <tr key={i.id}><td>{i.name}, {i.size} × <span className="num">{i.qty}</span></td><td className="r num">{inr(i.unit * i.qty)}</td></tr>
                  ))}
                  <tr><td>Shipping</td><td className="r num">{order.shipping === 0 ? "Free" : inr(order.shipping)}</td></tr>
                  <tr className="adm-lines-total"><td>Total charged</td><td className="r num">{inr(order.total)}</td></tr>
                </tbody>
              </table>
            </section>

            <section className="adm-panel" aria-labelledby="rz-h">
              <div className="adm-panel-head">
                <h2 id="rz-h">Payment</h2>
                {order.rz_order_id && (
                  <form action={reconcileAction}>
                    <input type="hidden" name="id" value={order.id} />
                    <button type="submit" className="adm-btn adm-btn-quiet adm-btn-sm">Check with Razorpay</button>
                  </form>
                )}
              </div>
              <dl className="adm-dl">
                <dt>Status</dt>
                <dd>{PAYMENT_LABEL[order.payment_status]}</dd>
                <dt>Razorpay order</dt>
                <dd>{order.rz_order_id ? <a href={`https://dashboard.razorpay.com/app/orders/${order.rz_order_id}`} target="_blank" rel="noreferrer" className="num">{order.rz_order_id}</a> : "Not created"}</dd>
                <dt>Payment</dt>
                <dd>{order.rz_payment_id ? <a href={`https://dashboard.razorpay.com/app/payments/${order.rz_payment_id}`} target="_blank" rel="noreferrer" className="num">{order.rz_payment_id}</a> : "None yet"}</dd>
              </dl>
              {order.payment_status === "paid" && (
                <p className="adm-dim-p">Refunds are made in the Razorpay dashboard; this order updates itself when Razorpay confirms the refund.</p>
              )}
            </section>
          </div>

          <div className="adm-stack">
            <section className="adm-panel adm-panel-key" aria-labelledby="ful-h">
              <h2 id="ful-h">Fulfilment</h2>
              <form action={updateOrderAction} className="adm-form">
                <input type="hidden" name="id" value={order.id} />
                <fieldset className="adm-choice">
                  <legend>Status</legend>
                  {[order.fulfilment_status, ...next].map((s) => (
                    <label key={s} className="adm-radio">
                      <input type="radio" name="status" value={s} defaultChecked={s === order.fulfilment_status} />
                      <span>{s === order.fulfilment_status ? `${FULFILMENT_LABEL[s]} (now)` : FULFILMENT_LABEL[s]}</span>
                    </label>
                  ))}
                </fieldset>
                {waitingOnPayment && (
                  <p className="adm-dim-p">Packing and shipping unlock once payment is received.</p>
                )}
                <div className="adm-form-row">
                  <label className="adm-field">
                    <span>Courier</span>
                    <input name="courier" defaultValue={order.courier || ""} placeholder="Delhivery, India Post…" list="couriers" />
                    <datalist id="couriers">
                      <option value="Delhivery" /><option value="India Post" /><option value="Blue Dart" />
                      <option value="DTDC" /><option value="Ekart" /><option value="Shiprocket" /><option value="Xpressbees" />
                    </datalist>
                  </label>
                  <label className="adm-field">
                    <span>Tracking number</span>
                    <input name="tracking_no" defaultValue={order.tracking_no || ""} autoComplete="off" />
                  </label>
                </div>
                <label className="adm-field">
                  <span>Note (only you see this)</span>
                  <textarea name="admin_note" rows={3} defaultValue={order.admin_note || ""} />
                </label>
                <button type="submit" className="adm-btn adm-btn-primary">Save changes</button>
              </form>
            </section>

            <section className="adm-panel" aria-labelledby="hist-h">
              <h2 id="hist-h">History</h2>
              <ol className="adm-timeline">
                {events.map((e, i) => (
                  <li key={i}>
                    <time dateTime={e.at} className="num">{istDate(e.at, { dateStyle: "short", timeStyle: "short" })}</time>
                    <span>{describe(e)}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
