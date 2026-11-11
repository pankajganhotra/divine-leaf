"use client";
import { useEffect, useRef } from "react";
import { PRODUCT, PRICING } from "@/lib/product";

const { shippingThreshold: SHIPPING_THRESHOLD, shippingCost: SHIPPING_COST } = PRICING;

export default function CartDrawer({ open, cart, price, onClose, onUpdateQty, onRemove, onCheckout }) {
  const subtotal = cart.reduce((s, i) => s + i.qty * price, 0);
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
      <div className={`cart-overlay ${open ? "open" : ""}`} onClick={onClose} aria-hidden="true"></div>
      <aside
        className={`cart-drawer ${open ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        {...(!open ? { inert: "" } : {})}
      >
        <div className="cart-drawer-header">
          <h2 id="bag-title" className="cart-drawer-title">Your bag</h2>
          <button ref={closeRef} type="button" className="cart-drawer-close" onClick={onClose}>Close</button>
        </div>

        <div className="cart-drawer-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <p className="cart-empty-text">Your bag is empty.</p>
              <button type="button" className="btn btn-ink" onClick={onClose}>Back to the shop</button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-img">
                  <img src={PRODUCT.img} alt="" width="80" height="100" />
                </div>
                <div className="cart-item-details">
                  <p className="cart-item-name">{PRODUCT.name}</p>
                  <p className="cart-item-meta">{PRODUCT.meta}</p>
                  <div className="cart-item-qty-row">
                    <div className="qty qty-sm" role="group" aria-label="Quantity">
                      <button type="button" onClick={() => onUpdateQty(idx, item.qty - 1)} aria-label="One pack fewer">−</button>
                      <output aria-live="polite">{item.qty}</output>
                      <button type="button" onClick={() => onUpdateQty(idx, item.qty + 1)} aria-label="One pack more" disabled={item.qty >= 20}>+</button>
                    </div>
                    <p className="cart-item-price">₹{item.qty * price}</p>
                  </div>
                  <button type="button" className="cart-item-remove" onClick={() => onRemove(idx)}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <dl className="cart-sums">
              <div><dt>Subtotal</dt><dd>₹{subtotal}</dd></div>
              <div><dt>Delivery</dt><dd>{shipping === 0 ? "Free" : `₹${shipping}`}</dd></div>
              <div className="cart-total"><dt>Total</dt><dd>₹{total}</dd></div>
            </dl>
            <p className="cart-shipping-note">
              {shipping === 0
                ? "Delivery is free on this order."
                : `Add ₹${SHIPPING_THRESHOLD - subtotal} more for free delivery.`}
            </p>
            <button type="button" className="btn btn-gold btn-wide" onClick={() => onCheckout({ subtotal, shipping, total })}>
              Checkout, ₹{total}
            </button>
            <p className="cart-secure">Paid securely through Razorpay: UPI, cards, net banking and wallets.</p>
          </div>
        )}
      </aside>
    </>
  );
}
