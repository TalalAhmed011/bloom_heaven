"use client";

import { useEffect, useState } from "react";
import type { Quote } from "@/lib/types";

export function QuoteRotator({ quotes }: { quotes: Quote[] }) {
  const active = quotes.filter((q) => q.active);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active.length) return;
    const t = setInterval(() => setI((x) => (x + 1) % active.length), 4500);
    return () => clearInterval(t);
  }, [active.length]);
  if (!active.length) return null;
  const q = active[i];
  return (
    <section className="relative overflow-hidden bg-ivory-2 py-20 text-center">
      <span className="petal absolute left-[10%] top-8 text-4xl text-blush">❀</span>
      <span className="petal absolute right-[12%] bottom-8 text-3xl text-lavender" style={{ animationDelay: "2s" }}>
        ❀
      </span>
      <p className="text-[11px] uppercase tracking-[0.35em] text-champagne">Love notes</p>
      <blockquote key={q.id} className="font-serif mx-auto mt-6 max-w-3xl px-6 text-3xl italic text-forest animate-fade-up md:text-4xl">
        “{q.text}”
      </blockquote>
      {q.author && <p className="mt-4 text-sm text-muted">— {q.author}</p>}
    </section>
  );
}
