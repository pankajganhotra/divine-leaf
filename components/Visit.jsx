"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CMS_LIVE } from "@/lib/cms-api";

/* Counts a visit: the page and the site it came from. While the page is in front it says so every 45 seconds, for "on the site now". No cookie. */
export default function Visit() {
  const path = usePathname();
  useEffect(() => {
    let source = "direct";
    try { const h = new URL(document.referrer).hostname; if (h !== location.hostname) source = h; } catch {}
    const tell = (more) => navigator.sendBeacon?.(`${CMS_LIVE}/hit`, JSON.stringify({ path, ...more }));
    tell({ source });
    const t = setInterval(() => document.hidden || tell({ here: true }), 45000);
    return () => clearInterval(t);
  }, [path]);
  return null;
}
