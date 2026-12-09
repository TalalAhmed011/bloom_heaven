import { getSettings } from "@/lib/cms";
import { CartView } from "@/components/CartView";

export const metadata = { title: "Bag" };

export default async function CartPage() {
  const s = await getSettings();
  return (
    <CartView
      whatsapp={s.whatsapp}
      symbol={s.currencySymbol}
      deliveryCity={s.deliveryCity}
      deliveryOther={s.deliveryOther}
      freeAbove={s.freeDeliveryAbove}
    />
  );
}
