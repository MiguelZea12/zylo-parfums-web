import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
};

export function SectionHeading({ eyebrow, title, description, align = "left", as: Tag = "h2" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={`flex flex-col gap-4 ${centered ? "items-center text-center" : "items-start"}`}>
      <p className="flex items-center gap-3 font-display text-[0.68rem] tracking-[0.45em] text-gold-300 uppercase">
        <span className="h-px w-8 bg-gold-400" />
        {eyebrow}
        {centered && <span className="h-px w-8 bg-gold-400" />}
      </p>
      <Tag className="font-display text-3xl leading-tight font-semibold tracking-wide text-cream sm:text-4xl lg:text-5xl">
        {title}
      </Tag>
      {description && (
        <p className={`max-w-2xl font-serif text-lg leading-relaxed text-cream/60 sm:text-xl ${centered ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
