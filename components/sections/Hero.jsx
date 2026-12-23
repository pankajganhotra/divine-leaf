"use client";
import { useEffect, useRef } from "react";
import { CONTENT } from "@/lib/product";
import { HENNA } from "@/lib/catalogue";

export default function Hero({ onBuy }) {
  const { line1, line2, sentence } = CONTENT.hero;
  const videoRef = useRef(null);

  /* Respect reduced motion: show the still frame instead of the loop. */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (mq.matches) { v.pause(); }
      else if (document.readyState === "complete") v.play().catch(() => {});
      else window.addEventListener("load", apply, { once: true }); // the page first, then the film
    };
    apply();
    mq.addEventListener("change", apply);
    return () => { mq.removeEventListener("change", apply); window.removeEventListener("load", apply); };
  }, []);

  return (
    <section className="hero" data-field="emerald" aria-labelledby="hero-title">
      <div className="hero-text">
        <h1 id="hero-title" className="hero-title" data-reveal>
          <span className="hero-l1">{line1}</span>
          <span className="hero-l2">{line2}</span>
        </h1>
        <p className="hero-sentence" data-reveal>{sentence}</p>
        <div className="hero-actions" data-reveal>
          <button type="button" className="btn btn-gold" onClick={onBuy}>
            Buy henna, ₹{HENNA.price}
          </button>
          <a className="link-quiet" href="#shop">See all products</a>
        </div>
      </div>

      <figure className="hero-media">
        <video
          ref={videoRef}
          className="hero-video"
          src="/media/botanicals.mp4"
          poster="/media/botanicals-poster.webp"
          width="540"
          height="960"
          muted
          loop
          playsInline
          preload="none"
          aria-label="Henna leaves, hibiscus, amla and aloe falling into golden henna powder, then golden-brown hair"
        />
        <figcaption className="sr-only">From leaf and flower to golden brown.</figcaption>
      </figure>
    </section>
  );
}
