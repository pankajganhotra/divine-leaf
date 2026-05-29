import { CONTACT } from "@/lib/product";

export default function EarlyAccess() {
  return (
    <section className="section-dark" id="reviews" aria-labelledby="reviews-title" style={{ paddingTop: 0 }}>
      <div className="section-head reveal">
        <div className="eyebrow">— First to India</div>
        <h2 id="reviews-title">Be among our <em>first 100</em></h2>
        <p>We are just launching. Order today, share your transformation, and become part of the Divine Leaf founding community.</p>
      </div>
      <div className="reviews-grid reveal-stagger">
        <article className="review">
          <div className="review-stars">✦</div>
          <p className="review-text">"Try Divine Leaf, share an honest review on Instagram and tag <strong>@divineleaf.in</strong> — we'll feature your story right here."</p>
          <div className="review-meta">
            <div className="review-avatar">★</div>
            <div>
              <div className="review-author">Founding 100 Programme</div>
              <div className="review-loc">Open to first customers</div>
            </div>
          </div>
        </article>
        <article className="review">
          <div className="review-stars">✦</div>
          <p className="review-text">"Every pack is hand-checked. Every customer gets a direct line to the founder. WhatsApp us anytime with photos, questions or feedback."</p>
          <div className="review-meta">
            <div className="review-avatar">✦</div>
            <div>
              <div className="review-author">Founder-led care</div>
              <div className="review-loc">WhatsApp {CONTACT.whatsapp.label}</div>
            </div>
          </div>
        </article>
        <article className="review">
          <div className="review-stars">✦</div>
          <p className="review-text">"30-day satisfaction guarantee. Not delighted with your golden glow? Write to us — we'll make it right, no questions asked."</p>
          <div className="review-meta">
            <div className="review-avatar">✓</div>
            <div>
              <div className="review-author">Risk-free trial</div>
              <div className="review-loc">30-day promise · India</div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
