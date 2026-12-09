"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { money } from "@/lib/format";
import { customChatMessage, orderMessage, whatsappUrl } from "@/lib/whatsapp";
import { useStore } from "./StoreProvider";
import { Badge } from "./ui";

export function ProductDetail({
  product,
  whatsapp,
  symbol,
  origin,
}: {
  product: Product;
  related?: Product[];
  whatsapp: string;
  symbol: string;
  origin: string;
}) {
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [variant, setVariant] = useState(product.variants[0]);
  const { addToCart, toggleWish, wishlist } = useStore();
  const price = variant?.price ?? product.price;
  const stock = variant?.stock ?? product.stock;
  const wa = useMemo(
    () =>
      whatsappUrl(
        whatsapp,
        orderMessage({
          productName: `${product.name}${variant ? ` (${variant.name})` : ""}`,
          priceLabel: money(price, symbol),
          quantity: qty,
          productUrl: `${origin}/product/${product.slug}`,
        }),
      ),
    [whatsapp, product, variant, price, qty, symbol, origin],
  );

  return (
    <>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-2">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-ivory-2">
            <Image
              src={product.images[img] || "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80"}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="50vw"
            />
          </div>
          <div className="mt-3 flex gap-2">
            {product.images.map((src, i) => (
              <button key={src} onClick={() => setImg(i)} className="relative h-20 w-16 overflow-hidden rounded-lg">
                <Image src={src} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="flex gap-2">
            {product.bestseller && <Badge>Bestseller</Badge>}
            {stock <= 5 && <Badge tone="gold">Low stock · {stock}</Badge>}
          </div>
          <h1 className="font-serif mt-4 text-4xl md:text-5xl">{product.name}</h1>
          <p className="mt-3 text-xl">
            {product.compareAtPrice && (
              <s className="mr-2 text-blush-deep">{money(product.compareAtPrice, symbol)}</s>
            )}
            {money(price, symbol)}
          </p>
          <p className="mt-4 text-muted leading-relaxed">{product.description}</p>
          {product.variants.length > 1 && (
            <div className="mt-6">
              <p className="text-xs uppercase tracking-widest text-champagne">Size</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setVariant(v)}
                    className={`rounded-full border px-4 py-2 text-sm ${variant?.id === v.id ? "border-rose bg-blush/40" : "border-rose/20"}`}
                  >
                    {v.name} · {money(v.price, symbol)}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="mt-6 flex items-center gap-3">
            <button className="h-10 w-10 rounded-full border" onClick={() => setQty((q) => Math.max(1, q - 1))}>
              −
            </button>
            <span>{qty}</span>
            <button className="h-10 w-10 rounded-full border" onClick={() => setQty((q) => q + 1)}>
              +
            </button>
            <span className="text-sm text-muted">{stock} in atelier</span>
          </div>
          <div className="mt-8 flex flex-col gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] py-4 text-center text-white">
              Order Now on WhatsApp
            </a>
            <button
              className="btn-gold rounded-full py-4"
              onClick={() =>
                addToCart({
                  productId: product.id,
                  slug: product.slug,
                  name: product.name,
                  image: product.images[0],
                  price,
                  quantity: qty,
                  variantId: variant?.id,
                  variantName: variant?.name,
                })
              }
            >
              Add to cart
            </button>
            <a
              href={whatsappUrl(whatsapp, customChatMessage())}
              className="btn-outline rounded-full py-3 text-center"
            >
              Chat Before Ordering
            </a>
            <button className="text-sm text-rose" onClick={() => toggleWish(product.id)}>
              {wishlist.includes(product.id) ? "Saved to wishlist" : "Add to wishlist"}
            </button>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-2 text-center text-[11px] uppercase tracking-widest text-muted">
            <p>Secure payment</p>
            <p>Fresh stems</p>
            <p>Gift notes</p>
          </div>
        </div>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-rose/10 bg-ivory/95 p-3 backdrop-blur md:hidden">
        <a href={wa} className="block rounded-full bg-[#25D366] py-3 text-center text-white">
          Buy Now · WhatsApp
        </a>
      </div>
    </>
  );
}
