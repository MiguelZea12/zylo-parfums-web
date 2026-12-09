import Image from "next/image";
import Link from "next/link";
import { mainNav, siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp-url";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-gold-400/15 bg-ink-950">
      <div className="gold-rule absolute inset-x-0 top-0" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col items-start gap-5">
          <Image
            src="/brand/zylo-logo.webp"
            alt="Zylo Parfums"
            width={180}
            height={160}
            className="h-auto w-36"
          />
          <p className="font-serif text-xl text-cream/70 italic">“{siteConfig.tagline}”</p>
          <p className="max-w-sm text-sm leading-relaxed text-cream/50">
            Perfumes calidad 1.1 con la presencia y duración que buscas. Precio especial por mayor
            desde {siteConfig.wholesaleMinUnits} unidades variadas.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xs tracking-[0.3em] text-gold-300 uppercase">Explora</h2>
          <ul className="mt-5 space-y-3 text-sm text-cream/60">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-gold-200">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs tracking-[0.3em] text-gold-300 uppercase">Escríbenos</h2>
          <ul className="mt-5 space-y-3 text-sm text-cream/60">
            <li>
              <a
                href={whatsappUrl(`Hola ${siteConfig.name} 👋`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-gold-200"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
            </li>
            {siteConfig.instagramUrl && (
              <li>
                <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-gold-200">
                  <InstagramIcon className="size-4" /> Instagram
                </a>
              </li>
            )}
            {siteConfig.tiktokUrl && (
              <li>
                <a href={siteConfig.tiktokUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-gold-200">
                  <TikTokIcon className="size-4" /> TikTok
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-gold-400/10 py-6 text-center text-xs tracking-[0.2em] text-cream/35 uppercase">
        © {siteConfig.name} · Todos los derechos reservados
      </div>
    </footer>
  );
}
