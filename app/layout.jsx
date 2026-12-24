import "../styles.css";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import Visit from "@/components/Visit";
import { CONTENT, PRODUCT, SOCIALS, CONTACT, SITE } from "@/lib/product";
import { HENNA, PRODUCTS } from "@/lib/catalogue";
import { DELIVERY_OFFER } from "@/lib/pricing";

const generalSans = localFont({
  variable: "--general-sans",
  src: [
    { path: "./fonts/general-sans-400.woff2", weight: "400" },
    { path: "./fonts/general-sans-500.woff2", weight: "500" },
    { path: "./fonts/general-sans-600.woff2", weight: "600" },
    { path: "./fonts/general-sans-700.woff2", weight: "700" },
  ],
});

const erode = localFont({
  variable: "--erode",
  src: [
    { path: "./fonts/erode-400.woff2", weight: "400" },
    { path: "./fonts/erode-500.woff2", weight: "500" },
  ],
});

export const metadata = {
  metadataBase: new URL(SITE),
  title:
    "Divine Leaf: Natural Henna, Hair Oil, Ubtan and Face Packs",
  description:
    `Herbal hair and skin care made in India: natural golden henna from ₹${HENNA.price}, black mehendi, herbal hair oil, bridal ubtan and face packs. ${DELIVERY_OFFER}.`,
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
    title: "Divine Leaf: herbal hair and skin care",
    description:
      "Natural henna, black mehendi, herbal hair oil, bridal ubtan and face packs, made in India.",
    url: "/",
    locale: "en_IN",
    images: [
      {
        url: HENNA.photos[0],
        width: 1100,
        height: 1100,
        alt: "Divine Leaf natural golden henna pack",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Divine Leaf: herbal hair and skin care",
    description:
      "Natural henna, black mehendi, herbal hair oil, bridal ubtan and face packs, made in India.",
    images: [HENNA.photos[0]],
  },
  other: {
    "geo.region": "IN",
    "geo.placename": "India",
    rating: "general",
    "product:price:amount": String(HENNA.price),
    "product:price:currency": "INR",
    "product:availability": "in stock",
  },
};

export const viewport = {
  themeColor: "#113b2c",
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
          "Divine Leaf is India's premium herbal hair colour brand — a category-defining clean beauty house redefining hair colouring as a luxurious wellness experience. Natural, chemical-free, made in India.",
        foundingDate: "2024",
        sameAs: [SOCIALS.instagram.split("?")[0], SOCIALS.facebook, SOCIALS.youtube.split("?")[0], "https://www.amazon.in/stores/DivineLeaf/page/C13962BE-4DCC-4565-9B2D-F1654143B871"],
        areaServed: { "@type": "Country", name: "India" },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9891015404",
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
        name: "Divine Leaf",
        publisher: { "@id": `${SITE}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE}/#range`,
        itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/products/${p.id}`, name: p.name })),
      },
      {
        "@type": "HowTo",
        "@id": `${SITE}/#how-to`,
        name: "How to Use Divine Leaf Natural Golden Henna",
        description:
          "Step-by-step guide to apply Divine Leaf Natural Golden Henna for a natural golden-brown colour and conditioning.",
        totalTime: "PT6H",
        supply: [
          { "@type": "HowToSupply", name: "Divine Leaf Natural Golden Henna" },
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
      ...(CONTENT.faq.length ? [{
        "@type": "FAQPage",
        "@id": `${SITE}/#faq`,
        mainEntity: CONTENT.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }] : []),
    ],
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${generalSans.variable} ${erode.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href="/media/botanicals-poster.webp" fetchPriority="high" />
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
        {process.env.VERCEL_ENV === "production" && <><Analytics /><Visit /><script async src="https://cms.thevibecoder.co.in/t/v1/sk_c69a95ed4894c48524b01f91.js" /></>}
        {process.env.VERCEL_ENV === "production" && <script defer src="/_vercel/speed-insights/script.js" />}
      </body>
    </html>
  );
}
