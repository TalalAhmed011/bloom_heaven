import { getSettings } from "@/lib/cms";

export const metadata = { title: "Delivery Information" };

export default async function DeliveryPage() {
  const s = await getSettings();
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 prose">
      <h1 className="font-serif text-5xl">Delivery Information</h1>
      <p className="mt-6 text-muted leading-relaxed">
        City delivery in {s.city} is {s.currencySymbol} {s.deliveryCity}. Other cities {s.currencySymbol} {s.deliveryOther}.
        Complimentary delivery above {s.currencySymbol} {s.freeDeliveryAbove}. Same-day for orders confirmed before 4:00 PM,
        subject to stem availability. Recipients are contacted on arrival. Please share a complete address and a reachable number on WhatsApp.
      </p>
    </article>
  );
}
