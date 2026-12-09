import { promises as fs } from "fs";
import path from "path";
import type {
  Banner,
  BlogPost,
  Coupon,
  Faq,
  InstagramPost,
  Order,
  Product,
  Quote,
  Review,
  Settings,
} from "./types";

const dataDir = path.join(process.cwd(), "data");

async function readJson<T>(file: string, fallback: T): Promise<T> {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const { list } = await import("@vercel/blob");
      const result = await list({ prefix: `cms/${file}`, limit: 1 });
      const blob = result.blobs.find((item) => item.pathname === `cms/${file}`);
      if (blob) {
        const response = await fetch(blob.url, { cache: "no-store" });
        if (response.ok) return JSON.parse(await response.text()) as T;
      }
    } catch {
      // A repository copy remains the fallback.
    }
  }

  try {
    const raw = await fs.readFile(path.join(dataDir, file), "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(file: string, data: unknown) {
  const json = JSON.stringify(data, null, 2);
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    await put(`cms/${file}`, json, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
  } else {
    await fs.writeFile(path.join(dataDir, file), json, "utf8");
  }
}

export async function getSettings() {
  return readJson<Settings>("settings.json", {} as Settings);
}
export async function saveSettings(s: Settings) {
  await writeJson("settings.json", s);
}

export async function getProducts() {
  return readJson<Product[]>("products.json", []);
}
export async function saveProducts(p: Product[]) {
  await writeJson("products.json", p);
}

export async function getProduct(slug: string) {
  const all = await getProducts();
  return all.find((p) => p.slug === slug);
}

export async function getQuotes() {
  return readJson<Quote[]>("quotes.json", []);
}
export async function saveQuotes(q: Quote[]) {
  await writeJson("quotes.json", q);
}

export async function getReviews() {
  return readJson<Review[]>("reviews.json", []);
}
export async function saveReviews(r: Review[]) {
  await writeJson("reviews.json", r);
}

export async function getBanners() {
  return readJson<Banner[]>("banners.json", []);
}
export async function saveBanners(b: Banner[]) {
  await writeJson("banners.json", b);
}

export async function getCoupons() {
  return readJson<Coupon[]>("coupons.json", []);
}
export async function saveCoupons(c: Coupon[]) {
  await writeJson("coupons.json", c);
}

export async function getBlog() {
  return readJson<BlogPost[]>("blog.json", []);
}
export async function saveBlog(b: BlogPost[]) {
  await writeJson("blog.json", b);
}

export async function getOrders() {
  return readJson<Order[]>("orders.json", []);
}
export async function saveOrders(o: Order[]) {
  await writeJson("orders.json", o);
}

export async function getInstagram() {
  return readJson<InstagramPost[]>("instagram.json", []);
}
export async function saveInstagram(i: InstagramPost[]) {
  await writeJson("instagram.json", i);
}

export async function getFaqs() {
  return readJson<Faq[]>("faqs.json", []);
}
export async function saveFaqs(f: Faq[]) {
  await writeJson("faqs.json", f);
}

export async function getSubscribers() {
  return readJson<string[]>("subscribers.json", []);
}
export async function saveSubscribers(s: string[]) {
  await writeJson("subscribers.json", s);
}

export const OCCASIONS = [
  "Birthday Flowers",
  "Anniversary Flowers",
  "Wedding Flowers",
  "Mother's Day Gifts",
  "Valentine's Collection",
  "Thank You Flowers",
  "Sympathy Flowers",
  "Corporate gifting",
  "Friendship",
  "Surprise gifts",
  "Romance",
] as const;
