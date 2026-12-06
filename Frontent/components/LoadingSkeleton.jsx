export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#e7e1d6] bg-[#fffdf9]">
      <div className="skeleton aspect-[4/5] w-full" />
      <div className="space-y-3 p-4">
        <div className="skeleton h-3 w-20 rounded-full" />
        <div className="skeleton h-5 w-full rounded-full" />
        <div className="skeleton h-5 w-3/4 rounded-full" />
        <div className="flex items-center justify-between pt-2">
          <div className="skeleton h-6 w-24 rounded-full" />
          <div className="skeleton h-10 w-10 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="skeleton aspect-square w-full rounded-3xl" />
      <div className="space-y-4 py-4">
        <div className="skeleton h-3 w-28 rounded-full" />
        <div className="skeleton h-10 w-4/5 rounded-full" />
        <div className="skeleton h-5 w-32 rounded-full" />
        <div className="skeleton h-24 w-full rounded-2xl" />
        <div className="skeleton h-12 w-48 rounded-full" />
      </div>
    </div>
  );
}

export function ListSkeleton({ rows = 4 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="card flex items-center gap-4 p-4">
          <div className="skeleton h-16 w-16 shrink-0 rounded-2xl" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-4 w-1/2 rounded-full" />
            <div className="skeleton h-4 w-1/3 rounded-full" />
          </div>
          <div className="skeleton h-8 w-24 rounded-full" />
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 6 }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex items-center gap-3 rounded-xl border border-[#e7e1d6] bg-white p-3">
          <div className="skeleton h-10 w-10 rounded-lg" />
          <div className="skeleton h-4 flex-1 rounded-full" />
          <div className="skeleton h-4 w-20 rounded-full" />
          <div className="skeleton h-4 w-16 rounded-full" />
        </div>
      ))}
    </div>
  );
}
