import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSettings } from "@/lib/cms";
import { ADMIN_COOKIE, hash } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { password } = await req.json();
  const s = await getSettings();
  const expected = String(s.adminPassword || "").trim();
  if (String(password || "").trim() !== expected) {
    return NextResponse.json({ ok: false, error: "Incorrect password" }, { status: 401 });
  }
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, hash(expected), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  return NextResponse.json({ ok: true });
}
