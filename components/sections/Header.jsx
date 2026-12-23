"use client";
import { useEffect, useRef, useState } from "react";
import { CONTENT } from "@/lib/product";

/* The bar takes the colour of the chapter under it. Each <section data-field="…">
   names its field; we watch which one crosses the bar's line. */
function useChapterField(barRef) {
  const [field, setField] = useState("emerald");
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("[data-field]"));
    if (!sections.length) return;
    const h = barRef.current ? barRef.current.offsetHeight : 64;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setField(e.target.getAttribute("data-field"));
        });
      },
      { rootMargin: `-${Math.round(h / 2)}px 0px -${Math.round(window.innerHeight - h / 2 - 1)}px 0px` }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [barRef]);
  return field;
}

export default function Header({ totalCartQty, onOpenCart }) {
  const barRef = useRef(null);
  const field = useChapterField(barRef);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header className="bar" data-on={field} ref={barRef}>
      <a className="bar-mark" href="#main" aria-label="Divine Leaf, back to top">divine leaf</a>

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
          aria-label={`Open bag, ${totalCartQty} ${totalCartQty === 1 ? "pack" : "packs"}`}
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
