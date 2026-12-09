import Image from "next/image";
import { getSettings } from "@/lib/cms";

export const metadata = { title: "About Us" };

export default async function AboutPage() {
  const s = await getSettings();
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <p className="text-[11px] uppercase tracking-[0.3em] text-champagne">Our house</p>
      <h1 className="font-serif mt-3 text-5xl">{s.aboutTitle}</h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">{s.aboutBody}</p>
      <div className="relative mt-10 aspect-[16/8] overflow-hidden rounded-3xl">
        <Image src={s.heroImage} alt="Atelier" fill className="object-cover" />
      </div>
    </div>
  );
}
