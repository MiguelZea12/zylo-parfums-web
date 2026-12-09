"use client";

import dynamic from "next/dynamic";

const PerfumeScene = dynamic(() => import("./perfume-scene"), {
  ssr: false,
  loading: () => (
    <div className="grid size-full place-items-center">
      <div className="h-64 w-40 animate-pulse rounded-3xl bg-gradient-to-b from-gold-300/15 to-transparent" />
    </div>
  ),
});

export function HeroScene() {
  return <PerfumeScene />;
}
