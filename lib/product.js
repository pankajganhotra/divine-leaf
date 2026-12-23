/* ──────────────────────────────────────────────────────────────────────────
   PRODUCT CONTENT — single source of truth for the whole site.
   Non-developers: edit the text/values below to update the site. No JSX needed.
   All product claims here mirror the official product label.
   ────────────────────────────────────────────────────────────────────────── */
export const PRODUCT = {
  id:        'henna-100g',
  name:      'Divine Leaf Organic Golden Henna',
  meta:      'Organic golden henna · 100g · Made in India',
  netWeight: '100g',
  tagline:   'Beyond mehendi. Beyond chemicals.',
  description:
    'Organic henna powder blended with six Indian herbs. It colours hair a soft ' +
    'golden brown, conditions as it sets and contains no PPD, ammonia, peroxide or preservatives.',
  ingredientsLine:
    'Henna leaves, amla, shikakai, brahmi, hibiscus, fenugreek seeds and aloe vera, ' +
    'dried and powdered. Net weight 100g. Made in India.',

  img: '/uploads/divine-leaf-golden-poster.webp',

  /* Product gallery — the tabs in the shop section */
  gallery: [
    { label: 'The pack',   src: '/uploads/divine-leaf-golden-poster.webp', w: 760,  h: 760,  alt: 'Divine Leaf Organic Golden Henna pack, front' },
    { label: 'The box',    src: '/uploads/product-pack.webp',              w: 606,  h: 758,  alt: 'Divine Leaf Organic Golden Henna 100g box' },
    { label: 'The label',  src: '/uploads/divine-leaf-poster-2.webp',      w: 1024, h: 1536, alt: 'Divine Leaf label with the six promises printed on the pack' },
  ],

  /* The six guarantees printed on the pack */
  promises: [
    'Natural golden-brown colour',
    '100% pure and organic henna',
    'No chemicals, no preservatives, no PPD',
    'Naturally conditions and strengthens hair',
    'Suitable for all hair types',
    'Safe, effective and gentle',
  ],

  /* HOW TO USE — the label's five steps, grouped into four stages for the page */
  ritual: [
    { title: 'Soak',  time: '3–4 hr', desc: 'Stir the powder into warm water to a thick, smooth paste and leave it to soak for three to four hours.' },
    { title: 'Apply', time: '20 min', desc: 'Work the paste into clean, dry hair from root to tip until every strand is covered.' },
    { title: 'Leave', time: '1–2 hr', desc: 'Leave it for one to two hours. The longer it stays, the deeper the golden brown.' },
    { title: 'Rinse', time: 'next day', desc: 'Rinse with plain water until it runs clear, no shampoo. Oil and shampoo the next day.' },
  ],
  /* Original five steps (used for JSON-LD HowTo) */
  howToUse: [
    { n: 1, title: 'Soak',          desc: 'Soak Divine Leaf henna in warm water for 3–4 hours and make it into a thick, smooth paste.' },
    { n: 2, title: 'Apply',         desc: 'Apply the paste evenly to clean, dry hair from root to tip. Make sure all hair is well covered.' },
    { n: 3, title: 'Leave',         desc: 'Leave for 1–2 hours. Leave it on longer for a deeper, richer colour.' },
    { n: 4, title: 'Rinse',         desc: 'Rinse the henna with water until the water runs clear — no shampoo at this stage.' },
    { n: 5, title: 'Oil & Shampoo', desc: 'For best results, apply oil and shampoo your hair the next day.' },
  ],

  /* INGREDIENTS — seven botanicals from the pack, each with its photograph */
  ingredients: [
    { n: 'Henna leaves',    d: 'The colour itself: a natural golden brown that conditions as it sets.', img: '/uploads/plants/henna-leaf.webp' },
    { n: 'Amla',            d: 'Strengthens the roots and deepens the tone.',                           img: '/uploads/plants/amla.webp' },
    { n: 'Shikakai',        d: 'Cleanses gently and leaves hair soft.',                                img: '/uploads/plants/shikakai.webp' },
    { n: 'Brahmi',          d: 'Soothes the scalp.',                                                    img: '/uploads/plants/brahmi.webp' },
    { n: 'Hibiscus',        d: 'Adds shine and helps against breakage.',                                img: '/uploads/plants/hibiscus.webp' },
    { n: 'Fenugreek seeds', d: 'Nourishes and tames frizz.',                                            img: '/uploads/plants/fenugreek.webp' },
    { n: 'Aloe vera',       d: 'Hydrates and calms the scalp.',                                         img: '/uploads/plants/aloe.webp' },
  ],

  /* BENEFITS — what it does for hair, each tied to the plant that does it */
  benefits: [
    { title: 'Shine',    plant: 'Hibiscus',  img: '/uploads/plants/hibiscus.webp',  desc: 'Hibiscus and henna coat each strand so it catches the light.' },
    { title: 'Strength', plant: 'Amla',      img: '/uploads/plants/amla.webp',      desc: 'Henna binds to the hair and amla feeds the roots, so less of it breaks.' },
    { title: 'Softness', plant: 'Fenugreek', img: '/uploads/plants/fenugreek.webp', desc: 'Fenugreek and shikakai leave coarse or dry hair easier to manage.' },
    { title: 'Calm',     plant: 'Aloe vera', img: '/uploads/plants/aloe.webp',      desc: 'Henna is cooling, and aloe and brahmi settle an itchy scalp.' },
  ],

  /* SAFETY — patch-test note from the pack */
  safety:
    'To check for any possible allergic reaction, apply a small amount of prepared paste ' +
    'on your inner elbow or behind your ear. Leave it for 30 minutes and wash off. If any ' +
    'redness, itching or irritation occurs, do not use. For external use only — avoid ' +
    'contact with eyes; in case of contact, rinse thoroughly with water.',
};

/* Pricing — edit here. The server recomputes every order total from these numbers. */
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
  whatsapp:  { label: '+91 96431 55992',      href: 'https://wa.me/919643155992',   external: true,  tag: 'WhatsApp' },
  phone:     { label: '+91 92899 96638',      href: 'tel:+919289996638',            external: false, tag: 'Call' },
  email:     { label: 'support@divineleaf.in', href: 'mailto:support@divineleaf.in', external: false, tag: 'Email' },
  instagram: { label: '@divineleaf.in',        href: SOCIALS.instagram,              external: true,  tag: 'Instagram' },
  hours:     'Monday to Saturday, 9 am to 7 pm',
};

/* Canonical site origin */
export const SITE = 'https://divineleaf.in';

/* ──────────────────────────────────────────────────────────────────────────
   PAGE COPY — section text lifted out of the JSX. Keep arrays in display order.
   ────────────────────────────────────────────────────────────────────────── */
export const CONTENT = {
  nav: [
    { href: '#shop',        label: 'Shop' },
    { href: '#ritual',      label: 'How to use' },
    { href: '#ingredients', label: 'Ingredients' },
    { href: '#questions',   label: 'Questions' },
  ],

  hero: {
    line1: 'Golden',
    line2: 'henna.',
    sentence:
      'Organic henna powder with six Indian herbs, for a soft golden-brown colour. ' +
      'No PPD, ammonia or peroxide. 100g for ₹349.',
  },

  difference: {
    slogan: ['Beyond', 'mehendi.'],
    figure: '0 PPD',
    text:
      'Most mehendi from the market leaves hair a hard red-orange and feels like straw by ' +
      'the next wash. Some packs add PPD, the chemical dye behind most hair-colour allergies, ' +
      'to make it darker faster. Divine Leaf is neither. It is henna leaf ground with amla, ' +
      'shikakai, brahmi, hibiscus, fenugreek and aloe vera, and nothing else: no PPD, no ' +
      'ammonia, no peroxide, no preservatives. The colour it leaves is a soft golden brown ' +
      'that deepens a little each time you use it, and the herbs condition the hair while it sets.',
  },

  faq: [
    { q: 'Is it really chemical-free?',
      a: 'Yes. The only things in the pack are henna leaves, amla, shikakai, brahmi, hibiscus, fenugreek seeds and aloe vera, dried and powdered. There is no PPD, ammonia, peroxide or preservative.' },
    { q: 'What colour will my hair go?',
      a: 'A soft golden brown on dark hair, warmer and brighter on lighter or grey hair. Leaving it on for the full two hours, and using it again after a few weeks, makes the colour deeper.' },
    { q: 'Does it cover grey hair?',
      a: 'Yes. Grey strands take the colour most visibly and come out golden brown. Very white hair can look brighter after the first use and settles as you repeat it.' },
    { q: 'Do I need a patch test?',
      a: 'Please do one before your first use. Put a little prepared paste on your inner elbow or behind your ear, leave it for 30 minutes and wash it off. If you see redness, itching or irritation, do not use it. Keep it away from your eyes.' },
    { q: 'How much do I need?',
      a: 'One 100g pack covers short to shoulder-length hair. For long or very thick hair, use two packs, which also brings free delivery.' },
    { q: 'How long does delivery take?',
      a: 'Two to seven working days anywhere in India. Delivery is free on orders above ₹499; below that it costs ₹49.' },
    { q: 'What if I am not happy with it?',
      a: 'Tell us within 30 days and we will make it right. You can cancel for a full refund any time before the order is dispatched. The full terms are on the refund page.' },
  ],
};

/* Razorpay public key id is returned by the server at checkout; nothing secret lives here. */
export const RAZORPAY_KEY =
  (typeof process !== 'undefined' && process.env && process.env.NEXT_PUBLIC_RAZORPAY_KEY) || '';

export function genOrderId() {
  return 'DL' + Date.now().toString(36).toUpperCase();
}
