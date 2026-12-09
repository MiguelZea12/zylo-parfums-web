"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/types";

export type CartLine = { product: Product; quantity: number };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (product: Product, quantity?: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "zylo-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        if (Array.isArray(parsed)) setLines(parsed.filter((line) => line?.product?.id && line.quantity > 0));
      }
    } catch {
      /* carrito vacío si el almacenamiento no se puede leer */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((sum, line) => sum + line.quantity, 0);
    return {
      lines,
      count,
      open,
      setOpen,
      add(product, quantity = 1) {
        const qty = Math.max(1, Math.min(99, quantity));
        setLines((current) => {
          const index = current.findIndex((line) => line.product.id === product.id);
          if (index === -1) return [...current, { product, quantity: qty }];
          const next = [...current];
          next[index] = {
            product,
            quantity: Math.min(99, next[index].quantity + qty),
          };
          return next;
        });
        setOpen(true);
      },
      setQuantity(productId, quantity) {
        setLines((current) =>
          current
            .map((line) =>
              line.product.id === productId ? { ...line, quantity: Math.max(0, Math.min(99, quantity)) } : line,
            )
            .filter((line) => line.quantity > 0),
        );
      },
      remove(productId) {
        setLines((current) => current.filter((line) => line.product.id !== productId));
      },
      clear() {
        setLines([]);
      },
    };
  }, [lines, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider");
  return context;
}