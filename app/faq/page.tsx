import { getFaqs } from "@/lib/cms";

export const metadata = { title: "FAQ" };

export default async function FaqPage() {
  const faqs = await getFaqs();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="font-serif text-5xl">FAQ</h1>
      <div className="mt-10 space-y-4">
        {faqs.map((f) => (
          <details key={f.id} className="luxury-card rounded-2xl p-5">
            <summary className="cursor-pointer font-serif text-xl">{f.question}</summary>
            <p className="mt-3 text-muted">{f.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
