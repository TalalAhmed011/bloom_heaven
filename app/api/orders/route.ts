import { NextResponse } from "next/server";
import { getOrders, saveOrders } from "@/lib/cms";
import { uid } from "@/lib/format";
import type { Order } from "@/lib/types";

export async function POST(req: Request) {
  const body = await req.json();
  const orders = await getOrders();
  const order: Order = {
    id: uid("ord"),
    createdAt: new Date().toISOString(),
    channel: body.channel || "checkout",
    status: "new",
    customerName: body.name || body.customerName || "",
    phone: body.phone || "",
    address: `${body.address || ""}, ${body.city || ""}`,
    giftNote: body.giftNote,
    items: (body.items || []).map((l: { productId: string; name: string; quantity: number; price: number; variantName?: string }) => ({
      productId: l.productId,
      name: l.name,
      quantity: l.quantity,
      price: l.price,
      variant: l.variantName,
    })),
    subtotal: body.subtotal || 0,
    delivery: body.delivery || 0,
    discount: body.discount || 0,
    coupon: body.coupon,
    total: body.total || 0,
  };
  orders.unshift(order);
  await saveOrders(orders);
  return NextResponse.json({ ok: true, id: order.id });
}
