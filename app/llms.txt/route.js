import { PRODUCTS } from "@/lib/catalogue";
import { CONTACT, CONTENT, SITE } from "@/lib/product";
import { DELIVERY_OFFER, SHIPPING, rupees } from "@/lib/pricing";

export const dynamic = "force-static";

/* A plain-text summary of the shop for AI assistants. */
export function GET() {
  const text = `# Divine Leaf

> Herbal hair and skin care made in Faridabad, India: natural golden henna, black mehendi, herbal hair oil, bridal ubtan and face packs.

## Products
${PRODUCTS.map((p) => `- [${p.name}, ${p.size}](${SITE}/products/${p.id}): ${rupees(Math.round(p.price * 100))}. ${p.desc} ${p.set ? "In the set" : "Contains"}: ${p.contains}`).join("\n")}

## Ordering and delivery
- Order at ${SITE}. Delivered across India in two to seven working days.
- ${DELIVERY_OFFER}${SHIPPING.freeFrom === null ? "" : `; below that it costs ₹${SHIPPING.cost}`}.
- WhatsApp and phone: ${CONTACT.phone.label}, ${CONTACT.hours}. Email: ${CONTACT.email.label}.

${CONTENT.faq.length ? `## Questions about the henna\n${CONTENT.faq.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}\n\n` : ""}## Policies
- [Shipping](${SITE}/shipping.html)
- [Refunds](${SITE}/refund.html)
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
