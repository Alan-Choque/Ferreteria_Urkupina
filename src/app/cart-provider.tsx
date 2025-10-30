"use client";

import React from "react";

export type CartItem = {
  id: number;
  name: string;
  price: number;
  slug: string;
  image?: string;
  qty: number;
};

type CartState = {
  items: CartItem[];
  count: number;   // suma de qty
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  remove: (id: number) => void;
  clear: () => void;
};

const CartContext = React.createContext<CartState | null>(null);
const STORAGE_KEY = "ferre.cart.v1";

function loadInitial(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([]);

  // hidratar desde localStorage una sola vez
  React.useEffect(() => {
    setItems(loadInitial());
  }, []);

  // persistir cuando cambie
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [items]);

  const add = React.useCallback((item: Omit<CartItem, "qty">, qty: number = 1) => {
    setItems(prev => {
      const idx = prev.findIndex(x => x.id === item.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty };
        return copy;
      }
      return [...prev, { ...item, qty }];
    });
  }, []);

  const remove = React.useCallback((id: number) => {
    setItems(prev => prev.filter(x => x.id !== id));
  }, []);

  const clear = React.useCallback(() => setItems([]), []);

  const count = React.useMemo(() => items.reduce((acc, it) => acc + it.qty, 0), [items]);

  const value: CartState = { items, count, add, remove, clear };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = React.useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
