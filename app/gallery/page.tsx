import Image from "next/image";
import { getInstagram, getProducts } from "@/lib/cms";

export const metadata = { title: "Gallery" };

export default async function GalleryPage() {
  const [insta, products] = await Promise.all([getInstagram(), getProducts()]);
  const imgs = [...insta.map((i) => i.image), ...products.flatMap((p) => p.images)].slice(0, 18);
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="font-serif text-5xl">Gallery</h1>
      <div className="mt-10 columns-2 gap-3 md:columns-3">
        {imgs.map((src, i) => (
          <div key={i} className="relative mb-3 aspect-[3/4] overflow-hidden rounded-2xl">
            <Image src={src} alt="" fill className="object-cover" sizes="33vw" />
          </div>
        ))}
      </div>
    </div>
  );
}
