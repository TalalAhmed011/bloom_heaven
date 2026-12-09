import { NextResponse } from "next/server";
import { getCoupons } from "@/lib/cms";

export async function POST(req: Request) {
  const { code, subtotal } = await req.json();
  const coupons = await getCoupons();
  const c = coupons.find((x) => x.active && x.code.toLowerCase() === String(code || "").toLowerCase());
  if (!c) return NextResponse.json({ ok: false, error: "Unknown coupon" });
  if (c.expiresAt && new Date(c.expiresAt) < new Date()) return NextResponse.json({ ok: false, error: "Expired" });
  if (subtotal < c.minOrder) return NextResponse.json({ ok: false, error: `Minimum order ${c.minOrder}` });
  const discount = c.type === "percent" ? Math.round((subtotal * c.value) / 100) : c.value;
  return NextResponse.json({ ok: true, discount, code: c.code });
}
