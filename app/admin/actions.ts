"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { promises as fs } from "fs";
import path from "path";
import { ADMIN_COOKIE, hash, isAdmin } from "@/lib/auth";
import {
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
  getSettings,
} from "@/lib/cms";

export async function loginAction(_prev: { error?: string } | null, formData: FormData) {
  const password = String(formData.get("password") || "").trim();
  const s = await getSettings();
  const expected = String(s.adminPassword || "").trim();
  if (!password || password !== expected) {
    return { error: "That password did not match. Default is bloomsheaven (unless you changed it in Settings)." };
  }
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, hash(expected), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  redirect("/admin");
}

export async function logoutAction() {
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, "", { path: "/", maxAge: 0 });
  redirect("/admin/login");
}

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

export async function saveCms(col: string, payload: unknown) {
  if (!(await isAdmin())) return { ok: false, error: "Please log in again." };
  const write = writers[col];
  if (!write) return { ok: false, error: "Unknown section." };
  await write(payload);
  return { ok: true };
}

export async function uploadImage(formData: FormData) {
  if (!(await isAdmin())) return { ok: false as const, error: "Please log in again." };
  const file = formData.get("file");
  if (!(file instanceof File)) return { ok: false as const, error: "No file" };
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = path.extname(file.name) || ".jpg";
  const name = `${Date.now()}${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), buf);
  return { ok: true as const, url: `/uploads/${name}` };
}
