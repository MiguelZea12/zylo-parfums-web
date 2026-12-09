"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp-url";
import { BagIcon, CloseIcon, InstagramIcon, MenuIcon, TikTokIcon, WhatsAppIcon } from "@/components/icons";
import { useCart } from "@/components/cart/cart-context";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, setOpen: setCartOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-gold-400/15 bg-ink-950/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative size-11 overflow-hidden rounded-full ring-1 ring-gold-400/40 transition group-hover:ring-gold-300">
            <Image src="/brand/zylo-icon.webp" alt="" fill sizes="44px" className="object-cover" loading="eager" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-gold font-display text-xl font-semibold tracking-[0.18em]">ZYLO</span>
            <span className="font-display text-[0.6rem] tracking-[0.5em] text-gold-200/70">PARFUMS</span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative font-display text-[0.8rem] tracking-[0.22em] uppercase transition-colors ${
                isActive(item.href) ? "text-gold-200" : "text-cream/70 hover:text-gold-200"
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-2 left-1/2 h-px -translate-x-1/2 bg-gold-300 transition-all duration-300 ${
                  isActive(item.href) ? "w-full" : "w-0"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hidden size-11 place-items-center rounded-full border border-gold-400/40 text-gold-100 transition hover:border-gold-300 hover:bg-gold-400/10 md:grid"
          >
            <InstagramIcon className="size-4" />
          </a>
          <a
            href={siteConfig.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="hidden size-11 place-items-center rounded-full border border-gold-400/40 text-gold-100 transition hover:border-gold-300 hover:bg-gold-400/10 md:grid"
          >
            <TikTokIcon className="size-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setCartOpen(true);
            }}
            aria-label={
              count
                ? `Abrir carrito, ${count} ${count === 1 ? "unidad" : "unidades"}`
                : "Abrir carrito"
            }
            className="relative grid size-11 place-items-center rounded-full border border-gold-400/40 text-gold-100 transition hover:border-gold-300 hover:bg-gold-400/10"
          >
            <BagIcon className="size-5" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-gold-300 px-1 text-[0.65rem] font-semibold text-ink-950">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </button>
          <a
            href={whatsappUrl(`Hola ${siteConfig.name} 👋, quiero información sobre sus perfumes.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-gold-400/40 px-4 py-2 text-xs tracking-[0.15em] text-gold-100 uppercase transition hover:border-gold-300 hover:bg-gold-400/10 sm:flex"
          >
            <WhatsAppIcon className="size-4" />
            Pedir
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-gold-400/30 text-gold-100 lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={`grid overflow-hidden transition-[grid-template-rows] duration-500 lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav aria-label="Móvil" className="min-h-0">
          <ul className="flex h-[calc(100dvh-4.5rem)] flex-col items-center justify-center gap-7 pb-24">
            <li>
              <Link href="/" onClick={() => setOpen(false)} className="font-display text-2xl tracking-[0.25em] text-cream/80 uppercase">
                Inicio
              </Link>
            </li>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`font-display text-2xl tracking-[0.25em] uppercase ${
                    isActive(item.href) ? "text-gold" : "text-cream/80"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-4 flex items-center gap-4">
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-12 place-items-center rounded-full border border-gold-400/40 text-gold-100">
                <InstagramIcon className="size-5" />
              </a>
              <a href={siteConfig.tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="grid size-12 place-items-center rounded-full border border-gold-400/40 text-gold-100">
                <TikTokIcon className="size-5" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
