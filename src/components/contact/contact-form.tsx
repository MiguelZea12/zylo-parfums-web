"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp-url";
import { WhatsAppIcon } from "@/components/icons";

const reasons = ["Quiero comprar", "Pedido por mayor", "Recomendación de perfume", "Otro"] as const;

export function ContactForm() {
  const [reason, setReason] = useState<(typeof reasons)[number]>(reasons[0]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const city = String(data.get("city") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const text = [
      `Hola ${siteConfig.name} 👋`,
      `Soy ${name}${city ? ` de ${city}` : ""}.`,
      `Motivo: ${reason}`,
      "",
      message,
    ].join("\n");
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  };

  const field =
    "w-full rounded-xl border border-gold-400/20 bg-ink-900 px-4 py-3 text-sm text-cream placeholder:text-cream/35 focus:border-gold-300/60 focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="border-gold-gradient grid gap-4 rounded-3xl p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-xs tracking-[0.15em] text-cream/55 uppercase">
          Nombre
          <input name="name" required autoComplete="name" placeholder="Tu nombre" className={field} />
        </label>
        <label className="grid gap-2 text-xs tracking-[0.15em] text-cream/55 uppercase">
          Ciudad
          <input name="city" autoComplete="address-level2" placeholder="¿Desde dónde nos escribes?" className={field} />
        </label>
      </div>
      <fieldset className="grid gap-2">
        <legend className="mb-2 text-xs tracking-[0.15em] text-cream/55 uppercase">Motivo</legend>
        <div className="flex flex-wrap gap-2">
          {reasons.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setReason(r)}
              aria-pressed={reason === r}
              className={`rounded-full border px-4 py-2 text-xs transition ${
                reason === r ? "border-gold-300 bg-gold-300 text-ink-950" : "border-gold-400/25 text-cream/70 hover:border-gold-300/60"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="grid gap-2 text-xs tracking-[0.15em] text-cream/55 uppercase">
        Mensaje
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Cuéntanos qué perfume buscas o cómo te podemos ayudar"
          className={`${field} resize-none`}
        />
      </label>
      <button
        type="submit"
        className="mt-2 flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-4 font-display text-sm font-semibold tracking-[0.18em] text-ink-950 uppercase transition hover:brightness-110"
      >
        <WhatsAppIcon className="size-5" />
        Enviar por WhatsApp
      </button>
    </form>
  );
}
