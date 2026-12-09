"use client";

import { useState } from "react";

export function Newsletter({ percent }: { percent: number }) {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="text-[11px] uppercase tracking-[0.3em] text-champagne">Join the atelier</p>
      <h2 className="font-serif mt-3 text-4xl">A {percent}% welcome bloom</h2>
      <p className="mt-3 text-muted">Subscribe for seasonal drops, private offers, and care notes.</p>
      <form
        className="mt-8 flex flex-col gap-3 sm:flex-row"
        onSubmit={async (e) => {
          e.preventDefault();
          const res = await fetch("/api/newsletter", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
          });
          setMsg(res.ok ? "Welcome. Check your inbox for BLOOM10." : "Please try another email.");
          setEmail("");
        }}
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          className="flex-1 rounded-full border border-rose/20 bg-white px-5 py-3 outline-none"
        />
        <button className="btn-gold rounded-full px-8 py-3">Subscribe</button>
      </form>
      {msg && <p className="mt-3 text-sm text-forest">{msg}</p>}
    </section>
  );
}
