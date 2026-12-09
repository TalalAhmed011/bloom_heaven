"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { recommend } from "@/lib/recommend";
import { ProductCard } from "./ProductCard";

const OCC = ["Birthday Flowers", "Anniversary Flowers", "Wedding Flowers", "Valentine's Collection", "Mother's Day Gifts", "Thank You Flowers", "Sympathy Flowers", "Corporate gifting"];
const COLORS = ["Red", "Blush", "Ivory", "Lavender", "Yellow", "Any"];

export function GiftFinder({ products, whatsapp, symbol }: { products: Product[]; whatsapp: string; symbol: string }) {
  const [step, setStep] = useState(0);
  const [occasion, setOccasion] = useState("");
  const [budget, setBudget] = useState(5000);
  const [color, setColor] = useState("Any");
  const picks = useMemo(
    () => recommend(products, { occasion, budget, color: color === "Any" ? undefined : color }),
    [products, occasion, budget, color],
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <p className="text-[11px] uppercase tracking-[0.3em] text-champagne">Occasion finder</p>
      <h1 className="font-serif mt-2 text-4xl md:text-5xl">Gift Finder Quiz</h1>
      <p className="mt-3 text-muted">Three quiet questions. A personalized bouquet recommendation.</p>
      {step === 0 && (
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {OCC.map((o) => (
            <button
              key={o}
              onClick={() => {
                setOccasion(o);
                setStep(1);
              }}
              className="luxury-card rounded-2xl p-5 text-left hover:border-champagne"
            >
              {o}
            </button>
          ))}
        </div>
      )}
      {step === 1 && (
        <div className="mt-10">
          <p className="font-serif text-2xl">A comfortable budget</p>
          <input type="range" min={2000} max={20000} step={500} value={budget} onChange={(e) => setBudget(+e.target.value)} className="mt-6 w-full" />
          <p className="mt-2">{budget.toLocaleString()}</p>
          <button className="btn-gold mt-6 rounded-full px-6 py-3" onClick={() => setStep(2)}>
            Next
          </button>
        </div>
      )}
      {step === 2 && (
        <div className="mt-10">
          <p className="font-serif text-2xl">A colour they love</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {COLORS.map((c) => (
              <button key={c} onClick={() => setColor(c)} className={`rounded-full border px-4 py-2 ${color === c ? "border-rose bg-blush/40" : "border-rose/20"}`}>
                {c}
              </button>
            ))}
          </div>
          <button className="btn-gold mt-6 rounded-full px-6 py-3" onClick={() => setStep(3)}>
            Reveal bouquets
          </button>
        </div>
      )}
      {step === 3 && (
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {picks.map((p) => (
            <ProductCard key={p.id} product={p} whatsapp={whatsapp} symbol={symbol} />
          ))}
        </div>
      )}
    </div>
  );
}
