import { loginAction } from "../actions";
import { Mark } from "../ui";
import { adminConfigured } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

const MESSAGES = {
  bad: "That password isn't right.",
  wait: "Too many attempts. Try again in 15 minutes.",
  setup: "Admin isn't set up: ADMIN_PASSWORD and ADMIN_SESSION_SECRET (32+ characters) must be set on the server.",
  out: "You're signed out.",
};

export default function Login({ searchParams }) {
  const e = searchParams?.e;
  const next = typeof searchParams?.next === "string" ? searchParams.next : "";
  const msg = !adminConfigured() ? MESSAGES.setup : MESSAGES[e];
  return (
    <main className="adm-login">
      <form action={loginAction} className="adm-login-card">
        <div className="adm-brand adm-brand-lg">
          <Mark />
          <span>Divine Leaf</span>
        </div>
        <h1>Sign in to orders</h1>
        {msg && (
          <p className={e === "out" ? "adm-note" : "adm-err"} role={e === "out" ? "status" : "alert"}>
            {msg}
          </p>
        )}
        <input type="hidden" name="next" value={next} />
        <label className="adm-field">
          <span>Password</span>
          <input type="password" name="password" autoComplete="current-password" required autoFocus />
        </label>
        <button type="submit" className="adm-btn adm-btn-primary adm-btn-block">Sign in</button>
      </form>
    </main>
  );
}
