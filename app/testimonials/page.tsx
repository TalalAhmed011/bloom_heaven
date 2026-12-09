import Image from "next/image";
import { getReviews } from "@/lib/cms";
import { Stars } from "@/components/ui";

export const metadata = { title: "Testimonials" };

export default async function TestimonialsPage() {
  const reviews = await getReviews();
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="font-serif text-5xl">Testimonials</h1>
      <div className="mt-10 space-y-8">
        {reviews.map((r) => (
          <article key={r.id} className="luxury-card rounded-2xl p-8">
            <Stars n={r.rating} />
            <p className="font-serif mt-4 text-2xl italic">“{r.text}”</p>
            <p className="mt-3 text-sm text-muted">
              {r.name} · {r.location} · {r.date}
            </p>
            {r.image && (
              <div className="relative mt-4 h-48 w-64 overflow-hidden rounded-xl">
                <Image src={r.image} alt="" fill className="object-cover" />
              </div>
            )}
            {r.videoUrl && (
              <iframe className="mt-4 aspect-video w-full max-w-xl rounded-xl" src={r.videoUrl} title="Video testimonial" allowFullScreen />
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
