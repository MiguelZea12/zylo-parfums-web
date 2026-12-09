import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowRightIcon } from "@/components/icons";
import { HeroScene } from "./hero-scene";

type HeroProps = {
  productCount: number;
  brandCount: number;
  minPrice: number;
};

export function Hero({ productCount, brandCount, minPrice }: HeroProps) {
  return (
    <section className="grain relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,90,0.18),transparent_60%)] lg:left-[70%]" />
        <span className="font-display absolute top-1/2 right-[-4%] hidden -translate-y-1/2 text-[34rem] leading-none font-semibold text-gold-400/[0.04] select-none lg:block">
          Z
        </span>
      </div>

      <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-4 px-5 pt-24 pb-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-18 lg:pb-0">
        <div className="order-2 flex flex-col items-start lg:order-1">
          <p className="animate-fade-up flex items-center gap-3 font-display text-[0.7rem] tracking-[0.45em] text-gold-300 uppercase">
            <span className="h-px w-10 bg-gold-400" />
            Perfumería calidad 1.1
          </p>
          <h1 className="animate-fade-up mt-6 font-display text-5xl leading-[1.02] font-semibold tracking-wide sm:text-6xl xl:text-7xl [animation-delay:120ms]">
            <span className="block text-cream">El lujo</span>
            <span className="text-gold animate-shimmer block">huele diferente</span>
          </h1>
          <p className="animate-fade-up mt-7 max-w-xl font-serif text-xl leading-relaxed text-cream/70 sm:text-2xl [animation-delay:240ms]">
            Las fragancias de las grandes casas, con la presencia y duración que mereces. Elige la tuya
            y pídela por WhatsApp en segundos.
          </p>

          <div className="animate-fade-up mt-10 flex flex-wrap gap-4 [animation-delay:360ms]">
            <Link
              href="/hombre"
              className="bg-gold animate-shimmer group inline-flex items-center gap-3 rounded-full px-7 py-3.5 font-display text-xs font-semibold tracking-[0.25em] text-ink-950 uppercase shadow-[0_10px_40px_-10px_rgba(220,184,115,0.7)]"
            >
              Para él
              <ArrowRightIcon className="size-4 transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="/mujer"
              className="group inline-flex items-center gap-3 rounded-full border border-gold-300/50 px-7 py-3.5 font-display text-xs font-semibold tracking-[0.25em] text-gold-100 uppercase transition hover:bg-gold-300/10"
            >
              Para ella
              <ArrowRightIcon className="size-4 transition group-hover:translate-x-1" />
            </Link>
          </div>

          <dl className="animate-fade-up mt-14 grid w-full max-w-lg grid-cols-3 gap-6 border-t border-gold-400/15 pt-8 [animation-delay:480ms]">
            {[
              { value: `${productCount}+`, label: "Fragancias" },
              { value: `${brandCount}`, label: "Marcas" },
              { value: `$${minPrice}`, label: "Desde" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="text-[0.65rem] tracking-[0.3em] text-cream/45 uppercase">{stat.label}</dt>
                <dd className="text-gold mt-1 font-display text-3xl font-semibold">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs tracking-wide text-cream/40">
            Precio por mayor desde {siteConfig.wholesaleMinUnits} unidades variadas.
          </p>
        </div>

        <div className="relative order-1 h-[52svh] min-h-[380px] lg:order-2 lg:h-[88svh]">
          <HeroScene />
          <p className="pointer-events-none absolute bottom-2 left-1/2 hidden -translate-x-1/2 text-[0.6rem] lg:block tracking-[0.4em] text-cream/30 uppercase">
            Mueve el cursor
          </p>
        </div>
      </div>
    </section>
  );
}
