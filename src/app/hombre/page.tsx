import type { Metadata } from "next";
import { getPerfumesByGender } from "@/lib/catalog";
import { CatalogExplorer } from "@/components/product/catalog-explorer";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Perfumes de hombre",
  description:
    "Perfumes de hombre calidad 1.1: Jean Paul Gaultier, Dior, Paco Rabanne, Armaf, Lattafa y más. Precio por unidad y por mayor.",
};

export default async function HombrePage() {
  const products = await getPerfumesByGender("hombre");
  return (
    <>
      <PageHero
        eyebrow="Colección masculina"
        title={
          <>
            Perfumes de <span className="text-gold">hombre</span>
          </>
        }
        description="Fragancias intensas, frescas y seductoras para cada momento: oficina, citas o la noche."
      />
      <CatalogExplorer products={products} />
    </>
  );
}
