import { PRODUCTS, srcSet } from "@/lib/catalogue";
import { rupees } from "@/lib/pricing";

function Item({ p, onSelect, onAdd }) {
  const open = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // new tab: let the product page open
    e.preventDefault();
    onSelect(p.id);
  };
  return (
    <li className="item" style={{ "--tint": p.tint }}>
      <a className="item-open" href={`/products/${p.id}`} onClick={open}>
        <span className="item-photo">
          <img src={p.photos[0]} srcSet={srcSet(p.photos[0])} sizes="(max-width: 860px) 45vw, 30vw" alt="" width="600" height="750" loading="lazy" decoding="async" />
        </span>
        <span className="item-name">{p.name}</span>
        <span className="item-size">{p.size}</span>
      </a>
      <div className="item-foot">
        <p className="item-price">
          <strong>{rupees(Math.round(p.price * 100))}</strong>
          {p.mrp && <span>M.R.P. <s>{rupees(p.mrp * 100)}</s></span>}
        </p>
        <button type="button" className="btn btn-line" onClick={() => onAdd(p.id)} disabled={!p.inStock} aria-label={`${p.inStock ? "Add to bag" : "Sold out"}: ${p.name}`}>{p.inStock ? "Add to bag" : "Sold out"}</button>
      </div>
    </li>
  );
}

export default function Range({ onSelect, onAdd }) {
  const items = (list) => list.map((p) => <Item key={p.id} p={p} onSelect={onSelect} onAdd={onAdd} />);
  return (
    <section className="range" id="shop" aria-labelledby="range-title">
      <h2 id="range-title" className="h2">For hair and skin</h2>
      <ul className="items">{items(PRODUCTS.filter((p) => !p.set))}</ul>
      <h3 className="h3 range-sub">Sets of two, for less than buying each</h3>
      <ul className="items items-sets">{items(PRODUCTS.filter((p) => p.set))}</ul>
    </section>
  );
}
