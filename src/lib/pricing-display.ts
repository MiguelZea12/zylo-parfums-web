import { siteConfig } from "@/config/site";
import type { Product } from "./types";

export type TierPricing = {
  listPrice: number;
  salePrice: number;
  onSale: boolean;
  percentOff: number | null;
  promoLabel: "percent" | "wholesale_price" | null;
};

/** Precio de lista (mayor o unidad) sin promoción. */
export function listUnitPrice(product: Pick<Product, "priceUnit" | "priceWholesale">, totalUnits: number) {
  return totalUnits >= siteConfig.wholesaleMinUnits && product.priceWholesale !== null
    ? product.priceWholesale
    : product.priceUnit;
}

function pricingFromDisplayFields(product: Product, tier: "unit" | "wholesale"): TierPricing {
  if (tier === "wholesale" && product.displayWholesalePrice != null) {
    return {
      listPrice: product.displayWholesaleListPrice ?? product.displayWholesalePrice,
      salePrice: product.displayWholesalePrice,
      onSale: product.displayWholesaleOnSale,
      percentOff: product.displayWholesalePercentOff,
      promoLabel: product.displayWholesalePromoLabel,
    };
  }
  return {
    listPrice: product.displayListUnitPrice,
    salePrice: product.displayUnitPrice,
    onSale: product.displayOnSale,
    percentOff: product.displayUnitPercentOff,
    promoLabel: product.displayUnitPromoLabel,
  };
}

/** Precios precalculados al revalidar catálogo (seguro en cliente y SSG). */
export function pricingFromDisplay(product: Product, totalUnits: number): TierPricing {
  const wholesaleTier =
    product.priceWholesale !== null && totalUnits >= siteConfig.wholesaleMinUnits;
  return pricingFromDisplayFields(product, wholesaleTier ? "wholesale" : "unit");
}

export function catalogBestPrice(product: Product) {
  const wholesale = product.displayWholesalePrice ?? product.displayUnitPrice;
  return Math.min(product.displayUnitPrice, wholesale);
}

export function productHasVisiblePromo(product: Product) {
  return product.displayOnSale || product.displayWholesaleOnSale;
}