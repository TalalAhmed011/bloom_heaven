import { getProducts, getSettings } from "@/lib/cms";
import { GiftFinder } from "@/components/GiftFinder";

export const metadata = { title: "Gift Finder" };

export default async function GiftFinderPage() {
  const [products, s] = await Promise.all([getProducts(), getSettings()]);
  return <GiftFinder products={products} whatsapp={s.whatsapp} symbol={s.currencySymbol} />;
}
