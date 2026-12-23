"use client";
import { useEffect, useRef } from "react";
import { productById, small } from "@/lib/catalogue";
import { MAX_QTY, SHIPPING, quote, rupees } from "@/lib/pricing";

export default function CartDrawer({ open, cart, canPayOnline, onClose, onUpdateQty, onRemove, onCheckout }) {
  const order = quote(cart);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div className="cart-overlay" onClick={onClose} aria-hidden="true"></div>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="bag-title">
        <div className="cart-drawer-header">
          <h2 id="bag-title" className="cart-drawer-title">Your bag</h2>
          <button ref={closeRef} type="button" className="cart-drawer-close" onClick={onClose}>Close</button>
        </div>

        <div className="cart-drawer-body">
          {!order ? (
            <div className="cart-empty">
              <p className="cart-empty-text">Your bag is empty.</p>
              <button type="button" className="btn btn-ink" onClick={onClose}>Back to the shop</button>
            </div>
          ) : (
            order.items.map((item, idx) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-img">
                  <img src={small(productById(item.id).photos[0])} alt="" width="80" height="100" />
                </div>
                <div className="cart-item-details">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-meta">{item.size}</p>
                  <div className="cart-item-qty-row">
                    <div className="qty qty-sm" role="group" aria-label="Quantity">
                      <button type="button" onClick={() => onUpdateQty(idx, item.qty - 1)} aria-label="One fewer">−</button>
                      <output aria-live="polite">{item.qty}</output>
                      <button type="button" onClick={() => onUpdateQty(idx, item.qty + 1)} aria-label="One more" disabled={item.qty >= MAX_QTY}>+</button>
                    </div>
                    <p className="cart-item-price">{rupees(item.unit * item.qty)}</p>
                  </div>
                  <button type="button" className="cart-item-remove" onClick={() => onRemove(idx)}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        {order && (
          <div className="cart-drawer-footer">
            <dl className="cart-sums">
              <div><dt>Subtotal</dt><dd>{rupees(order.subtotal)}</dd></div>
              <div><dt>Delivery</dt><dd>{order.shipping === 0 ? "Free" : rupees(order.shipping)}</dd></div>
              <div className="cart-total"><dt>Total</dt><dd>{rupees(order.total)}</dd></div>
            </dl>
            <p className="cart-shipping-note">
              {order.shipping === 0
                ? "Delivery is free on this order."
                : SHIPPING.freeFrom !== null && `Add ${rupees(SHIPPING.freeFrom * 100 - order.subtotal)} more for free delivery.`}
            </p>
            <button type="button" className="btn btn-gold btn-wide" onClick={onCheckout}>
              Checkout, {rupees(order.total)}
            </button>
            <p className="cart-secure">{canPayOnline ? "Paid securely through Razorpay: UPI, cards, net banking and wallets." : "You send the order on WhatsApp and pay after we confirm it."}</p>
          </div>
        )}
      </aside>
    </>
  );
}
