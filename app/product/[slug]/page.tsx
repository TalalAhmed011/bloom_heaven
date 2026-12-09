import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getProducts, getSettings } from "@/lib/cms";
import { ProductDetail } from "@/components/ProductDetail";
import { ProductCard } from "@/components/ProductCard";
import { money } from "@/lib/format";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.shortDescription,
    openGraph: { images: p.images },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, all, s] = await Promise.all([getProduct(slug), getProducts(), getSettings()]);
  if (!p) notFound();
  const related = all.filter((x) => p.relatedIds.includes(x.id));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.images,
    offers: {
      "@type": "Offer",
      priceCurrency: s.currency,
      price: p.price,
      availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetail
        product={p}
        whatsapp={s.whatsapp}
        symbol={s.currencySymbol}
        origin="https://bloomsheaven.example"
      />
      <section className="mx-auto max-w-7xl px-4 pb-24">
        <h2 className="font-serif text-3xl">Related blooms</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {related.map((r) => (
            <ProductCard key={r.id} product={r} whatsapp={s.whatsapp} symbol={s.currencySymbol} />
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">From {money(p.price, s.currencySymbol)} · <Link href="/shop">Back to shop</Link></p>
      </section>
    </>
  );
}
