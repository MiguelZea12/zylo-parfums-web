import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center px-5 pt-24 text-center">
      <div>
        <p className="text-gold font-display text-8xl font-semibold">404</p>
        <h1 className="mt-4 font-display text-2xl text-cream">Esta fragancia se evaporó</h1>
        <p className="mt-3 text-cream/55">La página que buscas no existe o ya no está disponible.</p>
        <Link
          href="/"
          className="bg-gold mt-8 inline-flex rounded-full px-7 py-3.5 font-display text-xs font-semibold tracking-[0.25em] text-ink-950 uppercase"
        >
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
