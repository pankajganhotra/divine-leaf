/* ──────────────────────────────────────────────────────────────────────────
   PRODUCT CONTENT — single source of truth for the whole site.
   Non-developers: edit the text/values below to update the site. No JSX needed.

   `icon` fields use names from the Icon set in components/Icon.jsx:
     Leaf · Drop · Sparkle · Shield · Heart · Users · Phone · Pin · Clock
     Mail · Alert · Check · Instagram · Facebook · YouTube
   `howToUse[].icon` is a plain emoji string.
   All copy here mirrors the official product label.
   ────────────────────────────────────────────────────────────────────────── */
export const PRODUCT = {
  id:        'henna-100g',
  name:      'Divine Leaf Organic Golden Henna',
  meta:      'Pure Gold & Organic Henna · 100g · Made in India',
  netWeight: '100g',
  tagline:   'Beyond Mehendi. Beyond Chemicals.',
  description:
    "India's premium organic golden brown henna — a category-defining herbal hair " +
    "colour that delivers a soft golden glow, deep conditioning and natural strength " +
    "in a single 100g pack.",
  ingredientsLine:
    'Henna leaves, amla, shikakai, brahmi, hibiscus, fenugreek seeds & aloe vera — ' +
    'dried and powdered. Net weight 100g. Made in India.',

  img: '/uploads/product-pack.webp',
  images: [
    '/uploads/divine-leaf-golden-poster.webp',
    '/uploads/product-pack.webp',
    '/uploads/divine-leaf-poster-2.webp',
    '/uploads/lifestyle-3.webp',
    '/uploads/lifestyle-1.webp',
  ],

  /* OUR PROMISE — the six guarantees printed on the pack */
  promises: [
    { icon: 'Drop',    name: 'Natural Golden-Brown Colour',            desc: 'A rich, natural golden-brown tone that deepens beautifully with every use — the way nature intended.' },
    { icon: 'Leaf',    name: '100% Pure & Organic Henna',              desc: 'Pure, organic henna and herbs — handpicked with care, dried and powdered. Nothing artificial, ever.' },
    { icon: 'Shield',  name: 'No Chemicals, No Preservatives, No PPD', desc: 'Zero ammonia, zero peroxide, zero PPD and zero preservatives. Only what your hair actually needs.' },
    { icon: 'Heart',   name: 'Naturally Conditions & Strengthens Hair', desc: 'Deep-conditions the cortex, reduces breakage and builds healthy, resilient hair over time.' },
    { icon: 'Users',   name: 'Suitable for All Hair Types',            desc: 'Gentle enough for fine hair, powerful enough for thick, coarse or grey strands.' },
    { icon: 'Sparkle', name: 'Safe, Effective & Gentle',              desc: 'Safe for regular use and gentle on the scalp — effective herbal care for naturally beautiful hair.' },
  ],

  /* HOW TO USE — five steps from the pack */
  howToUse: [
    { n: 1, icon: '🥣', title: 'Soak',           time: '3–4 hr',   desc: 'Soak Divine Leaf henna in warm water for 3–4 hours and make it into a thick, smooth paste.' },
    { n: 2, icon: '🖌️', title: 'Apply',          time: '20 min',   desc: 'Apply the paste evenly to clean, dry hair from root to tip. Make sure all hair is well covered.' },
    { n: 3, icon: '⏳', title: 'Leave',          time: '1–2 hr',   desc: 'Leave for 1–2 hours. Leave it on longer for a deeper, richer colour.' },
    { n: 4, icon: '💧', title: 'Rinse',          time: '5 min',    desc: 'Rinse the henna with water until the water runs clear — no shampoo at this stage.' },
    { n: 5, icon: '🌿', title: 'Oil & Shampoo',  time: 'next day', desc: 'For best results, apply oil and shampoo your hair the next day.' },
  ],

  /* INGREDIENTS — seven botanicals from the pack */
  ingredients: [
    { n: 'Henna Leaves',    d: 'Natural golden-brown colour and conditioning' },
    { n: 'Amla',            d: 'Strengthens roots and deepens the tone' },
    { n: 'Shikakai',        d: 'Gently cleanses and adds softness' },
    { n: 'Brahmi',          d: 'Soothes the scalp and supports growth' },
    { n: 'Hibiscus',        d: 'Adds shine and reduces breakage' },
    { n: 'Fenugreek Seeds', d: 'Nourishes deeply and tames frizz' },
    { n: 'Aloe Vera',       d: 'Hydrates and calms the scalp' },
  ],
  badges: ['Natural Herbs', 'Handpicked with Care', 'Dried & Powdered', 'Pure & Unrefined'],

  /* BENEFITS — why golden henna */
  benefits: [
    { num: '01', icon: 'Sparkle', title: 'Adds Brilliant Shine',    desc: 'Botanical oils coat each strand, reflecting light for a mirror-like, natural lustre.' },
    { num: '02', icon: 'Shield',  title: 'Strengthens Hair',        desc: 'Henna proteins bond into the cortex, reducing breakage and improving tensile strength.' },
    { num: '03', icon: 'Drop',    title: 'Improves Texture',        desc: 'Transforms coarse or damaged hair into silky, manageable locks with every application.' },
    { num: '04', icon: 'Leaf',    title: 'Natural Cooling Effect',  desc: "Henna's natural cooling soothes the scalp, calms irritation and promotes comfort." },
  ],

  /* SAFETY — patch-test note from the pack */
  safety:
    'To check for any possible allergic reaction, apply a small amount of prepared paste ' +
    'on your inner elbow or behind your ear. Leave it for 30 minutes and wash off. If any ' +
    'redness, itching or irritation occurs, do not use. For external use only — avoid ' +
    'contact with eyes; in case of contact, rinse thoroughly with water.',
};

/* Pricing — edit here */
export const PRICING = {
  price: 349,
  oldPrice: 499,
  shippingThreshold: 499,
  shippingCost: 49,
};

/* Social profiles */
export const SOCIALS = {
  instagram: 'https://www.instagram.com/divineleaf.in?igsh=MTJqdWp3bWZtZHFqNA==',
  facebook:  'https://www.facebook.com/share/18poqZvnJu/',
  youtube:   'https://youtube.com/@divineleafnaturals?si=YXgXUp7G-gykDYjz',
};

/* Contact details — as printed on the pack */
export const CONTACT = {
  whatsapp:  { icon: 'Phone',     label: '+91 96431 55992',       href: 'https://wa.me/919643155992',   external: true,  tag: 'WhatsApp' },
  phone:     { icon: 'Phone',     label: '+91 92899 96638',       href: 'tel:+919289996638',            external: false, tag: 'Call Us' },
  email:     { icon: 'Mail',      label: 'support@divineleaf.in',  href: 'mailto:support@divineleaf.in', external: false, tag: 'Email' },
  instagram: { icon: 'Instagram', label: '@divineleaf.in',         href: SOCIALS.instagram,              external: true,  tag: 'Instagram' },
  hours:     'Mon–Sat 9–7',
};

/* Razorpay public key — set NEXT_PUBLIC_RAZORPAY_KEY in .env.local for live payments */
export const RAZORPAY_KEY =
  (typeof process !== 'undefined' && process.env && process.env.NEXT_PUBLIC_RAZORPAY_KEY) || '';

export function genOrderId() {
  return 'DL' + Date.now().toString(36).toUpperCase();
}
