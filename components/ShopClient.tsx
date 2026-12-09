"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

export function ShopClient({
  products,
  whatsapp,
  symbol,
  initialQ,
  initialOccasion,
  initialCategory,
}: {
  products: Product[];
  whatsapp: string;
  symbol: string;
  initialQ?: string;
  initialOccasion?: string;
  initialCategory?: string;
}) {
  const [q, setQ] = useState(initialQ || "");
  const [occasion, setOccasion] = useState(initialOccasion || "");
  const [category, setCategory] = useState(initialCategory || "");
  const [sort, setSort] = useState("featured");
  const [max, setMax] = useState(20000);

  const occasions = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.occasions))).sort(),
    [products],
  );
  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))).sort(),
    [products],
  );

  const list = useMemo(() => {
    let r = products.filter((p) => {
      const hay = `${p.name} ${p.tags.join(" ")} ${p.description}`.toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;
      if (occasion && !p.occasions.includes(occasion)) return false;
      if (category && p.category !== category) return false;
      if (p.price > max) return false;
      return true;
    });
    if (sort === "price-asc") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "featured") r = [...r].sort((a, b) => Number(b.featured) - Number(a.featured));
    return r;
  }, [products, q, occasion, category, max, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="font-serif text-4xl md:text-5xl">The Collection</h1>
      <p className="mt-2 text-muted">Filter by occasion, price, and mood.</p>
      <div className="mt-8 grid gap-3 md:grid-cols-5">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search"
          className="rounded-full border border-rose/20 bg-white px-4 py-2"
        />
        <select value={occasion} onChange={(e) => setOccasion(e.target.value)} className="rounded-full border border-rose/20 bg-white px-4 py-2">
          <option value="">All occasions</option>
          {occasions.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-full border border-rose/20 bg-white px-4 py-2">
          <option value="">All types</option>
          {categories.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-rose/20 bg-white px-4 py-2">
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low</option>
          <option value="price-desc">Price: high</option>
        </select>
        <label className="flex items-center gap-2 text-sm text-muted">
          Up to {max}
          <input type="range" min={2000} max={25000} step={500} value={max} onChange={(e) => setMax(+e.target.value)} />
        </label>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} whatsapp={whatsapp} symbol={symbol} />
        ))}
      </div>
      {!list.length && <p className="mt-12 text-center text-muted">No flowers match those filters.</p>}
    </div>
  );
}
