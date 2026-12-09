"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { money } from "@/lib/format";
import { cartOrderMessage, whatsappUrl } from "@/lib/whatsapp";
import { useStore } from "./StoreProvider";

export function CartView({
  whatsapp,
  symbol,
  deliveryCity,
  deliveryOther,
  freeAbove,
}: {
  whatsapp: string;
  symbol: string;
  deliveryCity: number;
  deliveryOther: number;
  freeAbove: number;
}) {
  const { cart, setQty, remove, cartTotal } = useStore();
  const [note, setNote] = useState("");
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [coupon, setCoupon] = useState("");
  const [city, setCity] = useState(true);
  const delivery = cartTotal >= freeAbove ? 0 : city ? deliveryCity : deliveryOther;
  const total = Math.max(0, cartTotal + delivery - discount);

  const wa = useMemo(
    () =>
      whatsappUrl(
        whatsapp,
        cartOrderMessage({
          lines: cart
            .map((l) => `• ${l.name}${l.variantName ? ` (${l.variantName})` : ""} x${l.quantity} — ${money(l.price * l.quantity, symbol)}`)
            .join("\n"),
          totalLabel: money(total, symbol),
          giftNote: note,
          coupon,
        }),
      ),
    [whatsapp, cart, total, note, coupon, symbol],
  );

  async function applyCoupon() {
    const res = await fetch("/api/coupon", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, subtotal: cartTotal }),
    });
    const data = await res.json();
    if (data.ok) {
      setDiscount(data.discount);
      setCoupon(data.code);
    } else {
      setDiscount(0);
      setCoupon("");
      alert(data.error || "Invalid coupon");
    }
  }

  if (!cart.length) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-serif text-4xl">Your bag is empty</h1>
        <Link href="/shop" className="btn-gold mt-6 inline-block rounded-full px-8 py-3">
          Shop flowers
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1.2fr_.8fr]">
      <div className="space-y-4">
        <h1 className="font-serif text-4xl">Your bag</h1>
        {cart.map((l) => (
          <div key={l.key} className="luxury-card flex gap-4 rounded-2xl p-4">
            <Image src={l.image} alt="" width={96} height={120} className="rounded-lg object-cover" />
            <div className="flex-1">
              <Link href={`/product/${l.slug}`} className="font-serif text-xl">
                {l.name}
              </Link>
              {l.variantName && <p className="text-sm text-muted">{l.variantName}</p>}
              <p>{money(l.price, symbol)}</p>
              <div className="mt-2 flex items-center gap-2">
                <button onClick={() => setQty(l.key, l.quantity - 1)}>−</button>
                <span>{l.quantity}</span>
                <button onClick={() => setQty(l.key, l.quantity + 1)}>+</button>
                <button className="ml-4 text-xs text-rose" onClick={() => remove(l.key)}>
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
        <label className="block text-sm">
          Gift note
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="mt-1 w-full rounded-2xl border border-rose/20 p-3"
            rows={3}
          />
        </label>
      </div>
      <aside className="luxury-card h-fit rounded-2xl p-6">
        <p className="font-serif text-2xl">Summary</p>
        <p className="mt-4 flex justify-between text-sm">
          <span>Subtotal</span>
          <span>{money(cartTotal, symbol)}</span>
        </p>
        <p className="mt-2 flex justify-between text-sm">
          <span>Delivery</span>
          <span>{delivery === 0 ? "Complimentary" : money(delivery, symbol)}</span>
        </p>
        {discount > 0 && (
          <p className="mt-2 flex justify-between text-sm text-forest">
            <span>Coupon {coupon}</span>
            <span>-{money(discount, symbol)}</span>
          </p>
        )}
        <label className="mt-4 flex gap-2 text-sm">
          <input className="flex-1 rounded-full border px-3 py-2" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon" />
          <button type="button" className="btn-outline rounded-full px-3" onClick={applyCoupon}>
            Apply
          </button>
        </label>
        <label className="mt-3 flex items-center gap-2 text-sm">
          <input type="checkbox" checked={city} onChange={(e) => setCity(e.target.checked)} />
          City delivery
        </label>
        <p className="mt-4 flex justify-between font-serif text-xl">
          <span>Total</span>
          <span>{money(total, symbol)}</span>
        </p>
        <a href={wa} className="mt-6 block rounded-full bg-[#25D366] py-3 text-center text-white">
          Order on WhatsApp
        </a>
        <Link href="/checkout" className="btn-gold mt-3 block rounded-full py-3 text-center">
          Fast checkout
        </Link>
        <p className="mt-4 text-center text-[11px] uppercase tracking-widest text-muted">
          SSL · JazzCash · Bank transfer · COD
        </p>
      </aside>
    </div>
  );
}
