import { CONTACT, CONTENT, SOCIALS } from "@/lib/product";
import { PHOTO_CREDITS } from "@/lib/credits";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-cols">
        <div>
          <div className="foot-mark">Divine Leaf</div>
          <p>Herbal hair and skin care, made in India. For external use only.</p>
        </div>
        <nav aria-label="Shop">
          <a href="/#shop">All products</a>
          <a href="/#ritual">How to use henna</a>
          <a href="/#ingredients">Ingredients</a>
          {CONTENT.faq.length > 0 && <a href="/#questions">Questions</a>}
        </nav>
        <nav aria-label="Policies">
          <a href="/shipping.html">Shipping</a>
          <a href="/refund.html">Refunds</a>
          <a href="/privacy.html">Privacy</a>
          <a href="/terms.html">Terms</a>
        </nav>
        <nav aria-label="Contact">
          <a href={CONTACT.phone.href}>{CONTACT.phone.label}</a>
          <a href={CONTACT.email.href}>{CONTACT.email.label}</a>
          <a href={SOCIALS.instagram} {...ext}>Instagram</a>
          <a href={SOCIALS.facebook} {...ext}>Facebook</a>
          <a href={SOCIALS.youtube} {...ext}>YouTube</a>
        </nav>
      </div>
      <p className="foot-credits">
        © {new Date().getFullYear()} Divine Leaf. Plant photographs: {PHOTO_CREDITS.map((c, i) => (
          <span key={c.file}>
            {i > 0 && "; "}
            <a href={c.page} {...ext}>{c.subject}</a> by {c.creator}, <a href={c.licenceUrl} {...ext}>{c.licence}</a>
          </span>
        ))}.
      </p>
    </footer>
  );
}
