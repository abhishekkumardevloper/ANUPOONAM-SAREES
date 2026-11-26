export function ProductCardSkeleton() {
  return (
    <div className="bg-white overflow-hidden">
      <div className="aspect-[3/4] w-full skeleton" />
      <div className="p-4 space-y-2.5">
        <div className="h-3 w-1/3 skeleton rounded" />
        <div className="h-5 w-4/5 skeleton rounded" />
        <div className="h-4 w-1/2 skeleton rounded" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
