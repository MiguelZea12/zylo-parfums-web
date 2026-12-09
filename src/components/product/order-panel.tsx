"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { productMessage, unitPriceFor, whatsappUrl } from "@/lib/whatsapp";
import { MinusIcon, PlusIcon, WhatsAppIcon } from "@/components/icons";

export function OrderPanel({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const price = unitPriceFor(product, quantity);
  const wholesaleActive = product.priceWholesale !== null && quantity >= siteConfig.wholesaleMinUnits;

  return (
    <div className="border-gold-gradient rounded-2xl p-5 sm:p-6">
      <div className="grid grid-cols-2 gap-4">
        <div className={`rounded-xl border p-4 transition ${!wholesaleActive ? "border-gold-300/60 bg-gold-300/5" : "border-gold-400/10"}`}>
          <p className="text-[0.62rem] tracking-[0.25em] text-cream/50 uppercase">Por unidad</p>
          <p className="text-gold mt-1 font-display text-3xl font-semibold">{formatPrice(product.priceUnit)}</p>
        </div>
        {product.priceWholesale !== null ? (
          <div className={`rounded-xl border p-4 transition ${wholesaleActive ? "border-gold-300/60 bg-gold-300/5" : "border-gold-400/10"}`}>
            <p className="text-[0.62rem] tracking-[0.25em] text-cream/50 uppercase">Por mayor</p>
            <p className="text-gold mt-1 font-display text-3xl font-semibold">{formatPrice(product.priceWholesale)}</p>
            <p className="mt-1 text-[0.68rem] text-cream/45">Desde {siteConfig.wholesaleMinUnits} u. variadas</p>
          </div>
        ) : (
          <div className="rounded-xl border border-gold-400/10 p-4">
            <p className="text-[0.62rem] tracking-[0.25em] text-cream/50 uppercase">Precio especial</p>
            <p className="mt-2 text-sm text-cream/60">Precio único para este producto.</p>
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <span className="text-xs tracking-[0.2em] text-cream/55 uppercase">Cantidad</span>
        <div className="flex items-center rounded-full border border-gold-400/25">
          <button
            type="button"
            className="grid size-11 place-items-center text-gold-200 transition hover:text-gold-50 disabled:opacity-30"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            aria-label="Restar una unidad"
          >
            <MinusIcon className="size-4" />
          </button>
          <span className="w-10 text-center font-display text-lg text-cream" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            className="grid size-11 place-items-center text-gold-200 transition hover:text-gold-50"
            onClick={() => setQuantity((q) => Math.min(99, q + 1))}
            aria-label="Sumar una unidad"
          >
            <PlusIcon className="size-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between border-t border-gold-400/10 pt-4">
        <span className="text-xs tracking-[0.2em] text-cream/55 uppercase">Total</span>
        <span className="font-display text-2xl text-cream">{formatPrice(price * quantity)}</span>
      </div>
      {product.priceWholesale !== null && !wholesaleActive && (
        <p className="mt-2 text-xs text-gold-200/70">
          Lleva {siteConfig.wholesaleMinUnits - quantity} más (puedes combinar perfumes) y paga precio por mayor.
        </p>
      )}

      <a
        href={whatsappUrl(productMessage(product, quantity))}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-4 font-display text-sm font-semibold tracking-[0.18em] text-ink-950 uppercase shadow-[0_12px_40px_-12px_rgba(37,211,102,0.7)] transition hover:brightness-110"
      >
        <WhatsAppIcon className="size-5" />
        Comprar por WhatsApp
      </a>
      <p className="mt-3 text-center text-[0.7rem] text-cream/40">
        Se abrirá WhatsApp con tu pedido ya escrito.
      </p>
    </div>
  );
}
