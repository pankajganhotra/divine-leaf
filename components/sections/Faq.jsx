import { CONTENT } from "@/lib/product";

export default function Faq() {
  return (
    <section className="faq" id="questions" aria-labelledby="faq-title">
      <h2 id="faq-title" className="h2">Questions about the henna</h2>
      <div>
        {CONTENT.faq.map((item, i) => (
          <details key={item.q} open={i === 0}>
            <summary>{item.q}</summary>
            <p>
              {item.a}
              {i === CONTENT.faq.length - 1 && <> <a href="/refund.html">Read the refund policy</a>.</>}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
