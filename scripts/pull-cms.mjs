/* Runs before every build: copies products, prices, delivery and page text from the CMS into lib/cms.js.
   If the CMS does not answer, the last saved copy is used and the build goes on. */
import { writeFileSync } from "node:fs";
const url = process.env.CMS_URL || "https://cms.thevibecoder.co.in/api/v1/divine-leaf";
try {
  const r = await fetch(`${url}/site?t=${Date.now()}`, { signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const s = await r.json();
  s.products = s.products.filter((p) => p.photos.length && p.price > 0);
  if (!s.products.length) throw new Error("no products");
  writeFileSync(new URL("../lib/cms.js", import.meta.url), `/* Written by scripts/pull-cms.mjs. Change it in the CMS, not here. */\nexport default ${JSON.stringify(s, null, 2)};\n`);
  console.log(`cms: ${s.products.length} products`);
} catch (e) {
  console.warn(`cms: ${e.message}; using the last saved copy`);
}
