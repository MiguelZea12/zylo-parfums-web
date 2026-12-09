"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { catalogBestPrice } from "@/lib/pricing-display";
import type { Product } from "@/lib/types";
import { ArrowLeftIcon, ArrowRightIcon, SearchIcon } from "@/components/icons";
import { ProductCard } from "./product-card";

type SortKey = "destacados" | "precio-asc" | "precio-desc" | "nombre";

const sortLabels: Record<SortKey, string> = {
  destacados: "Destacados",
  "precio-asc": "Menor precio",
  "precio-desc": "Mayor precio",
  nombre: "Nombre A–Z",
};

const normalize = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const URL_CHANGE_EVENT = "zylo:urlchange";

function subscribeToUrl(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(URL_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(URL_CHANGE_EVENT, onChange);
  };
}

const readBrandParam = () => new URLSearchParams(window.location.search).get("marca");

export function CatalogExplorer({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("destacados");
  const brandsRef = useRef<HTMLDivElement>(null);
  const [brandEdges, setBrandEdges] = useState({ left: false, right: false });

  const brands = useMemo(() => {
    const counts = new Map<string, { slug: string; name: string; count: number }>();
    for (const p of products) {
      const entry = counts.get(p.brand.slug) ?? { slug: p.brand.slug, name: p.brand.name, count: 0 };
      entry.count += 1;
      counts.set(p.brand.slug, entry);
    }
    return [...counts.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "es"));
  }, [products]);

  const brandParam = useSyncExternalStore(subscribeToUrl, readBrandParam, () => null);
  const brand = brandParam && brands.some((b) => b.slug === brandParam) ? brandParam : null;

  useEffect(() => {
    const el = brandsRef.current;
    if (!el) return;

    const update = () => {
      setBrandEdges({
        left: el.scrollLeft > 4,
        right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
      });
    };

    const onWheel = (event: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth + 4) return;
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const max = el.scrollWidth - el.clientWidth;
      const atStart = el.scrollLeft <= 0 && event.deltaY < 0;
      const atEnd = el.scrollLeft >= max - 1 && event.deltaY > 0;
      if (atStart || atEnd) return;
      el.scrollLeft += event.deltaY;
      event.preventDefault();
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      el.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", update);
    };
  }, [brands.length]);

  const scrollBrands = (direction: -1 | 1) => {
    brandsRef.current?.scrollBy({ left: direction * 280, behavior: "smooth" });
  };

  const selectBrand = (slug: string | null) => {
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set("marca", slug);
    else url.searchParams.delete("marca");
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(URL_CHANGE_EVENT));
  };

  const visible = useMemo(() => {
    const q = normalize(query.trim());
    const filtered = products.filter((p) => {
      if (brand && p.brand.slug !== brand) return false;
      if (!q) return true;
      const haystack = normalize(
        [p.name, p.brand.name, ...p.accords, ...p.notes, ...p.notesTop, ...p.notesHeart, ...p.notesBase].join(" "),
      );
      return haystack.includes(q);
    });
    const sorted = [...filtered];
    if (sort === "precio-asc") sorted.sort((a, b) => catalogBestPrice(a) - catalogBestPrice(b));
    if (sort === "precio-desc") sorted.sort((a, b) => catalogBestPrice(b) - catalogBestPrice(a));
    if (sort === "nombre") sorted.sort((a, b) => a.name.localeCompare(b.name, "es"));
    if (sort === "destacados") sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    return sorted;
  }, [products, brand, query, sort]);

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-xs tracking-[0.12em] uppercase transition ${
      active
        ? "border-gold-300 bg-gold-300 text-ink-950"
        : "border-gold-400/25 text-cream/70 hover:border-gold-300/60 hover:text-gold-100"
    }`;

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="sticky top-18 z-30 -mx-5 border-b border-gold-400/10 bg-ink-900/85 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Buscar perfume, marca o nota</span>
            <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-gold-300/70" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca por perfume, marca o nota (vainilla, cítrico...)"
              className="w-full rounded-full border border-gold-400/20 bg-ink-800/80 py-3 pr-4 pl-11 text-sm text-cream placeholder:text-cream/35 focus:border-gold-300/60 focus:outline-none"
            />
          </label>
          <label className="flex items-center gap-3 text-xs tracking-[0.15em] text-cream/50 uppercase">
            Ordenar
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-full border border-gold-400/20 bg-ink-800 px-4 py-3 text-xs tracking-normal text-cream normal-case focus:border-gold-300/60 focus:outline-none"
            >
              {Object.entries(sortLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="relative mt-3 min-w-0">
          <button
            type="button"
            aria-label="Ver marcas anteriores"
            disabled={!brandEdges.left}
            onClick={() => scrollBrands(-1)}
            className="absolute top-1/2 left-0 z-10 hidden size-8 -translate-y-1/2 place-items-center rounded-full border border-gold-400/30 bg-ink-950/90 text-gold-100 transition enabled:hover:border-gold-300 disabled:opacity-30 md:grid"
          >
            <ArrowLeftIcon className="size-4" />
          </button>
          <div
            ref={brandsRef}
            className="flex min-w-0 gap-2 overflow-x-auto scroll-smooth pb-1 [scrollbar-color:rgba(201,162,90,0.45)_transparent] [scrollbar-width:thin] md:px-10"
            role="group"
            aria-label="Filtrar por marca"
          >
            <button type="button" className={chip(brand === null)} onClick={() => selectBrand(null)}>
              Todas ({products.length})
            </button>
            {brands.map((b) => (
              <button key={b.slug} type="button" className={chip(brand === b.slug)} onClick={() => selectBrand(b.slug)}>
                {b.name} ({b.count})
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Ver más marcas"
            disabled={!brandEdges.right}
            onClick={() => scrollBrands(1)}
            className="absolute top-1/2 right-0 z-10 hidden size-8 -translate-y-1/2 place-items-center rounded-full border border-gold-400/30 bg-ink-950/90 text-gold-100 transition enabled:hover:border-gold-300 disabled:opacity-30 md:grid"
          >
            <ArrowRightIcon className="size-4" />
          </button>
        </div>
      </div>

      <p className="mt-8 text-xs tracking-[0.2em] text-cream/40 uppercase" aria-live="polite">
        {visible.length} {visible.length === 1 ? "fragancia" : "fragancias"}
      </p>

      {visible.length > 0 ? (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {visible.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-gold-400/15 p-12 text-center">
          <p className="font-display text-lg text-cream">No encontramos esa fragancia</p>
          <p className="mt-2 text-sm text-cream/50">Prueba con otra palabra o escríbenos, ¡seguro te ayudamos!</p>
        </div>
      )}
    </div>
  );
}
