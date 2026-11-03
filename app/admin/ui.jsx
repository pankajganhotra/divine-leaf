import Link from "next/link";
import { logoutAction } from "./actions";
import { PAYMENT_LABEL, FULFILMENT_LABEL } from "@/lib/orders";

export function Mark() {
  return (
    <svg className="adm-mark" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#08231a" />
      <path d="M16 6c6 0 10 4.5 10 10.5S21 26 16 26c-4-1-9.5-4-8.5-11C8.5 9.5 11.5 6 16 6Z" fill="#c9a661" />
      <path d="M16 9v15" stroke="#08231a" strokeWidth="1.4" />
    </svg>
  );
}

export function TopBar() {
  return (
    <header className="adm-top">
      <div className="adm-col adm-top-in">
        <Link href="/admin" className="adm-brand">
          <Mark />
          <span>Divine Leaf</span>
          <span className="adm-brand-sub">Orders</span>
        </Link>
        <nav className="adm-top-nav">
          <a href="/" target="_blank" rel="noreferrer">View shop</a>
          <form action={logoutAction}>
            <button type="submit" className="adm-linkbtn">Sign out</button>
          </form>
        </nav>
      </div>
    </header>
  );
}

export function PayBadge({ s }) {
  return <span className={`adm-pay adm-pay-${s}`}>{PAYMENT_LABEL[s] || s}</span>;
}
export function FulBadge({ s }) {
  return <span className={`adm-ful adm-ful-${s}`}>{FULFILMENT_LABEL[s] || s}</span>;
}

export const inr = (paise) =>
  "₹" + (Number(paise) / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export const istDate = (d, opts = { dateStyle: "medium", timeStyle: "short" }) =>
  new Date(d).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", ...opts });

export function ago(d) {
  const m = Math.round((Date.now() - new Date(d).getTime()) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const days = Math.round(h / 24);
  return days === 1 ? "yesterday" : `${days} days ago`;
}
