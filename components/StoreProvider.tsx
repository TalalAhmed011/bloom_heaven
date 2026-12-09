"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type CartLine = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  variantId?: string;
  variantName?: string;
};

type Store = {
  cart: CartLine[];
  wishlist: string[];
  addToCart: (line: Omit<CartLine, "key">) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  toggleWish: (id: string) => void;
  cartCount: number;
  cartTotal: number;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("bh_cart") || "[]"));
      setWishlist(JSON.parse(localStorage.getItem("bh_wish") || "[]"));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("bh_cart", JSON.stringify(cart));
    localStorage.setItem("bh_wish", JSON.stringify(wishlist));
  }, [cart, wishlist, ready]);

  const addToCart = useCallback((line: Omit<CartLine, "key">) => {
    setCart((prev) => {
      const match = prev.find(
        (l) => l.productId === line.productId && l.variantId === line.variantId,
      );
      if (match) {
        return prev.map((l) =>
          l.key === match.key ? { ...l, quantity: l.quantity + line.quantity } : l,
        );
      }
      return [...prev, { ...line, key: `${line.productId}-${line.variantId || "d"}-${Date.now()}` }];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      qty < 1 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, quantity: qty } : l)),
    );
  }, []);

  const remove = useCallback((key: string) => setCart((p) => p.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setCart([]), []);
  const toggleWish = useCallback((id: string) => {
    setWishlist((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  }, []);

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      addToCart,
      setQty,
      remove,
      clear,
      toggleWish,
      cartCount: cart.reduce((s, l) => s + l.quantity, 0),
      cartTotal: cart.reduce((s, l) => s + l.price * l.quantity, 0),
    }),
    [cart, wishlist, addToCart, setQty, remove, clear, toggleWish],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore");
  return v;
}
