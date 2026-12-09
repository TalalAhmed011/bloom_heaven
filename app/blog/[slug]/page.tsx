import Image from "next/image";
import { notFound } from "next/navigation";
import { getBlog } from "@/lib/cms";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = (await getBlog()).find((p) => p.slug === slug && p.published);
  if (!post) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <p className="text-xs uppercase tracking-widest text-champagne">{post.date}</p>
      <h1 className="font-serif mt-2 text-5xl">{post.title}</h1>
      <div className="relative my-8 aspect-[16/8] overflow-hidden rounded-3xl">
        <Image src={post.image} alt="" fill className="object-cover" />
      </div>
      {post.content.split("\n").map((para, i) => (
        <p key={i} className="mt-4 leading-relaxed text-muted">
          {para}
        </p>
      ))}
    </article>
  );
}
