import pg from "pg";

/* Postgres access for orders.
   The pool is created on first use, never at import time, so `next build`
   works without DATABASE_URL. Any Postgres works (Neon via Vercel Marketplace,
   Supabase, RDS, local). */

let pool = null;
let schemaReady = null;

export function hasDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

function getPool() {
  if (pool) return pool;
  const url = process.env.DATABASE_URL;
  if (!url) {
    const err = new Error("DATABASE_URL is not set");
    err.code = "NO_DATABASE";
    throw err;
  }
  const local = /@(localhost|127\.0\.0\.1|\[::1\])[:/]/.test(url);
  pool = new pg.Pool({
    connectionString: url,
    ssl: local ? false : { rejectUnauthorized: false },
    max: Number(process.env.PG_POOL_MAX || 5),
    idleTimeoutMillis: 10_000,
  });
  return pool;
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS orders (
  id                text PRIMARY KEY,
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now(),
  name              text NOT NULL,
  email             text NOT NULL,
  phone             text NOT NULL,
  address           text NOT NULL,
  city              text NOT NULL,
  state             text,
  pincode           text NOT NULL,
  product_id        text NOT NULL,
  qty               integer NOT NULL CHECK (qty > 0),
  unit_price        integer NOT NULL,
  subtotal          integer NOT NULL,
  shipping          integer NOT NULL,
  total             integer NOT NULL,
  currency          text NOT NULL DEFAULT 'INR',
  rz_order_id       text UNIQUE,
  rz_payment_id     text,
  payment_status    text NOT NULL DEFAULT 'created'
                    CHECK (payment_status IN ('created','paid','failed','refunded')),
  fulfilment_status text NOT NULL DEFAULT 'new'
                    CHECK (fulfilment_status IN ('new','packed','shipped','delivered','cancelled')),
  courier           text,
  tracking_no       text,
  admin_note        text,
  events            jsonb NOT NULL DEFAULT '[]'::jsonb
);
CREATE INDEX IF NOT EXISTS orders_created_idx ON orders (created_at DESC);
CREATE INDEX IF NOT EXISTS orders_status_idx ON orders (payment_status, fulfilment_status);
CREATE TABLE IF NOT EXISTS webhook_events (
  id          text PRIMARY KEY,
  event       text NOT NULL,
  received_at timestamptz NOT NULL DEFAULT now()
);
`;

export async function ensureSchema() {
  if (!schemaReady) {
    schemaReady = getPool()
      .query(SCHEMA)
      .catch((e) => {
        schemaReady = null;
        throw e;
      });
  }
  return schemaReady;
}

export async function query(text, params) {
  await ensureSchema();
  return getPool().query(text, params);
}
