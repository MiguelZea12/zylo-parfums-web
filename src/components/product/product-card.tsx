import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { genderLabels, type Product } from "@/lib/types";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <Link
      href={`/perfume/${product.slug}`}
      className="group border-gold-gradient relative flex flex-col overflow-hidden rounded-2xl transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(201,162,90,0.45)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(220,184,115,0.16),transparent_65%)] transition duration-700 group-hover:scale-125" />
        {product.imagePath && (
          <Image
            src={product.imagePath}
            alt={`${product.name} — ${product.brand.name}`}
            fill
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
            className="object-contain p-6 drop-shadow-[0_25px_25px_rgba(0,0,0,0.6)] transition duration-700 group-hover:scale-105"
            loading={priority ? "eager" : "lazy"}
          />
        )}
        <span className="absolute top-3 left-3 rounded-full border border-gold-400/25 bg-ink-950/60 px-2.5 py-1 text-[0.6rem] tracking-[0.2em] text-gold-200 uppercase backdrop-blur">
          {product.productType === "combo" ? "Combo" : genderLabels[product.gender]}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 border-t border-gold-400/10 p-4 sm:p-5">
        <p className="font-display text-[0.62rem] tracking-[0.28em] text-gold-400 uppercase">{product.brand.name}</p>
        <h3 className="font-display text-base leading-snug font-medium text-cream sm:text-lg">{product.name}</h3>
        {product.accords.length > 0 && (
          <p className="line-clamp-1 text-xs text-cream/45">{product.accords.join(" · ")}</p>
        )}
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <p className="text-gold font-display text-xl font-semibold">{formatPrice(product.priceUnit)}</p>
            {product.priceWholesale !== null && (
              <p className="text-[0.68rem] text-cream/45">
                Por mayor <span className="text-gold-200">{formatPrice(product.priceWholesale)}</span>
              </p>
            )}
          </div>
          <span className="font-display text-[0.6rem] tracking-[0.25em] text-gold-300 uppercase opacity-70 transition group-hover:opacity-100">
            Ver →
          </span>
        </div>
      </div>
    </Link>
  );
}
