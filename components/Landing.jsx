"use client";
import { useState, useEffect } from "react";
import CartDrawer from "@/components/CartDrawer";
import RazorpayModal from "@/components/RazorpayModal";
import Header from "@/components/sections/Header";
import SocialRail from "@/components/sections/SocialRail";
import Hero from "@/components/sections/Hero";
import Difference from "@/components/sections/Difference";
import Pillars from "@/components/sections/Pillars";
import Promise from "@/components/sections/Promise";
import About from "@/components/sections/About";
import Product from "@/components/sections/Product";
import HowTo from "@/components/sections/HowTo";
import Ingredients from "@/components/sections/Ingredients";
import Benefits from "@/components/sections/Benefits";
import EarlyAccess from "@/components/sections/EarlyAccess";
import SocialCTA from "@/components/sections/SocialCTA";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { PRODUCT, PRICING, RAZORPAY_KEY } from "@/lib/product";

const SHIPPING_THRESHOLD = PRICING.shippingThreshold;
const SHIPPING_COST = PRICING.shippingCost;

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal, .reveal-stagger").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function Landing() {
  const price = PRICING.price;
  const oldPrice = PRICING.oldPrice;
  const rzKey = RAZORPAY_KEY;

  const [cart, setCart] = useState([]);
  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem("dl_cart") || "[]")); } catch {}
  }, []);
  useEffect(() => { localStorage.setItem("dl_cart", JSON.stringify(cart)); }, [cart]);

  const [qty, setQty] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [rzOpen, setRzOpen] = useState(false);
  const [rzTotals, setRzTotals] = useState(null);
  const [toast, setToast] = useState({ show: false, msg: "" });
  const [activeThumb, setActiveThumb] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  useReveal();

  const totalCartQty = cart.reduce((s, i) => s + i.qty, 0);

  const showToast = (msg) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 3000);
  };

  const addToCart = () => {
    setCart((c) => {
      const idx = c.findIndex((i) => i.id === PRODUCT.id);
      if (idx >= 0) {
        const n = [...c]; n[idx] = { ...n[idx], qty: n[idx].qty + qty }; return n;
      }
      return [...c, { id: PRODUCT.id, qty }];
    });
    showToast(`Added ×${qty} Golden Henna to cart`);
    setCartOpen(true);
  };

  const updateQty = (idx, newQty) => {
    if (newQty < 1) { removeItem(idx); return; }
    setCart((c) => { const n = [...c]; n[idx] = { ...n[idx], qty: newQty }; return n; });
  };
  const removeItem = (idx) => setCart((c) => c.filter((_, i) => i !== idx));

  const handleCheckout = (totals) => { setRzTotals(totals); setCartOpen(false); setRzOpen(true); };
  const handleSuccess = () => { setCart([]); setRzOpen(false); };

  const buyNow = () => {
    const subtotal = price * qty;
    const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    setCart([{ id: PRODUCT.id, qty }]);
    setRzTotals({ subtotal, shipping, total: subtotal + shipping });
    setRzOpen(true);
  };

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <Header
        totalCartQty={totalCartQty}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onOpenCart={() => setCartOpen(true)}
      />

      <SocialRail />

      <main id="main" role="main">
        <Hero scrollTo={scrollTo} />
        <Difference />
        <Pillars />
        <Promise />
        <About scrollTo={scrollTo} />
        <Product
          activeThumb={activeThumb}
          setActiveThumb={setActiveThumb}
          qty={qty}
          setQty={setQty}
          price={price}
          oldPrice={oldPrice}
          onBuyNow={buyNow}
          onAddToCart={addToCart}
        />
        <HowTo />
        <Ingredients />
        <Benefits />
        <EarlyAccess />
        <SocialCTA />
        <Contact />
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
            totals={rzTotals}
            rzKey={rzKey}
            onClose={() => setRzOpen(false)}
            onSuccess={handleSuccess}
          />
        )}

        <div className={`toast ${toast.show ? "show" : ""}`}>{toast.msg}</div>
      </main>
    </>
  );
}
