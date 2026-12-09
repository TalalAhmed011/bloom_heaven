import { getSettings } from "@/lib/cms";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  const s = await getSettings();
  return (
    <CheckoutForm
      whatsapp={s.whatsapp}
      symbol={s.currencySymbol}
      deliveryCity={s.deliveryCity}
      deliveryOther={s.deliveryOther}
      freeAbove={s.freeDeliveryAbove}
    />
  );
}
