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

/* Canonical site origin */
export const SITE = 'https://divineleaf.in';

/* ──────────────────────────────────────────────────────────────────────────
   MARKETING COPY — inline section content lifted out of the JSX.
   Edit text here; sections render it. Keep arrays in display order.
   ────────────────────────────────────────────────────────────────────────── */
export const CONTENT = {
  /* Scrolling announcement bar — rendered twice for a seamless loop */
  announce: [
    '✦ Clean Beauty · Herbal Luxury · Modern Transformation',
    'Luxury Herbal Hair Colour, Redefined — first time in India',
    'Beyond Mehendi. Beyond Chemicals.',
    'Free delivery on orders above ₹499',
    '30-day satisfaction guarantee',
  ],

  /* Primary (desktop) and mobile nav links */
  nav: [
    { href: '#product', label: 'Shop' },
    { href: '#about', label: 'Our Story' },
    { href: '#how-to', label: 'How To Use' },
    { href: '#reviews', label: 'Reviews' },
    { href: '#follow', label: 'Follow' },
    { href: '#contact', label: 'Contact' },
  ],
  mobileNav: [
    { href: '#product', label: 'Shop' },
    { href: '#about', label: 'Our Story' },
    { href: '#how-to', label: 'How To Use' },
    { href: '#reviews', label: 'Reviews' },
    { href: '#contact', label: 'Contact' },
  ],

  /* Hero stat strip — `lines` render stacked with a <br/> */
  heroMeta: [
    { num: '100%', lines: ['Organic', 'Certified'] },
    { num: '0', lines: ['Chemicals', 'Ammonia · Peroxide'] },
    { num: '100g', lines: ['Single Pack', 'Made in India'] },
  ],

  /* Brand positioning pillars */
  pillars: [
    { t: 'Clean Beauty', d: 'Free from harsh chemicals, ammonia, peroxide and parabens — only what your hair actually needs.' },
    { t: 'Herbal Luxury', d: 'Premium positioning, modern design and an elevated ritual — not a traditional kitchen remedy.' },
    { t: 'Conscious Consumerism', d: 'For consumers actively moving away from synthetic dyes toward wellness-led self-care.' },
    { t: 'Wellness-Led Self-Care', d: 'Hair colouring as a nourishing, restorative ritual — not damage you live with.' },
    { t: 'Premium Lifestyle', d: 'A modern brand for urban, millennial and Gen Z consumers who choose quality and authenticity.' },
  ],

  /* Social follow cards */
  socialCards: [
    { icon: 'Instagram', title: 'Instagram', handle: '@divineleaf.in', href: SOCIALS.instagram, desc: 'Daily inspiration, before-and-afters, behind-the-leaves stories and exclusive launch drops.', cta: 'Follow Us' },
    { icon: 'Facebook', title: 'Facebook', handle: '/divineleaf.in', href: SOCIALS.facebook, desc: 'Community stories, customer reviews and live Q&A sessions with our botanical experts.', cta: 'Like Our Page' },
    { icon: 'YouTube', title: 'YouTube', handle: '@divineleafnaturals', href: SOCIALS.youtube, desc: 'Step-by-step tutorials, ingredient deep-dives and natural haircare rituals from across India.', cta: 'Subscribe' },
  ],

  /* Footer link columns */
  footerCols: [
    { title: 'Shop', links: [
      { href: '#product', label: 'Organic Golden Henna' },
      { href: '#product', label: '100g Single Pack' },
      { href: '#product', label: 'Bulk Orders' },
    ] },
    { title: 'Learn', links: [
      { href: '#about', label: 'Our Story' },
      { href: '#how-to', label: 'How To Use' },
      { href: '#reviews', label: 'Reviews' },
    ] },
    { title: 'Follow', links: [
      { href: SOCIALS.instagram, label: 'Instagram', external: true },
      { href: SOCIALS.facebook, label: 'Facebook', external: true },
      { href: SOCIALS.youtube, label: 'YouTube', external: true },
    ] },
    { title: 'Legal', links: [
      { href: '/privacy.html', label: 'Privacy Policy' },
      { href: '/terms.html', label: 'Terms & Conditions' },
      { href: '/shipping.html', label: 'Shipping Policy' },
      { href: '/refund.html', label: 'Refund & Cancellation' },
    ] },
  ],
};

/* Razorpay public key — set NEXT_PUBLIC_RAZORPAY_KEY in .env.local for live payments */
export const RAZORPAY_KEY =
  (typeof process !== 'undefined' && process.env && process.env.NEXT_PUBLIC_RAZORPAY_KEY) || '';

export function genOrderId() {
  return 'DL' + Date.now().toString(36).toUpperCase();
}
