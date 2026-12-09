import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { pricingFromDisplay } from "@/lib/pricing-display";
import type { Product } from "@/lib/types";

type Size = "sm" | "md" | "lg";

const sizeClass: Record<Size, { sale: string; list: string }> = {
  sm: { sale: "text-gold font-display text-xl font-semibold", list: "text-sm text-cream/40" },
  md: { sale: "text-gold font-display text-3xl font-semibold", list: "text-sm text-cream/40" },
  lg: { sale: "text-gold font-display text-3xl font-semibold", list: "text-base text-cream/40" },
};

export function ProductPrice({
  product,
  totalUnits = 1,
  size = "sm",
  className = "",
}: {
  product: Product;
  totalUnits?: number;
  size?: Size;
  className?: string;
}) {
  const { listPrice, salePrice, onSale } = pricingFromDisplay(product, totalUnits);
  const classes = sizeClass[size];

  return (
    <div className={className}>
      {onSale ? (
        <div className="flex flex-wrap items-baseline gap-2">
          <p className={classes.sale}>{formatPrice(salePrice)}</p>
          <p className={`${classes.list} line-through`}>{formatPrice(listPrice)}</p>
        </div>
      ) : (
        <p className={classes.sale}>{formatPrice(listPrice)}</p>
      )}
    </div>
  );
}

/** Badge sobre la imagen del card (unidad). */
export function PromoBadge({ product }: { product: Product }) {
  if (!product.displayOnSale) return null;
  if (product.displayUnitPromoLabel === "wholesale_price") {
    return (
      <span className="absolute top-3 right-3 rounded-full border border-gold-400/40 bg-ink-950/85 px-2.5 py-1 text-[0.55rem] font-semibold tracking-wider text-gold-100 uppercase backdrop-blur">
        Precio mayor
      </span>
    );
  }
  const pct = product.displayUnitPercentOff;
  if (pct == null) return null;
  return (
    <span className="absolute top-3 right-3 rounded-full border border-red-400/40 bg-red-950/80 px-2.5 py-1 text-[0.6rem] font-semibold tracking-wider text-red-200 uppercase backdrop-blur">
      −{pct % 1 === 0 ? pct.toFixed(0) : pct}%
    </span>
  );
}

export function promoOfferText(product: Product, tier: "unit" | "wholesale" = "unit") {
  const fields =
    tier === "wholesale"
      ? {
          onSale: product.displayWholesaleOnSale,
          label: product.displayWholesalePromoLabel,
          pct: product.displayWholesalePercentOff,
        }
      : {
          onSale: product.displayOnSale,
          label: product.displayUnitPromoLabel,
          pct: product.displayUnitPercentOff,
        };
  if (!fields.onSale) return null;
  if (fields.label === "wholesale_price") return "Precio por mayor";
  if (fields.pct != null) return `Oferta −${fields.pct}%`;
  return "Oferta";
}