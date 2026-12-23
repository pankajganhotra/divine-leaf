"use client";
import { useState } from "react";
import { PRODUCT } from "@/lib/product";

export default function Product({ qty, setQty, price, oldPrice, onBuyNow, onAddToCart }) {
  const [active, setActive] = useState(0);
  const shot = PRODUCT.gallery[active];

  return (
    <section
      className="shop"
      id="shop"
      data-field="gold"
      aria-labelledby="shop-title"
      itemScope
      itemType="https://schema.org/Product"
    >
      <meta itemProp="sku" content="DL-HENNA-100G" />
      <meta itemProp="brand" content="Divine Leaf" />

      <figure className="shop-plate" data-reveal>
        <img
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          width={shot.w}
          height={shot.h}
          itemProp="image"
          loading="lazy"
          decoding="async"
        />
      </figure>

      <div className="shop-info">
        <div className="shop-tabs" role="tablist" aria-label="Product pictures" data-reveal>
          {PRODUCT.gallery.map((g, i) => (
            <button
              key={g.label}
              type="button"
              role="tab"
              aria-selected={active === i}
              className={active === i ? "on" : ""}
              onClick={() => setActive(i)}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="shop-body" data-reveal>
          <h2 id="shop-title" className="h2" itemProp="name">Organic golden henna, 100g</h2>
          <p className="shop-desc" itemProp="description">{PRODUCT.description}</p>
          <p className="shop-small">{PRODUCT.ingredientsLine}</p>

          <div className="shop-price" itemProp="offers" itemScope itemType="https://schema.org/Offer">
            <meta itemProp="priceCurrency" content="INR" />
            <meta itemProp="price" content={String(price)} />
            <meta itemProp="availability" content="https://schema.org/InStock" />
            <span className="price-now">₹{price}</span>
            <s className="price-was" aria-label={`was ₹${oldPrice}`}>₹{oldPrice}</s>
          </div>

          <div className="qty" role="group" aria-label="Quantity">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="One pack fewer" disabled={qty <= 1}>−</button>
            <output aria-live="polite" aria-label={`${qty} ${qty === 1 ? "pack" : "packs"}`}>{qty}</output>
            <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="One pack more" disabled={qty >= 20}>+</button>
          </div>
        </div>

        <div className="shop-cells" data-reveal>
          <button type="button" className="cell cell-ink" onClick={onBuyNow}>
            Buy now, ₹{price * qty}
          </button>
          <button type="button" className="cell cell-tone" onClick={onAddToCart}>
            Add to bag
          </button>
        </div>
      </div>
    </section>
  );
}
