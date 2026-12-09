import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getActiveProductSlugs, getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { genderLabels, type Product } from "@/lib/types";
import { PromoBadge, promoOfferText } from "@/components/product/product-price";
import { ArrowLeftIcon } from "@/components/icons";
import { OrderPanel } from "@/components/product/order-panel";
import { ProductCard } from "@/components/product/product-card";

export async function generateStaticParams() {
  const slugs = await getActiveProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/perfume/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Perfume no encontrado" };
  return {
    title: `${product.name} · ${product.brand.name}`,
    description:
      product.description ??
      `${product.name} de ${product.brand.name}, calidad 1.1. Pídelo por WhatsApp.`,
    openGraph: { images: product.imagePath ? [product.imagePath] : undefined },
  };
}

export default function PerfumePage({ params }: PageProps<"/perfume/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <PerfumeDetail params={params} />
    </Suspense>
  );
}

async function PerfumeDetail({ params }: Pick<PageProps<"/perfume/[slug]">, "params">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const related = await getRelatedProducts(product);
  const backHref = product.productType === "combo" ? "/combos" : product.gender === "mujer" ? "/mujer" : "/hombre";

  return (
    <>
      <section className="grain relative isolate overflow-hidden pt-28 pb-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_40%,rgba(201,162,90,0.16),transparent_55%)]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-2 text-xs tracking-[0.15em] text-cream/45 uppercase">
            <Link href={backHref} className="inline-flex items-center gap-2 transition hover:text-gold-200">
              <ArrowLeftIcon className="size-4" />
              {product.productType === "combo" ? "Combos" : genderLabels[product.gender === "unisex" ? "hombre" : product.gender]}
            </Link>
            <span>/</span>
            <Link href={`/marcas/${product.brand.slug}`} className="transition hover:text-gold-200">
              {product.brand.name}
            </Link>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative">
              <div className="border-gold-gradient relative sticky top-28 aspect-square overflow-hidden rounded-3xl">
                <PromoBadge product={product} />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(220,184,115,0.22),transparent_60%)]" />
                <div className="absolute bottom-[12%] left-1/2 h-6 w-1/2 -translate-x-1/2 rounded-[50%] bg-black/70 blur-xl" />
                {product.imagePath && (
                  <Image
                    src={product.imagePath}
                    alt={`${product.name} — ${product.brand.name}`}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="animate-fade-up object-contain p-10 drop-shadow-[0_35px_35px_rgba(0,0,0,0.65)] sm:p-16"
                    preload
                  />
                )}
              </div>
            </div>

            <div className="flex flex-col gap-8">
              <header className="animate-fade-up">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/marcas/${product.brand.slug}`}
                    className="font-display text-xs tracking-[0.35em] text-gold-300 uppercase transition hover:text-gold-100"
                  >
                    {product.brand.name}
                  </Link>
                  <span className="rounded-full border border-gold-400/25 px-2.5 py-0.5 text-[0.6rem] tracking-[0.2em] text-cream/60 uppercase">
                    {product.productType === "combo" ? "Combo" : genderLabels[product.gender]}
                  </span>
                  {product.volumeMl && (
                    <span className="rounded-full border border-gold-400/25 px-2.5 py-0.5 text-[0.6rem] tracking-[0.2em] text-cream/60 uppercase">
                      {product.volumeMl} ml
                    </span>
                  )}
                  {product.displayOnSale && promoOfferText(product, "unit") && (
                    <span className="rounded-full border border-red-400/35 bg-red-950/40 px-2.5 py-0.5 text-[0.6rem] tracking-[0.2em] text-red-200 uppercase">
                      {promoOfferText(product, "unit")}
                    </span>
                  )}
                </div>
                <h1 className="mt-4 font-display text-4xl leading-tight font-semibold text-cream sm:text-5xl">{product.name}</h1>
                {product.description && (
                  <p className="mt-5 font-serif text-xl leading-relaxed text-cream/70 sm:text-2xl">{product.description}</p>
                )}
                {product.accords.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {product.accords.map((accord) => (
                      <li key={accord} className="rounded-full bg-gold-300/10 px-3 py-1 text-xs tracking-wide text-gold-100">
                        {accord}
                      </li>
                    ))}
                  </ul>
                )}
              </header>

              <OrderPanel product={product} />
              <ScentProfile product={product} />
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="gold-rule mb-12" />
          <h2 className="font-display text-2xl font-semibold tracking-wide text-cream sm:text-3xl">
            También te puede <span className="text-gold">encantar</span>
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function ScentProfile({ product }: { product: Product }) {
  const pyramid = [
    { label: "Salida", notes: product.notesTop },
    { label: "Corazón", notes: product.notesHeart },
    { label: "Fondo", notes: product.notesBase },
  ].filter((tier) => tier.notes.length > 0);

  if (pyramid.length === 0 && product.notes.length === 0 && product.occasions.length === 0) return null;

  return (
    <div className="grid gap-6">
      {(pyramid.length > 0 || product.notes.length > 0) && (
        <div>
          <h2 className="font-display text-xs tracking-[0.35em] text-gold-300 uppercase">Notas olfativas</h2>
          {pyramid.length > 0 ? (
            <ol className="mt-4 grid gap-3">
              {pyramid.map((tier) => (
                <li key={tier.label} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-b border-gold-400/10 pb-3">
                  <span className="font-display text-[0.7rem] tracking-[0.25em] text-cream/50 uppercase">{tier.label}</span>
                  <span className="text-cream/85">{tier.notes.join(", ")}</span>
                </li>
              ))}
            </ol>
          ) : (
            <ul className="mt-4 flex flex-wrap gap-2">
              {product.notes.map((note) => (
                <li key={note} className="rounded-full border border-gold-400/20 px-3 py-1.5 text-sm text-cream/80">
                  {note}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {product.occasions.length > 0 && (
        <div>
          <h2 className="font-display text-xs tracking-[0.35em] text-gold-300 uppercase">Ideal para</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {product.occasions.map((occasion) => (
              <li key={occasion} className="rounded-full border border-gold-400/20 px-3 py-1.5 text-sm text-cream/80">
                {occasion}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function DetailSkeleton() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-28 pb-16 sm:px-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="aspect-square animate-pulse rounded-3xl bg-ink-800" />
        <div className="space-y-4">
          <div className="h-4 w-32 animate-pulse rounded bg-ink-800" />
          <div className="h-12 w-3/4 animate-pulse rounded bg-ink-800" />
          <div className="h-24 animate-pulse rounded bg-ink-800" />
          <div className="h-64 animate-pulse rounded-2xl bg-ink-800" />
        </div>
      </div>
    </section>
  );
}
