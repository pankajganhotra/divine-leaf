import { SHIPPING } from "@/lib/pricing";

export default function Facts() {
  return (
    <ul className="facts" aria-label="Good to know">
      <li><strong>No PPD, no ammonia</strong> in our hair colours</li>
      <li><strong>Made in Faridabad</strong> by Divine Leaf</li>
      <li><strong>Free delivery</strong> from ₹{SHIPPING.freeFrom}, across India</li>
      <li><strong>30 days</strong> to tell us if it is not right</li>
    </ul>
  );
}
