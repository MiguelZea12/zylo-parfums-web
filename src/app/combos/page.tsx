import type { Metadata } from "next";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { getAllProducts, getCombos } from "@/lib/catalog";
import { ComboBuilder } from "@/components/combo/combo-builder";
import { ProductCard } from "@/components/product/product-card";
import { CatalogFallback } from "@/components/ui/catalog-fallback";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Combos y por mayor",
  description: `Sets de perfumes y precio por mayor desde ${siteConfig.wholesaleMinUnits} unidades variadas. Arma tu combo y pídelo por WhatsApp.`,
};

export default function CombosPage() {
  return (
    <>
      <PageHero
        eyebrow="Sets & por mayor"
        title={
          <>
            Combos <span className="text-gold">Zylo</span>
          </>
        }
        description={`Sets listos para regalar y precio por mayor desde ${siteConfig.wholesaleMinUnits} unidades variadas.`}
      />
      <Suspense fallback={<CatalogFallback />}>
        <CombosContent />
      </Suspense>
    </>
  );
}

async function CombosContent() {
  const [combos, products] = await Promise.all([getCombos(), getAllProducts()]);
  const perfumes = products.filter((p) => p.productType === "perfume");

  return (
    <>
      <section className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Sets" title="Listos para regalar" />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {combos.map((p) => (
            <ProductCard key={p.id} product={p} priority />
          ))}
        </div>
      </section>

      <section id="arma-tu-combo" className="mx-auto mt-24 max-w-7xl scroll-mt-28 px-5 sm:px-8">
        <SectionHeading
          eyebrow="Por mayor"
          title={
            <>
              Arma tu <span className="text-gold">combo</span>
            </>
          }
          description={`Combina los perfumes que quieras. Desde ${siteConfig.wholesaleMinUnits} unidades pagas el precio por mayor en todos.`}
        />
        <div className="mt-10">
          <ComboBuilder products={perfumes} />
        </div>
      </section>
    </>
  );
}
