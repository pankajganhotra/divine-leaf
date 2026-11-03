import Link from "next/link";
import { hasDatabase } from "@/lib/db";
import { listOrders, queueCounts } from "@/lib/orders";
import { TopBar, PayBadge, FulBadge, inr, istDate, ago } from "./ui";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* The tabs are the jobs, in the order they come up in a day. */
const TABS = [
  { key: "pack", label: "To pack", f: "new", p: "paid", count: "to_pack" },
  { key: "packed", label: "Packed, not shipped", f: "packed", p: "paid", count: "packed" },
  { key: "shipped", label: "Shipped", f: "shipped", count: "shipped" },
  { key: "delivered", label: "Delivered", f: "delivered", count: "delivered" },
  { key: "awaiting", label: "Awaiting payment", p: "created", count: "awaiting" },
  { key: "failed", label: "Payment failed", p: "failed", count: "failed" },
  { key: "all", label: "All orders", count: "all" },
];

const PAGE_SIZE = 25;

function href(params) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) sp.set(k, v);
  const s = sp.toString();
  return s ? `/admin?${s}` : "/admin";
}

export default async function Queue({ searchParams }) {
  if (!hasDatabase()) {
    return (
      <>
        <TopBar />
        <main className="adm-col adm-main">
          <h1 className="adm-h1">Orders</h1>
          <p className="adm-err" role="alert">
            No database is connected. Set DATABASE_URL (for example by adding Neon from the Vercel Marketplace) and redeploy.
          </p>
        </main>
      </>
    );
  }

  const q = typeof searchParams?.q === "string" ? searchParams.q.slice(0, 80) : "";
  const tabKey = q ? "all" : searchParams?.tab || "pack";
  const tab = TABS.find((t) => t.key === tabKey) || TABS[0];
  const page = Math.max(1, parseInt(searchParams?.page, 10) || 1);

  const [counts, list] = await Promise.all([
    queueCounts(),
    listOrders({ fulfilment: tab.f, payment: tab.p, q, page, pageSize: PAGE_SIZE }),
  ]);
  const pages = Math.max(1, Math.ceil(list.total / PAGE_SIZE));
  const csv = `/api/admin/orders.csv?${new URLSearchParams({ ...(tab.f && { f: tab.f }), ...(tab.p && { p: tab.p }), ...(q && { q }) })}`;
  const err = searchParams?.err;

  return (
    <>
      <TopBar />
      <main className="adm-col adm-main">
        <div className="adm-head">
          <div>
            <h1 className="adm-h1">
              {counts.to_pack === 0 ? "Nothing to pack" : `${counts.to_pack} ${counts.to_pack === 1 ? "order" : "orders"} to pack`}
            </h1>
            <p className="adm-sub">
              Paid today: <strong className="num">{inr(counts.paid_today)}</strong> from{" "}
              <span className="num">{counts.paid_today_n}</span> {counts.paid_today_n === 1 ? "order" : "orders"}
              {counts.failed > 0 && <> · <Link href={href({ tab: "failed" })}>{counts.failed} failed payment{counts.failed === 1 ? "" : "s"} to follow up</Link></>}
            </p>
          </div>
          <form className="adm-search" action="/admin" role="search">
            <label className="sr-only" htmlFor="q">Search orders</label>
            <input id="q" name="q" type="search" defaultValue={q} placeholder="Order, name, phone, email or tracking no." />
            <button type="submit" className="adm-btn">Search</button>
          </form>
        </div>

        {err && <p className="adm-err" role="alert">{err}</p>}

        <nav className="adm-tabs" aria-label="Order queues">
          {TABS.map((t) => (
            <Link
              key={t.key}
              href={href({ tab: t.key === "pack" ? "" : t.key })}
              className={!q && t.key === tab.key ? "is-active" : ""}
              aria-current={!q && t.key === tab.key ? "page" : undefined}
            >
              {t.label} <span className="num adm-count">{counts[t.count]}</span>
            </Link>
          ))}
        </nav>

        <div className="adm-listbar">
          <p>
            {q ? <>Results for “{q}” · <Link href="/admin">clear</Link> · </> : null}
            <span className="num">{list.total}</span> {list.total === 1 ? "order" : "orders"}
          </p>
          <a className="adm-btn adm-btn-quiet" href={csv}>Export CSV</a>
        </div>

        {list.rows.length === 0 ? (
          <div className="adm-empty">
            <p>{q ? "No order matches that search." : tab.key === "pack" ? "Every paid order is packed. New paid orders show up here." : "No orders here."}</p>
          </div>
        ) : (
          <table className="adm-table">
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">Placed</th>
                <th scope="col">Customer</th>
                <th scope="col">Ship to</th>
                <th scope="col" className="r">Packs</th>
                <th scope="col" className="r">Total</th>
                <th scope="col">Payment</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {list.rows.map((o) => (
                <tr key={o.id}>
                  <td data-l="Order"><Link className="adm-id" href={`/admin/orders/${o.id}`}>{o.id}</Link></td>
                  <td data-l="Placed"><span title={istDate(o.created_at)}>{ago(o.created_at)}</span></td>
                  <td data-l="Customer">{o.name}<span className="adm-dim">{o.phone}</span></td>
                  <td data-l="Ship to">{o.city}<span className="adm-dim num">{o.pincode}</span></td>
                  <td data-l="Packs" className="r num">{o.qty}</td>
                  <td data-l="Total" className="r num">{inr(o.total)}</td>
                  <td data-l="Payment"><PayBadge s={o.payment_status} /></td>
                  <td data-l="Status"><FulBadge s={o.fulfilment_status} />{o.tracking_no && <span className="adm-dim">{o.tracking_no}</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {pages > 1 && (
          <nav className="adm-pager" aria-label="Pages">
            {page > 1 ? <Link className="adm-btn" href={href({ tab: tab.key === "pack" ? "" : tab.key, q, page: String(page - 1) })}>Newer</Link> : <span />}
            <span className="num">Page {page} of {pages}</span>
            {page < pages ? <Link className="adm-btn" href={href({ tab: tab.key === "pack" ? "" : tab.key, q, page: String(page + 1) })}>Older</Link> : <span />}
          </nav>
        )}
      </main>
    </>
  );
}
