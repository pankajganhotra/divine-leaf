"use client";
import { useState, useEffect, useRef } from "react";
import { CONTACT } from "@/lib/product";
import { productById, small } from "@/lib/catalogue";
import { rupees } from "@/lib/pricing";

const RZ_SRC = "https://checkout.razorpay.com/v1/checkout.js";

/* Load checkout.js once, on demand. Resolves when window.Razorpay exists. */
let rzLoading = null;
function loadRazorpay() {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.Razorpay) return Promise.resolve();
  if (!rzLoading) {
    rzLoading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = RZ_SRC;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => { rzLoading = null; s.remove(); reject(new Error("Razorpay failed to load")); };
      document.body.appendChild(s);
    });
  }
  return rzLoading;
}

const FIELDS = [
  { k: "name", label: "Full name", ac: "name", ph: "" },
  { k: "phone", label: "Mobile number", ac: "tel", type: "tel", ph: "10-digit mobile", inputMode: "tel" },
  { k: "email", label: "Email", ac: "email", type: "email", ph: "For your receipt" },
  { k: "address", label: "House no., street and area", ac: "street-address", ph: "" },
  { k: "city", label: "City", ac: "address-level2", ph: "" },
  { k: "pincode", label: "PIN code", ac: "postal-code", ph: "6 digits", inputMode: "numeric", maxLength: 6 },
];

export default function RazorpayModal({ order, canPayOnline, onClose, onSuccess }) {
  useEffect(() => { if (canPayOnline) loadRazorpay().catch(() => {}); }, [canPayOnline]);

  const [step, setStep] = useState("details"); // details | whatsapp | done
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null); // { msg, whatsapp? }
  const [fieldErrs, setFieldErrs] = useState({});
  const [done, setDone] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", pincode: "" });
  const [orderNo, setOrderNo] = useState("");
  const pending = useRef(null); // { key, data } — reuse the server order when the visitor retries
  const firstInput = useRef(null);

  useEffect(() => { firstInput.current?.focus(); }, []);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape" && step !== "done" && !busy) onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, busy, onClose]);

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setFieldErrs((e) => ({ ...e, [k]: undefined }));
  };

  const waText = encodeURIComponent(
    `Hi Divine Leaf, I'd like to order${orderNo && ` (order ${orderNo})`}:\n` +
      order.items.map((i) => `${i.qty} × ${i.name}, ${i.size}: ${rupees(i.unit * i.qty)}`).join("\n") +
      `\nDelivery: ${order.shipping ? rupees(order.shipping) : "free"}\nTotal: ${rupees(order.total)}` +
      (form.name ? `\nName: ${form.name}` : "") + (form.phone ? `\nPhone: ${form.phone}` : "") +
      (form.address ? `\nAddress: ${form.address}, ${form.city} ${form.pincode}` : "")
  );
  const waHref = `${CONTACT.whatsapp.href}?text=${waText}`;

  async function createServerOrder() {
    const items = order.items.map(({ id, qty }) => ({ id, qty }));
    const key = JSON.stringify({ items, ...form });
    if (pending.current?.key === key) return pending.current.data;
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items, ...form }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || "Something went wrong. Please try again.");
      err.fields = data.fields;
      err.whatsapp = res.status === 503 || res.status === 502;
      throw err;
    }
    pending.current = { key, data };
    return data;
  }

  async function pay(e) {
    e.preventDefault();
    if (busy) return;
    setError(null);
    setBusy(true);
    let placed;
    try {
      placed = await createServerOrder();
      if (!placed.rzOrderId) { setOrderNo(placed.id); setStep("whatsapp"); setBusy(false); return; }
      await loadRazorpay();
    } catch (err) {
      setBusy(false);
      if (!canPayOnline && err.whatsapp) { setStep("whatsapp"); return; }
      if (err.fields) setFieldErrs(err.fields);
      setError({ msg: err.message === "Razorpay failed to load" ? "The payment window couldn't load. Check your connection and try again." : err.message, whatsapp: err.whatsapp });
      return;
    }

    const rz = new window.Razorpay({
      key: placed.keyId,
      order_id: placed.rzOrderId,
      amount: placed.amount,
      currency: placed.currency,
      name: "Divine Leaf",
      description: order.items.map((i) => `${i.name} × ${i.qty}`).join(", ").slice(0, 250),
      image: productById(order.items[0].id).photos[0],
      prefill: placed.prefill,
      notes: { order_id: placed.id },
      theme: { color: "#08231a" },
      handler: async (resp) => {
        try {
          const r = await fetch("/api/checkout/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...resp, id: placed.id }),
          });
          const d = await r.json().catch(() => ({}));
          if (!r.ok) throw new Error(d.error || "verify failed");
          pending.current = null;
          setDone({ id: d.id, city: form.city, name: form.name, total: placed.amount });
          setStep("done");
        } catch {
          // Payment went through at Razorpay; the webhook will still mark the order paid.
          pending.current = null;
          setDone({ id: placed.id, city: form.city, name: form.name, total: placed.amount, unverified: true });
          setStep("done");
        } finally {
          setBusy(false);
        }
      },
      modal: { ondismiss: () => setBusy(false) },
    });
    rz.on("payment.failed", (r) => {
      setError({ msg: `Payment didn't go through${r?.error?.description ? `: ${r.error.description}` : ""}. Try again or choose another method.` });
    });
    rz.open();
  }

  function finish() {
    onSuccess && onSuccess();
    onClose();
  }

  return (
    <div
      className="rz-modal-overlay"
      onClick={(e) => { if (e.target === e.currentTarget && step !== "done" && !busy) onClose(); }}
    >
      <div className="rz-modal" role="dialog" aria-modal="true" aria-labelledby="co-title">
        <div className="rz-modal-header">
          <h2 className="rz-modal-title" id="co-title">
            {step === "done" ? "Order confirmed" : step === "whatsapp" ? "One step left" : "Checkout"}
          </h2>
          {step !== "done" && (
            <button type="button" className="rz-modal-close" onClick={onClose} aria-label="Close checkout" disabled={busy}>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          )}
        </div>

        <div className="rz-modal-body">
          {step === "details" && (
            <form className="form-grid" onSubmit={pay} noValidate>
              {order.items.map((i) => (
                <div className="order-sum-row" key={i.id}>
                  <div className="order-sum-swatch"><img src={small(productById(i.id).photos[0])} alt="" width="64" height="80" /></div>
                  <div className="order-sum-details">
                    <div className="order-sum-name">{i.name}</div>
                    <div className="order-sum-meta">{i.size} × {i.qty}</div>
                  </div>
                  <div className="order-sum-price">{rupees(i.unit * i.qty)}</div>
                </div>
              ))}
              <div className="order-lines">
                <div className="order-line"><span>Shipping</span><span className="amt">{order.shipping === 0 ? "Free" : rupees(order.shipping)}</span></div>
                <div className="order-line total"><span>To pay</span><span className="amt">{rupees(order.total)}</span></div>
              </div>

              {FIELDS.reduce((rows, f, i) => {
                // name full width; phone+email; address full; city+pincode
                const pairs = { phone: "email", city: "pincode" };
                if (f.k === "email" || f.k === "pincode") return rows;
                const render = (fd) => (
                  <div className="form-group" key={fd.k}>
                    <label className="form-label" htmlFor={`co-${fd.k}`}>{fd.label}</label>
                    <input
                      id={`co-${fd.k}`}
                      ref={fd.k === "name" ? firstInput : undefined}
                      className={`form-input${fieldErrs[fd.k] ? " err" : ""}`}
                      type={fd.type || "text"}
                      autoComplete={fd.ac}
                      inputMode={fd.inputMode}
                      maxLength={fd.maxLength}
                      placeholder={fd.ph}
                      value={form[fd.k]}
                      aria-invalid={fieldErrs[fd.k] ? "true" : undefined}
                      aria-describedby={fieldErrs[fd.k] ? `co-${fd.k}-err` : undefined}
                      onChange={(e) => set(fd.k, fd.k === "pincode" ? e.target.value.replace(/\D/g, "").slice(0, 6) : e.target.value)}
                    />
                    {fieldErrs[fd.k] && <span className="co-field-err" id={`co-${fd.k}-err`}>{fieldErrs[fd.k]}</span>}
                  </div>
                );
                const partner = pairs[f.k] && FIELDS.find((x) => x.k === pairs[f.k]);
                rows.push(partner
                  ? <div className="form-row" key={`row-${i}`}>{render(f)}{render(partner)}</div>
                  : render(f));
                return rows;
              }, [])}

              {error && (
                <div className="co-error" role="alert">
                  <p>{error.msg}</p>
                  {error.whatsapp && (
                    <a href={waHref} target="_blank" rel="noreferrer">Order on WhatsApp ({CONTACT.whatsapp.label})</a>
                  )}
                </div>
              )}

              <button type="submit" className="btn-rz-pay" disabled={busy}>
                {!canPayOnline ? "Order on WhatsApp" : busy ? "Opening secure payment…" : `Pay ${rupees(order.total)}`}
              </button>
              <p className="rz-powered">{canPayOnline ? "UPI, cards, net banking and wallets through Razorpay. Your card details never reach our server." : "You pay only after Divine Leaf confirms your order."}</p>
            </form>
          )}

          {step === "whatsapp" && (
            <div className="success-screen">
              <div className="success-title">Send your order on WhatsApp.</div>
              <p className="success-sub">Your details are already filled in. Nothing is ordered until you send the message and Divine Leaf replies. We keep these details to match your message.</p>
              <a className="btn-primary" href={waHref} target="_blank" rel="noreferrer">Open WhatsApp</a>
            </div>
          )}

          {step === "done" && done && (
            <div className="success-screen">
              <div className="success-title">Thank you{done.name ? `, ${done.name.split(" ")[0]}` : ""}.</div>
              <p className="success-sub">
                {done.unverified
                  ? "Your payment went through. We're confirming it with the bank and will email you shortly."
                  : `We've received ${rupees(done.total)}. We'll pack your henna for ${done.city} and send the tracking number once it ships.`}
              </p>
              <p className="success-order-id">Order number <strong>{done.id}</strong></p>
              <button type="button" className="btn-primary" onClick={finish}>Done</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
