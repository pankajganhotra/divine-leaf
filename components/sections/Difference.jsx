import { CONTENT } from "@/lib/product";

export default function Difference() {
  const { slogan, figure, text } = CONTENT.difference;
  return (
    <section className="tiles" data-field="bone" aria-labelledby="difference-title">
      <div className="tiles-board">
        <div className="tile tile-a" data-reveal>
          <h2 id="difference-title" className="display">
            <span>{slogan[0]}</span>
            <span>{slogan[1]}</span>
          </h2>
        </div>
        <div className="tile tile-b" data-reveal>
          <p className="display" aria-label="Zero PPD">{figure}</p>
        </div>
        <figure className="tile tile-c" data-reveal>
          <img
            src="/uploads/plants/henna-leaf.webp"
            alt="Henna leaves on the branch"
            width="1200"
            height="1200"
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
      <div className="tiles-text">
        <p className="lead" data-reveal>{text}</p>
      </div>
    </section>
  );
}
