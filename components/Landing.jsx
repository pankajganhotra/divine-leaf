"use client";
import { useState, useEffect } from "react";
import { Icon, renderIcon } from "@/components/Icon";
import CartDrawer from "@/components/CartDrawer";
import RazorpayModal from "@/components/RazorpayModal";
import { PRODUCT, PRICING, SOCIALS, CONTACT, RAZORPAY_KEY } from "@/lib/product";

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
  const productImages = PRODUCT.images;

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

  const PROMISE_FEATURES = PRODUCT.promises;

  return (
    <>
      <header role="banner">
        <div className="announce" role="region" aria-label="Site announcements">
          <div className="announce-track" aria-hidden="false">
            <span>✦ Clean Beauty · Herbal Luxury · Modern Transformation</span>
            <span className="dot">✦</span>
            <span>Luxury Herbal Hair Colour, Redefined — first time in India</span>
            <span className="dot">✦</span>
            <span>Beyond Mehendi. Beyond Chemicals.</span>
            <span className="dot">✦</span>
            <span>Free delivery on orders above ₹499</span>
            <span className="dot">✦</span>
            <span>30-day satisfaction guarantee</span>
            <span className="dot">✦</span>
            <span>✦ Clean Beauty · Herbal Luxury · Modern Transformation</span>
            <span className="dot">✦</span>
            <span>Luxury Herbal Hair Colour, Redefined — first time in India</span>
            <span className="dot">✦</span>
            <span>Beyond Mehendi. Beyond Chemicals.</span>
            <span className="dot">✦</span>
            <span>Free delivery on orders above ₹499</span>
            <span className="dot">✦</span>
            <span>30-day satisfaction guarantee</span>
            <span className="dot">✦</span>
          </div>
        </div>

        <nav aria-label="Primary navigation">
          <a className="brand" href="#main" aria-label="Divine Leaf home">
            <div className="brand-emblem" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path d="M16 4c6 0 10 4 10 10s-4 14-10 14S6 22 6 14 10 4 16 4Z" stroke="currentColor" strokeWidth="1.2" />
                <path d="M16 6v22M16 12c-2 1-4 3-5 5M16 12c2 1 4 3 5 5M16 18c-2 1-3 2-4 4M16 18c2 1 3 2 4 4" stroke="currentColor" strokeWidth="1" opacity="0.7" />
              </svg>
            </div>
            <div className="brand-text">
              <div className="brand-name">Divine Leaf</div>
              <div className="brand-tag">Pure Gold &amp; Organic Henna</div>
            </div>
          </a>

          <ul className="nav-links" role="menubar">
            {[
              { href: "#product", label: "Shop" },
              { href: "#about", label: "Our Story" },
              { href: "#how-to", label: "How To Use" },
              { href: "#reviews", label: "Reviews" },
              { href: "#follow", label: "Follow" },
              { href: "#contact", label: "Contact" },
            ].map((l) => (
              <li key={l.href} role="none">
                <a role="menuitem" href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>

          <div className="nav-right">
            <a className="nav-phone" href={CONTACT.phone.href} aria-label="Call Divine Leaf">
              <Icon.Phone width="13" height="13" /> {CONTACT.phone.label}
            </a>
            <button className="btn-cart-nav" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${totalCartQty} items`}>
              <Icon.Cart width="14" height="14" /> Cart
              {totalCartQty > 0 && <span className="cart-badge">{totalCartQty}</span>}
            </button>
            <button
              className={`nav-burger ${mobileMenuOpen ? "open" : ""}`}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((o) => !o)}
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </nav>

        <div className={`mobile-menu-backdrop ${mobileMenuOpen ? "open" : ""}`} onClick={() => setMobileMenuOpen(false)}></div>
        <aside className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`} aria-label="Mobile navigation" aria-hidden={!mobileMenuOpen}>
          <div className="mobile-menu-head">
            <div>
              <div className="brand-name">Divine Leaf</div>
              <div className="brand-tag">Pure Gold &amp; Organic</div>
            </div>
            <button className="mobile-menu-close" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)}>×</button>
          </div>
          <ul className="mobile-menu-links">
            {[
              { href: "#product", label: "Shop" },
              { href: "#about", label: "Our Story" },
              { href: "#how-to", label: "How To Use" },
              { href: "#reviews", label: "Reviews" },
              { href: "#contact", label: "Contact" },
            ].map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setMobileMenuOpen(false)}>{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="mobile-menu-foot">
            <a className="nav-phone" href={CONTACT.phone.href}>
              <Icon.Phone width="13" height="13" /> {CONTACT.phone.label}
            </a>
            <div className="mobile-socials">
              <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon.Instagram /></a>
              <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon.Facebook /></a>
              <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Icon.YouTube /></a>
            </div>
          </div>
        </aside>
      </header>

      <aside className="social-rail" aria-label="Social media links">
        <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Follow on Instagram"><Icon.Instagram /></a>
        <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Like on Facebook"><Icon.Facebook /></a>
        <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer" aria-label="Subscribe on YouTube"><Icon.YouTube /></a>
      </aside>

      <main id="main" role="main">
        {/* ── HERO ── */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-bg-leaves" aria-hidden="true">
            <svg className="leaf-tl" viewBox="0 0 200 200" fill="none">
              <path d="M100 10 C170 20 190 80 180 130 C170 170 130 190 80 180 C40 170 20 130 30 90 C50 40 70 20 100 10Z" stroke="currentColor" strokeWidth="0.8" />
              <path d="M100 10 L100 190" stroke="currentColor" strokeWidth="0.4" />
              <path d="M100 50 Q60 80 30 100" stroke="currentColor" strokeWidth="0.4" />
              <path d="M100 90 Q60 120 35 140" stroke="currentColor" strokeWidth="0.4" />
              <path d="M100 50 Q140 80 170 100" stroke="currentColor" strokeWidth="0.4" />
              <path d="M100 90 Q140 120 165 140" stroke="currentColor" strokeWidth="0.4" />
            </svg>
            <svg className="leaf-br" viewBox="0 0 200 200" fill="none">
              <path d="M100 10 C170 20 190 80 180 130 C170 170 130 190 80 180 C40 170 20 130 30 90 C50 40 70 20 100 10Z" stroke="currentColor" strokeWidth="0.8" />
              <path d="M100 10 L100 190" stroke="currentColor" strokeWidth="0.4" />
              <path d="M100 50 Q60 80 30 100" stroke="currentColor" strokeWidth="0.4" />
              <path d="M100 90 Q60 120 35 140" stroke="currentColor" strokeWidth="0.4" />
              <path d="M100 50 Q140 80 170 100" stroke="currentColor" strokeWidth="0.4" />
              <path d="M100 90 Q140 120 165 140" stroke="currentColor" strokeWidth="0.4" />
            </svg>
          </div>
          <div className="hero-grid">
            <div className="hero-left">
              <div className="hero-pre">Introducing · First Time in India</div>
              <h1 className="hero-title" id="hero-title">
                Luxury Herbal
                <span className="accent">Hair Colour, Redefined</span>
                <span className="small">Beyond Mehendi. Beyond Chemicals.</span>
              </h1>
              <p className="hero-sub">
                India's premium <em>organic golden brown henna.</em> A category-defining
                clean-beauty ritual — soft golden herbal glow, deep conditioning, real
                strength. The future of herbal hair transformation, made for the modern
                conscious consumer.
              </p>
              <div className="hero-cta">
                <button className="btn-primary" onClick={() => scrollTo("product")}>
                  Shop Golden Henna <Icon.Arrow />
                </button>
                <button className="btn-ghost" onClick={() => scrollTo("how-to")}>How To Use</button>
              </div>
              <div className="hero-meta">
                <div className="hero-meta-item">
                  <div>
                    <div className="hero-meta-num">100%</div>
                    <div className="hero-meta-lbl">Organic<br />Certified</div>
                  </div>
                </div>
                <div className="hero-meta-item">
                  <div>
                    <div className="hero-meta-num">0</div>
                    <div className="hero-meta-lbl">Chemicals<br />Ammonia · Peroxide</div>
                  </div>
                </div>
                <div className="hero-meta-item">
                  <div>
                    <div className="hero-meta-num">100g</div>
                    <div className="hero-meta-lbl">Single Pack<br />Made in India</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-right">
              <div className="hero-product">
                <div className="hero-product-ring" aria-hidden="true"></div>
                <div className="hero-product-ring-inner" aria-hidden="true"></div>
                <div className="hero-product-frame">
                  <span className="hero-corner tl"></span>
                  <span className="hero-corner tr"></span>
                  <span className="hero-corner bl"></span>
                  <span className="hero-corner br"></span>
                  <img
                    src="/uploads/divine-leaf-golden-poster.webp"
                    alt="Divine Leaf Organic Golden Henna — luxury herbal hair colour, pure gold & organic"
                    width="600" height="720"
                    fetchPriority="high" decoding="async"
                  />
                </div>
                <div className="hero-medal" aria-label="100% Natural Chemical Free">
                  <div>
                    <strong>100%</strong>
                    Natural<br />Chemical<br />Free
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── DIVINE LEAF DIFFERENCE ── */}
        <section className="difference" aria-labelledby="difference-title">
          <div className="difference-head reveal">
            <div className="eyebrow">— The Divine Leaf Difference</div>
            <h2 id="difference-title">
              Not another mehendi.<br />A <em>new category</em> of clean luxury.
            </h2>
            <p>Divine Leaf is not competing with ordinary mehendi — we are creating an entirely new premium herbal hair colour category in India, at the intersection of clean beauty, holistic wellness and luxury self-care.</p>
          </div>
          <div className="difference-grid reveal-stagger">
            <div className="difference-col difference-then">
              <div className="difference-label">Ordinary Mehendi</div>
              <ul>
                <li>Harsh red-orange tone</li>
                <li>Dries and dulls hair</li>
                <li>Traditional, dated packaging</li>
                <li>No premium positioning</li>
                <li>Single-use, routine product</li>
              </ul>
            </div>
            <div className="difference-col difference-now">
              <div className="difference-label">Divine Leaf</div>
              <ul>
                <li>Soft, sophisticated golden glow</li>
                <li>Nourishes, conditions, strengthens</li>
                <li>Modern, premium clean-beauty design</li>
                <li>Luxury wellness experience</li>
                <li>A category-defining ritual</li>
              </ul>
            </div>
          </div>
          <blockquote className="difference-quote reveal">
            “We are building a category-defining herbal beauty brand that transforms hair colouring from a damaging routine into a luxurious wellness experience.”
            <cite>— Divine Leaf, brand vision</cite>
          </blockquote>
        </section>

        {/* ── BRAND POSITIONING PILLARS ── */}
        <section className="pillars" aria-labelledby="pillars-title">
          <div className="pillars-head reveal">
            <div className="eyebrow">— Where Divine Leaf Sits</div>
            <h2 id="pillars-title">Five pillars of <em>modern beauty</em></h2>
            <p>Divine Leaf lives at the intersection of the trends shaping the next decade of Indian beauty.</p>
          </div>
          <div className="pillars-grid reveal-stagger">
            {[
              { t: "Clean Beauty", d: "Free from harsh chemicals, ammonia, peroxide and parabens — only what your hair actually needs." },
              { t: "Herbal Luxury", d: "Premium positioning, modern design and an elevated ritual — not a traditional kitchen remedy." },
              { t: "Conscious Consumerism", d: "For consumers actively moving away from synthetic dyes toward wellness-led self-care." },
              { t: "Wellness-Led Self-Care", d: "Hair colouring as a nourishing, restorative ritual — not damage you live with." },
              { t: "Premium Lifestyle", d: "A modern brand for urban, millennial and Gen Z consumers who choose quality and authenticity." },
            ].map((p, i) => (
              <article className="pillar" key={p.t}>
                <span className="pillar-num">0{i + 1}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── PROMISE BENTO ── */}
        <section className="promise" aria-labelledby="promise-title">
          <div className="promise-head reveal">
            <h2 id="promise-title">Six promises<br />on every <em>pack.</em></h2>
            <p>The same six guarantees stamped on our packaging — your hair, naturally golden, naturally strong.</p>
          </div>
          <div className="promise-grid reveal-stagger">
            {PROMISE_FEATURES.map((f, i) => (
              <div className="promise-card" key={f.name}>
                <span className="promise-num">No. {String(i + 1).padStart(2, "0")}</span>
                <div className="promise-icon">{renderIcon(f.icon)}</div>
                <h3 className="promise-name">{f.name}</h3>
                <p className="promise-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section className="about" id="about" aria-labelledby="about-title">
          <div className="about-grid">
            <div className="about-img-wrap reveal">
              <img
                src="/uploads/divine-leaf-poster-2.webp"
                alt="Divine Leaf — inspired by nature and tradition"
                loading="lazy" decoding="async"
                width="600" height="750"
              />
              <div className="about-img-tag">est. 2024 · made in India</div>
            </div>
            <div className="about-content reveal">
              <div className="about-eyebrow">— Our Story</div>
              <h2 id="about-title">A modern beauty <em>movement,</em><br />rooted in Indian heritage.</h2>
              <p className="about-text">
                Divine Leaf represents the future of conscious beauty in India. As consumers
                consciously move away from harsh chemicals and damaging hair colour,
                Divine Leaf emerges at the intersection of <strong>clean beauty, holistic
                wellness and luxury self-care</strong> — for those who seek elegance,
                authenticity and wellness-led transformation.
              </p>
              <p className="about-text">
                Every leaf is hand-selected, sun-dried and stone-milled. No ammonia.
                No peroxide. No parabens. Just <strong>botanical purity</strong>, a soft
                golden herbal glow and the quiet confidence of natural beauty —
                redefined for modern India.
              </p>
              <div className="about-stats">
                <div>
                  <div className="about-stat-num">100g</div>
                  <div className="about-stat-lbl">Single Pack</div>
                </div>
                <div>
                  <div className="about-stat-num">2h</div>
                  <div className="about-stat-lbl">Application</div>
                </div>
                <div>
                  <div className="about-stat-num">0</div>
                  <div className="about-stat-lbl">Chemicals</div>
                </div>
              </div>
              <button className="btn-primary" onClick={() => scrollTo("product")}>
                Discover the Pack <Icon.Arrow />
              </button>
            </div>
          </div>
        </section>

        {/* ── PRODUCT ── */}
        <section className="product" id="product" aria-labelledby="product-title" itemScope itemType="https://schema.org/Product">
          <meta itemProp="sku" content="DL-HENNA-100G" />
          <meta itemProp="brand" content="Divine Leaf" />
          <meta itemProp="category" content="Hair Care > Hair Colour > Henna" />
          <div className="product-grid">
            <div className="product-gallery reveal">
              <figure className="product-main">
                <span className="product-main-tag">Bestseller</span>
                <img
                  src={productImages[activeThumb]}
                  alt="Divine Leaf Organic Golden Henna — natural chemical-free hair colour"
                  itemProp="image"
                  width="600" height="660"
                  loading="lazy" decoding="async"
                />
                <figcaption className="visually-hidden">Divine Leaf Organic Golden Henna, 100g pack</figcaption>
              </figure>
              <div className="product-thumbs" role="list" aria-label="Product images">
                {productImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`product-thumb ${activeThumb === i ? "active" : ""}`}
                    onClick={() => setActiveThumb(i)}
                    aria-pressed={activeThumb === i}
                    aria-label={`Image ${i + 1}`}
                  >
                    <img src={img} alt={`View ${i + 1}`} loading="lazy" width="100" height="100" />
                  </button>
                ))}
              </div>
            </div>

            <div className="product-info reveal">
              <div className="eyebrow left">— New Launch · India Only</div>
              <h2 className="product-name" id="product-title" itemProp="name">
                Divine Leaf
                <em>Organic Golden Henna</em>
              </h2>
              <p className="product-desc" itemProp="description">
                <em>{PRODUCT.tagline}</em> {PRODUCT.description}
              </p>
              <div className="product-rating">
                <span className="stars" aria-hidden="true">✦</span>
                <span className="meta"><strong>New Launch</strong> · Be among the first to try</span>
              </div>

              <ul className="product-features">
                {PROMISE_FEATURES.map((f) => (
                  <li key={f.name}>
                    <span className="dot"><Icon.Check width="12" height="12" /></span>
                    {f.name}
                  </li>
                ))}
              </ul>

              <p className="product-ingredients">
                <strong>Ingredients:</strong> {PRODUCT.ingredientsLine}
              </p>

              <div className="price-row" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                <meta itemProp="priceCurrency" content="INR" />
                <meta itemProp="price" content={String(price)} />
                <meta itemProp="availability" content="https://schema.org/InStock" />
                <meta itemProp="itemCondition" content="https://schema.org/NewCondition" />
                <meta itemProp="url" content="https://divineleaf.in/#product" />
                <div className="price"><sup>₹</sup>{price}</div>
                <div className="price-old">
                  <s aria-label={`Original price ${oldPrice} rupees`}>₹{oldPrice}</s>
                </div>
                <div className="price-save">Save ₹{oldPrice - price}</div>
              </div>

              <div className="qty-row">
                <label className="qty-label" htmlFor="qty-input">Quantity</label>
                <div className="qty-ctrl">
                  <button className="qty-btn" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">−</button>
                  <output id="qty-input" className="qty-num" aria-live="polite">{qty}</output>
                  <button className="qty-btn" onClick={() => setQty((q) => q + 1)} aria-label="Increase">+</button>
                </div>
              </div>

              <button className="btn-buy" onClick={buyNow} aria-label={`Buy now ${qty} for ₹${(price * qty).toFixed(0)}`}>
                Buy Now · ₹{(price * qty).toFixed(0)} <Icon.Arrow width="14" height="14" />
              </button>
              <button className="btn-add" onClick={addToCart} aria-label="Add to cart">+ Add to Cart</button>

              <ul className="assurances">
                <li><Icon.Lock /> Secure Razorpay payment</li>
                <li><Icon.Truck /> Free delivery above ₹499</li>
                <li><Icon.Refresh /> 30-day satisfaction</li>
                <li><Icon.Leaf /> 100% natural &amp; vegan</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── HOW TO USE ── */}
        <section className="howto" id="how-to" aria-labelledby="howto-title">
          <div className="howto-head reveal">
            <div className="eyebrow">— Ritual</div>
            <h2 id="howto-title">How to use <em>Golden Henna</em></h2>
            <p>A simple five-step ritual, straight from the pack — naturally golden, naturally strong hair.</p>
          </div>
          <div className="howto-steps reveal-stagger">
            {PRODUCT.howToUse.map((s) => (
              <article className="howto-step" key={s.n}>
                <div className="howto-step-num">{s.n}</div>
                <div className="howto-step-icon" aria-hidden="true">{s.icon}</div>
                <div className="howto-step-title">{s.title}</div>
                <div className="howto-step-time">{s.time}</div>
                <div className="howto-step-desc">{s.desc}</div>
              </article>
            ))}
          </div>
          <div className="howto-safety reveal" role="note">
            <span className="howto-safety-icon" aria-hidden="true"><Icon.Alert /></span>
            <p>
              <strong>Patch test before use.</strong> {PRODUCT.safety}
            </p>
          </div>
        </section>

        {/* ── INGREDIENTS ── */}
        <section className="ingredients" id="ingredients" aria-labelledby="ingredients-title">
          <div className="howto-head reveal">
            <div className="eyebrow">— What's Inside</div>
            <h2 id="ingredients-title">Pure herbs, <em>nothing else</em></h2>
            <p>Seven time-honoured botanicals — handpicked with care, dried and powdered, pure and unrefined.</p>
          </div>
          <ul className="ingredients-grid reveal-stagger">
            {PRODUCT.ingredients.map((it) => (
              <li className="ingredient" key={it.n}>
                <span className="ingredient-leaf" aria-hidden="true"><Icon.Leaf /></span>
                <div>
                  <h3>{it.n}</h3>
                  <p>{it.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="ingredients-badges reveal">
            {PRODUCT.badges.map((b) => (
              <span className="ing-badge" key={b}>
                <Icon.Check width="13" height="13" /> {b}
              </span>
            ))}
          </div>
        </section>

        {/* ── BENEFITS ── */}
        <section className="section-dark" aria-labelledby="benefits-title">
          <div className="section-head reveal">
            <div className="eyebrow">— Why Golden Henna</div>
            <h2 id="benefits-title">What Divine Leaf <em>does for you</em></h2>
            <p>From the very first wash, your hair tells the story.</p>
          </div>
          <div className="benefits-grid reveal-stagger">
            {PRODUCT.benefits.map((b) => (
              <div key={b.title} className="benefit">
                <span className="benefit-num">{b.num}</span>
                <div className="benefit-icon">{renderIcon(b.icon)}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── EARLY ACCESS / FIRST 100 ── */}
        <section className="section-dark" id="reviews" aria-labelledby="reviews-title" style={{ paddingTop: 0 }}>
          <div className="section-head reveal">
            <div className="eyebrow">— First to India</div>
            <h2 id="reviews-title">Be among our <em>first 100</em></h2>
            <p>We are just launching. Order today, share your transformation, and become part of the Divine Leaf founding community.</p>
          </div>
          <div className="reviews-grid reveal-stagger">
            <article className="review">
              <div className="review-stars">✦</div>
              <p className="review-text">"Try Divine Leaf, share an honest review on Instagram and tag <strong>@divineleaf.in</strong> — we'll feature your story right here."</p>
              <div className="review-meta">
                <div className="review-avatar">★</div>
                <div>
                  <div className="review-author">Founding 100 Programme</div>
                  <div className="review-loc">Open to first customers</div>
                </div>
              </div>
            </article>
            <article className="review">
              <div className="review-stars">✦</div>
              <p className="review-text">"Every pack is hand-checked. Every customer gets a direct line to the founder. WhatsApp us anytime with photos, questions or feedback."</p>
              <div className="review-meta">
                <div className="review-avatar">✦</div>
                <div>
                  <div className="review-author">Founder-led care</div>
                  <div className="review-loc">WhatsApp {CONTACT.whatsapp.label}</div>
                </div>
              </div>
            </article>
            <article className="review">
              <div className="review-stars">✦</div>
              <p className="review-text">"30-day satisfaction guarantee. Not delighted with your golden glow? Write to us — we'll make it right, no questions asked."</p>
              <div className="review-meta">
                <div className="review-avatar">✓</div>
                <div>
                  <div className="review-author">Risk-free trial</div>
                  <div className="review-loc">30-day promise · India</div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* ── SOCIAL CTA ── */}
        <section className="social-section" id="follow" aria-labelledby="follow-title">
          <div className="social-head reveal">
            <div className="eyebrow">— Join the family</div>
            <h2 id="follow-title">Follow · Like · <em>Subscribe</em></h2>
            <p>Tips, tutorials, transformations and launch-day giveaways. Follow our journey from day one.</p>
          </div>
          <div className="social-cards reveal-stagger">
            <a className="social-card" href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer">
              <div className="social-card-icon"><Icon.Instagram /></div>
              <div>
                <h3>Instagram</h3>
                <div className="handle">@divineleaf.in</div>
              </div>
              <p>Daily inspiration, before-and-afters, behind-the-leaves stories and exclusive launch drops.</p>
              <div className="social-card-cta">Follow Us <Icon.Arrow /></div>
            </a>

            <a className="social-card" href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer">
              <div className="social-card-icon"><Icon.Facebook /></div>
              <div>
                <h3>Facebook</h3>
                <div className="handle">/divineleaf.in</div>
              </div>
              <p>Community stories, customer reviews and live Q&amp;A sessions with our botanical experts.</p>
              <div className="social-card-cta">Like Our Page <Icon.Arrow /></div>
            </a>

            <a className="social-card" href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer">
              <div className="social-card-icon"><Icon.YouTube /></div>
              <div>
                <h3>YouTube</h3>
                <div className="handle">@divineleafnaturals</div>
              </div>
              <p>Step-by-step tutorials, ingredient deep-dives and natural haircare rituals from across India.</p>
              <div className="social-card-cta">Subscribe <Icon.Arrow /></div>
            </a>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="howto-head reveal" style={{ marginBottom: 56 }}>
            <div className="eyebrow">— Get In Touch</div>
            <h2 id="contact-title">We're here to <em>help</em></h2>
            <p>For external use only. Keep out of sight and reach of children.</p>
          </div>
          <div className="contact-grid reveal-stagger">
            {[CONTACT.whatsapp, CONTACT.phone, CONTACT.email, CONTACT.instagram].map((c) => (
              <a
                key={c.tag}
                className="contact-card"
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <div className="contact-icon">{renderIcon(c.icon)}</div>
                <div className="contact-label">{c.tag}</div>
                <div className="contact-value">{c.label}</div>
              </a>
            ))}
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer>
          <div className="footer-grid">
            <div className="footer-brand">
              <a className="brand" href="#main" aria-label="Divine Leaf home">
                <div className="brand-emblem" aria-hidden="true">
                  <svg viewBox="0 0 32 32" fill="none">
                    <path d="M16 4c6 0 10 4 10 10s-4 14-10 14S6 22 6 14 10 4 16 4Z" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M16 6v22M16 12c-2 1-4 3-5 5M16 12c2 1 4 3 5 5" stroke="currentColor" strokeWidth="1" opacity="0.7" />
                  </svg>
                </div>
                <div className="brand-text">
                  <div className="brand-name">Divine Leaf</div>
                  <div className="brand-tag">Pure Gold &amp; Organic Henna</div>
                </div>
              </a>
              <p>Luxury herbal hair colour, redefined. India's premium organic golden henna — clean beauty, herbal luxury, modern transformation. Made in India, for the world.</p>
              <div className="footer-socials">
                <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon.Instagram /></a>
                <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon.Facebook /></a>
                <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Icon.YouTube /></a>
              </div>
            </div>
            <div>
              <div className="footer-col-title">Shop</div>
              <ul className="footer-links">
                <li><a href="#product">Organic Golden Henna</a></li>
                <li><a href="#product">100g Single Pack</a></li>
                <li><a href="#product">Bulk Orders</a></li>
              </ul>
            </div>
            <div>
              <div className="footer-col-title">Learn</div>
              <ul className="footer-links">
                <li><a href="#about">Our Story</a></li>
                <li><a href="#how-to">How To Use</a></li>
                <li><a href="#reviews">Reviews</a></li>
              </ul>
            </div>
            <div>
              <div className="footer-col-title">Follow</div>
              <ul className="footer-links">
                <li><a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
                <li><a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
                <li><a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></li>
              </ul>
            </div>
            <div>
              <div className="footer-col-title">Legal</div>
              <ul className="footer-links">
                <li><a href="/privacy.html">Privacy Policy</a></li>
                <li><a href="/terms.html">Terms &amp; Conditions</a></li>
                <li><a href="/shipping.html">Shipping Policy</a></li>
                <li><a href="/refund.html">Refund &amp; Cancellation</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-tag">Clean Beauty · Herbal Luxury · Modern Transformation</div>
          <div className="footer-bottom">
            <span>© 2026 Divine Leaf · Luxury Herbal Hair Colour · Made in India.</span>
            <span>
              <a href="/privacy.html">Privacy</a> · <a href="/terms.html">Terms</a> · <a href="/shipping.html">Shipping</a> · <a href="/refund.html">Refund</a> · For external use only
            </span>
          </div>
        </footer>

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
