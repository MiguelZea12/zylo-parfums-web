import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllProducts, getBrands } from "@/lib/catalog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, brands] = await Promise.all([getAllProducts(), getBrands()]);
  const staticRoutes = ["", "/hombre", "/mujer", "/combos", "/marcas", "/contacto"];
  return [
    ...staticRoutes.map((path) => ({ url: `${siteConfig.url}${path}` })),
    ...brands.map((b) => ({ url: `${siteConfig.url}/marcas/${b.slug}` })),
    ...products.map((p) => ({ url: `${siteConfig.url}/perfume/${p.slug}` })),
  ];
}
