import type { Metadata } from "next";
import { getPerfumesByGender } from "@/lib/catalog";
import { CatalogExplorer } from "@/components/product/catalog-explorer";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Perfumes de mujer",
  description:
    "Perfumes de mujer calidad 1.1: Carolina Herrera, Valentino, Lancôme, Kayali, Lattafa y más. Precio por unidad y por mayor.",
};

export default async function MujerPage() {
  const products = await getPerfumesByGender("mujer");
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
      <CatalogExplorer products={products} />
    </>
  );
}
