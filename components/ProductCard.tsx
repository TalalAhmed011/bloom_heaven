"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { money } from "@/lib/format";
import { orderMessage, whatsappUrl } from "@/lib/whatsapp";
import { Badge } from "./ui";
import { useStore } from "./StoreProvider";

export function ProductCard({
  product,
  whatsapp,
  symbol,
  siteOrigin,
}: {
  product: Product;
  whatsapp: string;
  symbol: string;
  siteOrigin?: string;
}) {
  const { addToCart, toggleWish, wishlist } = useStore();
  const [quick, setQuick] = useState(false);
  const price = money(product.price, symbol);
  const loved = wishlist.includes(product.id);
  const wa = whatsappUrl(
    whatsapp,
    orderMessage({
      productName: product.name,
      priceLabel: price,
      quantity: 1,
      productUrl: siteOrigin ? `${siteOrigin}/product/${product.slug}` : undefined,
    }),
  );

  return (
    <>
      <article className="luxury-card group overflow-hidden rounded-2xl">
        <div className="relative aspect-[4/5] overflow-hidden bg-ivory-2">
          <Image
            src={product.images[0] || "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80"}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <Link href={`/product/${product.slug}`} className="absolute inset-0" aria-label={product.name} />
          <div className="absolute left-3 top-3 flex flex-col gap-1">
            {product.bestseller && <Badge>Bestseller</Badge>}
            {product.stock > 0 && product.stock <= 5 && (
              <Badge tone="gold">Only {product.stock} left</Badge>
            )}
            {product.compareAtPrice && <Badge tone="green">Sale</Badge>}
          </div>
          <button
            className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-1 text-rose"
            onClick={() => toggleWish(product.id)}
            aria-label="Wishlist"
          >
            {loved ? "♥" : "♡"}
          </button>
          <button
            className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs uppercase tracking-widest opacity-0 transition group-hover:opacity-100"
            onClick={() => setQuick(true)}
          >
            Quick view
          </button>
        </div>
        <div className="space-y-2 p-4">
          <Link href={`/product/${product.slug}`} className="font-serif text-lg leading-snug">
            {product.name}
          </Link>
          <p className="text-sm text-muted">
            {product.compareAtPrice && (
              <s className="mr-2 text-blush-deep">{money(product.compareAtPrice, symbol)}</s>
            )}
            {price}
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              className="flex-1 rounded-full btn-outline py-2 text-xs uppercase tracking-widest"
              onClick={() =>
                addToCart({
                  productId: product.id,
                  slug: product.slug,
                  name: product.name,
                  image: product.images[0],
                  price: product.price,
                  quantity: 1,
                })
              }
            >
              Add to cart
            </button>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-full bg-[#25D366] py-2 text-center text-xs uppercase tracking-widest text-white"
            >
              Buy via WhatsApp
            </a>
          </div>
        </div>
      </article>
      {quick && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4" onClick={() => setQuick(false)}>
          <div className="luxury-card max-h-[90vh] max-w-lg overflow-auto rounded-2xl p-6" onClick={(e) => e.stopPropagation()}>
            <Image src={product.images[0]} alt="" width={640} height={480} className="rounded-xl object-cover" />
            <h3 className="font-serif mt-4 text-2xl">{product.name}</h3>
            <p className="mt-2 text-muted">{product.shortDescription}</p>
            <p className="mt-2">{price}</p>
            <div className="mt-4 flex gap-2">
              <Link href={`/product/${product.slug}`} className="btn-gold rounded-full px-4 py-2 text-sm">
                View details
              </Link>
              <a href={wa} className="rounded-full bg-[#25D366] px-4 py-2 text-sm text-white">
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
