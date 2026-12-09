import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { getAllProducts, getBrands, getFeaturedProducts } from "@/lib/catalog";
import { catalogBestPrice } from "@/lib/pricing-display";
import type { Product } from "@/lib/types";
import { whatsappUrl } from "@/lib/whatsapp-url";
import { Hero } from "@/components/hero/hero";
import { CatalogFallback } from "@/components/ui/catalog-fallback";
import { ArrowRightIcon, BoxIcon, ChatIcon, SparkIcon, WhatsAppIcon } from "@/components/icons";
import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function HomePage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  const [products, featured, brands] = await Promise.all([getAllProducts(), getFeaturedProducts(), getBrands()]);
  const perfumes = products.filter((p) => p.productType === "perfume");
  const minPrice = Math.min(...products.map((p) => catalogBestPrice(p)));
  const pick = (filter: (p: Product) => boolean) => products.filter(filter).slice(0, 3);

  const collections = [
    {
      href: "/hombre",
      title: "Hombre",
      subtitle: "Intensos, frescos y seductores",
      images: pick((p) => p.gender === "hombre" && p.isFeatured),
    },
    {
      href: "/mujer",
      title: "Mujer",
      subtitle: "Dulces, florales y gourmand",
      images: pick((p) => p.gender === "mujer" && p.isFeatured),
    },
    {
      href: "/combos",
      title: "Combos",
      subtitle: "Sets y precio por mayor",
      images: pick((p) => p.productType === "combo"),
    },
  ];

  return (
    <>
      <Hero productCount={perfumes.length} brandCount={brands.length} minPrice={Math.floor(minPrice)} />

      <section aria-label="Beneficios" className="border-y border-gold-400/10 bg-ink-950/60">
        <ul className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:grid-cols-3 sm:px-8">
          {[
            { icon: SparkIcon, title: "Calidad 1.1", text: "Aroma y presencia como el original." },
            { icon: BoxIcon, title: `Por mayor desde ${siteConfig.wholesaleMinUnits} u.`, text: "Combina los perfumes que quieras." },
            { icon: ChatIcon, title: "Pedido por WhatsApp", text: "Tu mensaje sale listo con un toque." },
          ].map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold-400/30 text-gold-200">
                <Icon className="size-5" />
              </span>
              <span>
                <span className="block font-display text-sm tracking-[0.12em] text-cream uppercase">{title}</span>
                <span className="block text-sm text-cream/50">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Colecciones"
          title={
            <>
              Encuentra tu <span className="text-gold">firma</span>
            </>
          }
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {collections.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group border-gold-gradient relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl p-7 md:aspect-[3/4]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(220,184,115,0.22),transparent_60%)] transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-x-0 top-[8%] flex h-[58%] items-end justify-center">
                {c.images.map((p, i) =>
                  p.imagePath ? (
                    <div
                      key={p.id}
                      className={`relative transition duration-700 ${
                        i === 1
                          ? "z-10 h-full w-[46%] group-hover:-translate-y-2"
                          : `h-[78%] w-[34%] opacity-80 ${i === 0 ? "-mr-6 group-hover:-translate-x-3 group-hover:-rotate-3" : "-ml-6 group-hover:translate-x-3 group-hover:rotate-3"}`
                      }`}
                    >
                      <Image src={p.imagePath} alt="" fill sizes="(min-width: 768px) 14vw, 40vw" className="object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.7)]" />
                    </div>
                  ) : null,
                )}
              </div>
              <div className="relative">
                <p className="text-[0.65rem] tracking-[0.3em] text-gold-300 uppercase">{c.subtitle}</p>
                <h3 className="mt-2 flex items-center justify-between font-display text-3xl font-semibold text-cream">
                  {c.title}
                  <span className="grid size-11 place-items-center rounded-full border border-gold-300/40 text-gold-200 transition group-hover:bg-gold-300 group-hover:text-ink-950">
                    <ArrowRightIcon className="size-5" />
                  </span>
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Los más deseados"
            title={
              <>
                Favoritos de <span className="text-gold">la casa</span>
              </>
            }
          />
          <Link href="/hombre" className="inline-flex items-center gap-2 font-display text-xs tracking-[0.25em] text-gold-200 uppercase transition hover:text-gold-50">
            Ver catálogo <ArrowRightIcon className="size-4" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {featured.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section aria-label="Marcas" className="mt-28 overflow-hidden border-y border-gold-400/10 py-10">
        <div className="flex w-max animate-marquee gap-14 hover:[animation-play-state:paused]">
          {[...brands, ...brands].map((b, i) => (
            <Link
              key={`${b.id}-${i}`}
              href={`/marcas/${b.slug}`}
              className="font-display text-2xl tracking-[0.2em] whitespace-nowrap text-cream/25 uppercase transition hover:text-gold-200 sm:text-3xl"
              tabIndex={i >= brands.length ? -1 : undefined}
              aria-hidden={i >= brands.length || undefined}
            >
              {b.name}
              <span className="ml-14 text-gold-400/40">✦</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
        <div className="grain relative isolate overflow-hidden rounded-[2rem] border border-gold-400/20 px-6 py-16 text-center sm:px-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(201,162,90,0.25),transparent_65%)]" />
          <p className="font-display text-[0.7rem] tracking-[0.45em] text-gold-300 uppercase">Revendedores y regalos</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl leading-tight font-semibold text-cream sm:text-5xl">
            Desde {siteConfig.wholesaleMinUnits} unidades variadas pagas <span className="text-gold">precio por mayor</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-serif text-xl text-cream/60">
            Mezcla aromas de hombre y mujer, arma tu combo y envíalo por WhatsApp con el total calculado.
          </p>
          <Link
            href="/combos#arma-tu-combo"
            className="bg-gold animate-shimmer mt-10 inline-flex items-center gap-3 rounded-full px-8 py-4 font-display text-xs font-semibold tracking-[0.25em] text-ink-950 uppercase"
          >
            Armar mi combo <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-28 grid max-w-7xl items-center gap-12 px-5 sm:px-8 md:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-[10%] rounded-full bg-gold-400/20 blur-3xl" />
          <Image src="/brand/zylo-logo.webp" alt="Logo Zylo Parfums" width={640} height={568} className="relative h-auto w-full" />
        </div>
        <div>
          <SectionHeading
            eyebrow="Nuestra esencia"
            title={
              <>
                Lujo con <span className="text-gold">actitud</span>
              </>
            }
            description="En Zylo creemos que oler increíble no debería ser un privilegio. Seleccionamos las fragancias más buscadas del mundo en calidad 1.1 para que lleves tu estilo a todas partes."
          />
          <a
            href={whatsappUrl(`Hola ${siteConfig.name} 👋, ¿me ayudan a elegir un perfume?`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-gold-300/50 px-7 py-3.5 font-display text-xs font-semibold tracking-[0.22em] text-gold-100 uppercase transition hover:bg-gold-300/10"
          >
            <WhatsAppIcon className="size-4" />
            Te ayudamos a elegir
          </a>
        </div>
      </section>
    </>
  );
}
