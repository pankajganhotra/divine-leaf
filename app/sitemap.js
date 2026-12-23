import { PRODUCTS } from "@/lib/catalogue";
import { SITE } from "@/lib/product";

export default function sitemap() {
  return [
    { url: `${SITE}/`, images: [PRODUCTS[0].photos[0]] },
    ...PRODUCTS.map((p) => ({ url: `${SITE}/products/${p.id}`, images: p.photos })),
    ...["shipping", "refund", "privacy", "terms"].map((n) => ({ url: `${SITE}/${n}.html` })),
  ];
}
