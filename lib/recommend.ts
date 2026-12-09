import type { Product } from "./types";

export function recommend(products: Product[], seed?: { occasion?: string; budget?: number; color?: string }) {
  let pool = [...products];
  if (seed?.occasion) {
    const o = seed.occasion.toLowerCase();
    pool = pool.filter((p) => p.occasions.some((x) => x.toLowerCase().includes(o)) || p.tags.some((t) => o.includes(t)));
  }
  if (seed?.color) {
    const c = seed.color.toLowerCase();
    const colored = pool.filter((p) => p.colors.some((x) => x.toLowerCase().includes(c)));
    if (colored.length) pool = colored;
  }
  if (seed?.budget) {
    pool = pool.filter((p) => p.price <= seed.budget! * 1.15);
    pool.sort((a, b) => Math.abs(a.price - seed.budget!) - Math.abs(b.price - seed.budget!));
  } else {
    pool.sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || b.price - a.price);
  }
  if (!pool.length) pool = products.filter((p) => p.featured);
  return pool.slice(0, 4);
}
