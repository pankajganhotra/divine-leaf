/* The shop's products come from the CMS (see scripts/pull-cms.mjs). Prices here are in rupees. */
import cms from "./cms.js";

const PHOTOS = "https://8zvesf7vvshrkmmv.public.blob.vercel-storage.com/products/";
const rs = (p) => (p ? p / 100 : undefined);

export const PRODUCTS = cms.products.map((p) => ({ ...p, price: rs(p.price), mrp: rs(p.mrp) }));

/* The first photos have their own 480px version; photos added in the CMS are resized by Next. */
const resized = (src, w) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
export const small = (src) => (src.startsWith(PHOTOS) ? src.replace(/\.webp$/, "-480.webp") : resized(src, 640));
export const srcSet = (src) => (src.startsWith(PHOTOS) ? `${small(src)} 480w, ${src} 1100w` : `${resized(src, 640)} 640w, ${resized(src, 1080)} 1080w`);

/* Packs without a background, for the hero. */
export const cutout = (id) => `${PHOTOS}cutout-${id}.webp`;

export const productById = (id) => PRODUCTS.find((p) => p.id === id);
export const HENNA = productById("natural-golden-henna-50g") || PRODUCTS[0];
