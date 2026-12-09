import type { Database } from "./database.types";

export type Gender = Database["public"]["Enums"]["product_gender"];
export type ProductType = Database["public"]["Enums"]["product_type"];

export type Brand = {
  id: number;
  name: string;
  slug: string;
};

export type BrandWithCount = Brand & { productCount: number };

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
  volumeMl: number | null;
  imagePath: string | null;
  isFeatured: boolean;
  brand: Brand;
};

export const genderLabels: Record<Gender, string> = {
  hombre: "Hombre",
  mujer: "Mujer",
  unisex: "Unisex",
};
