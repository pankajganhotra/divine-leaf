"use client";
import { useState, useEffect, useCallback } from "react";
import CartDrawer from "@/components/CartDrawer";
import RazorpayModal from "@/components/RazorpayModal";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Difference from "@/components/sections/Difference";
import Product from "@/components/sections/Product";
import Ritual from "@/components/sections/Ritual";
import Benefits from "@/components/sections/Benefits";
import Ingredients from "@/components/sections/Ingredients";
import Pricing from "@/components/sections/Pricing";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { PRODUCT, PRICING } from "@/lib/product";

const { price, oldPrice, shippingThreshold, shippingCost } = PRICING;

export function totalsFor(qty) {
  const subtotal = price * qty;
  const shipping = subtotal >= shippingThreshold ? 0 : shippingCost;
  return { subtotal, shipping, total: subtotal + shipping };
}

/* Staggered entrance for the parts of each section. Content is visible without JS
   and under reduced motion: the hidden start state only exists inside
   `html.js` + prefers-reduced-motion: no-preference (see styles.css). */
function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px 12% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function Landing({ canPayOnline }) {
  const [cart, setCart] = useState([]);
  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem("dl_cart") || "[]")); } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem("dl_cart", JSON.stringify(cart)); } catch {}
  }, [cart]);

  const [qty, setQty] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [rzOpen, setRzOpen] = useState(false);
  const [rzTotals, setRzTotals] = useState(null);
  const [checkoutQty, setCheckoutQty] = useState(1);
  const [toast, setToast] = useState({ show: false, msg: "" });

  useReveal();

  const totalCartQty = cart.reduce((s, i) => s + i.qty, 0);

  const showToast = useCallback((msg) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 2600);
  }, []);

  const addToCart = (n = qty) => {
    setCart((c) => {
      const idx = c.findIndex((i) => i.id === PRODUCT.id);
      if (idx >= 0) {
        const next = [...c];
        next[idx] = { ...next[idx], qty: Math.min(20, next[idx].qty + n) };
        return next;
      }
      return [...c, { id: PRODUCT.id, qty: n }];
    });
    showToast(n === 1 ? "One pack added to your bag" : `${n} packs added to your bag`);
    setCartOpen(true);
  };

  const updateQty = (idx, newQty) => {
    if (newQty < 1) { removeItem(idx); return; }
    setCart((c) => { const n = [...c]; n[idx] = { ...n[idx], qty: Math.min(20, newQty) }; return n; });
  };
  const removeItem = (idx) => setCart((c) => c.filter((_, i) => i !== idx));

  const openCheckout = (n) => {
    setCheckoutQty(n);
    setRzTotals(totalsFor(n));
    setRzOpen(true);
  };

  const handleCheckout = () => { setCartOpen(false); openCheckout(totalCartQty); };
  const buyNow = (n = qty) => { setCart([{ id: PRODUCT.id, qty: n }]); openCheckout(n); };
  const handleSuccess = () => { setCart([]); };

  return (
    <>
      <Header totalCartQty={totalCartQty} onOpenCart={() => setCartOpen(true)} />

      <main id="main">
        <Hero onBuy={() => buyNow(1)} />
        <Difference />
        <Product
          qty={qty}
          setQty={setQty}
          price={price}
          oldPrice={oldPrice}
          onBuyNow={() => buyNow(qty)}
          onAddToCart={() => addToCart(qty)}
        />
        <Ritual />
        <Benefits />
        <Ingredients />
        <Pricing onBuy={buyNow} totalsFor={totalsFor} />
        <Faq />
        <Contact />
      </main>
      <Footer />

      <CartDrawer
        open={cartOpen}
        cart={cart}
        price={price}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onCheckout={handleCheckout}
      />

      {rzOpen && rzTotals && (
        <RazorpayModal
          canPayOnline={canPayOnline}
          totals={rzTotals}
          qty={checkoutQty}
          onClose={() => setRzOpen(false)}
          onSuccess={handleSuccess}
        />
      )}

      <div className={`toast ${toast.show ? "show" : ""}`} role="status" aria-live="polite">{toast.msg}</div>
    </>
  );
}
