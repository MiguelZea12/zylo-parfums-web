import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getActiveBrandSlugs, getBrandWithProducts } from "@/lib/catalog";
import { ArrowLeftIcon } from "@/components/icons";
import { ProductCard } from "@/components/product/product-card";
import { PageHero } from "@/components/ui/page-hero";

export async function generateStaticParams() {
  const slugs = await getActiveBrandSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/marcas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const result = await getBrandWithProducts(slug);
  if (!result) return { title: "Marca no encontrada" };
  return {
    title: `Perfumes ${result.brand.name}`,
    description: `Perfumes ${result.brand.name} calidad 1.1 en Zylo Parfums. Precio por unidad y por mayor.`,
  };
}

export default function BrandPage({ params }: PageProps<"/marcas/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <BrandDetail params={params} />
    </Suspense>
  );
}

async function BrandDetail({ params }: Pick<PageProps<"/marcas/[slug]">, "params">) {
  const { slug } = await params;
  const result = await getBrandWithProducts(slug);
  if (!result) notFound();
  const { brand, products } = result;

  return (
    <>
      <PageHero
        eyebrow="Marca"
        title={<span className="text-gold">{brand.name}</span>}
        description={`${products.length} ${products.length === 1 ? "fragancia disponible" : "fragancias disponibles"}`}
      >
        <div className="mt-8 flex justify-center">
          <Link href="/marcas" className="inline-flex items-center gap-2 text-xs tracking-[0.2em] text-cream/50 uppercase transition hover:text-gold-200">
            <ArrowLeftIcon className="size-4" /> Todas las marcas
          </Link>
        </div>
      </PageHero>
      <div className="mx-auto mt-12 grid max-w-7xl grid-cols-2 gap-3 px-5 sm:gap-5 sm:px-8 md:grid-cols-3 xl:grid-cols-4">
        {products.map((p, i) => (
          <ProductCard key={p.id} product={p} priority={i < 4} />
        ))}
      </div>
    </>
  );
}
