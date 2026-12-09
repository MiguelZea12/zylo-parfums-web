import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp-url";
import { ContactForm } from "@/components/contact/contact-form";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/icons";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos por WhatsApp para comprar, hacer pedidos por mayor o pedir una recomendación.",
};

const faqs = [
  {
    q: "¿Qué significa calidad 1.1?",
    a: "Son fragancias con un aroma, presentación y desempeño muy cercanos al perfume original, a un precio mucho más accesible.",
  },
  {
    q: "¿Cómo funciona el precio por mayor?",
    a: `Desde ${siteConfig.wholesaleMinUnits} unidades, que pueden ser de perfumes distintos, cada perfume pasa a su precio por mayor.`,
  },
  {
    q: "¿Cómo hago mi pedido?",
    a: "Elige tu perfume, toca «Comprar por WhatsApp» y te llegará el mensaje listo. Te confirmamos disponibilidad, pago y entrega por ese mismo chat.",
  },
  {
    q: "¿No sabes cuál elegir?",
    a: "Cuéntanos qué aromas te gustan (dulces, frescos, amaderados...) y para qué ocasión, y te recomendamos el ideal.",
  },
];

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Estamos para ti"
        title={
          <>
            <span className="text-gold">Contacto</span>
          </>
        }
        description="Compras, pedidos por mayor o recomendaciones: respondemos por WhatsApp."
      />

      <div className="mx-auto mt-14 grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-6">
          <a
            href={whatsappUrl(`Hola ${siteConfig.name} 👋, quiero información sobre sus perfumes.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="group border-gold-gradient flex items-center gap-5 rounded-3xl p-6 transition hover:-translate-y-0.5"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
              <WhatsAppIcon className="size-7" />
            </span>
            <span>
              <span className="block font-display text-lg text-cream">WhatsApp</span>
              <span className="block text-sm text-cream/55">La forma más rápida de comprar</span>
            </span>
            <span className="ml-auto text-gold-300 transition group-hover:translate-x-1">→</span>
          </a>

          {(siteConfig.instagramUrl || siteConfig.tiktokUrl) && (
            <div className="grid gap-4 sm:grid-cols-2">
              {siteConfig.instagramUrl && (
                <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="border-gold-gradient flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5">
                  <InstagramIcon className="size-6 text-gold-200" />
                  <span className="font-display text-cream">Instagram</span>
                </a>
              )}
              {siteConfig.tiktokUrl && (
                <a href={siteConfig.tiktokUrl} target="_blank" rel="noopener noreferrer" className="border-gold-gradient flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5">
                  <TikTokIcon className="size-6 text-gold-200" />
                  <span className="font-display text-cream">TikTok</span>
                </a>
              )}
            </div>
          )}

          <div className="mt-4">
            <h2 className="font-display text-xs tracking-[0.35em] text-gold-300 uppercase">Preguntas frecuentes</h2>
            <div className="mt-4 divide-y divide-gold-400/10 border-y border-gold-400/10">
              {faqs.map((faq) => (
                <details key={faq.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-cream">
                    {faq.q}
                    <span className="text-gold-300 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-cream/60">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </>
  );
}
