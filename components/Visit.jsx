"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CMS_LIVE } from "@/lib/cms-api";

/* Counts a visit: the page and the site it came from. No cookie and nothing about the visitor. */
export default function Visit() {
  const path = usePathname();
  useEffect(() => {
    let source = "direct";
    try { const h = new URL(document.referrer).hostname; if (h !== location.hostname) source = h; } catch {}
    navigator.sendBeacon?.(`${CMS_LIVE}/hit`, JSON.stringify({ path, source }));
  }, [path]);
  return null;
}
