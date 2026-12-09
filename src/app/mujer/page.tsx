import type { Metadata } from "next";
import { Suspense } from "react";
import { getPerfumesByGender } from "@/lib/catalog";
import { CatalogExplorer } from "@/components/product/catalog-explorer";
import { CatalogFallback } from "@/components/ui/catalog-fallback";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Perfumes de mujer",
  description:
    "Perfumes de mujer calidad 1.1: Carolina Herrera, Valentino, Lancôme, Kayali, Lattafa y más. Precio por unidad y por mayor.",
};

export default function MujerPage() {
  return (
    <>
      <PageHero
        eyebrow="Colección femenina"
        title={
          <>
            Perfumes de <span className="text-gold">mujer</span>
          </>
        }
        description="Dulces, florales y gourmand. Aromas que se recuerdan mucho después de que te vas."
      />
      <Suspense fallback={<CatalogFallback />}>
        <MujerCatalog />
      </Suspense>
    </>
  );
}

async function MujerCatalog() {
  const products = await getPerfumesByGender("mujer");
  return <CatalogExplorer products={products} />;
}
