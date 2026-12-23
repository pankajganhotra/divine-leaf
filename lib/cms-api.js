/* Orders go to the CMS. Previews and local runs do not reach the real one unless CMS_URL is set. */
export const CMS_LIVE = "https://cms.thevibecoder.co.in/api/v1/divine-leaf";
const base = process.env.CMS_URL || (process.env.VERCEL_ENV === "production" ? CMS_LIVE : "");

export async function toCms(path, body) {
  if (!base) return { status: 503, data: {} };
  try {
    const r = await fetch(`${base}${path}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(20000) });
    return { status: r.status, data: await r.json() };
  } catch (e) {
    console.error("cms", path, e.message);
    return { status: 502, data: {} };
  }
}
