import { Icon } from "@/components/Icon";
import { PRODUCT } from "@/lib/product";

export default function Ingredients() {
  return (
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
  );
}
