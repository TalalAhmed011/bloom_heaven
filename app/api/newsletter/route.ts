import { NextResponse } from "next/server";
import { getSubscribers, saveSubscribers } from "@/lib/cms";

export async function POST(req: Request) {
  const { email } = await req.json();
  if (!email || !String(email).includes("@")) return NextResponse.json({ ok: false }, { status: 400 });
  const list = await getSubscribers();
  if (!list.includes(email)) list.push(email);
  await saveSubscribers(list);
  return NextResponse.json({ ok: true });
}
