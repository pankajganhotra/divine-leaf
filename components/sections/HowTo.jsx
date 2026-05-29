import { Icon } from "@/components/Icon";
import { PRODUCT } from "@/lib/product";

export default function HowTo() {
  return (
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
  );
}
