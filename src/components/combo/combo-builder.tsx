"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { listUnitPrice, pricingFromDisplay } from "@/lib/pricing-display";
import { orderMessage } from "@/lib/whatsapp-messages";
import { whatsappUrl } from "@/lib/whatsapp-url";
import { MinusIcon, PlusIcon, SearchIcon, TrashIcon, WhatsAppIcon } from "@/components/icons";

const normalize = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function ComboBuilder({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});

  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
  const results = useMemo(() => {
    const q = normalize(query.trim());
    const list = q
      ? products.filter((p) => normalize(`${p.name} ${p.brand.name}`).includes(q))
      : products.filter((p) => p.isFeatured);
    return list.slice(0, 12);
  }, [products, query]);

  const items = Object.entries(cart)
    .map(([id, quantity]) => ({ product: byId.get(Number(id))!, quantity }))
    .filter((item) => item.product && item.quantity > 0);
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce(
    (sum, { product, quantity }) => sum + pricingFromDisplay(product, totalUnits).salePrice * quantity,
    0,
  );
  const listTotal = items.reduce(
    (sum, { product, quantity }) => sum + listUnitPrice(product, totalUnits) * quantity,
    0,
  );
  const min = siteConfig.wholesaleMinUnits;
  const progress = Math.min(100, (totalUnits / min) * 100);

  const change = (id: number, delta: number) =>
    setCart((current) => {
      const next = { ...current, [id]: Math.max(0, (current[id] ?? 0) + delta) };
      if (next[id] === 0) delete next[id];
      return next;
    });

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <div className="border-gold-gradient rounded-3xl p-5 sm:p-7">
        <label className="relative block">
          <span className="sr-only">Buscar perfume para tu combo</span>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-gold-300/70" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca un perfume para agregar..."
            className="w-full rounded-full border border-gold-400/20 bg-ink-900 py-3 pr-4 pl-11 text-sm text-cream placeholder:text-cream/35 focus:border-gold-300/60 focus:outline-none"
          />
        </label>
        <p className="mt-4 text-[0.65rem] tracking-[0.25em] text-cream/40 uppercase">
          {query ? "Resultados" : "Sugeridos"}
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {results.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => change(p.id, 1)}
                className="group flex w-full items-center gap-3 rounded-xl border border-gold-400/10 bg-ink-900/60 p-2.5 text-left transition hover:border-gold-300/40"
              >
                <span className="relative size-14 shrink-0 rounded-lg bg-[radial-gradient(circle,rgba(220,184,115,0.18),transparent_70%)]">
                  {p.imagePath && <Image src={p.imagePath} alt="" fill sizes="56px" className="object-contain p-1" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-cream">{p.name}</span>
                  <span className="block truncate text-[0.68rem] text-cream/45">
                    {p.brand.name} · {formatPrice(p.displayWholesalePrice ?? p.priceWholesale ?? p.displayUnitPrice)} por
                    mayor
                  </span>
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold-400/30 text-gold-200 transition group-hover:bg-gold-300 group-hover:text-ink-950">
                  <PlusIcon className="size-4" />
                </span>
              </button>
            </li>
          ))}
          {results.length === 0 && <li className="text-sm text-cream/50">Sin resultados.</li>}
        </ul>
      </div>

      <aside className="border-gold-gradient flex flex-col rounded-3xl p-5 sm:p-7 lg:sticky lg:top-28 lg:self-start">
        <h3 className="font-display text-lg tracking-wide text-cream">Tu pedido</h3>
        <div className="mt-4">
          <div className="flex justify-between text-xs text-cream/55">
            <span>
              {totalUnits} / {min} unidades
            </span>
            <span className={totalUnits >= min ? "text-gold-200" : ""}>
              {totalUnits >= min ? "¡Precio por mayor activo!" : `Faltan ${min - totalUnits}`}
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-700">
            <div className="bg-gold h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {items.length === 0 ? (
          <p className="mt-8 text-sm leading-relaxed text-cream/50">
            Agrega perfumes de la lista. Al llegar a {min} unidades (pueden ser distintas) se aplica el precio por
            mayor automáticamente.
          </p>
        ) : (
          <ul className="mt-6 grid gap-3">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex items-center gap-3 border-b border-gold-400/10 pb-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-cream">{product.name}</p>
                  <p className="text-[0.68rem] text-cream/45">
                    {formatPrice(pricingFromDisplay(product, totalUnits).salePrice)} c/u
                  </p>
                </div>
                <div className="flex items-center rounded-full border border-gold-400/20">
                  <button type="button" className="grid size-8 place-items-center text-gold-200" onClick={() => change(product.id, -1)} aria-label={`Quitar una unidad de ${product.name}`}>
                    {quantity === 1 ? <TrashIcon className="size-3.5" /> : <MinusIcon className="size-3.5" />}
                  </button>
                  <span className="w-6 text-center text-sm">{quantity}</span>
                  <button type="button" className="grid size-8 place-items-center text-gold-200" onClick={() => change(product.id, 1)} aria-label={`Agregar una unidad de ${product.name}`}>
                    <PlusIcon className="size-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex items-baseline justify-between">
          <span className="text-xs tracking-[0.2em] text-cream/55 uppercase">Total</span>
          <span className="text-right">
            {total < listTotal && (
              <span className="mr-2 text-sm text-cream/35 line-through">{formatPrice(listTotal)}</span>
            )}
            <span className="text-gold font-display text-2xl font-semibold">{formatPrice(total)}</span>
          </span>
        </div>

        <a
          href={items.length ? whatsappUrl(orderMessage(items)) : undefined}
          aria-disabled={items.length === 0}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-6 flex items-center justify-center gap-3 rounded-full px-6 py-4 font-display text-sm font-semibold tracking-[0.18em] uppercase transition ${
            items.length
              ? "bg-[#25D366] text-ink-950 hover:brightness-110"
              : "pointer-events-none bg-ink-700 text-cream/35"
          }`}
        >
          <WhatsAppIcon className="size-5" />
          Enviar pedido
        </a>
      </aside>
    </div>
  );
}
