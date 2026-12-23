/* The shop's products. Names, sizes and prices match the Amazon.in Divine Leaf store
   (read 23 December 2026). Prices are in rupees. To change a price, edit it here only:
   the page, the bag and the server all read this list. */
const PHOTOS = "https://8zvesf7vvshrkmmv.public.blob.vercel-storage.com/products/";
const photos = (id, numbers) => numbers.map((n) => `${PHOTOS}${id}-${n}.webp`);

export const PRODUCTS = [
  {
    id: "natural-golden-henna-50g", tint: "#dfe9d8", name: "Natural Henna Hair Colour, Golden Brown", size: "50 g", price: 80,
    desc: "Henna ground with six herbs for a soft golden brown. No PPD. The shade depends on your own hair colour and shows most on grey or lighter hair.",
    contains: "Henna leaves, amla, shikakai, brahmi, hibiscus, fenugreek seeds and aloe vera.",
    photos: photos("natural-golden-henna-50g", [1, 4, 3, 5, 8]),
  },
  {
    id: "black-mehendi-80g", tint: "#dde1ef", name: "Natural Black Mehendi", size: "80 g", price: 240, mrp: 280,
    desc: "Indigo and henna for black hair colour and grey coverage. No PPD, no ammonia and no added synthetic dyes. Reapply within 10 days for the best result.",
    contains: "Indigo, henna, amla, bhringraj and hibiscus.",
    photos: photos("black-mehendi-80g", [1, 6, 5]),
  },
  {
    id: "herbal-hair-oil-100ml", tint: "#f8e9c0", name: "Herbal Hair Oil", size: "100 ml", price: 349, mrp: 599,
    desc: "A pre-wash oil for dry, frizzy hair. Massage a few drops into the scalp and lengths, and leave it for at least 30 minutes before you shampoo.",
    contains: "Rosemary, amla, brahmi, castor oil, mustard oil, fenugreek, kalonji, jatamansi, aloe vera, hibiscus and curry leaves.",
    photos: photos("herbal-hair-oil-100ml", [1, 4, 7]),
  },
  {
    id: "healthy-hair-pack-100g", tint: "#e6e1da", name: "Healthy Hair Pack", size: "100 g", price: 259, mrp: 280,
    desc: "Six powdered herbs that condition hair and leave it softer, smoother and easier to manage. Mix with water to make a pack.",
    contains: "Fenugreek, shikakai, hibiscus, neem, brahmi and amla.",
    photos: photos("healthy-hair-pack-100g", [1]),
  },
  {
    id: "bridal-ubtan-100g", tint: "#f5dcd9", name: "Bridal Ubtan with Kasturi Haldi", size: "100 g", price: 389, mrp: 450,
    desc: "A face and body ubtan for the haldi, the days before a wedding, or any week you like. Rice and red lentil gently exfoliate and leave skin soft.",
    contains: "Multani mitti, sandalwood, kasturi haldi, neem, rice, licorice, red lentil and hibiscus.",
    photos: photos("bridal-ubtan-100g", [1, 4, 3]),
  },
  {
    id: "herbal-face-pack-100g", tint: "#f3e4d3", name: "All in 1 Herbal Face Pack", size: "100 g", price: 259, mrp: 350,
    desc: "Multani mitti takes up excess oil and leaves skin feeling clean and fresh. Mix with water, apply, and rinse after 10 to 15 minutes, two or three times a week.",
    contains: "Multani mitti, sandalwood, licorice, neem, kasturi manjal, rice, hibiscus and red lentil.",
    photos: photos("herbal-face-pack-100g", [1, 3, 4]),
  },
  {
    id: "combo-henna-hair-oil", tint: "#e9ebcf", name: "Henna and Hair Oil", size: "50 g + 100 ml", price: 394.68, mrp: 679, set: true,
    desc: "One Natural Henna Hair Colour and one Herbal Hair Oil: colour one day, oil the next.",
    contains: "Natural Henna Hair Colour 50 g and Herbal Hair Oil 100 ml.",
    photos: photos("combo-henna-hair-oil", [1]),
  },
  {
    id: "combo-face-pack-henna", tint: "#e8e7d6", name: "Face Pack and Henna", size: "100 g + 50 g", price: 311.88, mrp: 430, set: true,
    desc: "One All in 1 Herbal Face Pack and one Natural Henna Hair Colour.",
    contains: "All in 1 Herbal Face Pack 100 g and Natural Henna Hair Colour 50 g.",
    photos: photos("combo-face-pack-henna", [1]),
  },
  {
    id: "combo-ubtan-henna", tint: "#ece2d9", name: "Bridal Ubtan and Henna", size: "100 g + 50 g", price: 436.17, mrp: 530, set: true,
    desc: "One Bridal Ubtan and one Natural Henna Hair Colour, for the week before the wedding.",
    contains: "Bridal Ubtan 100 g and Natural Henna Hair Colour 50 g.",
    photos: photos("combo-ubtan-henna", [1]),
  },
  {
    id: "combo-face-pack-hair-oil", tint: "#f6e7c9", name: "Face Pack and Hair Oil", size: "100 g + 100 ml", price: 577.6, mrp: 949, set: true,
    desc: "One All in 1 Herbal Face Pack and one Herbal Hair Oil.",
    contains: "All in 1 Herbal Face Pack 100 g and Herbal Hair Oil 100 ml.",
    photos: photos("combo-face-pack-hair-oil", [1]),
  },
];

/* Every photo also has a 480px version, for cards and phones. */
export const small = (src) => src.replace(/\.webp$/, "-480.webp");
export const srcSet = (src) => `${small(src)} 480w, ${src} 1100w`;

/* Packs without a background, for the hero. */
export const cutout = (id) => `${PHOTOS}cutout-${id}.webp`;

export const HENNA = PRODUCTS[0];
export const productById = (id) => PRODUCTS.find((p) => p.id === id);
