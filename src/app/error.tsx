"use client";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Aquí podrías enviar a Sentry más adelante
    // console.error(error);
  }, [error]);

  return (
    <html>
      <body className="min-h-dvh bg-neutral-50 text-neutral-900">
        <main className="w-full max-w-2xl px-4 py-12 mx-auto">
          <h1 className="text-2xl font-bold">Ocurrió un error</h1>
          <p className="mt-2 text-neutral-600">
            Hubo un problema al cargar esta página. Puedes intentar nuevamente.
          </p>
          <button
            onClick={() => reset()}
            className="px-4 py-3 mt-6 text-sm font-medium bg-white border rounded-xl border-neutral-300 hover:bg-neutral-50"
          >
            Reintentar
          </button>
        </main>
      </body>
    </html>
  );
}
