import "../styles.css";
import { Analytics } from "@vercel/analytics/next";
import { PRODUCT, PRICING, SOCIALS, CONTACT, SITE } from "@/lib/product";

export const metadata = {
  metadataBase: new URL(SITE),
  title:
    "Divine Leaf — Luxury Herbal Hair Colour, Redefined · Organic Golden Henna",
  description:
    "Divine Leaf Organic Golden Henna — India's premium organic golden brown henna. Beyond mehendi. Beyond chemicals. A soft golden herbal glow, deep conditioning, clean beauty. 100g pack ₹349. Free delivery above ₹499.",
  keywords:
    "luxury herbal hair colour, organic golden henna, premium henna India, divine leaf, golden brown henna, clean beauty hair colour, herbal luxury, chemical free hair colour, beyond mehendi, ammonia free, natural hair transformation",
  authors: [{ name: "Divine Leaf" }],
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  alternates: {
    canonical: "/",
    languages: { "en-in": "/", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    siteName: "Divine Leaf",
    title: "Divine Leaf — Luxury Herbal Hair Colour, Redefined",
    description:
      "Beyond Mehendi. Beyond Chemicals. India's premium organic golden brown henna for the modern clean beauty consumer. 100g ₹349 · First time in India.",
    url: "/",
    locale: "en_IN",
    images: [
      {
        url: "/uploads/divine-leaf-golden-poster.webp",
        width: 1200,
        height: 630,
        alt: "Divine Leaf Organic Golden Henna — Pure Gold & Organic Henna pack",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Divine Leaf — Luxury Herbal Hair Colour, Redefined",
    description:
      "Beyond Mehendi. Beyond Chemicals. India's premium organic golden brown henna. 100g ₹349 · First time in India.",
    images: ["/uploads/divine-leaf-golden-poster.webp"],
  },
  other: {
    "geo.region": "IN",
    "geo.placename": "India",
    rating: "general",
    "product:price:amount": String(PRICING.price),
    "product:price:currency": "INR",
    "product:availability": "in stock",
  },
};

export const viewport = {
  themeColor: "#08231a",
  width: "device-width",
  initialScale: 1,
};

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE}/#organization`,
        name: "Divine Leaf",
        alternateName: "Divine Leaf · Luxury Herbal Hair Colour",
        url: `${SITE}/`,
        logo: `${SITE}/uploads/divine-leaf-golden-poster.webp`,
        description:
          "Divine Leaf is India's premium herbal hair colour brand — a category-defining clean beauty house redefining hair colouring as a luxurious wellness experience. Organic, chemical-free, made in India.",
        foundingDate: "2024",
        sameAs: [SOCIALS.instagram.split("?")[0], SOCIALS.facebook, SOCIALS.youtube.split("?")[0]],
        areaServed: { "@type": "Country", name: "India" },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9289996638",
          email: "support@divineleaf.in",
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["en", "hi"],
          hoursAvailable: "Mo-Sa 09:00-19:00",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: "Divine Leaf — Organic Henna",
        publisher: { "@id": `${SITE}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "Product",
        "@id": `${SITE}/#product`,
        name: PRODUCT.name,
        image: [
          `${SITE}/uploads/divine-leaf-golden-poster.webp`,
          `${SITE}/uploads/product-pack.webp`,
          `${SITE}/uploads/divine-leaf-poster-2.webp`,
        ],
        description:
          "India's premium organic golden brown henna — a category-defining luxury herbal hair colour. Delivers a soft golden herbal glow (not harsh red-toned mehendi), deeply conditions and strengthens. Zero ammonia, zero peroxide, zero parabens. Suitable for all hair types.",
        sku: "DL-HENNA-100G",
        mpn: "DL-HENNA-100G",
        category: "Hair Care > Hair Colour > Henna",
        brand: { "@type": "Brand", name: "Divine Leaf" },
        manufacturer: { "@id": `${SITE}/#organization` },
        weight: { "@type": "QuantitativeValue", value: "100", unitCode: "GRM" },
        additionalProperty: [
          { "@type": "PropertyValue", name: "Organic", value: "Yes" },
          { "@type": "PropertyValue", name: "Chemical Free", value: "No ammonia, peroxide, PPD or preservatives" },
          { "@type": "PropertyValue", name: "Form", value: "Powder" },
          { "@type": "PropertyValue", name: "Hair Type", value: "All hair types" },
          { "@type": "PropertyValue", name: "Ingredients", value: "Henna leaves, amla, shikakai, brahmi, hibiscus, fenugreek seeds, aloe vera (dried and powdered)" },
          { "@type": "PropertyValue", name: "Net Weight", value: "100 g" },
        ],
        offers: {
          "@type": "Offer",
          url: `${SITE}/#product`,
          priceCurrency: "INR",
          price: String(PRICING.price),
          priceValidUntil: "2026-12-31",
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          seller: { "@id": `${SITE}/#organization` },
        },
      },
      {
        "@type": "HowTo",
        "@id": `${SITE}/#how-to`,
        name: "How to Use Divine Leaf Organic Golden Henna",
        description:
          "Step-by-step guide to apply Divine Leaf Organic Golden Henna for a natural golden-brown colour and conditioning.",
        totalTime: "PT6H",
        supply: [
          { "@type": "HowToSupply", name: "Divine Leaf Organic Golden Henna" },
          { "@type": "HowToSupply", name: "Warm water" },
        ],
        tool: [{ "@type": "HowToTool", name: "Mixing bowl" }],
        step: PRODUCT.howToUse.map((s) => ({
          "@type": "HowToStep",
          position: s.n,
          name: s.title,
          text: s.desc,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Is Divine Leaf Henna 100% natural and chemical-free?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Divine Leaf Organic Henna is 100% natural and chemical-free — zero ammonia, zero peroxide, zero PPD and zero preservatives. It is made from pure organic henna and herbs.",
            },
          },
          {
            "@type": "Question",
            name: "Does Divine Leaf Henna cover grey hair?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Divine Leaf Henna covers greys naturally with a rich golden-brown colour and conditions hair at the same time.",
            },
          },
          {
            "@type": "Question",
            name: "How long does delivery take in India?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Orders are typically delivered within 2–7 business days across India. Free delivery on orders above ₹499.",
            },
          },
        ],
      },
    ],
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="image"
          href="/uploads/divine-leaf-golden-poster.webp"
          fetchPriority="high"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Fraunces:ital,opsz,wght@0,9..144,400;1,9..144,400&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          type="image/svg+xml"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%2308231a'/%3E%3Ccircle cx='32' cy='32' r='22' fill='none' stroke='%23c9a661' stroke-width='1.5'/%3E%3Cpath d='M32 14 C44 14 50 22 50 32 C50 44 40 50 32 50 C24 48 14 42 16 30 C18 20 24 14 32 14Z' fill='%23c9a661' opacity='0.85'/%3E%3Cpath d='M32 18 L32 48' stroke='%2308231a' stroke-width='1' opacity='0.6'/%3E%3C/svg%3E"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to main content</a>
        {children}
        {process.env.VERCEL_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
