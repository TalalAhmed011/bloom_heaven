"use client";

import { usePathname } from "next/navigation";
import { customChatMessage, whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppFloat({ phone, call }: { phone: string; call: string }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const chat = whatsappUrl(phone, customChatMessage());
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      <a
        href={`tel:${call.replace(/\s/g, "")}`}
        className="rounded-full bg-forest px-4 py-3 text-xs uppercase tracking-widest text-ivory shadow-lg"
      >
        Call
      </a>
      <a
        href={chat}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full bg-[#25D366] px-5 py-3 text-sm text-white shadow-lg"
      >
        WhatsApp
      </a>
    </div>
  );
}
