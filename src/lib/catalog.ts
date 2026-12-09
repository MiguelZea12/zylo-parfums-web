import { cacheLife, cacheTag } from "next/cache";
import { attachDisplayPricing } from "./pricing";
import { supabase } from "./supabase";
import type { BrandWithCount, Gender, Product } from "./types";

export const CATALOG_TAG = "catalog";

const PRODUCT_COLUMNS = `
  id, slug, name, gender, product_type, description, accords, notes,
  notes_top, notes_heart, notes_base, occasions, price_unit, price_wholesale,
  discount_pct, discount_active, discount_start, discount_end,
  discount_scope, promo_unit_at_wholesale,
  volume_ml, image_path, is_featured,
  brand:brands!inner ( id, name, slug )
`;

async function queryProducts() {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_COLUMNS)
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) throw new Error(`No se pudo cargar el catálogo: ${error.message}`);
  return data;
}

/** Slugs vigentes, sin precios. Sirve para generar rutas en el build. */
export async function getActiveProductSlugs() {
  const { data, error } = await supabase.from("products").select("slug").eq("is_active", true);
  if (error) throw new Error(`No se pudo cargar el catálogo: ${error.message}`);
  return data.map((row) => row.slug);
}

export async function getActiveBrandSlugs() {
  const { data, error } = await supabase.from("brands").select("slug").eq("is_active", true);
  if (error) throw new Error(`No se pudieron cargar las marcas: ${error.message}`);
  return data.map((row) => row.slug);
}

function toProducts(data: Awaited<ReturnType<typeof queryProducts>>, pricedAt: Date): Product[] {
  return data.map((row) =>
    attachDisplayPricing(
      {
    id: row.id,
    slug: row.slug,
    name: row.name,
    gender: row.gender,
    productType: row.product_type,
    description: row.description,
    accords: row.accords,
    notes: row.notes,
    notesTop: row.notes_top,
    notesHeart: row.notes_heart,
    notesBase: row.notes_base,
    occasions: row.occasions,
    priceUnit: Number(row.price_unit),
    priceWholesale: row.price_wholesale === null ? null : Number(row.price_wholesale),
    discountPct: row.discount_pct === null ? null : Number(row.discount_pct),
    discountActive: row.discount_active,
    discountStart: row.discount_start,
    discountEnd: row.discount_end,
    discountScope:
      row.discount_scope === "unit" || row.discount_scope === "wholesale" ? row.discount_scope : "both",
    promoUnitAtWholesale: row.promo_unit_at_wholesale ?? false,
    volumeMl: row.volume_ml,
    imagePath: row.image_path,
    isFeatured: row.is_featured,
    brand: row.brand,
      },
      pricedAt,
    ),
  );
}

/** Caché corta: un borrado en la base deja de verse al minuto, y el build puede prerenderizar. */
export async function getAllProducts(): Promise<Product[]> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 360 });
  cacheTag(CATALOG_TAG);
  return toProducts(await queryProducts(), new Date());
}

export async function getPerfumesByGender(gender: Exclude<Gender, "unisex">) {
  const products = await getAllProducts();
  return products.filter(
    (p) => p.productType === "perfume" && (p.gender === gender || p.gender === "unisex"),
  );
}

export async function getCombos() {
  const products = await getAllProducts();
  return products.filter((p) => p.productType === "combo");
}

export async function getFeaturedProducts() {
  const products = await getAllProducts();
  return products.filter((p) => p.isFeatured && p.productType === "perfume");
}

export async function getProductBySlug(slug: string) {
  const products = await getAllProducts();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getRelatedProducts(product: Product, limit = 4) {
  const products = await getAllProducts();
  const candidates = products.filter(
    (p) => p.id !== product.id && p.productType === product.productType,
  );
  const score = (p: Product) =>
    (p.brand.id === product.brand.id ? 3 : 0) +
    (p.gender === product.gender ? 2 : 0) +
    p.accords.filter((a) => product.accords.includes(a)).length;
  return candidates.sort((a, b) => score(b) - score(a)).slice(0, limit);
}

export async function getBrands(): Promise<BrandWithCount[]> {
  const products = await getAllProducts();
  const brands = new Map<number, BrandWithCount>();
  for (const { brand } of products) {
    const current = brands.get(brand.id);
    brands.set(brand.id, { ...brand, productCount: (current?.productCount ?? 0) + 1 });
  }
  return [...brands.values()].sort((a, b) => a.name.localeCompare(b.name, "es"));
}

export async function getBrandWithProducts(slug: string) {
  const products = await getAllProducts();
  const items = products.filter((p) => p.brand.slug === slug);
  if (items.length === 0) return null;
  return { brand: items[0].brand, products: items };
}
