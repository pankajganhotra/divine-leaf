import { Fragment } from "react";
import { Icon } from "@/components/Icon";
import { SOCIALS, CONTACT, CONTENT } from "@/lib/product";

const BrandMark = () => (
  <a className="brand" href="#main" aria-label="Divine Leaf home">
    <div className="brand-emblem" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none">
        <path d="M16 4c6 0 10 4 10 10s-4 14-10 14S6 22 6 14 10 4 16 4Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M16 6v22M16 12c-2 1-4 3-5 5M16 12c2 1 4 3 5 5M16 18c-2 1-3 2-4 4M16 18c2 1 3 2 4 4" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      </svg>
    </div>
    <div className="brand-text">
      <div className="brand-name">Divine Leaf</div>
      <div className="brand-tag">Pure Gold &amp; Organic Henna</div>
    </div>
  </a>
);

export default function Header({ totalCartQty, mobileMenuOpen, setMobileMenuOpen, onOpenCart }) {
  return (
    <header role="banner">
      <div className="announce" role="region" aria-label="Site announcements">
        <div className="announce-track" aria-hidden="false">
          {[...CONTENT.announce, ...CONTENT.announce].map((line, i) => (
            <Fragment key={i}>
              <span>{line}</span>
              <span className="dot">✦</span>
            </Fragment>
          ))}
        </div>
      </div>

      <nav aria-label="Primary navigation">
        <BrandMark />

        <ul className="nav-links" role="menubar">
          {CONTENT.nav.map((l) => (
            <li key={l.href} role="none">
              <a role="menuitem" href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <a className="nav-phone" href={CONTACT.phone.href} aria-label="Call Divine Leaf">
            <Icon.Phone width="13" height="13" /> {CONTACT.phone.label}
          </a>
          <button className="btn-cart-nav" onClick={onOpenCart} aria-label={`Open cart, ${totalCartQty} items`}>
            <Icon.Cart width="14" height="14" /> Cart
            {totalCartQty > 0 && <span className="cart-badge">{totalCartQty}</span>}
          </button>
          <button
            className={`nav-burger ${mobileMenuOpen ? "open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((o) => !o)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-menu-backdrop ${mobileMenuOpen ? "open" : ""}`} onClick={() => setMobileMenuOpen(false)} aria-hidden="true"></div>
      <aside
        className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
        {...(!mobileMenuOpen ? { inert: "" } : {})}
      >
        <div className="mobile-menu-head">
          <div>
            <div className="brand-name">Divine Leaf</div>
            <div className="brand-tag">Pure Gold &amp; Organic</div>
          </div>
          <button className="mobile-menu-close" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)}>×</button>
        </div>
        <ul className="mobile-menu-links">
          {CONTENT.mobileNav.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setMobileMenuOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="mobile-menu-foot">
          <a className="nav-phone" href={CONTACT.phone.href}>
            <Icon.Phone width="13" height="13" /> {CONTACT.phone.label}
          </a>
          <div className="mobile-socials">
            <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon.Instagram /></a>
            <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon.Facebook /></a>
            <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Icon.YouTube /></a>
          </div>
        </div>
      </aside>
    </header>
  );
}
