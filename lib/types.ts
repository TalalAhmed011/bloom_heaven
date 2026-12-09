export type ProductVariant = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: string;
  occasions: string[];
  description: string;
  shortDescription: string;
  variants: ProductVariant[];
  stock: number;
  featured: boolean;
  bestseller: boolean;
  tags: string[];
  colors: string[];
  relatedIds: string[];
};

export type Quote = { id: string; text: string; author?: string; active: boolean };

export type Review = {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  image?: string;
  videoUrl?: string;
  productId?: string;
  featured: boolean;
  date: string;
};

export type Banner = {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  image: string;
  type: "hero" | "weekly" | "seasonal" | "limited";
  active: boolean;
};

export type Coupon = {
  id: string;
  code: string;
  type: "percent" | "fixed";
  value: number;
  minOrder: number;
  active: boolean;
  expiresAt?: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  published: boolean;
};

export type Order = {
  id: string;
  createdAt: string;
  channel: "whatsapp" | "checkout";
  status: "new" | "confirmed" | "delivered" | "cancelled";
  customerName: string;
  phone: string;
  address: string;
  giftNote?: string;
  items: { productId: string; name: string; quantity: number; price: number; variant?: string }[];
  subtotal: number;
  delivery: number;
  discount: number;
  coupon?: string;
  total: number;
};

export type InstagramPost = {
  id: string;
  image: string;
  href: string;
  caption: string;
};

export type Faq = { id: string; question: string; answer: string };

export type Settings = {
  siteName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  country: string;
  whatsapp: string;
  adminPassword: string;
  currency: string;
  currencySymbol: string;
  deliveryCity: number;
  deliveryOther: number;
  freeDeliveryAbove: number;
  instagramHandle: string;
  instagramToken?: string;
  facebookUrl: string;
  newsletterDiscountPercent: number;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  aboutTitle: string;
  aboutBody: string;
  seoTitle: string;
  seoDescription: string;
  scarcityText: string;
  recentlyPurchasedEnabled: boolean;
  exitIntentEnabled: boolean;
  exitIntentOffer: string;
};
