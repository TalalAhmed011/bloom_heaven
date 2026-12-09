import type { MetadataRoute } from "next";
import { getBlog, getProducts } from "@/lib/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://bloomsheaven.example";
  const products = await getProducts();
  const posts = (await getBlog()).filter((p) => p.published);
  const staticPaths = ["", "/shop", "/about", "/gallery", "/testimonials", "/delivery", "/faq", "/blog", "/contact", "/privacy", "/terms", "/gift-finder", "/cart", "/checkout"];
  return [
    ...staticPaths.map((p) => ({ url: `${base}${p || "/"}`, lastModified: new Date() })),
    ...products.map((p) => ({ url: `${base}/product/${p.slug}`, lastModified: new Date() })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: new Date() })),
  ];
}
