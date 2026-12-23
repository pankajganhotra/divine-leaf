/* Admin session: a signed cookie "<expiresMs>.<hmac>".
   Web Crypto only, so this runs in Edge middleware and in Node. */

export const SESSION_COOKIE = "dl_admin";
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

const enc = new TextEncoder();

function secret() {
  return process.env.ADMIN_SESSION_SECRET || "";
}

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && secret().length >= 32);
}

function b64url(buf) {
  let s = "";
  for (const b of new Uint8Array(buf)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sign(data, key = secret()) {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(await crypto.subtle.sign("HMAC", k, enc.encode(data)));
}

/* Constant-time for equal lengths; lengths are fixed (HMAC output) where it matters. */
function eq(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function createSessionToken() {
  const exp = String(Date.now() + SESSION_TTL_MS);
  return `${exp}.${await sign("admin:" + exp)}`;
}

export async function verifySessionToken(token) {
  if (!token || !adminConfigured()) return false;
  const [exp, mac] = token.split(".");
  if (!exp || !mac || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  return eq(await sign("admin:" + exp), mac);
}

/* Compare HMACs of both strings so timing doesn't leak the password length. */
export async function checkPassword(input) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || typeof input !== "string") return false;
  const [a, b] = await Promise.all([sign(input, secret() + ":pw"), sign(pw, secret() + ":pw")]);
  return eq(a, b);
}

/* Login throttle: 5 failures per 15 min per IP (per server instance). */
const attempts = new Map();
const WINDOW = 15 * 60 * 1000;

export function throttled(ip) {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || now - rec.first > WINDOW) return false;
  return rec.count >= 5;
}
export function noteFailure(ip) {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || now - rec.first > WINDOW) attempts.set(ip, { first: now, count: 1 });
  else rec.count++;
  if (attempts.size > 5000) attempts.clear();
}
export function clearFailures(ip) {
  attempts.delete(ip);
}
