"use client";
import { useState } from "react";
import { small, srcSet } from "@/lib/catalogue";
import { MAX_QTY, rupees } from "@/lib/pricing";

/* One product up close. Landing gives it a new key when the product changes, so picture and quantity reset. */
export default function Product({ product: p, onBuyNow, onAddToCart }) {
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);

  return (
    <section className="shop" id="product" style={{ "--tint": p.tint }} aria-labelledby="shop-title">
      <figure className="shop-plate">
        <img key={p.photos[active]} className={active === 0 ? "pack" : undefined} src={p.photos[active]} srcSet={srcSet(p.photos[active])} sizes="(max-width: 860px) 92vw, 48vw" alt={`${p.name}, picture ${active + 1} of ${p.photos.length}`} width="1100" height="1100" loading="lazy" decoding="async" />
      </figure>

      <div className="shop-info">
        {p.photos.length > 1 && (
          <div className="shop-thumbs" role="group" aria-label="Product pictures">
            {p.photos.map((src, i) => (
              <button key={src} type="button" aria-pressed={active === i} aria-label={`Picture ${i + 1}`} onClick={() => setActive(i)}>
                <img src={small(src)} alt="" width="72" height="72" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        )}

        <div className="shop-body">
          <h2 id="shop-title" className="h2">{p.name}</h2>
          <p className="shop-desc">{p.desc}</p>
          <p className="shop-small">{p.set ? "In the set" : "Contains"}: {p.contains}</p>
          <p className="shop-small">Net quantity {p.size}. Made in India. For external use only; do a patch test first.</p>

        </div>

        <div className="shop-buy">
          <div className="shop-price">
            <span className="price-now">{rupees(p.price * 100)}</span>
            {p.mrp && <span className="price-was">M.R.P. <s>{rupees(p.mrp * 100)}</s></span>}
          </div>

          <div className="qty" role="group" aria-label="Quantity">
            <button type="button" onClick={() => setQty((q) => q - 1)} aria-label="One fewer" disabled={qty <= 1}>−</button>
            <output aria-live="polite">{qty}</output>
            <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="One more" disabled={qty >= MAX_QTY}>+</button>
          </div>
        </div>

        <div className="shop-cells">
          <button type="button" className="btn btn-ink" disabled={!p.inStock} onClick={() => onBuyNow(p.id, qty)}>{p.inStock ? `Buy now, ${rupees(Math.round(p.price * 100) * qty)}` : "Sold out"}</button>
          <button type="button" className="btn btn-line" disabled={!p.inStock} onClick={() => onAddToCart(p.id, qty)}>Add to bag</button>
        </div>
      </div>
    </section>
  );
}
