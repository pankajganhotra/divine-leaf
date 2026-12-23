import { PRODUCTS, srcSet } from "@/lib/catalogue";
import { rupees } from "@/lib/pricing";

function Card({ p, onSelect, onAdd }) {
  return (
    <li className="item">
      <a className="item-open" href={`/products/${p.id}`} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); onSelect(p.id); }}>
        <img src={p.photos[0]} srcSet={srcSet(p.photos[0])} sizes="(max-width: 860px) 45vw, 30vw" alt="" width="600" height="600" loading="lazy" decoding="async" />
        <span className="item-name">{p.name}</span>
        <span className="item-size">{p.size}</span>
      </a>
      <p className="item-price">
        <strong>{rupees(p.price * 100)}</strong>
        {p.mrp && <span>M.R.P. <s>{rupees(p.mrp * 100)}</s></span>}
      </p>
      <button type="button" className="btn btn-ink" onClick={() => onAdd(p.id)} aria-label={`Add ${p.name} to bag`}>Add to bag</button>
    </li>
  );
}

export default function Range({ onSelect, onAdd }) {
  const cards = (list) => list.map((p) => <Card key={p.id} p={p} onSelect={onSelect} onAdd={onAdd} />);
  return (
    <section className="range" id="shop" data-field="bone" aria-labelledby="range-title">
      <h2 id="range-title" className="h2">For hair and skin</h2>
      <ul className="items">{cards(PRODUCTS.filter((p) => !p.set))}</ul>
      <h3 className="range-sub">Sets of two, for less than buying each</h3>
      <ul className="items items-sets">{cards(PRODUCTS.filter((p) => p.set))}</ul>
    </section>
  );
}
