"use client";

import type { Product } from "@/lib/types";
import { useCart } from "./cart-context";

export function AddToCartButton({
  product,
  quantity = 1,
  className = "",
  label = "Al carrito",
}: {
  product: Product;
  quantity?: number;
  className?: string;
  label?: string;
}) {
  const { add } = useCart();

  return (
    <button
      type="button"
      onClick={() => add(product, quantity)}
      className={className}
    >
      {label}
    </button>
  );
}