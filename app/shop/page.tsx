import { getProducts, getSettings } from "@/lib/cms";
import { ShopClient } from "@/components/ShopClient";

export const metadata = { title: "Shop luxury flowers" };

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; occasion?: string; category?: string }>;
}) {
  const sp = await searchParams;
  const [products, s] = await Promise.all([getProducts(), getSettings()]);
  return (
    <ShopClient
      products={products}
      whatsapp={s.whatsapp}
      symbol={s.currencySymbol}
      initialQ={sp.q}
      initialOccasion={sp.occasion}
      initialCategory={sp.category}
    />
  );
}
