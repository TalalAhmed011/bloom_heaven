"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [wa, setWa] = useState("");
  const [symbol, setSymbol] = useState("Rs.");
  useEffect(() => {
    fetch("/api/public/catalog")
      .then((r) => r.json())
      .then((d) => {
        setProducts(d.products);
        setWa(d.whatsapp);
        setSymbol(d.symbol);
      });
  }, []);
  const list = products.filter((p) => wishlist.includes(p.id));
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="font-serif text-4xl">Wishlist</h1>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} whatsapp={wa} symbol={symbol} />
        ))}
      </div>
      {!list.length && <p className="mt-8 text-muted">Save blooms you love with the heart icon.</p>}
    </div>
  );
}
