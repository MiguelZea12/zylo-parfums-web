import type { ReactNode } from "react";
import { SectionHeading } from "./section-heading";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="grain relative isolate overflow-hidden border-b border-gold-400/10 pt-36 pb-16">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(201,162,90,0.16),transparent_60%)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} align="center" />
        {children}
      </div>
    </section>
  );
}
