import { siteConfig } from "@/config/site";
import type { TierPricing } from "./pricing-display";
import type { DiscountScope, Product } from "./types";

type PromoLabel = "percent" | "wholesale_price" | null;

export type { TierPricing } from "./pricing-display";

/** Promo activa (interruptor + fechas). El % o precio mayor son opcionales según configuración. */
export function isPromoWindowOpen(
  product: Pick<Product, "discountActive" | "discountStart" | "discountEnd">,
  now: Date,
): boolean {
  if (!product.discountActive) return false;
  if (product.discountStart && now < new Date(product.discountStart)) return false;
  if (product.discountEnd && now > new Date(product.discountEnd)) return false;
  return true;
}

/** @deprecated Usar isPromoWindowOpen + tierSalePricing */
export function isPromotionActive(
  product: Pick<Product, "discountActive" | "discountPct" | "discountStart" | "discountEnd">,
  now: Date,
): boolean {
  return isPromoWindowOpen(product, now) && product.discountPct != null && product.discountPct > 0;
}

export function applyDiscount(price: number, percentOff: number): number {
  return Math.round(price * (1 - percentOff / 100) * 100) / 100;
}

function impliedPercentOff(listPrice: number, salePrice: number): number {
  if (listPrice <= 0 || salePrice >= listPrice) return 0;
  return Math.round((1 - salePrice / listPrice) * 1000) / 10;
}

function scopeAllowsPercent(scope: DiscountScope, tier: "unit" | "wholesale"): boolean {
  if (scope === "both") return true;
  return scope === tier;
}

function tierListPrice(product: Pick<Product, "priceUnit" | "priceWholesale">, tier: "unit" | "wholesale") {
  if (tier === "wholesale" && product.priceWholesale != null) return product.priceWholesale;
  return product.priceUnit;
}

/** Precio de venta para tarifa por unidad o por mayor (qty mínima ya aplicada en la elección de tarifa). */
export function tierSalePricing(
  product: Pick<
    Product,
    | "priceUnit"
    | "priceWholesale"
    | "discountPct"
    | "discountActive"
    | "discountStart"
    | "discountEnd"
    | "discountScope"
    | "promoUnitAtWholesale"
  >,
  tier: "unit" | "wholesale",
  now: Date,
): TierPricing {
  const listPrice = tierListPrice(product, tier);
  const live = isPromoWindowOpen(product, now);
  if (!live) {
    return { listPrice, salePrice: listPrice, onSale: false, percentOff: null, promoLabel: null };
  }

  // Modo exclusivo: vender al precio por mayor desde 1 unidad.
  // Cuando está activo NO se aplica ningún % adicional en ninguna tarifa.
  if (product.promoUnitAtWholesale && product.priceWholesale != null) {
    if (tier === "unit" && product.priceWholesale < product.priceUnit) {
      return {
        listPrice: product.priceUnit,
        salePrice: product.priceWholesale,
        onSale: true,
        percentOff: impliedPercentOff(product.priceUnit, product.priceWholesale),
        promoLabel: "wholesale_price",
      };
    }
    // Para tarifa por mayor: el precio ya es el precio por mayor, sin promo adicional.
    return { listPrice: product.priceWholesale, salePrice: product.priceWholesale, onSale: false, percentOff: null, promoLabel: null };
  }

  const pct = product.discountPct;
  if (pct != null && pct > 0 && scopeAllowsPercent(product.discountScope, tier)) {
    const salePrice = applyDiscount(listPrice, pct);
    return {
      listPrice,
      salePrice,
      onSale: salePrice < listPrice,
      percentOff: pct,
      promoLabel: "percent",
    };
  }

  return { listPrice, salePrice: listPrice, onSale: false, percentOff: null, promoLabel: null };
}

/** Precio efectivo por unidad en carrito (según cantidad total del pedido). Solo servidor / tests. */
export function unitPriceFor(product: Product, totalUnits: number, now: Date): number {
  const tier: "unit" | "wholesale" =
    totalUnits >= siteConfig.wholesaleMinUnits && product.priceWholesale !== null ? "wholesale" : "unit";
  return tierSalePricing(product, tier, now).salePrice;
}

export function getUnitPricing(product: Product, totalUnits: number, now: Date): TierPricing {
  const tier: "unit" | "wholesale" =
    totalUnits >= siteConfig.wholesaleMinUnits && product.priceWholesale !== null ? "wholesale" : "unit";
  return tierSalePricing(product, tier, now);
}

type ProductRow = Omit<
  Product,
  | "displayUnitPrice"
  | "displayListUnitPrice"
  | "displayOnSale"
  | "displayUnitPercentOff"
  | "displayUnitPromoLabel"
  | "displayWholesalePrice"
  | "displayWholesaleListPrice"
  | "displayWholesaleOnSale"
  | "displayWholesalePercentOff"
  | "displayWholesalePromoLabel"
>;

export function attachDisplayPricing(product: ProductRow, now: Date): Product {
  const unit = tierSalePricing(product, "unit", now);
  const wholesale =
    product.priceWholesale !== null ? tierSalePricing(product, "wholesale", now) : null;
  return {
    ...product,
    displayUnitPrice: unit.salePrice,
    displayListUnitPrice: unit.listPrice,
    displayOnSale: unit.onSale,
    displayUnitPercentOff: unit.percentOff,
    displayUnitPromoLabel: unit.promoLabel,
    displayWholesalePrice: wholesale?.salePrice ?? null,
    displayWholesaleListPrice: wholesale?.listPrice ?? null,
    displayWholesaleOnSale: wholesale?.onSale ?? false,
    displayWholesalePercentOff: wholesale?.percentOff ?? null,
    displayWholesalePromoLabel: wholesale?.promoLabel ?? null,
  };
}