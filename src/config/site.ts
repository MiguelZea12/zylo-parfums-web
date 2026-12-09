export const siteConfig = {
  name: "Zylo Parfums",
  tagline: "El lujo huele diferente",
  description:
    "Perfumes calidad 1.1 de las mejores casas: Jean Paul Gaultier, Paco Rabanne, Dior, Lattafa, Armaf y más. Precio por unidad y por mayor. Pide por WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/zylo.parfums",
  tiktokUrl: process.env.NEXT_PUBLIC_TIKTOK_URL || "https://www.tiktok.com/@zylo.store.ec",
  wholesaleMinUnits: 6,
  currency: "USD",
} as const;

export const mainNav = [
  { href: "/hombre", label: "Hombre" },
  { href: "/mujer", label: "Mujer" },
  { href: "/combos", label: "Combos" },
  { href: "/marcas", label: "Marcas" },
  { href: "/contacto", label: "Contacto" },
] as const;
