export function CatalogFallback() {
  return (
    <div className="mx-auto min-h-[50vh] max-w-7xl px-5 py-16 sm:px-8" aria-hidden>
      <div className="h-8 w-48 animate-pulse rounded-full bg-white/5" />
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="aspect-[3/4] animate-pulse rounded-3xl bg-white/5" />
        ))}
      </div>
    </div>
  );
}
