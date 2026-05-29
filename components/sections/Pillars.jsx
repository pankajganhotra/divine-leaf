import { CONTENT } from "@/lib/product";

export default function Pillars() {
  return (
    <section className="pillars" aria-labelledby="pillars-title">
      <div className="pillars-head reveal">
        <div className="eyebrow">— Where Divine Leaf Sits</div>
        <h2 id="pillars-title">Five pillars of <em>modern beauty</em></h2>
        <p>Divine Leaf lives at the intersection of the trends shaping the next decade of Indian beauty.</p>
      </div>
      <div className="pillars-grid reveal-stagger">
        {CONTENT.pillars.map((p, i) => (
          <article className="pillar" key={p.t}>
            <span className="pillar-num">0{i + 1}</span>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
