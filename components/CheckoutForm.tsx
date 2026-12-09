"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { money } from "@/lib/format";
import { cartOrderMessage, whatsappUrl } from "@/lib/whatsapp";
import { useStore } from "./StoreProvider";

export function CheckoutForm({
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
  const { cart, cartTotal, clear } = useStore();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "Karachi", giftNote: "", coupon: "" });

  const delivery = cartTotal >= freeAbove ? 0 : form.city.toLowerCase().includes("karachi") ? deliveryCity : deliveryOther;
  const total = cartTotal + delivery;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        items: cart,
        subtotal: cartTotal,
        delivery,
        discount: 0,
        total,
        channel: "checkout",
      }),
    });
    const wa = whatsappUrl(
      whatsapp,
      `${cartOrderMessage({
        lines: cart.map((l) => `• ${l.name} x${l.quantity} — ${money(l.price * l.quantity, symbol)}`).join("\n"),
        totalLabel: money(total, symbol),
        giftNote: form.giftNote,
      })}\nCustomer Name: ${form.name}\nDelivery Address: ${form.address}, ${form.city}\nPhone: ${form.phone}`,
    );
    clear();
    window.open(wa, "_blank");
    router.push("/shop?ordered=1");
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-xl space-y-4 px-4 py-12">
      <h1 className="font-serif text-4xl">Fast checkout</h1>
      <p className="text-muted">No account required. We confirm on WhatsApp in minutes.</p>
      {(["name", "phone", "address", "city"] as const).map((k) => (
        <input
          key={k}
          required
          placeholder={k}
          className="w-full rounded-2xl border border-rose/20 px-4 py-3"
          value={form[k]}
          onChange={(e) => setForm({ ...form, [k]: e.target.value })}
        />
      ))}
      <textarea
        placeholder="Gift note"
        className="w-full rounded-2xl border border-rose/20 px-4 py-3"
        value={form.giftNote}
        onChange={(e) => setForm({ ...form, giftNote: e.target.value })}
      />
      <p className="font-serif text-2xl">Pay {money(total, symbol)}</p>
      <button className="w-full rounded-full bg-[#25D366] py-4 text-white">Place order via WhatsApp</button>
    </form>
  );
}
