import { renderIcon } from "@/components/Icon";
import { CONTACT } from "@/lib/product";

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="howto-head reveal" style={{ marginBottom: 56 }}>
        <div className="eyebrow">— Get In Touch</div>
        <h2 id="contact-title">We're here to <em>help</em></h2>
        <p>For external use only. Keep out of sight and reach of children.</p>
      </div>
      <div className="contact-grid reveal-stagger">
        {[CONTACT.whatsapp, CONTACT.phone, CONTACT.email, CONTACT.instagram].map((c) => (
          <a
            key={c.tag}
            className="contact-card"
            href={c.href}
            {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <div className="contact-icon">{renderIcon(c.icon)}</div>
            <div className="contact-label">{c.tag}</div>
            <div className="contact-value">{c.label}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
