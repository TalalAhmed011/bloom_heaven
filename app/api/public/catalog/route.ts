import { NextResponse } from "next/server";
import { getProducts, getSettings } from "@/lib/cms";

export async function GET() {
  const [products, s] = await Promise.all([getProducts(), getSettings()]);
  return NextResponse.json({ products, whatsapp: s.whatsapp, symbol: s.currencySymbol });
}
