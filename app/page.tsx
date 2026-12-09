import Image from "next/image";
import Link from "next/link";
import { getBanners, getInstagram, getProducts, getQuotes, getReviews, getSettings, OCCASIONS } from "@/lib/cms";
import { CtaLink, Stars } from "@/components/ui";
import { QuoteRotator } from "@/components/QuoteRotator";
import { ProductCard } from "@/components/ProductCard";
import { Newsletter } from "@/components/Newsletter";
import { WhatsAppCtas } from "@/components/CRO";
import { recommend } from "@/lib/recommend";

export default async function HomePage() {
  const [s, products, quotes, reviews, banners, insta] = await Promise.all([
    getSettings(),
    getProducts(),
    getQuotes(),
    getReviews(),
    getBanners(),
    getInstagram(),
  ]);
  const bestsellers = products.filter((p) => p.bestseller);
  const featured = products.filter((p) => p.featured);
  const ai = recommend(products);
  const deals = banners.filter((b) => b.active && b.type !== "hero");
  const occ = OCCASIONS.filter((o) =>
    ["Birthday Flowers", "Anniversary Flowers", "Wedding Flowers", "Mother's Day Gifts", "Valentine's Collection", "Thank You Flowers", "Sympathy Flowers"].includes(o),
  );

  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden">
        <Image src={s.heroImage} alt="Luxury floral boutique" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest/70 via-forest/40 to-transparent" />
        <span className="petal absolute right-16 top-24 text-5xl text-blush">❀</span>
        <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-4 py-24 text-ivory">
          <p className="text-[11px] uppercase tracking-[0.4em] text-champagne">Luxury florist boutique</p>
          <h1 className="font-serif mt-4 max-w-3xl text-5xl leading-tight md:text-7xl">{s.heroHeadline}</h1>
          <p className="mt-5 max-w-xl text-lg text-ivory/85">{s.heroSubheadline}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <CtaLink href="/shop" variant="gold">
              Shop Flowers
            </CtaLink>
            <CtaLink href="/gift-finder" variant="ghost">
              Send Love Today
            </CtaLink>
            <CtaLink href="/shop#occasions" variant="outline" className="border-ivory text-ivory">
              Explore Collections
            </CtaLink>
          </div>
        </div>
      </section>

      <QuoteRotator quotes={quotes} />

      <section className="mx-auto max-w-7xl px-4 py-20">
        <p className="text-[11px] uppercase tracking-[0.3em] text-champagne">Atelier favourites</p>
        <h2 className="font-serif mt-2 text-4xl">Best Sellers</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.map((p) => (
            <ProductCard key={p.id} product={p} whatsapp={s.whatsapp} symbol={s.currencySymbol} />
          ))}
        </div>
      </section>

      <section id="occasions" className="bg-ivory-2 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-[11px] uppercase tracking-[0.3em] text-champagne">Shop by occasion</p>
          <h2 className="font-serif mt-2 text-4xl">Every moment, composed</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {occ.map((o) => (
              <Link key={o} href={`/shop?occasion=${encodeURIComponent(o)}`} className="luxury-card rounded-2xl p-8 transition hover:-translate-y-1">
                <p className="font-serif text-2xl">{o}</p>
                <p className="mt-2 text-sm text-muted">Explore →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <h2 className="font-serif text-center text-4xl">Why Choose Blooms Heaven</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["Fresh Flowers", "Dawn-cut stems, conditioned in-house."],
            ["Same Day Delivery", "City orders before 4 PM."],
            ["Custom Bouquet Design", "Preview on WhatsApp first."],
            ["Premium Packaging", "Ivory tissue, rose-gold ribbon."],
            ["Trusted Reviews", "Loved across Pakistan."],
          ].map(([t, d]) => (
            <div key={t} className="text-center">
              <p className="text-2xl text-blush">❀</p>
              <p className="font-serif mt-3 text-xl">{t}</p>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-forest py-20 text-ivory">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-serif text-4xl">Loved, then remembered</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviews.filter((r) => r.featured).map((r) => (
              <article key={r.id} className="rounded-2xl bg-white/5 p-6">
                <Stars n={r.rating} />
                <p className="mt-4 italic">“{r.text}”</p>
                <p className="mt-4 text-sm text-champagne">
                  {r.name} · {r.location}
                </p>
                {r.image && (
                  <div className="relative mt-4 h-40 overflow-hidden rounded-xl">
                    <Image src={r.image} alt="" fill className="object-cover" />
                  </div>
                )}
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <CtaLink href="/testimonials" variant="ghost">
              All testimonials
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <h2 className="font-serif text-4xl">Deals & offers</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {deals.map((b) => (
            <Link key={b.id} href={b.href} className="group relative min-h-64 overflow-hidden rounded-3xl">
              <Image src={b.image} alt={b.title} fill className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-forest/45 p-8 text-ivory">
                <p className="text-[11px] uppercase tracking-widest text-champagne">{b.type}</p>
                <p className="font-serif mt-4 text-3xl">{b.title}</p>
                <p className="mt-2">{b.subtitle}</p>
                <span className="mt-6 inline-block text-sm">{b.cta} →</span>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted">Use coupon BLOOM10 · LOVE500 · WEDDING15</p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="font-serif text-4xl">Chosen for you</h2>
        <p className="mt-2 text-muted">Personalized bouquet recommendations based on our bestsellers and occasion data.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ai.map((p) => (
            <ProductCard key={p.id} product={p} whatsapp={s.whatsapp} symbol={s.currencySymbol} />
          ))}
        </div>
      </section>

      <WhatsAppCtas whatsapp={s.whatsapp} />

      <section className="mx-auto max-w-7xl px-4 py-20">
        <h2 className="font-serif text-4xl">Instagram</h2>
        <p className="text-muted">@{s.instagramHandle}</p>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-6">
          {insta.map((p) => (
            <a key={p.id} href={p.href} target="_blank" rel="noreferrer" className="relative aspect-square overflow-hidden rounded-xl">
              <Image src={p.image} alt={p.caption} fill className="object-cover" sizes="16vw" />
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12">
        <h2 className="font-serif mb-6 text-3xl">Featured</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} whatsapp={s.whatsapp} symbol={s.currencySymbol} />
          ))}
        </div>
      </section>

      <Newsletter percent={s.newsletterDiscountPercent} />
    </>
  );
}
