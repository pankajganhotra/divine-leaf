import { PRICING } from "@/lib/product";

export default function Pricing({ onBuy, totalsFor }) {
  const one = totalsFor(1);
  const two = totalsFor(2);
  return (
    <section className="plans" id="prices" aria-label="Prices" data-field="brown">
      <div className="plan plan-one f-bone" data-field="bone" data-reveal>
        <h2 className="plan-name">One pack</h2>
        <p className="plan-for">For short to shoulder-length hair, or a first try.</p>
        <p className="plan-incl">
          100g of henna and six herbs. Delivery is ₹{PRICING.shippingCost} on orders under ₹{PRICING.shippingThreshold}.
        </p>
        <div className="plan-foot">
          <p className="plan-price">₹{one.subtotal}<span> + ₹{one.shipping} delivery</span></p>
          <button type="button" className="btn btn-ink" onClick={() => onBuy(1)}>Buy one, ₹{one.total}</button>
        </div>
      </div>
      <div className="plan plan-two f-brown" data-field="brown" data-reveal>
        <h2 className="plan-name">Two packs</h2>
        <p className="plan-for">For long or thick hair, or two sittings a few weeks apart.</p>
        <p className="plan-incl">
          200g in two sealed packs, delivered free anywhere in India in two to seven working days.
        </p>
        <div className="plan-foot">
          <p className="plan-price">₹{two.total}<span> delivered free</span></p>
          <button type="button" className="btn btn-gold" onClick={() => onBuy(2)}>Buy two, ₹{two.total}</button>
        </div>
      </div>
    </section>
  );
}
