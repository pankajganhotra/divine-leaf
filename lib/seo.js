import { SITE } from "@/lib/product";

export const productLd = (p) => ({
  "@type": "Product",
  "@id": `${SITE}/products/${p.id}#product`,
  url: `${SITE}/products/${p.id}`,
  name: `Divine Leaf ${p.name}, ${p.size}`,
  image: p.photos,
  description: `${p.desc} ${p.set ? "In the set" : "Contains"}: ${p.contains}`,
  sku: p.id,
  brand: { "@type": "Brand", name: "Divine Leaf" },
  offers: {
    "@type": "Offer",
    url: `${SITE}/products/${p.id}`,
    priceCurrency: "INR",
    price: p.price.toFixed(2),
    availability: `https://schema.org/${p.inStock ? "InStock" : "OutOfStock"}`,
    itemCondition: "https://schema.org/NewCondition",
    seller: { "@id": `${SITE}/#organization` },
  },
});
