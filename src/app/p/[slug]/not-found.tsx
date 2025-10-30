import Link from "next/link";

export default function NotFoundProducto() {
  return (
    <main className="py-8">
      <div className="w-full max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold">Producto no encontrado</h1>
        <p className="mt-2 text-neutral-600">
          El producto que buscas no existe o fue movido.
        </p>
        <Link href="/catalogo" className="inline-block px-4 py-3 mt-4 text-sm font-medium bg-white border rounded-xl border-neutral-300 hover:bg-neutral-50">
          Volver al catálogo
        </Link>
      </div>
    </main>
  );
}
