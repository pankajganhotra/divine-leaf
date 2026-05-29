import { Icon, renderIcon } from "@/components/Icon";
import { CONTENT } from "@/lib/product";

export default function SocialCTA() {
  return (
    <section className="social-section" id="follow" aria-labelledby="follow-title">
      <div className="social-head reveal">
        <div className="eyebrow">— Join the family</div>
        <h2 id="follow-title">Follow · Like · <em>Subscribe</em></h2>
        <p>Tips, tutorials, transformations and launch-day giveaways. Follow our journey from day one.</p>
      </div>
      <div className="social-cards reveal-stagger">
        {CONTENT.socialCards.map((c) => (
          <a className="social-card" key={c.title} href={c.href} target="_blank" rel="noopener noreferrer">
            <div className="social-card-icon">{renderIcon(c.icon)}</div>
            <div>
              <h3>{c.title}</h3>
              <div className="handle">{c.handle}</div>
            </div>
            <p>{c.desc}</p>
            <div className="social-card-cta">{c.cta} <Icon.Arrow /></div>
          </a>
        ))}
      </div>
    </section>
  );
}
