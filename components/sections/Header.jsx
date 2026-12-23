"use client";
import { useEffect, useState } from "react";
import { CONTENT } from "@/lib/product";

export default function Header({ totalCartQty, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); };
  }, [menuOpen]);

  return (
    <header className="bar">
      <a className="bar-mark" href="#main" aria-label="Divine Leaf, back to top">Divine Leaf</a>

      <nav className="bar-links" aria-label="Sections">
        {CONTENT.nav.map((l) => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
      </nav>

      <div className="bar-actions">
        <button
          type="button"
          className="bar-bag"
          onClick={onOpenCart}
          aria-label={`Open bag, ${totalCartQty} ${totalCartQty === 1 ? "item" : "items"}`}
        >
          Bag <span className="bar-bag-n">{totalCartQty}</span>
        </button>
        <button
          type="button"
          className="bar-menu"
          aria-expanded={menuOpen}
          aria-controls="menu-sheet"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <div id="menu-sheet" className={`menu-sheet ${menuOpen ? "open" : ""}`} {...(!menuOpen ? { inert: "" } : {})}>
        <nav aria-label="Menu">
          {CONTENT.nav.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
