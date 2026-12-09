import type { Database } from "./database.types";

export type Gender = Database["public"]["Enums"]["product_gender"];
export type ProductType = Database["public"]["Enums"]["product_type"];

export type Brand = {
  id: number;
  name: string;
  slug: string;
};

export type BrandWithCount = Brand & { productCount: number };

export type DiscountScope = "both" | "unit" | "wholesale";

export type Product = {
  id: number;
  slug: string;
  name: string;
  gender: Gender;
  productType: ProductType;
  description: string | null;
  accords: string[];
  notes: string[];
  notesTop: string[];
  notesHeart: string[];
  notesBase: string[];
  occasions: string[];
  priceUnit: number;
  priceWholesale: number | null;
  discountPct: number | null;
  discountActive: boolean;
  discountStart: string | null;
  discountEnd: string | null;
  discountScope: DiscountScope;
  promoUnitAtWholesale: boolean;
  volumeMl: number | null;
  imagePath: string | null;
  isFeatured: boolean;
  brand: Brand;
  /** Precio unitario efectivo al revalidar caché (detalle al por menor). */
  displayUnitPrice: number;
  displayListUnitPrice: number;
  displayOnSale: boolean;
  displayUnitPercentOff: number | null;
  displayUnitPromoLabel: "percent" | "wholesale_price" | null;
  displayWholesalePrice: number | null;
  displayWholesaleListPrice: number | null;
  displayWholesaleOnSale: boolean;
  displayWholesalePercentOff: number | null;
  displayWholesalePromoLabel: "percent" | "wholesale_price" | null;
};

export const genderLabels: Record<Gender, string> = {
  hombre: "Hombre",
  mujer: "Mujer",
  unisex: "Unisex",
};
