import { renderIcon } from "@/components/Icon";
import { PRODUCT } from "@/lib/product";

export default function Benefits() {
  return (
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
  );
}
