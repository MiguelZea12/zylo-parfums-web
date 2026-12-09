import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getAllProducts, getBrands } from "@/lib/catalog";
import { CatalogFallback } from "@/components/ui/catalog-fallback";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Marcas",
  description: "Explora nuestros perfumes calidad 1.1 por marca: Jean Paul Gaultier, Paco Rabanne, Dior, Lattafa, Armaf y más.",
};

export default function MarcasPage() {
  return (
    <>
      <PageHero
        eyebrow="Casas de perfumería"
        title={
          <>
            Nuestras <span className="text-gold">marcas</span>
          </>
        }
        description="Encuentra tu fragancia favorita según la casa que la creó."
      />
      <Suspense fallback={<CatalogFallback />}>
        <BrandGrid />
      </Suspense>
    </>
  );
}

async function BrandGrid() {
  const [brands, products] = await Promise.all([getBrands(), getAllProducts()]);
  const coverFor = (brandId: number) => products.find((p) => p.brand.id === brandId && p.imagePath)?.imagePath;

  return (
      <div className="mx-auto mt-12 grid max-w-7xl grid-cols-2 gap-3 px-5 sm:gap-5 sm:px-8 md:grid-cols-3 lg:grid-cols-4">
        {brands.map((brand) => {
          const cover = coverFor(brand.id);
          return (
            <Link
              key={brand.id}
              href={`/marcas/${brand.slug}`}
              className="group border-gold-gradient relative flex aspect-[4/3] items-end overflow-hidden rounded-2xl p-5"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(220,184,115,0.18),transparent_60%)]" />
              {cover && (
                <Image
                  src={cover}
                  alt=""
                  width={220}
                  height={220}
                  className="absolute top-4 right-3 h-[62%] w-auto object-contain opacity-80 drop-shadow-[0_15px_15px_rgba(0,0,0,0.6)] transition duration-700 group-hover:scale-110 group-hover:opacity-100"
                />
              )}
              <div className="relative">
                <p className="font-display text-lg leading-tight font-semibold text-cream transition group-hover:text-gold-100 sm:text-xl">
                  {brand.name}
                </p>
                <p className="mt-1 text-[0.65rem] tracking-[0.25em] text-gold-300/80 uppercase">
                  {brand.productCount} {brand.productCount === 1 ? "fragancia" : "fragancias"}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
  );
}
