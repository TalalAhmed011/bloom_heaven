import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import {
  getBanners,
  getBlog,
  getCoupons,
  getFaqs,
  getInstagram,
  getOrders,
  getProducts,
  getQuotes,
  getReviews,
  getSettings,
  saveBanners,
  saveBlog,
  saveCoupons,
  saveFaqs,
  saveInstagram,
  saveOrders,
  saveProducts,
  saveQuotes,
  saveReviews,
  saveSettings,
} from "@/lib/cms";

const readers: Record<string, () => Promise<unknown>> = {
  products: getProducts,
  banners: getBanners,
  quotes: getQuotes,
  reviews: getReviews,
  blog: getBlog,
  coupons: getCoupons,
  orders: getOrders,
  instagram: getInstagram,
  faqs: getFaqs,
  settings: getSettings,
};

const writers: Record<string, (d: unknown) => Promise<void>> = {
  products: (d) => saveProducts(d as never),
  banners: (d) => saveBanners(d as never),
  quotes: (d) => saveQuotes(d as never),
  reviews: (d) => saveReviews(d as never),
  blog: (d) => saveBlog(d as never),
  coupons: (d) => saveCoupons(d as never),
  orders: (d) => saveOrders(d as never),
  instagram: (d) => saveInstagram(d as never),
  faqs: (d) => saveFaqs(d as never),
  settings: (d) => saveSettings(d as never),
};

export async function GET(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "auth" }, { status: 401 });
  const col = new URL(req.url).searchParams.get("col") || "products";
  const read = readers[col];
  if (!read) return NextResponse.json({ error: "unknown" }, { status: 400 });
  return NextResponse.json(await read());
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "auth" }, { status: 401 });
  const col = new URL(req.url).searchParams.get("col") || "products";
  const write = writers[col];
  if (!write) return NextResponse.json({ error: "unknown" }, { status: 400 });
  const body = await req.json();
  await write(body);
  return NextResponse.json({ ok: true });
}
