"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "./StoreProvider";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/gallery", label: "Gallery" },
  { href: "/gift-finder", label: "Gift Finder" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export function Header({ phone, whatsapp }: { phone: string; whatsapp: string }) {
  const { cartCount, wishlist } = useStore();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  return (
    <header className="sticky top-0 z-40 border-b border-rose/10 bg-ivory/90 backdrop-blur-md">
      <div className="bg-forest text-ivory text-[11px] tracking-[0.18em] uppercase text-center py-1.5">
        Same-day city delivery · Order in 30 seconds on WhatsApp
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <button className="md:hidden text-forest" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          ☰
        </button>
        <Link href="/" className="font-serif text-2xl text-forest tracking-tight">
          Blooms Heaven
        </Link>
        <nav className="hidden md:flex gap-6 text-sm text-muted ml-6">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-rose">
              {n.label}
            </Link>
          ))}
        </nav>
        <form action="/shop" className="ml-auto hidden sm:flex items-center rounded-full border border-rose/20 bg-white px-3 py-1.5">
          <input
            name="q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search flowers…"
            className="w-40 lg:w-56 bg-transparent text-sm outline-none"
          />
        </form>
        <a href={`tel:${phone.replace(/\s/g, "")}`} className="hidden lg:inline text-sm text-forest" aria-label="Call">
          {phone}
        </a>
        <Link href="/wishlist" className="text-sm">
          ♡ {wishlist.length}
        </Link>
        <Link href="/cart" className="text-sm">
          Bag {cartCount}
        </Link>
        <a
          href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
          className="hidden md:inline-flex rounded-full bg-[#25D366] px-3 py-1.5 text-xs text-white"
        >
          WhatsApp
        </a>
      </div>
      {open && (
        <nav className="md:hidden flex flex-col gap-3 px-4 pb-4 text-forest">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link href="/faq">FAQ</Link>
          <Link href="/delivery">Delivery</Link>
        </nav>
      )}
    </header>
  );
}
