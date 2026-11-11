"use client";
import { useState } from "react";
import { PRODUCT } from "@/lib/product";

/* One list, one picture. Pointing at (or tabbing to) a plant shows its photograph. */
export default function Ingredients() {
  const items = PRODUCT.ingredients;
  const [active, setActive] = useState(0);
  const cur = items[active];

  return (
    <section className="plants" id="ingredients" data-field="leaf" aria-labelledby="ingredients-title">
      <div className="plants-list">
        <h2 id="ingredients-title" className="h2" data-reveal>Seven plants. Nothing else.</h2>
        <ul data-reveal>
          {items.map((it, i) => (
            <li key={it.n}>
              <button
                type="button"
                className={i === active ? "on" : ""}
                aria-pressed={i === active}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="plant-name">{it.n}</span>
                <span className="plant-role">{it.d}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="plants-foot" data-reveal>Dried, powdered and packed in India. Net weight 100g.</p>
      </div>
      <figure className="plants-pic" data-reveal>
        <img key={cur.img} src={cur.img} alt={cur.n} width="1200" height="1200" loading="lazy" decoding="async" />
        <figcaption>{cur.n}</figcaption>
      </figure>
    </section>
  );
}
