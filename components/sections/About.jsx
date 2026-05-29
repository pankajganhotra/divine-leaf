import { Icon } from "@/components/Icon";

export default function About({ scrollTo }) {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about-grid">
        <div className="about-img-wrap reveal">
          <img
            src="/uploads/divine-leaf-poster-2.webp"
            alt="Divine Leaf — inspired by nature and tradition"
            loading="lazy" decoding="async"
            width="600" height="750"
          />
          <div className="about-img-tag">est. 2024 · made in India</div>
        </div>
        <div className="about-content reveal">
          <div className="about-eyebrow">— Our Story</div>
          <h2 id="about-title">A modern beauty <em>movement,</em><br />rooted in Indian heritage.</h2>
          <p className="about-text">
            Divine Leaf represents the future of conscious beauty in India. As consumers
            consciously move away from harsh chemicals and damaging hair colour,
            Divine Leaf emerges at the intersection of <strong>clean beauty, holistic
            wellness and luxury self-care</strong> — for those who seek elegance,
            authenticity and wellness-led transformation.
          </p>
          <p className="about-text">
            Every leaf is hand-selected, sun-dried and stone-milled. No ammonia.
            No peroxide. No parabens. Just <strong>botanical purity</strong>, a soft
            golden herbal glow and the quiet confidence of natural beauty —
            redefined for modern India.
          </p>
          <div className="about-stats">
            <div>
              <div className="about-stat-num">100g</div>
              <div className="about-stat-lbl">Single Pack</div>
            </div>
            <div>
              <div className="about-stat-num">2h</div>
              <div className="about-stat-lbl">Application</div>
            </div>
            <div>
              <div className="about-stat-num">0</div>
              <div className="about-stat-lbl">Chemicals</div>
            </div>
          </div>
          <button className="btn-primary" onClick={() => scrollTo("product")}>
            Discover the Pack <Icon.Arrow />
          </button>
        </div>
      </div>
    </section>
  );
}
