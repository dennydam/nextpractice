export default function ProductsLoading() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="h-7 bg-zinc-100 rounded w-24 mb-8 animate-pulse" />

      <div className="flex gap-2 mb-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-8 bg-zinc-100 rounded-lg w-16 animate-pulse" />
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
            <div className="h-48 bg-zinc-100 animate-pulse" />
            <div className="p-4 space-y-2.5">
              <div className="h-3 bg-zinc-100 rounded w-12 animate-pulse" />
              <div className="h-4 bg-zinc-100 rounded animate-pulse" />
              <div className="h-3 bg-zinc-100 rounded w-20 animate-pulse" />
              <div className="h-5 bg-zinc-100 rounded w-24 animate-pulse" />
              <div className="h-8 bg-zinc-100 rounded-lg animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
