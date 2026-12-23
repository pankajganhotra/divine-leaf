import { CONTENT } from "@/lib/product";

/* The link belongs to the answer that talks about the refund page, wherever the owner moves it. */
const refund = CONTENT.faq.find((item) => /refund page/i.test(item.a));

export default function Faq() {
  if (!CONTENT.faq.length) return null;
  return (
    <section className="faq" id="questions" aria-labelledby="faq-title">
      <h2 id="faq-title" className="h2">Questions about the henna</h2>
      <div>
        {CONTENT.faq.map((item, i) => (
          <details key={item.id ?? item.q} open={i === 0}>
            <summary>{item.q}</summary>
            <p>
              {item.a}
              {item === refund && <> <a href="/refund.html">Read the refund policy</a>.</>}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
