"use client";
import { useState, useEffect } from "react";
import CartDrawer from "@/components/CartDrawer";
import RazorpayModal from "@/components/RazorpayModal";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Difference from "@/components/sections/Difference";
import Range from "@/components/sections/Range";
import Product from "@/components/sections/Product";
import Ritual from "@/components/sections/Ritual";
import Benefits from "@/components/sections/Benefits";
import Ingredients from "@/components/sections/Ingredients";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { HENNA, productById } from "@/lib/catalogue";
import { MAX_QTY, quote } from "@/lib/pricing";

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
    try {
      const saved = JSON.parse(localStorage.getItem("dl_cart") || "[]");
      setCart(saved.filter((i) => quote([i]))); // drops products we no longer sell
    } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem("dl_cart", JSON.stringify(cart)); } catch {}
  }, [cart]);

  const [selected, setSelected] = useState(HENNA.id);
  const select = (id) => {
    setSelected(id);
    document.getElementById("product").scrollIntoView();
  };
  /* Product pages link here as /?p=<id>#product */
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("p");
    if (productById(id)) setSelected(id);
  }, []);
  const [cartOpen, setCartOpen] = useState(false);
  const [rzOpen, setRzOpen] = useState(false);

  useReveal();

  const totalCartQty = cart.reduce((s, i) => s + i.qty, 0);

  const addToCart = (id, n = 1) => {
    setCart((c) => {
      const has = c.some((i) => i.id === id);
      return has
        ? c.map((i) => (i.id === id ? { ...i, qty: Math.min(MAX_QTY, i.qty + n) } : i))
        : [...c, { id, qty: n }];
    });
    setCartOpen(true);
  };

  const updateQty = (idx, newQty) => {
    if (newQty < 1) { removeItem(idx); return; }
    setCart((c) => { const n = [...c]; n[idx] = { ...n[idx], qty: Math.min(MAX_QTY, newQty) }; return n; });
  };
  const removeItem = (idx) => setCart((c) => c.filter((_, i) => i !== idx));

  const handleCheckout = () => { setCartOpen(false); setRzOpen(true); };
  const handleSuccess = () => setCart([]);
  const buyNow = (id, n) => { setCart([{ id, qty: n }]); setRzOpen(true); };

  return (
    <>
      <Header totalCartQty={totalCartQty} onOpenCart={() => setCartOpen(true)} />

      <main id="main">
        <Hero onBuy={() => buyNow(HENNA.id, 1)} />
        <Difference />
        <Range onSelect={select} onAdd={addToCart} />
        <Product key={selected} product={productById(selected)} onBuyNow={buyNow} onAddToCart={addToCart} />
        <Ritual />
        <Benefits />
        <Ingredients />
        <Faq />
        <Contact />
      </main>
      <Footer />

      <CartDrawer
        open={cartOpen}
        cart={cart}
        canPayOnline={canPayOnline}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onCheckout={handleCheckout}
      />

      {rzOpen && quote(cart) && (
        <RazorpayModal
          canPayOnline={canPayOnline}
          order={quote(cart)}
          onClose={() => setRzOpen(false)}
          onSuccess={handleSuccess}
        />
      )}
    </>
  );
}
