import { PRODUCT } from "@/lib/product";

const CARD_FIELDS = ["bone", "gold", "leaf", "brown"];

export default function Benefits() {
  return (
    <section className="fan" data-field="emerald" aria-labelledby="benefits-title">
      <div className="fan-head" data-reveal>
        <h2 id="benefits-title" className="h2">What it does for hair</h2>
        <p className="fan-sub">Henna colours. The six herbs in the blend each look after something else.</p>
      </div>
      <ul className="fan-cards">
        {PRODUCT.benefits.map((b, i) => (
          <li key={b.title} className={`card f-${CARD_FIELDS[i]} card-${i + 1}`} data-reveal>
            <h3 className="card-name">{b.title}</h3>
            <figure className="card-pic">
              <img src={b.img} alt={b.plant} width="600" height="600" loading="lazy" decoding="async" />
              <figcaption>{b.plant}</figcaption>
            </figure>
            <p className="card-text">{b.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
