import { getSettings } from "@/lib/cms";
import { CtaLink } from "@/components/ui";

export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const s = await getSettings();
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <h1 className="font-serif text-5xl">Contact</h1>
      <p className="mt-4 text-muted">
        {s.address}, {s.city}
        <br />
        {s.phone}
        <br />
        {s.email}
      </p>
      <div className="mt-8 flex flex-col gap-3">
        <CtaLink href={`https://wa.me/${s.whatsapp}`} variant="wa">
          Chat on WhatsApp
        </CtaLink>
        <CtaLink href={`tel:${s.phone.replace(/\s/g, "")}`} variant="outline">
          Click to call
        </CtaLink>
      </div>
    </div>
  );
}
