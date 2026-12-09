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
import { revalidatePath, refresh } from "next/cache";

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
  try {
    if (col === "settings") {
      const settings = payload as { heroImage?: string };
      const imageError = await validateHeroImage(settings.heroImage || "");
      if (imageError) return { ok: false, error: imageError };
    }
    await write(payload);
    revalidatePath("/", "layout");
    refresh();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Could not save. Please try again." };
  }
}

export async function uploadImage(formData: FormData) {
  if (!(await isAdmin())) return { ok: false as const, error: "Please log in again." };
  const file = formData.get("file");
  if (!(file instanceof File)) return { ok: false as const, error: "No file selected." };

  const allowed: Record<string, string> = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/avif": ".avif",
    "image/gif": ".gif",
  };
  const ext = allowed[file.type];
  if (!ext) return { ok: false as const, error: "Please choose a JPG, PNG, GIF, WEBP or AVIF image." };
  if (file.size > 10 * 1024 * 1024) return { ok: false as const, error: "Please choose an image smaller than 10 MB." };

  const buf = Buffer.from(await file.arrayBuffer());
  const name = `${Date.now()}${ext}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    const blob = await put(`uploads/${name}`, buf, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: file.type,
    });
    revalidatePath("/", "layout");
    return { ok: true as const, url: blob.url };
  }

  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), buf);
  revalidatePath("/", "layout");
  return { ok: true as const, url: `/uploads/${name}` };
}

async function validateHeroImage(url: string): Promise<string | null> {
  const value = url.trim();
  if (!value) return "Hero image URL is required.";
  if (value.startsWith("/")) return null;

  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "Use a direct image URL beginning with http:// or https://.";
    }

    let response: Response;
    try {
      response = await fetch(parsed, { method: "HEAD", redirect: "follow", signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error("HEAD failed");
    } catch {
      response = await fetch(parsed, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(8000) });
    }

    if (!response.ok) return "The hero image link returned an error. Choose another image.";
    const contentType = response.headers.get("content-type")?.toLowerCase() || "";
    if (contentType.startsWith("image/") && !contentType.includes("svg") && !contentType.includes("heic")) return null;

    const supportedExtension = /\.(avif|gif|jpe?g|png|webp)(?:\?|$)/i.test(parsed.pathname + parsed.search);
    if (supportedExtension) return null;
    return "Unsupported image format. Please use a JPG, PNG, GIF, WEBP or AVIF image.";
  } catch {
    return "Could not verify the hero image link. Please check that it is online and try again.";
  }
}
