import { Icon } from "@/components/Icon";
import { PRODUCT } from "@/lib/product";

export default function Product({ activeThumb, setActiveThumb, qty, setQty, price, oldPrice, onBuyNow, onAddToCart }) {
  const productImages = PRODUCT.images;

  return (
    <section className="product" id="product" aria-labelledby="product-title" itemScope itemType="https://schema.org/Product">
      <meta itemProp="sku" content="DL-HENNA-100G" />
      <meta itemProp="brand" content="Divine Leaf" />
      <meta itemProp="category" content="Hair Care > Hair Colour > Henna" />
      <div className="product-grid">
        <div className="product-gallery reveal">
          <figure className="product-main">
            <span className="product-main-tag">Bestseller</span>
            <img
              src={productImages[activeThumb]}
              alt="Divine Leaf Organic Golden Henna — natural chemical-free hair colour"
              itemProp="image"
              width="600" height="660"
              loading="lazy" decoding="async"
            />
            <figcaption className="visually-hidden">Divine Leaf Organic Golden Henna, 100g pack</figcaption>
          </figure>
          <div className="product-thumbs" role="group" aria-label="Product images">
            {productImages.map((img, i) => (
              <button
                key={i}
                type="button"
                className={`product-thumb ${activeThumb === i ? "active" : ""}`}
                onClick={() => setActiveThumb(i)}
                aria-pressed={activeThumb === i}
                aria-label={`Image ${i + 1}`}
              >
                <img src={img} alt={`View ${i + 1}`} loading="lazy" width="100" height="100" />
              </button>
            ))}
          </div>
        </div>

        <div className="product-info reveal">
          <div className="eyebrow left">— New Launch · India Only</div>
          <h2 className="product-name" id="product-title" itemProp="name">
            Divine Leaf
            <em>Organic Golden Henna</em>
          </h2>
          <p className="product-desc" itemProp="description">
            <em>{PRODUCT.tagline}</em> {PRODUCT.description}
          </p>
          <div className="product-rating">
            <span className="stars" aria-hidden="true">✦</span>
            <span className="meta"><strong>New Launch</strong> · Be among the first to try</span>
          </div>

          <ul className="product-features">
            {PRODUCT.promises.map((f) => (
              <li key={f.name}>
                <span className="dot"><Icon.Check width="12" height="12" /></span>
                {f.name}
              </li>
            ))}
          </ul>

          <p className="product-ingredients">
            <strong>Ingredients:</strong> {PRODUCT.ingredientsLine}
          </p>

          <div className="price-row" itemProp="offers" itemScope itemType="https://schema.org/Offer">
            <meta itemProp="priceCurrency" content="INR" />
            <meta itemProp="price" content={String(price)} />
            <meta itemProp="availability" content="https://schema.org/InStock" />
            <meta itemProp="itemCondition" content="https://schema.org/NewCondition" />
            <meta itemProp="url" content="https://divineleaf.in/#product" />
            <div className="price"><sup>₹</sup>{price}</div>
            <div className="price-old">
              <s aria-label={`Original price ${oldPrice} rupees`}>₹{oldPrice}</s>
            </div>
            <div className="price-save">Save ₹{oldPrice - price}</div>
          </div>

          <div className="qty-row">
            <label className="qty-label" htmlFor="qty-input">Quantity</label>
            <div className="qty-ctrl">
              <button className="qty-btn" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">−</button>
              <output id="qty-input" className="qty-num" aria-live="polite">{qty}</output>
              <button className="qty-btn" onClick={() => setQty((q) => q + 1)} aria-label="Increase">+</button>
            </div>
          </div>

          <button className="btn-buy" onClick={onBuyNow} aria-label={`Buy now ${qty} for ₹${(price * qty).toFixed(0)}`}>
            Buy Now · ₹{(price * qty).toFixed(0)} <Icon.Arrow width="14" height="14" />
          </button>
          <button className="btn-add" onClick={onAddToCart} aria-label="Add to cart">+ Add to Cart</button>

          <ul className="assurances">
            <li><Icon.Lock /> Secure Razorpay payment</li>
            <li><Icon.Truck /> Free delivery above ₹499</li>
            <li><Icon.Refresh /> 30-day satisfaction</li>
            <li><Icon.Leaf /> 100% natural &amp; vegan</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
