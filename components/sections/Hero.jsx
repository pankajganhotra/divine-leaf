import { Fragment } from "react";
import { Icon } from "@/components/Icon";
import { CONTENT } from "@/lib/product";

export default function Hero({ scrollTo }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg-leaves" aria-hidden="true">
        <svg className="leaf-tl" viewBox="0 0 200 200" fill="none">
          <path d="M100 10 C170 20 190 80 180 130 C170 170 130 190 80 180 C40 170 20 130 30 90 C50 40 70 20 100 10Z" stroke="currentColor" strokeWidth="0.8" />
          <path d="M100 10 L100 190" stroke="currentColor" strokeWidth="0.4" />
          <path d="M100 50 Q60 80 30 100" stroke="currentColor" strokeWidth="0.4" />
          <path d="M100 90 Q60 120 35 140" stroke="currentColor" strokeWidth="0.4" />
          <path d="M100 50 Q140 80 170 100" stroke="currentColor" strokeWidth="0.4" />
          <path d="M100 90 Q140 120 165 140" stroke="currentColor" strokeWidth="0.4" />
        </svg>
        <svg className="leaf-br" viewBox="0 0 200 200" fill="none">
          <path d="M100 10 C170 20 190 80 180 130 C170 170 130 190 80 180 C40 170 20 130 30 90 C50 40 70 20 100 10Z" stroke="currentColor" strokeWidth="0.8" />
          <path d="M100 10 L100 190" stroke="currentColor" strokeWidth="0.4" />
          <path d="M100 50 Q60 80 30 100" stroke="currentColor" strokeWidth="0.4" />
          <path d="M100 90 Q60 120 35 140" stroke="currentColor" strokeWidth="0.4" />
          <path d="M100 50 Q140 80 170 100" stroke="currentColor" strokeWidth="0.4" />
          <path d="M100 90 Q140 120 165 140" stroke="currentColor" strokeWidth="0.4" />
        </svg>
      </div>
      <div className="hero-grid">
        <div className="hero-left">
          <div className="hero-pre">Introducing · First Time in India</div>
          <h1 className="hero-title" id="hero-title">
            Luxury Herbal
            <span className="accent">Hair Colour, Redefined</span>
            <span className="small">Beyond Mehendi. Beyond Chemicals.</span>
          </h1>
          <p className="hero-sub">
            India's premium <em>organic golden brown henna.</em> A category-defining
            clean-beauty ritual — soft golden herbal glow, deep conditioning, real
            strength. The future of herbal hair transformation, made for the modern
            conscious consumer.
          </p>
          <div className="hero-cta">
            <button className="btn-primary" onClick={() => scrollTo("product")}>
              Shop Golden Henna <Icon.Arrow />
            </button>
            <button className="btn-ghost" onClick={() => scrollTo("how-to")}>How To Use</button>
          </div>
          <div className="hero-meta">
            {CONTENT.heroMeta.map((m) => (
              <div className="hero-meta-item" key={m.num}>
                <div>
                  <div className="hero-meta-num">{m.num}</div>
                  <div className="hero-meta-lbl">
                    {m.lines.map((ln, i) => (
                      <Fragment key={i}>
                        {i > 0 && <br />}
                        {ln}
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-product">
            <div className="hero-product-ring" aria-hidden="true"></div>
            <div className="hero-product-ring-inner" aria-hidden="true"></div>
            <div className="hero-product-frame">
              <span className="hero-corner tl"></span>
              <span className="hero-corner tr"></span>
              <span className="hero-corner bl"></span>
              <span className="hero-corner br"></span>
              <img
                src="/uploads/divine-leaf-golden-poster.webp"
                alt="Divine Leaf Organic Golden Henna — luxury herbal hair colour, pure gold & organic"
                width="600" height="720"
                fetchPriority="high" decoding="async"
              />
            </div>
            <div className="hero-medal" aria-label="100% Natural Chemical Free">
              <div>
                <strong>100%</strong>
                Natural<br />Chemical<br />Free
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
