import { Icon } from "@/components/Icon";
import { SOCIALS, CONTENT } from "@/lib/product";

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#main" aria-label="Divine Leaf home">
            <div className="brand-emblem" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path d="M16 4c6 0 10 4 10 10s-4 14-10 14S6 22 6 14 10 4 16 4Z" stroke="currentColor" strokeWidth="1.2" />
                <path d="M16 6v22M16 12c-2 1-4 3-5 5M16 12c2 1 4 3 5 5" stroke="currentColor" strokeWidth="1" opacity="0.7" />
              </svg>
            </div>
            <div className="brand-text">
              <div className="brand-name">Divine Leaf</div>
              <div className="brand-tag">Pure Gold &amp; Organic Henna</div>
            </div>
          </a>
          <p>Luxury herbal hair colour, redefined. India's premium organic golden henna — clean beauty, herbal luxury, modern transformation. Made in India, for the world.</p>
          <div className="footer-socials">
            <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon.Instagram /></a>
            <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon.Facebook /></a>
            <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Icon.YouTube /></a>
          </div>
        </div>
        {CONTENT.footerCols.map((col) => (
          <div key={col.title}>
            <div className="footer-col-title">{col.title}</div>
            <ul className="footer-links">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-tag">Clean Beauty · Herbal Luxury · Modern Transformation</div>
      <div className="footer-bottom">
        <span>© 2026 Divine Leaf · Luxury Herbal Hair Colour · Made in India.</span>
        <span>
          <a href="/privacy.html">Privacy</a> · <a href="/terms.html">Terms</a> · <a href="/shipping.html">Shipping</a> · <a href="/refund.html">Refund</a> · For external use only
        </span>
      </div>
    </footer>
  );
}
