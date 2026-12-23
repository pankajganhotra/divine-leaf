# Orders, payments and the admin portal

## How an order flows

1. Visitor fills in their details in the checkout window and presses **Pay**.
2. `POST /api/checkout` validates the details, prices the order **on the server** from the quantity
   (`lib/pricing.js` → the prices in `lib/catalogue.js`), creates a Razorpay order for that exact
   amount with an order number like `DL-7KQ2MX` as the receipt, and then saves it in Postgres as
   *Awaiting payment*. If Razorpay refuses, nothing is saved.
3. Razorpay Checkout opens with that Razorpay order. On success the browser posts the result to
   `POST /api/checkout/verify`, which checks Razorpay's HMAC signature and marks the order **Paid**.
4. Razorpay also calls `POST /api/razorpay/webhook`. This catches payments where the visitor closed
   the tab before step 3, failed attempts, and refunds. Each event is processed once.
5. You pack and ship from `/admin`.

If Razorpay keys or the database are missing, checkout says online payment is unavailable and
offers a WhatsApp order link. There is no pretend-success path.

## Environment variables

| Name | What |
| --- | --- |
| `DATABASE_URL` | Postgres connection string. Neon from the Vercel Marketplace sets it for you. Tables are created automatically on first use. |
| `RAZORPAY_KEY_ID` | Key id (`rzp_test_…` while testing, `rzp_live_…` at launch). Sent to the browser by the checkout API; no `NEXT_PUBLIC_` variable is needed any more. |
| `RAZORPAY_KEY_SECRET` | Key secret. Server only. |
| `RAZORPAY_WEBHOOK_SECRET` | The secret you choose when adding the webhook. |
| `ADMIN_PASSWORD` | Password for `/admin`. Use a long one. |
| `ADMIN_SESSION_SECRET` | 32+ random characters for signing the admin cookie (`openssl rand -base64 48`). Changing it signs everyone out. |

`NEXT_PUBLIC_RAZORPAY_KEY` is no longer used and can be removed.

## Setting up

1. **Database.** Vercel dashboard → the `divine-leaf` project → Storage → Create → Neon (free plan
   is enough). Connect it to Production, Preview and Development. Or from the CLI:
   `vercel integration add neon`.
2. **Razorpay keys.** Razorpay Dashboard → Account & Settings → API Keys → generate. Add both values
   to Vercel env vars.
3. **Webhook.** Razorpay Dashboard → Account & Settings → Webhooks → Add new webhook:
   - URL: `https://divineleaf.in/api/razorpay/webhook`
   - Secret: any long random string; put the same value in `RAZORPAY_WEBHOOK_SECRET`
   - Active events: `payment.captured`, `payment.failed`, `order.paid`, `refund.processed`
   Test mode and live mode have separate webhooks; add it in both.
4. **Admin.** Set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`, redeploy.
5. Locally: `vercel env pull .env.local`, then `npm run dev`.

## Using the admin

`/admin` signs in with the password; the session lasts 7 days on that browser.

- **Queues** across the top follow the day's work: *To pack* (paid, not yet packed) → *Packed, not
  shipped* → *Shipped* → *Delivered*, plus *Awaiting payment*, *Payment failed* and *All orders*.
- **Search** finds an order by number, name, email, phone (any 4+ digits) or tracking number.
- **Export CSV** downloads the current queue or search, for a courier upload or accounts.
- **An order page** has the address with a copy button, call and WhatsApp links, what's in the box,
  the Razorpay ids linked to the Razorpay dashboard, the fulfilment status with courier and tracking
  number, a private note, and the full history.
- Packing and shipping are blocked until the order is paid.
- **Check with Razorpay** asks Razorpay for the order's payments and fixes the status if a webhook
  was missed (for example, a payment captured while the site was down).
- **Refunds** are issued in the Razorpay dashboard; the order switches to *Refunded* when Razorpay
  sends `refund.processed` (or when you press *Check with Razorpay*).

Orders sitting in *Awaiting payment* are visitors who opened checkout and didn't finish. They are
useful for follow-up and can be ignored otherwise.
