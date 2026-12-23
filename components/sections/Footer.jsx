"use client";
import { useEffect, useState } from "react";
import { CONTACT, CONTENT, SOCIALS } from "@/lib/product";
import { PHOTO_CREDITS } from "@/lib/credits";

function useIndiaTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export default function Footer() {
  const time = useIndiaTime();
  const year = new Date().getFullYear();
  return (
    <footer className="foot" data-field="emerald">
      <div className="foot-board">
        <div className="ft ft-state">
          <p className="ft-big">Herbal hair and skin care, ground and packed in India.</p>
          <p className="ft-small">© {year} Divine Leaf. For external use only.</p>
        </div>
        <nav className="ft ft-nav" aria-label="Footer">
          {CONTENT.nav.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          <a href="/shipping.html">Shipping</a>
          <a href="/refund.html">Refunds</a>
          <a href="/privacy.html">Privacy</a>
          <a href="/terms.html">Terms</a>
        </nav>
        <div className="ft ft-time">
          <p>India{time ? `, ${time}` : ""}</p>
          <p className="ft-small">{CONTACT.hours}</p>
          <p className="ft-social">
            <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>{" "}
            <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>{" "}
            <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
          </p>
        </div>
        <div className="ft ft-mail">
          <a href={CONTACT.phone.href}>{CONTACT.phone.label}</a>
          <a href={CONTACT.email.href}>{CONTACT.email.label}</a>
        </div>
        <div className="ft ft-word" aria-hidden="true">divine leaf</div>
        <a className="ft ft-go" href={CONTACT.whatsapp.href} target="_blank" rel="noopener noreferrer">
          <span>Order on WhatsApp</span>
          <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
            <path d="M10 38 38 10M16 10h22v22" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="square" />
          </svg>
        </a>
      </div>
      {PHOTO_CREDITS.length > 0 && (
        <p className="foot-credits">
          Plant photographs: {PHOTO_CREDITS.map((c, i) => (
            <span key={c.file}>
              {i > 0 && "; "}
              <a href={c.page} target="_blank" rel="noopener noreferrer">{c.subject}</a> by {c.creator},{" "}
              <a href={c.licenceUrl} target="_blank" rel="noopener noreferrer">{c.licence}</a>
            </span>
          ))}.
        </p>
      )}
    </footer>
  );
}
