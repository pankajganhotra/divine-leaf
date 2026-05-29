import { renderIcon } from "@/components/Icon";
import { PRODUCT } from "@/lib/product";

export default function Promise() {
  return (
    <section className="promise" aria-labelledby="promise-title">
      <div className="promise-head reveal">
        <h2 id="promise-title">Six promises<br />on every <em>pack.</em></h2>
        <p>The same six guarantees stamped on our packaging — your hair, naturally golden, naturally strong.</p>
      </div>
      <div className="promise-grid reveal-stagger">
        {PRODUCT.promises.map((f, i) => (
          <div className="promise-card" key={f.name}>
            <span className="promise-num">No. {String(i + 1).padStart(2, "0")}</span>
            <div className="promise-icon">{renderIcon(f.icon)}</div>
            <h3 className="promise-name">{f.name}</h3>
            <p className="promise-desc">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
