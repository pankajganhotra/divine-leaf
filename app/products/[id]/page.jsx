import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/sections/Footer";
import { PRODUCTS, productById, srcSet } from "@/lib/catalogue";
import { DELIVERY_OFFER, SHIPPING, rupees } from "@/lib/pricing";
import { productLd } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map(({ id }) => ({ id }));

export function generateMetadata({ params }) {
  const p = productById(params.id);
  if (!p) return {};
  const title = `${p.name}, ${p.size} | Divine Leaf`;
  const url = `/products/${p.id}`;
  return {
    title, description: p.desc, alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Divine Leaf", locale: "en_IN", title, description: p.desc, url, images: [p.photos[0]] },
    twitter: { card: "summary_large_image", title, description: p.desc, images: [p.photos[0]] },
  };
}

export default function ProductPage({ params }) {
  const p = productById(params.id);
  if (!p) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...productLd(p) }) }} />
      <header className="bar">
        <Link className="bar-mark" href="/">Divine Leaf</Link>
        <div className="bar-actions"><Link className="bar-bag" href="/#shop">All products</Link></div>
      </header>
      <main id="main" className="shop" style={{ "--tint": p.tint }}>
        <figure className="shop-plate">
          <img className="pack" src={p.photos[0]} srcSet={srcSet(p.photos[0])} sizes="(max-width: 860px) 92vw, 48vw" alt={`Divine Leaf ${p.name}, ${p.size}`} width="1100" height="1100" fetchPriority="high" />
        </figure>
        <div className="shop-info">
          <div className="shop-body">
            <h1 className="h2">{p.name}</h1>
            <p className="shop-desc">{p.desc}</p>
            <p className="shop-small">{p.set ? "In the set" : "Contains"}: {p.contains}</p>
            <p className="shop-small">Net quantity {p.size}. Made in India. For external use only; do a patch test first.</p>
            <div className="shop-price" style={{ marginTop: 28 }}>
              <span className="price-now">{rupees(Math.round(p.price * 100))}</span>
              {p.mrp && <span className="price-was">M.R.P. <s>{rupees(p.mrp * 100)}</s></span>}
            </div>
            <p className="shop-small">{DELIVERY_OFFER}{SHIPPING.freeFrom !== null && `, and ₹${SHIPPING.cost} below that`}.</p>
          </div>
          <div className="shop-cells">
            {p.inStock ? <a className="btn btn-ink" href={`/?p=${p.id}#product`}>Buy, {rupees(Math.round(p.price * 100))}</a> : <p className="shop-small">Sold out for now.</p>}
            <Link className="btn btn-line" href="/#shop">See all products</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
