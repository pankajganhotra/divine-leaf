"use client";
import { useEffect, useRef } from "react";
import { CONTENT } from "@/lib/product";
import { cutout } from "@/lib/catalogue";

export default function Hero() {
  const { title, sentence } = CONTENT.hero;
  const videoRef = useRef(null);

  /* The page first, then the film. Reduced motion keeps the still picture. */
  useEffect(() => {
    const v = videoRef.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (mq.matches) v.pause();
      else if (document.readyState === "complete") v.play().catch(() => {});
      else window.addEventListener("load", apply, { once: true });
    };
    apply();
    mq.addEventListener("change", apply);
    return () => { mq.removeEventListener("change", apply); window.removeEventListener("load", apply); };
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-text">
        <h1 id="hero-title" className="hero-title">{title}</h1>
        <p className="hero-sentence">{sentence}</p>
        <div className="hero-actions">
          <a className="btn btn-gold" href="#shop">Shop all products</a>
          <a className="link-quiet" href="#ritual">How to use henna</a>
        </div>
      </div>
      <div className="hero-stage">
        <div className="hero-window" aria-hidden="true">
          <video ref={videoRef} src="/media/botanicals.mp4" poster="/media/botanicals-poster.webp" width="540" height="960" muted loop playsInline preload="none" tabIndex={-1} />
        </div>
        <div className="hero-line">
          <img src={cutout("bridal-ubtan-100g")} alt="Bridal Ubtan pack" width="550" height="760" />
          <img src={cutout("herbal-hair-oil-100ml")} alt="Herbal Hair Oil bottle" width="271" height="760" />
          <img src={cutout("healthy-hair-pack-100g")} alt="Healthy Hair Pack" width="550" height="760" />
        </div>
      </div>
    </section>
  );
}
