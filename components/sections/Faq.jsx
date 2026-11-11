import { CONTENT } from "@/lib/product";

export default function Faq() {
  return (
    <section className="faq" id="questions" data-field="gold" aria-labelledby="faq-title">
      <div className="faq-head f-gold">
        <h2 id="faq-title" className="display-2" data-reveal>Questions</h2>
      </div>
      {CONTENT.faq.map((item, i) => (
        <div key={item.q} className={`faq-band ${i % 2 ? "f-bone2" : "f-bone"}`} data-field={i % 2 ? "bone2" : "bone"} data-reveal>
          <h3 className="faq-q">{item.q}</h3>
          <p className="faq-a">
            {item.a}
            {i === CONTENT.faq.length - 1 && (
              <> <a href="/refund.html">Read the refund policy</a>.</>
            )}
          </p>
        </div>
      ))}
    </section>
  );
}
