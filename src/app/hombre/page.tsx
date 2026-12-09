import type { Metadata } from "next";
import { Suspense } from "react";
import { getPerfumesByGender } from "@/lib/catalog";
import { CatalogExplorer } from "@/components/product/catalog-explorer";
import { CatalogFallback } from "@/components/ui/catalog-fallback";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Perfumes de hombre",
  description:
    "Perfumes de hombre calidad 1.1: Jean Paul Gaultier, Dior, Paco Rabanne, Armaf, Lattafa y más. Precio por unidad y por mayor.",
};

export default function HombrePage() {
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
      <Suspense fallback={<CatalogFallback />}>
        <HombreCatalog />
      </Suspense>
    </>
  );
}

async function HombreCatalog() {
  const products = await getPerfumesByGender("hombre");
  return <CatalogExplorer products={products} />;
}
