export function digitsWhatsApp(raw: string) {
  return raw.replace(/[^\d]/g, "");
}

export function whatsappUrl(phone: string, text: string) {
  const n = digitsWhatsApp(phone);
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
}

export function orderMessage(opts: {
  productName: string;
  priceLabel: string;
  quantity: number;
  productUrl?: string;
  customerName?: string;
  address?: string;
}) {
  return `Hello Blooms Heaven,

I would like to order:

Product: ${opts.productName}
Price: ${opts.priceLabel}
Quantity: ${opts.quantity}${opts.productUrl ? `\nLink: ${opts.productUrl}` : ""}

Customer Name: ${opts.customerName || ""}
Delivery Address: ${opts.address || ""}

Please confirm availability and payment details.`;
}

export function cartOrderMessage(opts: {
  lines: string;
  totalLabel: string;
  giftNote?: string;
  coupon?: string;
}) {
  return `Hello Blooms Heaven,

I would like to place an order:

${opts.lines}

Total: ${opts.totalLabel}${opts.coupon ? `\nCoupon: ${opts.coupon}` : ""}${
    opts.giftNote ? `\nGift note: ${opts.giftNote}` : ""
  }

Customer Name:
Delivery Address:

Please confirm availability and payment details.`;
}

export function customChatMessage() {
  return `Hello Blooms Heaven,

I would like a customized bouquet or personalized gift.

Occasion:
Colours / flowers I love:
Budget:
Delivery date & city:

Please help me design something special.`;
}
