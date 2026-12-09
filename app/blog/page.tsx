import Image from "next/image";
import Link from "next/link";
import { getBlog } from "@/lib/cms";

export const metadata = { title: "Journal" };

export default async function BlogPage() {
  const posts = (await getBlog()).filter((p) => p.published);
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="font-serif text-5xl">Journal</h1>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {posts.map((p) => (
          <Link key={p.id} href={`/blog/${p.slug}`} className="luxury-card overflow-hidden rounded-2xl">
            <div className="relative h-56">
              <Image src={p.image} alt="" fill className="object-cover" />
            </div>
            <div className="p-6">
              <p className="text-xs text-champagne">{p.date}</p>
              <h2 className="font-serif mt-2 text-2xl">{p.title}</h2>
              <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
