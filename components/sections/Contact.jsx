import { CONTACT } from "@/lib/product";

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="h2">Ask us anything</h2>
      <p className="contact-sub">Which product suits you, a stuck order, how much for your hair length. A person answers, {CONTACT.hours}.</p>
      <a className="btn btn-gold" href={CONTACT.whatsapp.href} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
      <p className="contact-more">
        <a href={CONTACT.phone.href}>{CONTACT.phone.label}</a>
        <a href={CONTACT.email.href}>{CONTACT.email.label}</a>
      </p>
    </section>
  );
}
