"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { pricingFromDisplay, productHasVisiblePromo } from "@/lib/pricing-display";
import { productMessage } from "@/lib/whatsapp-messages";
import { whatsappUrl } from "@/lib/whatsapp-url";
import { promoOfferText } from "@/components/product/product-price";
import type { Product } from "@/lib/types";
import { MinusIcon, PlusIcon, WhatsAppIcon } from "@/components/icons";
import { useCart } from "@/components/cart/cart-context";

function PriceCell({
  label,
  product,
  totalUnits,
  active,
}: {
  label: string;
  product: Product;
  totalUnits: number;
  active: boolean;
}) {
  const tier = totalUnits >= siteConfig.wholesaleMinUnits && product.priceWholesale !== null ? "wholesale" : "unit";
  const { listPrice, salePrice, onSale } = pricingFromDisplay(product, totalUnits);
  const offerText = promoOfferText(product, tier);
  return (
    <div className={`rounded-xl border p-4 transition ${active ? "border-gold-300/60 bg-gold-300/5" : "border-gold-400/10"}`}>
      <p className="text-[0.62rem] tracking-[0.25em] text-cream/50 uppercase">{label}</p>
      {onSale ? (
        <div className="mt-1">
          <p className="text-gold font-display text-3xl font-semibold">{formatPrice(salePrice)}</p>
          <p className="text-sm text-cream/40 line-through">{formatPrice(listPrice)}</p>
          {offerText && <p className="mt-1 text-[0.68rem] text-red-200/90">{offerText}</p>}
        </div>
      ) : (
        <p className="text-gold mt-1 font-display text-3xl font-semibold">{formatPrice(listPrice)}</p>
      )}
    </div>
  );
}

export function OrderPanel({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { add, lines } = useCart();

  const hasWholesale = product.priceWholesale !== null;
  const isMayorMode = product.promoUnitAtWholesale && product.discountActive && hasWholesale;
  const wholesaleActive = hasWholesale && quantity >= siteConfig.wholesaleMinUnits;
  const unitPricing = pricingFromDisplay(product, quantity);
  const lineTotal = unitPricing.salePrice * quantity;
  const listLineTotal = unitPricing.listPrice * quantity;
  const promo = productHasVisiblePromo(product);
  const inCart = lines.find((line) => line.product.id === product.id)?.quantity ?? 0;

  return (
    <div className="border-gold-gradient rounded-2xl p-5 sm:p-6">
      {promo && (
        <p className="mb-4 rounded-lg border border-red-400/25 bg-red-950/30 px-3 py-2 text-center text-xs text-red-200/90">
          Promoción activa en este producto
        </p>
      )}

      {isMayorMode ? (
        <div className="rounded-xl border border-gold-300/60 bg-gold-300/5 p-5">
          <p className="text-[0.62rem] tracking-[0.25em] text-cream/50 uppercase">Precio especial</p>
          <div className="mt-1">
            <p className="text-gold font-display text-3xl font-semibold">{formatPrice(product.priceWholesale!)}</p>
            <p className="text-sm text-cream/40 line-through">{formatPrice(product.priceUnit)}</p>
            <p className="mt-1 text-[0.68rem] text-gold-200/90">Precio por mayor · desde 1 unidad</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          <PriceCell label="Por unidad" product={product} totalUnits={quantity} active={!wholesaleActive} />
          {hasWholesale ? (
            <div>
              <PriceCell
                label="Por mayor"
                product={product}
                totalUnits={siteConfig.wholesaleMinUnits}
                active={wholesaleActive}
              />
              <p className="mt-1 text-[0.68rem] text-cream/45">Desde {siteConfig.wholesaleMinUnits} u. variadas</p>
            </div>
          ) : (
            <div className="rounded-xl border border-gold-400/10 p-4">
              <p className="text-[0.62rem] tracking-[0.25em] text-cream/50 uppercase">Precio especial</p>
              <p className="mt-2 text-sm text-cream/60">Precio único para este producto.</p>
            </div>
          )}
        </div>
      )}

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
        <div className="text-right">
          <span className="font-display text-2xl text-cream">{formatPrice(lineTotal)}</span>
          {promo && lineTotal < listLineTotal && (
            <p className="text-sm text-cream/40 line-through">{formatPrice(listLineTotal)}</p>
          )}
        </div>
      </div>

      {hasWholesale && !isMayorMode && !wholesaleActive && (
        <p className="mt-2 text-xs text-gold-200/70">
          Junta {siteConfig.wholesaleMinUnits} unidades en el carrito (pueden ser distintos perfumes) y pagas precio por mayor.
        </p>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => add(product, quantity)}
          className="rounded-full border border-gold-300 px-5 py-4 font-display text-sm font-semibold tracking-[0.14em] text-gold-100 uppercase transition hover:bg-gold-300 hover:text-ink-950"
        >
          Añadir al carrito
        </button>
        <a
          href={whatsappUrl(productMessage(product, quantity))}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-4 font-display text-sm font-semibold tracking-[0.14em] text-ink-950 uppercase transition hover:brightness-110"
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
      </div>
      {inCart > 0 && (
        <p className="mt-3 text-center text-[0.7rem] text-cream/45">
          Ya tienes {inCart} {inCart === 1 ? "unidad" : "unidades"} de este perfume en el carrito.
        </p>
      )}
    </div>
  );
}