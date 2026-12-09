"use client";

import { useActionState } from "react";
import { loginAction } from "../actions";

export default function AdminLoginPage() {
  const [state, action, pending] = useActionState(loginAction, null);

  return (
    <form action={action} className="mx-auto max-w-sm px-4 py-24">
      <h1 className="font-serif text-4xl">Owner studio</h1>
      <p className="mt-2 text-sm text-muted">
        Enter your password to manage products, prices, WhatsApp and offers.
      </p>
      {/* <p className="mt-3 text-xs text-muted">
        Default password: <span className="font-medium text-ink">bloomsheaven</span>
      </p> */}
      <input
        type="password"
        name="password"
        autoComplete="current-password"
        required
        className="mt-8 w-full rounded-2xl border border-rose/20 px-4 py-3"
        placeholder="Password"
      />
      {state?.error && <p className="mt-2 text-sm text-rose">{state.error}</p>}
      <button className="btn-gold mt-4 w-full rounded-full py-3" disabled={pending}>
        {pending ? "Checking…" : "Enter"}
      </button>
    </form>
  );
}
