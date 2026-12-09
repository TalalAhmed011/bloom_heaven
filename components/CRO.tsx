"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { customChatMessage, whatsappUrl } from "@/lib/whatsapp";

const SOCIAL = [
  "Ayesha in Karachi just ordered Red Roses Luxury Bouquet",
  "Omar in Lahore purchased Blush Peony Dream",
  "Sara added a gift note to Ivory Garden Bridal",
];

export function CROLayer({
  scarcity,
  recently,
  exitEnabled,
  exitOffer,
  whatsapp,
}: {
  scarcity: string;
  recently: boolean;
  exitEnabled: boolean;
  exitOffer: string;
  whatsapp: string;
}) {
  const pathname = usePathname();
  const [toast, setToast] = useState<string | null>(null);
  const [exit, setExit] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const hide = pathname.startsWith("/admin");

  useEffect(() => {
    if (!recently) return;
    let i = 0;
    const t = setInterval(() => {
      setToast(SOCIAL[i % SOCIAL.length]);
      i++;
      setTimeout(() => setToast(null), 4200);
    }, 14000);
    return () => clearInterval(t);
  }, [recently]);

  useEffect(() => {
    if (!exitEnabled) return;
    const onLeave = (e: MouseEvent) => {
      if (e.clientY < 12 && !dismissed) setExit(true);
    };
    document.addEventListener("mouseout", onLeave);
    return () => document.removeEventListener("mouseout", onLeave);
  }, [exitEnabled, dismissed]);

  if (hide) return null;

  return (
    <>
      <div className="pointer-events-none fixed top-24 left-1/2 z-40 -translate-x-1/2 rounded-full bg-rose px-4 py-1.5 text-[11px] uppercase tracking-widest text-white shadow">
        {scarcity}
      </div>
      {toast && (
        <div className="fixed bottom-24 left-4 z-40 max-w-xs rounded-2xl bg-white p-4 text-sm shadow-xl luxury-card animate-fade-up">
          <p className="text-[10px] uppercase tracking-widest text-champagne">Just now</p>
          <p className="mt-1">{toast}</p>
        </div>
      )}
      {exit && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/50 p-4">
          <div className="luxury-card max-w-md rounded-3xl p-8 text-center">
            <p className="font-serif text-3xl">A last bloom for you</p>
            <p className="mt-3 text-muted">{exitOffer}</p>
            <div className="mt-6 flex flex-col gap-2">
              <a
                href={whatsappUrl(whatsapp, "Hello Blooms Heaven, I would like to use offer BLOOM10.")}
                className="rounded-full bg-[#25D366] py-3 text-white"
              >
                Claim on WhatsApp
              </a>
              <button
                className="text-sm text-muted"
                onClick={() => {
                  setExit(false);
                  setDismissed(true);
                }}
              >
                Continue browsing
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function WhatsAppCtas({ whatsapp }: { whatsapp: string }) {
  const custom = whatsappUrl(whatsapp, customChatMessage());
  const help = whatsappUrl(
    whatsapp,
    "Hello Blooms Heaven,\n\nI need help choosing flowers.\nOccasion:\nBudget:\nCity:",
  );
  return (
    <section className="mx-auto grid max-w-7xl gap-4 px-4 md:grid-cols-3">
      {[
        { t: "Need Help Choosing Flowers?", href: help },
        { t: "Want a Customized Bouquet?", href: custom },
        { t: "Chat with Us on WhatsApp", href: custom },
      ].map((c) => (
        <a
          key={c.t}
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          className="luxury-card rounded-2xl p-8 text-center hover:border-champagne"
        >
          <p className="font-serif text-2xl">{c.t}</p>
          <p className="mt-2 text-sm text-[#128C7E]">Chat Before Ordering →</p>
        </a>
      ))}
    </section>
  );
}
