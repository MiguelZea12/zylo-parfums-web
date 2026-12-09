"use client";

import Image from "next/image";
import { useEffect } from "react";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { pricingFromDisplay } from "@/lib/pricing-display";
import { orderMessage } from "@/lib/whatsapp-messages";
import { whatsappUrl } from "@/lib/whatsapp-url";
import { CloseIcon, MinusIcon, PlusIcon, TrashIcon, WhatsAppIcon } from "@/components/icons";
import { useCart } from "./cart-context";

export function CartDrawer() {
  const { lines, open, setOpen, setQuantity, remove, clear, count } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, setOpen]);

  const totalUnits = count;
  const min = siteConfig.wholesaleMinUnits;
  const remaining = Math.max(0, min - totalUnits);
  const wholesale = totalUnits >= min;
  const total = lines.reduce(
    (sum, line) => sum + pricingFromDisplay(line.product, totalUnits).salePrice * line.quantity,
    0,
  );

  return (
    <div className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <button
        type="button"
        aria-label="Cerrar carrito"
        className={`absolute inset-0 bg-ink-950/70 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        onClick={() => setOpen(false)}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Carrito"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-gold-400/20 bg-ink-950 shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-gold-400/15 px-5 py-4">
          <div>
            <p className="font-display text-lg tracking-[0.18em] text-cream uppercase">Carrito</p>
            <p className="text-xs text-cream/45">{totalUnits} {totalUnits === 1 ? "unidad" : "unidades"}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Cerrar"
            className="grid size-10 place-items-center rounded-full border border-gold-400/25 text-gold-200"
          >
            <CloseIcon className="size-4" />
          </button>
        </header>

        {lines.length === 0 ? (
          <p className="px-5 py-10 text-sm leading-relaxed text-cream/55">
            Tu carrito está vacío. Agrega perfumes desde el catálogo o desde la ficha de cada producto.
          </p>
        ) : (
          <>
            <div className="border-b border-gold-400/10 px-5 py-4">
              <div className="mb-2 flex justify-between text-xs text-cream/55">
                <span>
                  {totalUnits} / {min} unidades
                </span>
                <span className={wholesale ? "text-gold-200" : ""}>
                  {wholesale ? "Precio por mayor activo" : `Faltan ${remaining} para precio por mayor`}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-ink-700">
                <div
                  className="h-full rounded-full bg-gold transition-all"
                  style={{ width: `${Math.min(100, (totalUnits / min) * 100)}%` }}
                />
              </div>
            </div>

            <ul className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {lines.map(({ product, quantity }) => {
                const unit = pricingFromDisplay(product, totalUnits).salePrice;
                return (
                  <li key={product.id} className="flex gap-3 border-b border-gold-400/10 pb-3">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-[radial-gradient(circle,rgba(220,184,115,0.16),transparent)]">
                      {product.imagePath && (
                        <Image src={product.imagePath} alt="" fill sizes="64px" className="object-contain p-1" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm text-cream">{product.name}</p>
                      <p className="truncate text-xs text-cream/45">
                        {product.brand.name} · {formatPrice(unit)} c/u
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-gold-400/25">
                          <button
                            type="button"
                            className="grid size-9 place-items-center text-gold-200"
                            aria-label={`Quitar una unidad de ${product.name}`}
                            onClick={() => setQuantity(product.id, quantity - 1)}
                          >
                            {quantity === 1 ? <TrashIcon className="size-3.5" /> : <MinusIcon className="size-3.5" />}
                          </button>
                          <span className="w-6 text-center text-sm text-cream">{quantity}</span>
                          <button
                            type="button"
                            className="grid size-9 place-items-center text-gold-200"
                            aria-label={`Agregar una unidad de ${product.name}`}
                            onClick={() => setQuantity(product.id, quantity + 1)}
                          >
                            <PlusIcon className="size-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(product.id)}
                          className="text-xs text-cream/40 underline-offset-2 hover:text-cream/70 hover:underline"
                        >
                          Quitar
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="border-t border-gold-400/15 px-5 py-4">
              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-xs tracking-[0.2em] text-cream/55 uppercase">Total</span>
                <span className="font-display text-2xl text-cream">{formatPrice(total)}</span>
              </div>
              <a
                href={whatsappUrl(orderMessage(lines))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-3.5 font-display text-sm font-semibold tracking-[0.16em] text-ink-950 uppercase"
              >
                <WhatsAppIcon className="size-5" />
                Comprar por WhatsApp
              </a>
              <button
                type="button"
                onClick={clear}
                className="mt-3 w-full text-center text-xs text-cream/40 hover:text-cream/70"
              >
                Vaciar carrito
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}