export default function LoadingCatalogo() {
  return (
    <main className="py-8">
      <div className="w-full max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
        <div className="w-40 h-8 mb-6 rounded animate-pulse bg-neutral-200" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="p-0 overflow-hidden bg-white border rounded-2xl border-neutral-200 shadow-card">
              <div className="aspect-[3/2] w-full animate-pulse bg-neutral-200" />
              <div className="p-4 space-y-2">
                <div className="w-3/4 h-5 rounded animate-pulse bg-neutral-200" />
                <div className="w-1/2 h-4 rounded animate-pulse bg-neutral-200" />
                <div className="w-24 h-6 rounded animate-pulse bg-neutral-200" />
                <div className="flex gap-2 mt-3">
                  <div className="w-full h-10 animate-pulse rounded-xl bg-neutral-200" />
                  <div className="w-full h-10 animate-pulse rounded-xl bg-neutral-200" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
