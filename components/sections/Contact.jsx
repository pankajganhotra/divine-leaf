import { CONTACT } from "@/lib/product";

const STRIP = [
  { src: "/uploads/plants/henna-leaf.webp", alt: "Henna leaves", r: "r34" },
  { src: "/uploads/divine-leaf-golden-poster.webp", alt: "Divine Leaf pack", r: "r11" },
  { src: "/uploads/plants/amla.webp", alt: "Amla fruit", r: "r32" },
  { src: "/uploads/plants/hibiscus.webp", alt: "Red hibiscus", r: "r34" },
  { src: "/uploads/plants/henna-powder.webp", alt: "Henna powder", r: "r11" },
  { src: "/uploads/plants/shikakai.webp", alt: "Shikakai pods", r: "r32" },
  { src: "/uploads/product-pack.webp", alt: "Divine Leaf box", r: "r34" },
  { src: "/uploads/plants/fenugreek.webp", alt: "Fenugreek seeds", r: "r11" },
  { src: "/uploads/plants/brahmi.webp", alt: "Brahmi", r: "r32" },
  { src: "/uploads/plants/aloe.webp", alt: "Aloe vera", r: "r34" },
];

export default function Contact() {
  const cells = [CONTACT.whatsapp, CONTACT.phone, CONTACT.email];
  return (
    <section className="contact" id="contact" data-field="brown" aria-labelledby="contact-title">
      <div className="strip" aria-hidden="true">
        <div className="strip-track">
          {[...STRIP, ...STRIP].map((p, i) => (
            <img key={i} className={p.r} src={p.src} alt="" width="200" height="150" loading="lazy" decoding="async" />
          ))}
        </div>
      </div>
      <div className="contact-in">
        <div className="contact-head">
          <h2 id="contact-title" className="h2">Ask us anything</h2>
          <p className="contact-sub">
            Shade worries, a stuck order, how much for your hair length: write or call. A person answers, {CONTACT.hours.toLowerCase()}.
          </p>
        </div>
        <ul className="contact-cells">
          {cells.map((c) => (
            <li key={c.tag}>
              <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="cell-tag">{c.tag}</span>
                <span className="cell-val">{c.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
