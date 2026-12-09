import Link from "next/link";
import type { Settings } from "@/lib/types";

export function Footer({ settings }: { settings: Settings }) {
  return (
    <footer className="mt-20 border-t border-rose/15 bg-forest text-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-4">
        <div>
          <p className="font-serif text-2xl">Blooms Heaven</p>
          <p className="mt-3 text-sm text-ivory/70">{settings.tagline}</p>
          <p className="mt-4 text-sm text-ivory/70">
            {settings.address}
            <br />
            {settings.city}, {settings.country}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-champagne">Visit</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li>
              <Link href="/shop">Shop</Link>
            </li>
            <li>
              <Link href="/about">About Us</Link>
            </li>
            <li>
              <Link href="/gallery">Gallery</Link>
            </li>
            <li>
              <Link href="/testimonials">Testimonials</Link>
            </li>
            <li>
              <Link href="/blog">Journal</Link>
            </li>
            <li>
              <Link href="/gift-finder">Gift Finder</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-champagne">Help</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li>
              <Link href="/faq">FAQ</Link>
            </li>
            <li>
              <Link href="/delivery">Delivery Information</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms">Terms & Conditions</Link>
            </li>
            <li>
              <Link href="/admin">Owner login</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-champagne">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li>
              <a href={`tel:${settings.phone.replace(/\s/g, "")}`}>{settings.phone}</a>
            </li>
            <li>
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </li>
            <li>
              <a href={`https://instagram.com/${settings.instagramHandle}`}>Instagram</a>
            </li>
            <li>
              <a href={settings.facebookUrl}>Facebook</a>
            </li>
            <li>
              <a href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}>WhatsApp</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-ivory/50">
        © {new Date().getFullYear()} Blooms Heaven. All rights reserved.
      </p>
    </footer>
  );
}
