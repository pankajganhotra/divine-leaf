import { CONTENT } from "@/lib/product";

export default function Difference() {
  const { slogan, text } = CONTENT.difference;
  return (
    <section className="story" aria-labelledby="difference-title">
      <figure>
        <img src="/uploads/plants/henna-powder.webp" alt="Ground henna powder" width="1200" height="1200" loading="lazy" decoding="async" />
      </figure>
      <div>
        <h2 id="difference-title" className="h2">{slogan}</h2>
        <p>{text}</p>
      </div>
    </section>
  );
}
