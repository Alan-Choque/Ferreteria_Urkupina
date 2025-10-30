export default function LoadingProducto() {
  return (
    <main className="py-8">
      <div className="w-full max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
        <div className="w-32 h-6 mb-4 rounded animate-pulse bg-neutral-200" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="p-0 overflow-hidden bg-white border md:col-span-7 rounded-2xl border-neutral-200 shadow-card">
            <div className="aspect-[4/3] w-full animate-pulse bg-neutral-200" />
          </div>
          <div className="space-y-3 md:col-span-5">
            <div className="w-2/3 h-8 rounded animate-pulse bg-neutral-200" />
            <div className="w-40 h-4 rounded animate-pulse bg-neutral-200" />
            <div className="h-10 rounded w-28 animate-pulse bg-neutral-200" />
            <div className="w-full h-20 rounded animate-pulse bg-neutral-200" />
            <div className="flex gap-3 mt-4">
              <div className="w-full h-12 animate-pulse rounded-xl bg-neutral-200" />
              <div className="w-full h-12 animate-pulse rounded-xl bg-neutral-200" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
