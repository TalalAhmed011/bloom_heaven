import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import { getSettings } from "@/lib/cms";
import { StoreProvider } from "@/components/StoreProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { CROLayer } from "@/components/CRO";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sans = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL("https://bloomsheaven.example"),
    title: { default: s.seoTitle, template: "%s | Blooms Heaven" },
    description: s.seoDescription,
    openGraph: {
      title: s.seoTitle,
      description: s.seoDescription,
      type: "website",
      images: [s.heroImage],
    },
    robots: { index: true, follow: true },
    alternates: { canonical: "/" },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const s = await getSettings();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Florist",
    name: s.siteName,
    description: s.seoDescription,
    telephone: s.phone,
    email: s.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: s.address,
      addressLocality: s.city,
      addressCountry: s.country,
    },
    priceRange: "$$",
    url: "https://bloomsheaven.example",
  };

  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <StoreProvider>
          <Header phone={s.phone} whatsapp={s.whatsapp} />
          <main className="flex-1">{children}</main>
          <Footer settings={s} />
          <WhatsAppFloat phone={s.whatsapp} call={s.phone} />
          <CROLayer
            scarcity={s.scarcityText}
            recently={s.recentlyPurchasedEnabled}
            exitEnabled={s.exitIntentEnabled}
            exitOffer={s.exitIntentOffer}
            whatsapp={s.whatsapp}
          />
        </StoreProvider>
      </body>
    </html>
  );
}
